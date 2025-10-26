%% ER: Reporting & Analytics (logical)
%% Last updated: 2025-10-25 (Asia/Tokyo)
erDiagram
  REPORT_DEFINITION ||--o{ REPORT_SCHEDULE } : "scheduled"
  REPORT_RUN ||--|{ REPORT_OUTPUT } : "produces"
  REPORT_DEFINITION ||--o{ REPORT_RUN } : "executes"

  REPORT_DEFINITION {
    string id PK
    string name
    string query_ref
    string description
    string owner
  }
  REPORT_SCHEDULE {
    string id PK
    string report_definition_id FK -> REPORT_DEFINITION.id
    string cron
    string channel
    string recipients
    string active
  }
  REPORT_RUN {
    string id PK
    string report_definition_id FK -> REPORT_DEFINITION.id
    datetime started_at
    datetime finished_at
    string status
  }
  REPORT_OUTPUT {
    string id PK
    string report_run_id FK -> REPORT_RUN.id
    string format
    string url
    integer size_bytes
  }
