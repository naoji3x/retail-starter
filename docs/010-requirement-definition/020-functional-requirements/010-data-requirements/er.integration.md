%% ER: Integration & I/O
%% Last updated: 2025-10-25 (Asia/Tokyo)
erDiagram
  IMPORT_JOB ||--|{ IMPORT_FILE } : "uses"
  EXPORT_JOB ||--|{ EXPORT_FILE } : "generates"
  API_CLIENT ||--o{ API_TOKEN } : "auth"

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
    string import_job_id FK -> IMPORT_JOB.id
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
    string export_job_id FK -> EXPORT_JOB.id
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
    string api_client_id FK -> API_CLIENT.id
    datetime issued_at
    datetime expires_at
    string revoked
  }
