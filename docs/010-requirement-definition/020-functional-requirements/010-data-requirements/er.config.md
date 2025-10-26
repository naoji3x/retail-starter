# ER: Configuration & Parameters

```mermaid
erDiagram
  CONFIG_SCOPE ||--o{ CONFIG_PARAM : "has"

  CONFIG_SCOPE {
    string id PK
    string kind
    string ref_id
  }
  CONFIG_PARAM {
    string id PK
    string scope_id FK
    string key
    string value
    string type
    datetime updated_at
    string updated_by
  }
```

## 属性の日本語対応（glossary参照）

注: 用語の日本語名は可能な限り `docs/glossary/glossary.config.yaml` に基づきます。未記載のものは一般的な訳語を使用しています。

### CONFIG_SCOPE（設定スコープ）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | スコープID         | PK       |
| kind            | 種別               |          |
| ref_id          | 参照ID             |          |

### CONFIG_PARAM（設定パラメータ）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | パラメータID       | PK       |
| scope_id        | スコープID         | FK       |
| key             | キー               |          |
| value           | 値                 |          |
| type            | 種別               |          |
| updated_at      | 更新日時           | datetime |
| updated_by      | 更新者             |          |
