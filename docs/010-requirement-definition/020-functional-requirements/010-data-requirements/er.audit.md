%% ER: Audit & Logging
%% Last updated: 2025-10-25 (Asia/Tokyo)
erDiagram
  AUDIT_LOG ||--o{ AUDIT_FIELD_CHANGE } : "captures"

  AUDIT_LOG {
    string id PK
    string entity_type
    string entity_id
    string action
    string actor
    datetime at
    string ip
  }
  AUDIT_FIELD_CHANGE {
    string id PK
    string audit_log_id FK -> AUDIT_LOG.id
    string field
    string before_value
    string after_value
  }
