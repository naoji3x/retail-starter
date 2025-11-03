# Class Diagram

```mermaid
%% 規約メモ（AI向け）
%% - IDはULID(CHAR26)／時刻はUTC／削除はソフトデリート(deletedAt)
%% - 1:Nは子側がFK、ON DELETE CASCADE
%% - 値オブジェクト「金額」はDBで amount_cents + currency に展開
%% - 状態は trial|active|past_due|canceled の列挙

classDiagram
  class ユーザー {
    +ユーザーID: ユーザーID
    %% 例: ULID
    +メールアドレス: メール
    %% 例: RFC 5321/5322相当
    +国コード: 国コード
    %% 例: ISO-3166-1 alpha-2
    +作成日時: 時刻
    %% UTC
    削除日時: 時刻?
    %% null可（ソフトデリート）
  }

  class サブスクリプション {
    +サブスクリプションID: サブスクリプションID
    +状態: 状態
    %% trial|active|past_due|canceled
    +次回請求日時: 時刻
    %% UTC
    価格: 金額
    +有効化(): void
    +取消(): void
  }

  class 金額 {
    +金額: 小数
    %% 例: precision=9, scale=2（JPYは0桁丸め）
    +通貨: 通貨
    %% 例: ISO-4217 (JPY/USD等)
  }

  class 状態 {
  }
  <<enumeration>> 状態
  状態 : trial
  状態 : active
  状態 : past_due
  状態 : canceled

  %% 関連（多重度）
  ユーザー "1" --> "0..*" サブスクリプション : 所有する
```
