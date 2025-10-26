%% ER: Workflow / State
%% Last updated: 2025-10-25 (Asia/Tokyo)
erDiagram
  WORKFLOW ||--|{ STATE } : "defines"
  STATE ||--o{ TRANSITION } : "has"
  WORK_ITEM ||--o{ STATE } : "in"
  WORK_ITEM ||--o{ TRANSITION_LOG } : "moved by"

  WORKFLOW {
    string id PK
    string name
    string entity
  }
  STATE {
    string id PK
    string workflow_id FK -> WORKFLOW.id
    string name
    string is_terminal
  }
  TRANSITION {
    string id PK
    string from_state_id FK -> STATE.id
    string to_state_id FK -> STATE.id
    string guard
    integer timeout_minutes
  }
  WORK_ITEM {
    string id PK
    string workflow_id FK -> WORKFLOW.id
    string entity_id
    string state_id FK -> STATE.id
  }
  TRANSITION_LOG {
    string id PK
    string work_item_id FK -> WORK_ITEM.id
    string transition_id FK -> TRANSITION.id
    string performed_by
    datetime performed_at
  }
