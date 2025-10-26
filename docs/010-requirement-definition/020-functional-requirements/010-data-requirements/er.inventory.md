# ER: Inventory Operations

```mermaid
erDiagram
  SKU ||--o{ INVENTORY_LEDGER : "posts"
  LOCATION ||--o{ INVENTORY_LEDGER : "posts"
  REASON_CODE ||--o{ INVENTORY_ADJUSTMENT : "classifies"
  TRANSFER ||--|{ TRANSFER_LINE : "contains"
  RECEIPT ||--|{ RECEIPT_LINE : "contains"

  INVENTORY_LEDGER {
    string id PK
    string sku_id FK
    string location_id FK
    string event_type
    integer qty_delta
    string reference_type
    string reference_id
    datetime posted_at
    string posted_by
  }

  RECEIPT {
    string id PK
    string supplier_id
    string po_ref
    string location_id FK
    string status
    datetime received_at
    string received_by
  }
  RECEIPT_LINE {
    string id PK
    string receipt_id FK
    string sku_id FK
    integer qty_expected
    integer qty_received
    string variance_reason_id FK
  }

  TRANSFER {
    string id PK
    string from_location_id FK
    string to_location_id FK
    string status
    datetime requested_at
    datetime received_at
  }
  TRANSFER_LINE {
    string id PK
    string transfer_id FK
    string sku_id FK
    integer qty
  }

  INVENTORY_ADJUSTMENT {
    string id PK
    string location_id FK
    string sku_id FK
    integer qty_delta
    string reason_code_id FK
    string approved_by
    datetime adjusted_at
  }

  REASON_CODE {
    string id PK
    string code UK
    string name
    string type
    string active
  }
```

## 属性の日本語対応（glossary参照）

注: 用語の日本語名は可能な限り `docs/glossary/glossary.inventory.yaml` に基づきます。未記載のものは一般的な訳語を使用しています。

### INVENTORY_LEDGER（在庫元帳）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 在庫元帳ID         | PK       |
| sku_id          | SKU ID            | FK       |
| location_id     | ロケーションID     | FK       |
| event_type      | イベント種別       |          |
| qty_delta       | 数量変動           | integer  |
| reference_type  | 参照種別           |          |
| reference_id    | 参照ID             |          |
| posted_at       | 記録日時           | datetime |
| posted_by       | 記録者             |          |

### RECEIPT（入荷）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 入荷ID             | PK       |
| supplier_id     | 仕入先ID           |          |
| po_ref          | 発注参照           |          |
| location_id     | ロケーションID     | FK       |
| status          | ステータス         |          |
| received_at     | 入荷日時           | datetime |
| received_by     | 入荷担当者         |          |

### RECEIPT_LINE（入荷明細）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 入荷明細ID         | PK       |
| receipt_id      | 入荷ID             | FK       |
| sku_id          | SKU ID            | FK       |
| qty_expected    | 予定数量           | integer  |
| qty_received    | 実際数量           | integer  |
| variance_reason_id | 差異理由ID       | FK       |

### TRANSFER（在庫移動）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 在庫移動ID         | PK       |
| from_location_id | 移動元ロケーションID | FK     |
| to_location_id  | 移動先ロケーションID | FK     |
| status          | ステータス         |          |
| requested_at    | 移動依頼日時       | datetime |
| received_at     | 移動受領日時       | datetime |

### TRANSFER_LINE（在庫移動明細）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 在庫移動明細ID     | PK       |
| transfer_id     | 在庫移動ID         | FK       |
| sku_id          | SKU ID            | FK       |
| qty             | 数量               | integer  |

### INVENTORY_ADJUSTMENT（在庫調整）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 在庫調整ID         | PK       |
| location_id     | ロケーションID     | FK       |
| sku_id          | SKU ID            | FK       |
| qty_delta       | 数量変動           | integer  |
| reason_code_id  | 理由コードID       | FK       |
| approved_by     | 承認者             |          |
| adjusted_at     | 調整日時           | datetime |

### REASON_CODE（理由コード）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 理由コードID       | PK       |
| code            | コード             | UK       |
| name            | 名前               |          |
| type            | 種別               |          |
| active          | 有効フラグ         |          |
