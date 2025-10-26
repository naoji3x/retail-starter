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