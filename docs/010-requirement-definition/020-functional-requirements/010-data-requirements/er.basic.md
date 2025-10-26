# ER: Basic (core master)
```mermaid
erDiagram
PRODUCT ||--o{ SKU : "has / を持つ"
SKU ||--o{ BARCODE : "has / を持つ"
SKU ||--o{ TAXCLASS : "applies / 適用される"
LOCATION ||--o{ INVENTORY_BALANCE : "holds / 保持する"
  PRODUCT {
    string id PK
    string name
    string category
    string brand
    string status
    datetime created_at
    datetime updated_at
  }

  SKU {
    string id PK
    string product_id FK
  string code UK
    string variant_color
    string variant_size
    decimal standard_price
    decimal cost
    string tax_class_id FK
    string status
    datetime created_at
    datetime updated_at
  }

  BARCODE {
    string id PK
    string sku_id FK
    string symbology
  string value UK
  }

  TAXCLASS {
    string id PK
    string name
    decimal rate
    string regime
  }

  LOCATION {
    string id PK
    string name
    string type
    string timezone
    string status
  }

  INVENTORY_BALANCE {
    string id PK
    string sku_id FK
    string location_id FK
    integer on_hand
    integer reserved
    integer non_sellable
    datetime as_of
  }
```

