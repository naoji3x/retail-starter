
%% ER: Inventory Operations
%% Last updated: 2025-10-25 (Asia/Tokyo)
erDiagram
  SKU ||--o{ INVENTORY_LEDGER } : "posts"
  LOCATION ||--o{ INVENTORY_LEDGER } : "posts"
  REASON_CODE ||--o{ INVENTORY_ADJUSTMENT } : "classifies"
  TRANSFER ||--|{ TRANSFER_LINE } : "contains"
  RECEIPT ||--|{ RECEIPT_LINE } : "contains"

  INVENTORY_LEDGER {
    string id PK
    string sku_id FK -> SKU.id
    string location_id FK -> LOCATION.id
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
    string location_id FK -> LOCATION.id
    string status
    datetime received_at
    string received_by
  }
  RECEIPT_LINE {
    string id PK
    string receipt_id FK -> RECEIPT.id
    string sku_id FK -> SKU.id
    integer qty_expected
    integer qty_received
    string variance_reason_id FK -> REASON_CODE.id
  }

  TRANSFER {
    string id PK
    string from_location_id FK -> LOCATION.id
    string to_location_id FK -> LOCATION.id
    string status
    datetime requested_at
    datetime received_at
  }
  TRANSFER_LINE {
    string id PK
    string transfer_id FK -> TRANSFER.id
    string sku_id FK -> SKU.id
    integer qty
  }

  INVENTORY_ADJUSTMENT {
    string id PK
    string location_id FK -> LOCATION.id
    string sku_id FK -> SKU.id
    integer qty_delta
    string reason_code_id FK -> REASON_CODE.id
    string approved_by
    datetime adjusted_at
  }

  REASON_CODE {
    string id PK
    string code UNIQUE
    string name
    string type
    string active
  }
