# DFD（データフローダイアグラム）

## 最小例（レベル0：コンテキスト図）

```mermaid
flowchart LR
  外部[[顧客]]:::external
  システム((注文管理システム)):::process
  DB[(注文データストア)]:::datastore

  外部 -- 注文情報 --> システム
  システム -- 受領通知 --> 外部
  システム -- 登録/更新 --> DB
  DB -- 照会結果 --> システム

  classDef external fill:#fff,stroke:#333,stroke-width:2px;
  classDef process fill:#E3F2FD,stroke:#1E88E5,stroke-width:2px;
  classDef datastore fill:#FFF3E0,stroke:#FB8C00,stroke-width:2px;
```

## 詳細例（レベル1：プロセス分解＋境界）
```mermaid
flowchart TB
  subgraph 利用者領域
    U[[顧客]]:::external
  end

  subgraph システム領域
    P1((注文入力)):::process
    P2((与信判定)):::process
    P3((在庫引当)):::process
    DS[(注文・在庫ストア)]:::datastore
  end

  U -- 注文入力 --> P1
  P1 -- 注文データ --> P2
  P2 -- 判定結果 --> P3
  P3 -- 書き込み --> DS
  DS -- 引当状況 --> P1
  P1 -- 受付結果 --> U

  %% 見た目
  classDef external fill:#fff,stroke:#333,stroke-width:2px;
  classDef process fill:#E3F2FD,stroke:#1E88E5,stroke-width:2px;
  classDef datastore fill:#FFF3E0,stroke:#FB8C00,stroke-width:2px;
  %% 矢印を少し強調（任意）
  linkStyle default stroke:#555,stroke-width:1.5px;
```

