# ER: Reporting & Analytics (logical)

```mermaid
erDiagram
  REPORT_DEFINITION ||--o{ REPORT_SCHEDULE : "scheduled"
  REPORT_RUN ||--|{ REPORT_OUTPUT : "produces"
  REPORT_DEFINITION ||--o{ REPORT_RUN : "executes"

  REPORT_DEFINITION {
    string id PK
    string name
    string query_ref
    string description
    string owner
  }
  REPORT_SCHEDULE {
    string id PK
    string report_definition_id FK
    string cron
    string channel
    string recipients
    string active
  }
  REPORT_RUN {
    string id PK
    string report_definition_id FK
    datetime started_at
    datetime finished_at
    string status
  }
  REPORT_OUTPUT {
    string id PK
    string report_run_id FK
    string format
    string url
    integer size_bytes
  }
```

## 属性の日本語対応（glossary参照）

注: 用語の日本語名は可能な限り `docs/glossary/glossary.reporting.yaml` に基づきます。未記載のものは一般的な訳語を使用しています。

### REPORT_DEFINITION（レポート定義）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | レポート定義ID     | PK       |
| name            | 名前               |          |
| query_ref       | クエリ参照         |          |
| description     | 説明               |          |
| owner           | 所有者             |          |

### REPORT_SCHEDULE（レポートスケジュール）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | レポートスケジュールID | PK      |
| report_definition_id | レポート定義ID | FK       |
| cron            | Cron式             |          |
| channel         | チャネル           |          |
| recipients      | 受信者             |          |
| active          | 有効フラグ         |          |

### REPORT_RUN（レポート実行）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | レポート実行ID     | PK       |
| report_definition_id | レポート定義ID | FK       |
| started_at      | 開始日時           | datetime |
| finished_at     | 終了日時           | datetime |
| status          | ステータス         |          |

### REPORT_OUTPUT（レポート出力）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | レポート出力ID     | PK       |
| report_run_id   | レポート実行ID     | FK       |
| format          | フォーマット       |          |
| url             | URL                |          |
| size_bytes      | サイズ（バイト）   | integer  |