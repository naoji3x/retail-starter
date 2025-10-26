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
