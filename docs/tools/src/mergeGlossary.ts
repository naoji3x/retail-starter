#!/usr/bin/env ts-node

/**
 * Merge glossary YAML files (glossary.*.yaml) into CSV & Markdown tables.
 * - Columns: block, key, ja_alias, description, synonyms, related, abbr, formula, source_file
 * - Optional: validate with JSON Schema (Ajv) if --schema <path> is provided
 */

import { promises as fs } from "node:fs";
import * as path from "node:path";
import fg from "fast-glob";
import YAML from "yaml";
import Ajv, { ValidateFunction } from "ajv";

type Term = {
  key: string;
  ja_alias: string;
  description: string;
  synonyms?: string[];
  related?: string[];
  abbr?: string;
  formula?: string;
  // 追加プロパティは許可しない前提（スキーマで担保）
};

type GlossaryFile = {
  meta: {
    last_updated: string;
    locale: "ja";
    block:
      | "basic"
      | "inventory_operations"
      | "sales"
      | "pricing_promotion"
      | "reporting_analytics"
      | "integration_io"
      | "users_access_control"
      | "workflow_state"
      | "notifications_jobs"
      | "audit_logging"
      | "error_exception_handling"
      | "localization_internationalization"
      | "configuration_parameters";
    version: string;
    note?: string;
  };
  terms: Term[];
};

type Row = {
  block: string;
  key: string;
  ja_alias: string;
  description: string;
  synonyms: string;
  related: string;
  abbr: string;
  formula: string;
  source_file: string;
};

const COLUMNS: (keyof Row)[] = [
  "block",
  "key",
  "ja_alias",
  "description",
  "synonyms",
  "related",
  "abbr",
  "formula",
  "source_file",
];

async function readYaml<T = unknown>(filePath: string): Promise<T> {
  const raw = await fs.readFile(filePath, "utf-8");
  return YAML.parse(raw) as T;
}

function toCsvValue(v: string): string {
  // CSVエスケープ（RFC4180準拠の簡易版）
  if (v == null) return "";
  const s = String(v);
  if (/[",\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function toMarkdownTable(rows: Row[]): string {
  const header = `| ${COLUMNS.join(" | ")} |`;
  const sep = `| ${COLUMNS.map(() => "---").join(" | ")} |`;
  const body = rows
    .map((r) => {
      const vals = COLUMNS.map((c) =>
        String((r as any)[c] ?? "").replace(/\n/g, " ").trim()
      );
      return `| ${vals.join(" | ")} |`;
    })
    .join("\n");
  return [header, sep, body].join("\n");
}

async function validateWithSchema(
  data: unknown,
  ajv?: Ajv,
  validate?: ValidateFunction
) {
  if (!ajv || !validate) return;
  const ok = validate(data);
  if (!ok) {
    const errs = validate.errors ?? [];
    const msg = errs
      .map((e) => `${e.instancePath} ${e.message ?? ""}`.trim())
      .join("; ");
    throw new Error(`Schema validation failed: ${msg}`);
  }
}

async function main() {
  // 引数処理
  // --root <dir> : 探索ルート（既定: .）
  // --out <dir>  : 出力先（既定: .）
  // --schema <path> : JSON Schema を指定するとバリデーションを実施
  const args = process.argv.slice(2);
  const getArg = (name: string) => {
    const i = args.indexOf(name);
    return i >= 0 ? args[i + 1] : undefined;
  };
  const root = getArg("--root") ?? ".";
  const outDir = getArg("--out") ?? ".";
  const schemaPath = getArg("--schema");

  let ajv: Ajv | undefined;
  let validate: ValidateFunction | undefined;
  if (schemaPath) {
    ajv = new Ajv({ allErrors: true, strict: false });
    const schemaJson = JSON.parse(await fs.readFile(schemaPath, "utf-8"));
    validate = ajv.compile(schemaJson);
  }

  // glossary.*.yaml を探索
  const pattern = path.join(root, "glossary.*.yaml").replace(/\\/g, "/");
  const files = await fg(pattern, { dot: false, onlyFiles: true, absolute: true });

  if (files.length === 0) {
    console.error(`No files matched: ${pattern}`);
    process.exit(1);
  }

  const rows: Row[] = [];
  for (const file of files) {
    const data = await readYaml<GlossaryFile>(file);
    await validateWithSchema(data, ajv, validate);

    const block = data?.meta?.block ?? "";
    const terms = data?.terms ?? [];
    for (const t of terms) {
      rows.push({
        block,
        key: t.key ?? "",
        ja_alias: t.ja_alias ?? "",
        description: t.description ?? "",
        synonyms: (t.synonyms ?? []).join(", "),
        related: (t.related ?? []).join(", "),
        abbr: t.abbr ?? "",
        formula: t.formula ?? "",
        source_file: path.basename(file),
      });
    }
  }

  // ソート（block → key）
  rows.sort((a, b) => {
    if (a.block === b.block) return a.key.localeCompare(b.key);
    return a.block.localeCompare(b.block);
  });

  // 出力
  const csvPath = path.join(outDir, `glossary_merged.csv`);
  const mdPath = path.join(outDir, `glossary_merged.md`);

  // CSV
  const csvHeader = COLUMNS.map(toCsvValue).join(",") + "\n";
  const csvBody =
    rows.map((r) => COLUMNS.map((c) => toCsvValue((r as any)[c] ?? "")).join(",")).join("\n") +
    (rows.length ? "\n" : "");
  await fs.writeFile(csvPath, csvHeader + csvBody, "utf-8");

  // Markdown
  const md = `# Glossary (Merged)\n\n${toMarkdownTable(rows)}\n`;
  await fs.writeFile(mdPath, md, "utf-8");

  console.log("Wrote:", csvPath);
  console.log("Wrote:", mdPath);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
