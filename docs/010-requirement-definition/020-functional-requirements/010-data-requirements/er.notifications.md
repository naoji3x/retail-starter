%% ER: Notifications & Jobs
%% Last updated: 2025-10-25 (Asia/Tokyo)
erDiagram
  NOTIFICATION_RULE ||--o{ ALERT_EVENT } : "triggers"
  SCHEDULED_JOB ||--o{ JOB_RUN } : "runs"

  NOTIFICATION_RULE {
    string id PK
    string name
    string condition
    string channel
    string recipients
    string active
  }
  ALERT_EVENT {
    string id PK
    string rule_id FK -> NOTIFICATION_RULE.id
    string entity_ref
    string severity
    datetime occurred_at
  }
  SCHEDULED_JOB {
    string id PK
    string name
    string cron
    string task_ref
    string active
  }
  JOB_RUN {
    string id PK
    string job_id FK -> SCHEDULED_JOB.id
    datetime started_at
    datetime finished_at
    string status
    string log_url
  }
