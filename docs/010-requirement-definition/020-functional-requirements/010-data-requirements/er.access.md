# ER Diagram: Users & Access Control

```mermaid
erDiagram
  USER ||--o{ USER_ROLE : "assigned / 割り当て"
  ROLE ||--o{ USER_ROLE : "grants / 付与"
  ROLE ||--o{ ROLE_PERMISSION : "includes / 含む"
  PERMISSION ||--o{ ROLE_PERMISSION : "granted / 許可"

  USER {
    string id PK
    string email UK
    string name
    string status
    datetime last_login_at
  }

  ROLE {
    string id PK
    string name UK
    string description
  }

  PERMISSION {
    string id PK
    string code UK
    string description
  }

  USER_ROLE {
    string user_id FK
    string role_id FK
  }

  ROLE_PERMISSION {
    string role_id FK
    string permission_id FK
  }
```
## 属性の日本語対応（glossary参照）

注: 用語の日本語名は可能な限り `docs/glossary/glossary.access.yaml` に基づきます。未記載のものは一般的な訳語を使用しています。

### USER（ユーザー）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | ユーザーID         | PK       |
| email           | メールアドレス     | UK       |
| name            | 氏名               |          |
| status          | ステータス         |          |
| last_login_at   | 最終ログイン日時   | datetime |

### ROLE（ロール）

| Attribute   | 日本語   | 備考 |
|-------------|----------|------|
| id          | ロールID | PK   |
| name        | ロール名 | UK   |
| description | 説明     |      |

### PERMISSION（権限）

| Attribute   | 日本語     | 備考 |
|-------------|------------|------|
| id          | 権限ID     | PK   |
| code        | 権限コード | UK   |
| description | 説明       |      |

### USER_ROLE（ユーザー−ロール割当）

| Attribute | 日本語     | 備考 |
|-----------|------------|------|
| user_id   | ユーザーID | FK   |
| role_id   | ロールID   | FK   |

### ROLE_PERMISSION（ロール−権限割当）

| Attribute     | 日本語   | 備考 |
|---------------|----------|------|
| role_id       | ロールID | FK   |
| permission_id | 権限ID   | FK   |
