# ER: Pricing & Promotion

```mermaid
erDiagram
  PRICE_LIST ||--|{ PRICE : "defines"
  SKU ||--o{ PRICE : "priced by"
  PROMOTION ||--|{ PROMO_CONDITION : "has"
  PROMOTION ||--|{ PROMO_ACTION : "has"
  COUPON ||--o{ PROMOTION : "references"
  TAXCLASS ||--o{ PRICE : "tax basis"

  PRICE_LIST {
    string id PK
    string name
    string currency
    string scope
    datetime starts_at
    datetime ends_at
  }
  PRICE {
    string id PK
    string price_list_id FK
    string sku_id FK
    decimal amount
    string override
  }
  PROMOTION {
    string id PK
    string name
    string type
    datetime starts_at
    datetime ends_at
    string stackable
    string status
  }
  PROMO_CONDITION {
    string id PK
    string promotion_id FK
    string kind
    string value
  }
  PROMO_ACTION {
    string id PK
    string promotion_id FK
    string kind
    string value
    string cap
  }
  COUPON {
    string id PK
    string code UK
    string promotion_id FK
    integer max_redemptions
    datetime expires_at
  }
```

## 属性の日本語対応（glossary参照）

注: 用語の日本語名は可能な限り `docs/glossary/glossary.pricing.yaml` に基づきます。未記載のものは一般的な訳語を使用しています。

### PRICE_LIST（価格リスト）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 価格リストID       | PK       |
| name            | 名前               |          |
| currency        | 通貨               |          |
| scope           | スコープ           |          |
| starts_at       | 開始日時           | datetime |
| ends_at         | 終了日時           | datetime |

### PRICE（価格）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 価格ID             | PK       |
| price_list_id   | 価格リストID       | FK       |
| sku_id          | SKU ID            | FK       |
| amount          | 金額               | decimal  |
| override        | 上書き             |          |

### PROMOTION（プロモーション）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | プロモーションID   | PK       |
| name            | 名前               |          |
| type            | 種別               |          |
| starts_at       | 開始日時           | datetime |
| ends_at         | 終了日時           | datetime |
| stackable       | 重複適用可能フラグ |          |
| status          | ステータス         |          |

### PROMO_CONDITION（プロモーション条件）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | プロモーション条件ID | PK      |
| promotion_id    | プロモーションID   | FK       |
| kind            | 種別               |          |
| value           | 値                 |          |

### PROMO_ACTION（プロモーションアクション）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | プロモーションアクションID | PK   |
| promotion_id    | プロモーションID   | FK       |
| kind            | 種別               |          |
| value           | 値                 |          |
| cap             | 上限               |          |

### COUPON（クーポン）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | クーポンID         | PK       |
| code            | コード             | UK       |
| promotion_id    | プロモーションID   | FK       |
| max_redemptions | 最大利用回数       | integer  |
| expires_at      | 有効期限           | datetime |