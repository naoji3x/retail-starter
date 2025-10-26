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