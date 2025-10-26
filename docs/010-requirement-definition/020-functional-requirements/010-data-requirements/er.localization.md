# ER: Localization / Internationalization
```mermaid
erDiagram
  LOCALE ||--o{ CURRENCY : "uses"
  TAX_RULE ||--o{ TAXCLASS : "assigns"

  LOCALE {
    string code PK
    string name
    string date_format
    string number_format
    string timezone
  }
  CURRENCY {
    string code PK
    integer minor_unit
    string symbol
  }
  TAX_RULE {
    string id PK
    string country
    string region
    decimal rate
    string reduced
    datetime valid_from
    datetime valid_to
  }
```

## 属性の日本語対応（glossary参照）

注: 用語の日本語名は可能な限り `docs/glossary/glossary.localization.yaml` に基づきます。未記載のものは一般的な訳語を使用しています。

### LOCALE（ロケール）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| code            | ロケールコード     | PK       |
| name            | 名前               |          |
| date_format     | 日付フォーマット   |          |
| number_format   | 数値フォーマット   |          |
| timezone        | タイムゾーン       |          |

### CURRENCY（通貨）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| code            | 通貨コード         | PK       |
| minor_unit      | 最小単位           | integer  |
| symbol          | 記号               |          |

### TAX_RULE（税ルール）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 税ルールID         | PK       |
| country         | 国                 |          |
| region          | 地域               |          |
| rate            | 税率               | decimal  |
| reduced         | 軽減税率           |          |
| valid_from      | 有効開始日         | datetime |
| valid_to        | 有効終了日         | datetime |