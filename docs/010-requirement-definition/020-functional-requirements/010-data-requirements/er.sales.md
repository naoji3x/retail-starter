%% ER: Sales
%% Last updated: 2025-10-25 (Asia/Tokyo)
erDiagram
  SALE ||--|{ SALE_LINE } : "has"
  SALE ||--o{ PAYMENT } : "paid by"
  SALE ||--o{ RETURN } : "may create"
  RETURN ||--|{ RETURN_LINE } : "has"
  SKU ||--o{ SALE_LINE } : "sold"
  SKU ||--o{ RETURN_LINE } : "returned"

  SALE {
    string id PK
    string location_id FK -> LOCATION.id
    string customer_id
    datetime sold_at
    decimal total_gross
    decimal total_tax
    decimal total_net
    string status
  }
  SALE_LINE {
    string id PK
    string sale_id FK -> SALE.id
    string sku_id FK -> SKU.id
    integer qty
    decimal unit_price
    decimal discount
    decimal tax_amount
  }
  PAYMENT {
    string id PK
    string sale_id FK -> SALE.id
    string method
    decimal amount
    string txn_ref
    string status
  }
  RETURN {
    string id PK
    string sale_id FK -> SALE.id
    string location_id FK -> LOCATION.id
    string reason_code_id FK -> REASON_CODE.id
    datetime returned_at
    string status
  }
  RETURN_LINE {
    string id PK
    string return_id FK -> RETURN.id
    string sale_line_id FK -> SALE_LINE.id
    string sku_id FK -> SKU.id
    integer qty
    string resellable
    decimal refund_amount
  }
