# ER: Integration & I/O
```mermaid
erDiagram
  IMPORT_JOB ||--|{ IMPORT_FILE : "uses"
  EXPORT_JOB ||--|{ EXPORT_FILE : "generates"
  API_CLIENT ||--o{ API_TOKEN : "auth"

  IMPORT_JOB {
    string id PK
    string kind
    string status
    datetime started_at
    datetime finished_at
    string error_message
  }
  IMPORT_FILE {
    string id PK
    string import_job_id FK
    string filename
    integer row_count
    integer error_count
  }
  EXPORT_JOB {
    string id PK
    string kind
    datetime executed_at
    string status
  }
  EXPORT_FILE {
    string id PK
    string export_job_id FK
    string filename
    string format
    integer size_bytes
  }
  API_CLIENT {
    string id PK
    string name
    string scopes
  }
  API_TOKEN {
    string id PK
    string api_client_id FK
    datetime issued_at
    datetime expires_at
    string revoked
  }
```

## 属性の日本語対応（glossary参照）

注: 用語の日本語名は可能な限り `docs/glossary/glossary.integration.yaml` に基づきます。未記載のものは一般的な訳語を使用しています。

### IMPORT_JOB（インポートジョブ）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | インポートジョブID | PK       |
| kind            | 種別               |          |
| status          | ステータス         |          |
| started_at      | 開始日時           | datetime |
| finished_at     | 終了日時           | datetime |
| error_message   | エラーメッセージ   |          |

### IMPORT_FILE（インポートファイル）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | インポートファイルID | PK       |
| import_job_id   | インポートジョブID | FK       |
| filename        | ファイル名         |          |
| row_count       | 行数               | integer  |
| error_count     | エラー数           | integer  |

### EXPORT_JOB（エクスポートジョブ）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | エクスポートジョブID | PK       |
| kind            | 種別               |          |
| executed_at     | 実行日時           | datetime |
| status          | ステータス         |          |

### EXPORT_FILE（エクスポートファイル）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | エクスポートファイルID | PK       |
| export_job_id   | エクスポートジョブID | FK       |
| filename        | ファイル名         |          |
| format          | フォーマット       |          |
| size_bytes      | サイズ（バイト）   | integer  |

### API_CLIENT（APIクライアント）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | APIクライアントID  | PK       |
| name            | 名前               |          |
| scopes          | スコープ           |          |

### API_TOKEN（APIトークン）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | APIトークンID      | PK       |
| api_client_id   | APIクライアントID  | FK       |
| issued_at       | 発行日時           | datetime |
| expires_at      | 有効期限           | datetime |
| revoked         | 取り消し           |          |