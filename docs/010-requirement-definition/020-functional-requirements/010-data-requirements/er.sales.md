# ER: Sales
```mermaid
erDiagram
  SALE ||--|{ SALE_LINE : "has"
  SALE ||--o{ PAYMENT : "paid by"
  SALE ||--o{ RETURN : "may create"
  RETURN ||--|{ RETURN_LINE : "has"
  SKU ||--o{ SALE_LINE : "sold"
  SKU ||--o{ RETURN_LINE : "returned"

  SALE {
    string id PK
    string location_id FK
    string customer_id
    datetime sold_at
    decimal total_gross
    decimal total_tax
    decimal total_net
    string status
  }
  SALE_LINE {
    string id PK
    string sale_id FK
    string sku_id FK
    integer qty
    decimal unit_price
    decimal discount
    decimal tax_amount
  }
  PAYMENT {
    string id PK
    string sale_id FK
    string method
    decimal amount
    string txn_ref
    string status
  }
  RETURN {
    string id PK
    string sale_id FK
    string location_id FK
    string reason_code_id FK
    datetime returned_at
    string status
  }
  RETURN_LINE {
    string id PK
    string return_id FK
    string sale_line_id FK
    string sku_id FK
    integer qty
    string resellable
    decimal refund_amount
  }
```
## 属性の日本語対応（glossary参照）

注: 用語の日本語名は可能な限り `docs/glossary/glossary.sales.yaml` に基づきます。未記載のものは一般的な訳語を使用しています。

### SALE（販売）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 販売ID             | PK       |
| location_id     | ロケーションID     | FK       |
| customer_id     | 顧客ID             |          |
| sold_at         | 販売日時           | datetime |
| total_gross     | 総額（税抜）       | decimal  |
| total_tax       | 税額               | decimal  |
| total_net       | 正味額             | decimal  |
| status          | ステータス         |          |

### SALE_LINE（販売明細）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 販売明細ID         | PK       |
| sale_id         | 販売ID             | FK       |
| sku_id          | SKU ID            | FK       |
| qty             | 数量               | integer  |
| unit_price      | 単価               | decimal  |
| discount        | 割引額             | decimal  |
| tax_amount      | 税額               | decimal  |

### PAYMENT（支払い）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 支払いID           | PK       |
| sale_id         | 販売ID             | FK       |
| method          | 支払い方法         |          |
| amount          | 金額               | decimal  |
| txn_ref         | 取引参照           |          |
| status          | ステータス         |          |

### RETURN（返品）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 返品ID             | PK       |
| sale_id         | 販売ID             | FK       |
| location_id     | ロケーションID     | FK       |
| reason_code_id  | 理由コードID       | FK       |
| returned_at     | 返品日時           | datetime |
| status          | ステータス         |          |

### RETURN_LINE（返品明細）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 返品明細ID         | PK       |
| return_id       | 返品ID             | FK       |
| sale_line_id    | 販売明細ID         | FK       |
| sku_id          | SKU ID            | FK       |
| qty             | 数量               | integer  |
| resellable      | 再販可能フラグ     |          |
| refund_amount   | 返金額             | decimal  |