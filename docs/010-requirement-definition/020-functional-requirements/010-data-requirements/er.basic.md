# ER: Basic (core master)
```mermaid
erDiagram
PRODUCT ||--o{ SKU : "has / を持つ"
SKU ||--o{ BARCODE : "has / を持つ"
SKU ||--o{ TAXCLASS : "applies / 適用される"
LOCATION ||--o{ INVENTORY_BALANCE : "holds / 保持する"
  PRODUCT {
    string id PK
    string name
    string category
    string brand
    string status
    datetime created_at
    datetime updated_at
  }

  SKU {
    string id PK
    string product_id FK
  string code UK
    string variant_color
    string variant_size
    decimal standard_price
    decimal cost
    string tax_class_id FK
    string status
    datetime created_at
    datetime updated_at
  }

  BARCODE {
    string id PK
    string sku_id FK
    string symbology
  string value UK
  }

  TAXCLASS {
    string id PK
    string name
    decimal rate
    string regime
  }

  LOCATION {
    string id PK
    string name
    string type
    string timezone
    string status
  }

  INVENTORY_BALANCE {
    string id PK
    string sku_id FK
    string location_id FK
    integer on_hand
    integer reserved
    integer non_sellable
    datetime as_of
  }
```

## 属性の日本語対応（glossary参照）

注: 用語の日本語名は可能な限り `docs/glossary/glossary.basic.yaml` に基づきます。未記載のものは一般的な訳語を使用しています。

### PRODUCT（商品）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 商品ID             | PK       |
| name            | 商品名             |          |
| category        | カテゴリ           |          |
| brand           | ブランド           |          |
| status          | ステータス         |          |
| created_at      | 作成日時           | datetime |
| updated_at      | 更新日時           | datetime |

### SKU（在庫管理単位）

| Attribute       | 日本語                     | 備考     |
|-----------------|----------------------------|----------|
| id              | SKU ID                    | PK       |
| product_id      | 商品ID                    | FK       |
| code            | SKUコード                 | UK       |
| variant_color   | バリアント（色）          |          |
| variant_size    | バリアント（サイズ）      |          |
| standard_price  | 標準価格                  | decimal  |
| cost            | 原価                      | decimal  |
| tax_class_id    | 税区分ID                  | FK       |
| status          | ステータス                |          |
| created_at      | 作成日時                  | datetime |
| updated_at      | 更新日時                  | datetime |

### BARCODE（バーコード）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | バーコードID       | PK       |
| sku_id          | SKU ID            | FK       |
| symbology       | シンボロジー       |          |
| value           | バーコード値       | UK       |

### TAXCLASS（税区分）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 税区分ID           | PK       |
| name            | 税区分名           |          |
| rate            | 税率               | decimal  |
| regime          | 税制               |          |

### LOCATION（ロケーション）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | ロケーションID     | PK       |
| name            | ロケーション名     |          |
| type            | 種別               |          |
| timezone        | タイムゾーン       |          |
| status          | ステータス         |          |

### INVENTORY_BALANCE（在庫残高）

| Attribute       | 日本語             | 備考     |
|-----------------|--------------------|----------|
| id              | 在庫残高ID         | PK       |
| sku_id          | SKU ID            | FK       |
| location_id     | ロケーションID     | FK       |
| on_hand         | 在庫数             | integer  |
| reserved        | 予約済み数         | integer  |
| non_sellable    | 販売不可数         | integer  |
| as_of           | 基準日時           | datetime |

