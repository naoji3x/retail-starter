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

## 属性の日本語対応（glossary参照）

注: 用語の日本語名は可能な限り `docs/glossary/glossary.notifications.yaml` に基づきます。未記載のものは一般的な訳語を使用しています。

### NOTIFICATION_RULE（通知ルール）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 通知ルールID       | PK       |
| name            | 名前               |          |
| condition       | 条件               |          |
| channel         | チャネル           |          |
| recipients      | 受信者             |          |
| active          | 有効フラグ         |          |

### ALERT_EVENT（アラートイベント）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | アラートイベントID | PK       |
| rule_id         | 通知ルールID       | FK       |
| entity_ref      | エンティティ参照   |          |
| severity        | 重大度             |          |
| occurred_at     | 発生日時           | datetime |

### SCHEDULED_JOB（スケジュールジョブ）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | スケジュールジョブID | PK      |
| name            | 名前               |          |
| cron            | Cron式             |          |
| task_ref        | タスク参照         |          |
| active          | 有効フラグ         |          |

### JOB_RUN（ジョブ実行）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | ジョブ実行ID       | PK       |
| job_id          | スケジュールジョブID | FK      |
| started_at      | 開始日時           | datetime |
| finished_at     | 終了日時           | datetime |
| status          | ステータス         |          |
| log_url         | ログURL            |          |