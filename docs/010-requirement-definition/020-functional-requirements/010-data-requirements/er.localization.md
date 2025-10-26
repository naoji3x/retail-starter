%% ER: Localization / Internationalization
%% Last updated: 2025-10-25 (Asia/Tokyo)
erDiagram
  LOCALE ||--o{ CURRENCY } : "uses"
  TAX_RULE ||--o{ TAXCLASS } : "assigns"

  LOCALE {
    string code PK
    string name
    string date_format
    string number_format
    string timezone
  }
  CURRENCY {
    string code PK
    integer minor_unit
    string symbol
  }
  TAX_RULE {
    string id PK
    string country
    string region
    decimal rate
    string reduced
    datetime valid_from
    datetime valid_to
  }
