# ER: Audit & Logging

```mermaid
erDiagram
  AUDIT_LOG ||--o{ AUDIT_FIELD_CHANGE : "captures / 記録"

  AUDIT_LOG {
    string id PK
    string entity_type
    string entity_id
    string action
    string actor
    datetime at
    string ip
  }
  AUDIT_FIELD_CHANGE {
    string id PK
    string audit_log_id FK
    string field
    string before_value
    string after_value
  }
```
## 属性の日本語対応（glossary参照）

注: 用語の日本語名は可能な限り `docs/glossary/glossary.audit.yaml` に基づきます。未記載のものは一般的な訳語を使用しています。

### AUDIT_LOG（監査ログ）

| Attribute   | 日本語               | 備考     |
|-------------|----------------------|----------|
| id          | 監査ログID           | PK       |
| entity_type | 対象エンティティ種別 |          |
| entity_id   | 対象エンティティID   |          |
| action      | 操作                 |          |
| actor       | 実行者               |          |
| at          | 監査日時             | datetime |
| ip          | IPアドレス           |          |

### AUDIT_FIELD_CHANGE（監査フィールド変更）

| Attribute     | 日本語       | 備考 |
|---------------|--------------|------|
| id            | 変更記録ID   | PK   |
| audit_log_id  | 監査ログID   | FK   |
| field         | フィールド名 |      |
| before_value  | 変更前の値   |      |
| after_value   | 変更後の値   |      |
