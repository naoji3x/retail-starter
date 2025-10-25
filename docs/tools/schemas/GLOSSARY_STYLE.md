# グロッサリー記述ルール（YAML）
*最終更新: 2025-10-25 (Asia/Tokyo)*

## 1. ファイル分割
- 業務ブロックごとに1ファイル：`glossary.<block>.yaml`
  - 例：`basic`, `inventory`, `sales`, `pricing`, `reporting`, `integration`, `access`, `workflow`, `notifications`, `audit`, `error`, `localization`, `config`

## 2. ファイル構造
```yaml
meta:
  last_updated: "2025-10-25 (Asia/Tokyo)"
  locale: "ja"
  block: "<block_name>"
  version: "x.y.z"
  note: "キーは英語、別名は日本語、説明は日本語。"
terms:
  - key: "<EnglishKey>"
    ja_alias: "<日本語の別名>"
    description: "<日本語の説明（完結で実務的）>"
    synonyms: ["<任意>"]
    related: ["<任意>"]
    abbr: "<任意>"
    formula: "<任意>"
```

## 3. 記述規約
- **キー（`key`）**：英語。パスカルケースまたは一般的表記（例：`SOH`, `Reorder Point`）。
- **別名（`ja_alias`）**：日本語の自然な名称（カタカナ語は必要に応じて併記）。
- **説明（`description`）**：日本語。1〜3文、定義→用途→注意点の順を推奨。
- **関連（`related`）**：存在すればキー名で列挙。循環参照は可だが過剰にしない。
- **略語（`abbr`）**：必要時のみ。例：`ROP`。
- **数式（`formula`）**：必要時のみ。LaTeXは使用せず、テキストで簡潔に。
- **配列の順序**：重要度・利用頻度の高い順。

## 4. 命名・ファイル名
- `glossary.<block>.yaml` とし、ブロックは英小文字・ハイフン無しのスネーク／ドット区切りを推奨。例：`glossary.inventory.yaml`。

## 5. Lint（yamllint）
- ルートに `.yamllint` を配置。
- インデントは**スペース2**。
- ドキュメント開始（`---`）は**省略**。
- 行長は目安**120文字**、超過は許容（長文説明の可読性を優先）。
- 末尾スペース禁止、重複キー禁止。

## 6. VSCodeでのチェック
- 拡張機能：`redhat.vscode-yaml` と `samuelcolvin.yaml`（任意）を推奨。
- ワークスペースに `.yamllint` を置けば、ターミナルから `yamllint glossary.*.yaml` で一括検査可能。

## 7. 運用
- `meta.last_updated` は編集時に更新。
- 追加・変更はPRで行い、レビュアーが用語の重複・意味の衝突を確認。
