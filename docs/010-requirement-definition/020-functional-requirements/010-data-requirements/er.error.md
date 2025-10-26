# ER: Error & Exception Handling
```mermaid
erDiagram
  ERROR_EVENT ||--o{ RETRY_ATTEMPT : "retries"
  ERROR_EVENT ||--o{ FALLBACK_ACTION : "fallback"

  ERROR_EVENT {
    string id PK
    string source
    string code
    string message
    string entity_ref
    datetime occurred_at
    string severity
  }
  RETRY_ATTEMPT {
    string id PK
    string error_event_id FK
    integer attempt_no
    datetime attempted_at
    string result
  }
  FALLBACK_ACTION {
    string id PK
    string error_event_id FK
    string action
    datetime executed_at
  }
```