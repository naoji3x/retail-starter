# ER: Notifications & Jobs

```mermaid
erDiagram
  NOTIFICATION_RULE ||--o{ ALERT_EVENT : "triggers"
  SCHEDULED_JOB ||--o{ JOB_RUN : "runs"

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
    string rule_id FK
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
    string job_id FK
    datetime started_at
    datetime finished_at
    string status
    string log_url
  }
```