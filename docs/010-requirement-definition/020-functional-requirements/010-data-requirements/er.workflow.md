# ER: Workflow / State
```mermaid
erDiagram
  WORKFLOW ||--|{ STATE : "defines"
  STATE ||--o{ TRANSITION : "has"
  WORK_ITEM ||--o{ STATE : "in"
  WORK_ITEM ||--o{ TRANSITION_LOG : "moved by"

  WORKFLOW {
    string id PK
    string name
    string entity
  }
  STATE {
    string id PK
    string workflow_id FK
    string name
    string is_terminal
  }
  TRANSITION {
    string id PK
    string from_state_id FK
    string to_state_id FK
    string guard
    integer timeout_minutes
  }
  WORK_ITEM {
    string id PK
    string workflow_id FK
    string entity_id
    string state_id FK
  }
  TRANSITION_LOG {
    string id PK
    string work_item_id FK
    string transition_id FK
    string performed_by
    datetime performed_at
  }
```