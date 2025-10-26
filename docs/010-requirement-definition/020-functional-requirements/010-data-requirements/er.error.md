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

## 属性の日本語対応（glossary参照）

注: 用語の日本語名は可能な限り `docs/glossary/glossary.error.yaml` に基づきます。未記載のものは一般的な訳語を使用しています。

### ERROR_EVENT（エラーイベント）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | エラーイベントID   | PK       |
| source          | 発生元             |          |
| code            | エラーコード       |          |
| message         | メッセージ         |          |
| entity_ref      | エンティティ参照   |          |
| occurred_at     | 発生日時           | datetime |
| severity        | 重大度             |          |

### RETRY_ATTEMPT（リトライ試行）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | リトライ試行ID     | PK       |
| error_event_id  | エラーイベントID   | FK       |
| attempt_no      | 試行回数           | integer  |
| attempted_at    | 試行日時           | datetime |
| result          | 結果               |          |

### FALLBACK_ACTION（フォールバックアクション）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | フォールバックアクションID | PK       |
| error_event_id  | エラーイベントID   | FK       |
| action          | アクション         |          |
| executed_at     | 実行日時           | datetime |