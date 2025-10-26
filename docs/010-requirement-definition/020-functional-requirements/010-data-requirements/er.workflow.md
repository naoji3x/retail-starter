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

## 属性の日本語対応（glossary参照）

注: 用語の日本語名は一般的な訳語を使用しています。

### WORKFLOW（ワークフロー）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | ワークフローID     | PK       |
| name            | 名前               |          |
| entity          | エンティティ       |          |

### STATE（状態）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 状態ID             | PK       |
| workflow_id     | ワークフローID     | FK       |
| name            | 名前               |          |
| is_terminal     | 終端フラグ         |          |

### TRANSITION（遷移）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 遷移ID             | PK       |
| from_state_id   | 元状態ID           | FK       |
| to_state_id     | 先状態ID           | FK       |
| guard           | ガード条件         |          |
| timeout_minutes | タイムアウト（分） | integer  |

### WORK_ITEM（作業項目）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 作業項目ID         | PK       |
| workflow_id     | ワークフローID     | FK       |
| entity_id       | エンティティID     |          |
| state_id        | 状態ID             | FK       |

### TRANSITION_LOG（遷移ログ）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 遷移ログID         | PK       |
| work_item_id    | 作業項目ID         | FK       |
| transition_id   | 遷移ID             | FK       |
| performed_by    | 実行者             |          |
| performed_at    | 実行日時           | datetime |