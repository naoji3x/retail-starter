# Glossary (Merged)

| block | key | ja_alias | description | synonyms | related | abbr | formula | source_file |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| audit_logging | Audit Log | 監査ログ | 誰が・いつ・何を・どう変えたかを記録するログ。前後値を保持する。 |  |  |  |  | glossary.audit.yaml |
| audit_logging | Traceability | トレーサビリティ | 上位要件から機能・テスト・レポートへと辿れる紐付け。 |  |  |  |  | glossary.audit.yaml |
| basic | Barcode | バーコード | EAN/UPC/Code128等で表現される機械読取コード。入出庫・販売時のスキャンに使用。 |  | SKU |  |  | glossary.basic.yaml |
| basic | COGS | 売上原価 | 販売に直接紐づく仕入原価・加工原価等の合計。粗利計算の基礎。 |  | Gross Margin |  |  | glossary.basic.yaml |
| basic | Gross Margin | 売上総利益 | 売上高から売上原価（COGS）を差し引いた利益指標。粗利改善のモニタリングに用いる。 |  | COGS |  |  | glossary.basic.yaml |
| basic | KPI | 重要業績評価指標 | 目標に対する進捗を測る指標。例：欠品率、在庫差異率、在庫回転日数など。 |  | SSOT |  |  | glossary.basic.yaml |
| basic | Lead Time | リードタイム | 発注から販売可能になるまでの経過時間。ROP計算や補充計画の重要パラメータ。 |  | Reorder Point, Safety Stock |  |  | glossary.basic.yaml |
| basic | Location | ロケーション（拠点） | 在庫を保持・移動する物理（店舗・倉庫・バックヤード）または論理的な場所。 |  | SOH |  |  | glossary.basic.yaml |
| basic | Reorder Point | 発注点（ROP） | 在庫がこの水準に達したら補充発注を開始する閾値。一般式：ROP = 平均日販×リードタイム + 安全在庫。 |  | Safety Stock, Lead Time |  |  | glossary.basic.yaml |
| basic | Safety Stock | 安全在庫 | 需要・供給の変動に備えるために保持するバッファ在庫。 |  | Reorder Point |  |  | glossary.basic.yaml |
| basic | SKU | 在庫管理単位 | 商品を一意に識別するID。棚卸・受入・販売など全ての在庫イベントの基点。 |  | Variant, Barcode |  |  | glossary.basic.yaml |
| basic | SSOT | 単一の真実の源泉 | 組織全体で信頼される唯一の正規データ源。二重管理や矛盾を回避する。 |  |  |  |  | glossary.basic.yaml |
| basic | Variant | バリアント（色／サイズなど） | 同一商品の属性違い。色・サイズ・素材などの組み合わせでSKUが分かれる。 |  | SKU |  |  | glossary.basic.yaml |
| configuration_parameters | Feature Flag | フィーチャーフラグ | 機能のON/OFFを運用で切り替える仕組み。段階的リリースやロールバックに利用。 |  |  |  |  | glossary.config.yaml |
| configuration_parameters | Parameter | パラメータ | 環境やテナントにより調整可能な設定項目。 |  |  |  |  | glossary.config.yaml |
| configuration_parameters | Threshold | しきい値 | アラートや承認の発火条件となる数値境界。 |  |  |  |  | glossary.config.yaml |
| error_exception_handling | Fallback | フォールバック | 失敗時に代替手段を用いて限定的に機能を提供すること。 |  |  |  |  | glossary.error.yaml |
| error_exception_handling | Queue | キュー | 処理を一時保存し、後で再実行する仕組み。オフライン時の再同期に用いる。 |  |  |  |  | glossary.error.yaml |
| error_exception_handling | Retry | リトライ | 一時的失敗時に同処理を再試行すること。回数・間隔・バックオフを制御。 |  |  |  |  | glossary.error.yaml |
| integration_io | API | API（アプリケーションプログラミングインターフェース） | 外部連携のためのソフトウェアインターフェース。MVP段階では将来拡張対象。 |  |  |  |  | glossary.integration.yaml |
| integration_io | EDI | EDI（電子データ交換） | 取引先との標準化データ交換。MVPでは対象外とする場合が多い。 |  |  |  |  | glossary.integration.yaml |
| integration_io | Export | エクスポート | システム内データを外部へ出力する処理。MVPでは在庫一覧や発注提案をCSV出力。 |  |  |  |  | glossary.integration.yaml |
| integration_io | Import | インポート | 外部ファイルやシステムからデータを取り込む処理。MVPではCSVが主。 |  |  |  |  | glossary.integration.yaml |
| inventory_operations | Allocation | 在庫引当 | 注文・販売・予約に対して在庫を確保（予約）すること。確定後はSOHから控除される。 |  | SOH, Backorder |  |  | glossary.inventory.yaml |
| inventory_operations | Backorder | バックオーダー | 在庫不足でも受注を受け付け、入荷後に出荷する状態。欠品管理と顧客通知が重要。 |  | Allocation, Stockout |  |  | glossary.inventory.yaml |
| inventory_operations | Cycle Count | サイクルカウント（循環棚卸） | 全品棚卸の代替として、定期的に一部のSKUを計数し差異を是正する手法。 |  | Stocktake, Variance |  |  | glossary.inventory.yaml |
| inventory_operations | Inventory Adjustment | 在庫調整 | 破損・ロス・数え間違い等の理由で在庫数量を手動修正する行為。理由コードの付与が必須。 |  | Reason Code, Variance |  |  | glossary.inventory.yaml |
| inventory_operations | Non-Resellable | 再販不可 | 破損・期限切れ等で販売不適の在庫区分。廃棄・返送などの処理が必要。 |  | Resellable |  |  | glossary.inventory.yaml |
| inventory_operations | Overstock | 過剰在庫 | 最適水準を超える在庫。保管費用・陳腐化リスクを増大させる。 |  | Safety Stock |  |  | glossary.inventory.yaml |
| inventory_operations | Reason Code | 理由コード | 在庫調整・返品・値引などの理由を標準化して分類するコード体系。 |  | Inventory Adjustment, Return |  |  | glossary.inventory.yaml |
| inventory_operations | Resellable | 再販可 | 状態が良く販売可能な在庫区分。返品受入後の判定で使用。 |  | Non-Resellable |  |  | glossary.inventory.yaml |
| inventory_operations | Shrinkage | 減耗（シュリンケージ） | 盗難・破損・事務ミス等による在庫の目減り。 |  | Variance |  |  | glossary.inventory.yaml |
| inventory_operations | SOH | 在庫数量（Stock on Hand） | 特定ロケーションにおける現在の実在庫数量。販売・引当・調整のたびに更新。 |  | Allocation, Stockout |  |  | glossary.inventory.yaml |
| inventory_operations | Stockout | 欠品 | 需要に対して在庫が不足して販売できない状態。販売機会損失の主要因。 |  | SOH, Safety Stock |  |  | glossary.inventory.yaml |
| inventory_operations | Stocktake | 棚卸（実地棚卸） | 広い範囲のSKUを一括で計数・照合する活動。決算・期末などに実施。 |  | Cycle Count |  |  | glossary.inventory.yaml |
| inventory_operations | Variance | 在庫差異 | システム上の数量と実地計数の差。原因分析と承認プロセスが必要。 |  | Inventory Adjustment, Cycle Count |  |  | glossary.inventory.yaml |
| localization_internationalization | Locale | ロケール | 言語・地域設定（言語、通貨、日付・数値の表記ルールを含む）。 |  |  |  |  | glossary.localization.yaml |
| localization_internationalization | Rounding | 丸め | 税計算・合計時の端数処理ルール。 |  |  |  |  | glossary.localization.yaml |
| localization_internationalization | Tax Display | 税表示 | 内税／外税、税率表示、インボイス記載方式などの表示ルール。 |  |  |  |  | glossary.localization.yaml |
| notifications_jobs | Alert | アラート | 特定条件（欠品・下限到達など）で送る通知。 |  |  |  |  | glossary.notifications.yaml |
| notifications_jobs | Escalation | エスカレーション | 対応遅延や重大度に応じて通知先・手段を引き上げること。 |  |  |  |  | glossary.notifications.yaml |
| notifications_jobs | Scheduled Job | スケジュールジョブ | 所定の時間や間隔で実行されるバッチ処理。例：日次売上サマリ出力。 |  |  |  |  | glossary.notifications.yaml |
| pricing_promotion | Coupon | クーポン | 割引コードまたは媒体。適用条件・併用可否・優先度はルールで管理。 |  | Promotion |  |  | glossary.pricing.yaml |
| pricing_promotion | List Price | 標準売価 | 通常販売時の基準価格。MVPでは店舗横断で単一価格を採用する。 |  | Markdown, Promotion, Tax Class |  |  | glossary.pricing.yaml |
| pricing_promotion | Markdown | 値引き（マークダウン） | 販売時に手動で価格を下げる操作。上限・承認ルールはビジネスルールで定義。 |  | Business Rules |  |  | glossary.pricing.yaml |
| pricing_promotion | Promotion | プロモーション | 割引・クーポン・セット割などの販促施策。MVPでは複雑施策は対象外とする。 |  | Coupon |  |  | glossary.pricing.yaml |
| pricing_promotion | Tax Class | 税区分 | 商品・取引に適用する税率や軽減税率の区分。 |  |  |  |  | glossary.pricing.yaml |
| reporting_analytics | Inventory Report | 在庫レポート（現在庫一覧） | ロケーション別の在庫一覧を出力する定型レポート。SOH、在庫価額、更新日時を含む。 |  |  |  |  | glossary.reporting.yaml |
| reporting_analytics | KPI Dashboard | KPIダッシュボード | 欠品率、在庫差異率、在庫回転日数等の主要指標を可視化する画面。 |  |  |  |  | glossary.reporting.yaml |
| reporting_analytics | Loss and Damage Report | ロス／破損レポート | 理由コード別の在庫減耗を集計するレポート。 |  |  |  |  | glossary.reporting.yaml |
| reporting_analytics | Movement History | 在庫移動履歴 | 入庫・出庫・移動・調整・返品など在庫イベントの時系列一覧。 |  |  |  |  | glossary.reporting.yaml |
| reporting_analytics | Receiving Variance | 受入差異 | 予定数量と受入実績数量の差。原因分析の対象。 |  |  |  |  | glossary.reporting.yaml |
| sales | Markdown | 値引き | 販売価格を手動で減額すること。上限や承認ルールはビジネスルールで定義。 |  | Business Rules |  |  | glossary.sales.yaml |
| sales | Promotion | プロモーション | 割引やクーポン、セット割などの販売促進施策。MVPでは複雑施策は対象外とする場合が多い。 |  |  |  |  | glossary.sales.yaml |
| sales | Receipt | レシート／領収書 | 取引の証憑。店舗情報・日時・品目・税額・返品ポリシー等の法定記載を含む。 |  |  |  |  | glossary.sales.yaml |
| sales | Refund | 返金 | 返品に伴い代金を返すこと。原則として支払方法と同一手段で処理。 |  | Return |  |  | glossary.sales.yaml |
| sales | Return | 返品 | 購入済み商品の返却。再販可否の判定に応じて在庫を戻入または廃棄区分に計上。 |  | Resellable, Non-Resellable, Refund |  |  | glossary.sales.yaml |
| sales | Sale | 販売（売上） | 顧客との取引により商品が引き渡され対価が発生するイベント。POSで登録され、在庫に反映。 |  | Allocation, Return, Receipt |  |  | glossary.sales.yaml |
| sales | Tax Class | 税区分 | 商品・取引に適用する税率や軽減税率の区分。レシート表示・会計連携に影響。 |  |  |  |  | glossary.sales.yaml |
| users_access_control | Permission | 権限 | 機能単位の操作可否。例：調整登録、値引承認、返品処理。 |  | Role |  |  | glossary.access.yaml |
| users_access_control | RBAC | ロールベースアクセス制御 | ロールに権限を付与し、ユーザーにロールを割り当てて操作可否を制御する方式。 |  |  |  |  | glossary.access.yaml |
| users_access_control | Role | ロール | 権限のまとまり。例：スタッフ、在庫管理者、承認者、管理者。 |  | Permission, RBAC |  |  | glossary.access.yaml |
