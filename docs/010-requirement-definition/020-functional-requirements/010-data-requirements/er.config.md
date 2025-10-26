%% ER: Configuration & Parameters
%% Last updated: 2025-10-25 (Asia/Tokyo)
erDiagram
  CONFIG_SCOPE ||--o{ CONFIG_PARAM } : "has"

  CONFIG_SCOPE {
    string id PK
    string kind
    string ref_id
  }
  CONFIG_PARAM {
    string id PK
    string scope_id FK -> CONFIG_SCOPE.id
    string key
    string value
    string type
    datetime updated_at
    string updated_by
  }
