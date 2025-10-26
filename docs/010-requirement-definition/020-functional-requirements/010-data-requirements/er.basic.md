%% ER: Basic (core master)
%% Last updated: 2025-10-25 (Asia/Tokyo)
erDiagram
  PRODUCT ||--o{ SKU } : "has"
  SKU ||--o{ BARCODE } : "has"
  SKU ||--o{ TAXCLASS } : "applies"
  LOCATION ||--o{ INVENTORY_BALANCE } : "holds"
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
    string product_id FK -> PRODUCT.id
    string code UNIQUE
    string variant_color
    string variant_size
    decimal standard_price
    decimal cost
    string tax_class_id FK -> TAXCLASS.id
    string status
    datetime created_at
    datetime updated_at
  }
  BARCODE {
    string id PK
    string sku_id FK -> SKU.id
    string symbology
    string value UNIQUE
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
    string sku_id FK -> SKU.id
    string location_id FK -> LOCATION.id
    integer on_hand
    integer reserved
    integer non_sellable
    datetime as_of
  }
