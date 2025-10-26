# ER: Configuration & Parameters

```mermaid
erDiagram
  CONFIG_SCOPE ||--o{ CONFIG_PARAM : "has"

  CONFIG_SCOPE {
    string id PK
    string kind
    string ref_id
  }
  CONFIG_PARAM {
    string id PK
    string scope_id FK
    string key
    string value
    string type
    datetime updated_at
    string updated_by
  }
```
