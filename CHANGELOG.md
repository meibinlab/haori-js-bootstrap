# 変更履歴

このファイルには、このプロジェクトの重要な変更を記録します。

## 0.5.94 - 2026-12-31

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.77.3` から `0.77.4` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.77.4 は、開発モードの警告の修正だけの版です。応答の遅い `data-fetch` の子孫が `data-bind` で宣言したキーに、「一度も供給されなかった」警告が出ないようにしています。このパッケージの本体（`src`）とデモは変わりません。
- 単体テストと E2E が、公開されたコア 0.77.4 を読んだ状態で通りました。

## 0.5.93 - 2026-12-29

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.77.2` から `0.77.3` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.77.3 は、0.77.2 の回帰を直す版です。`data-fetch` を置いた要素の子孫が自分の走査の前に描画されなくなり、`data-each-rendered-change` を併記した `<select>` が `data-attr-value` の値を選ばない不具合と、`_fetch.error` を読む子孫の `data-if` が取得の失敗で `data-load-*` を実行しない不具合を直しています。このパッケージの本体（`src`）とデモは変わりません。
- E2E の Chrome を、Windows ではテストごとに使い捨てのプロファイルで起動するようにしました（`playwright/fixtures.ts`）。新しいプロファイルで起動するたびに Windows のログオン失敗が数えられ、アカウントがロックされることがあったためです。
- 単体テストと E2E が、公開されたコア 0.77.3 を読んだ状態で通りました。

## 0.5.92 - 2026-12-28

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.77.1` から `0.77.2` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.77.2 は、不具合の修正だけの版です。`<form>` に `name="nodeType"` の欄があると画面が描かれない不具合、同じ要素に書いた `data-if` と `data-attr-disabled` で表示へ戻すと `disabled` が外れる不具合、`data-fetch` の応答を反映した後に、まだ走査していない子孫へ未解決参照の警告が出る不具合を直しています。このパッケージの本体（`src`）とデモは変わりません。
- 単体テストと E2E が、公開されたコア 0.77.2 を読んだ状態で通りました。

## 0.5.91 - 2026-12-26

### Fixed

- 開いているモーダルに `aria-hidden="true"` が残り、見えているのに支援技術から見えなくなる不具合を直しました（`src/modal.ts`）。
  - 表示中や表示アニメーション中のモーダルに `data-{event}-open` / `Haori.openDialog()` がもう一度届いたとき（一覧の「編集」を続けて押したときなど）に起きていました。
  - 閉じる操作を画面のスクリプトが `hide.bs.modal` で取り消したときと、表示アニメーション中に閉じる操作が届いてから閉じ始めるまでの間にも起きていました。
  - 開く・閉じる前に `aria-hidden` を付ける処理をなくしました。付け外しは Bootstrap が行います。

### Changed

- README / README.ja に「モーダルの `aria-hidden`」の節を足しました。
- デモ・README・E2E が参照するコア Haori.js を `0.77.0` から `0.77.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.77.1 では、`data-import` で後から届いた入力欄にもフォームの値が入り、保存した値が消えなくなりました。

## 0.5.90 - 2026-12-22

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.76.1` から `0.77.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.77.0 では、行と選択を 1 回の更新で入れても、行の中のチェックボックスなどに選択が入ります。また、`data-form-list` を付けたチェックボックスだけに当たるエラーは、行の数だけ並ばず 1 か所に出ます。このパッケージの本体（`src`）とデモは変わりません。
- 単体テストと E2E が、公開されたコア 0.77.0 を読んだ状態で通りました。

## 0.5.89 - 2026-12-22

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.76.0` から `0.76.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.76.1 は、不具合の修正だけの版です。フォームの欄へ入力した後、同じ名前のキーを祖先が変えると、同じフォームのほかの欄の編集まで元の値へ戻る不具合を直しています。このパッケージの本体（`src`）とデモは変わりません。
- 単体テストと E2E が、公開されたコア 0.76.1 を読んだ状態で通りました。

## 0.5.88 - 2026-12-21

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.75.1` から `0.76.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.76.0 は、郵便番号から住所を補完する組み込みの連携 `data-enhance="postal-jp"` を足した版です。既存の機能は変わらず、このパッケージの本体（`src`）とデモは変わりません。
- 単体テストと E2E が、公開されたコア 0.76.0 を読んだ状態で通りました。

## 0.5.87 - 2026-12-18

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.75.0` から `0.75.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.75.1 は、不具合の修正だけの版です。1 つは、`data-if` で隠した分岐の中の入力欄が、初期化などで `disabled` を失う不具合です。もう 1 つは、外部のスクリプトが付け直した要素の属性を古い値へ書き戻す不具合です。後者で、Bootstrap のモーダルを開き直したときに、背景（`.modal-backdrop`）が暗くなるようになります。このパッケージの本体（`src`）とデモは変わりません。
- 単体テストと E2E が、公開されたコア 0.75.1 を読んだ状態で通りました。

## 0.5.86 - 2026-12-15

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.74.0` から `0.75.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.75.0 は、失敗の文言を自動表示したかを示す `_fetch.messageShown` を足した版です。自動表示の仕組みは変わらず、このパッケージの本体（`src`）とデモは変わりません。
- 単体テストと E2E が、公開されたコア 0.75.0 を読んだ状態で通りました。

## 0.5.85 - 2026-12-06

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.73.0` から `0.74.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.74.0 は、`data-message-key` / `data-message-key-prefix` の宣言を送るフォームの外からも探す `data-{event}-message-scope` を足し、ほかの文字と混ぜた `{{{ }}}` を HTML ではなく文字として描くように直した版です。宣言した要素への表示と消去は 0.5.83 の仕組みがそのまま働き、このパッケージの本体（`src`）とデモは変わりません。
- E2E に、`data-click-message-scope` の範囲の中にある送るフォームの外の行へ `invalid-feedback` が出ることと、次のエラー応答で行の表示が消え、範囲の中のほかのフォームの表示は残ることの確認を足しました。
- 単体テスト 147 件と E2E 37 件が、公開されたコア 0.74.0 を読んだ状態で通りました。

## 0.5.84 - 2026-12-06

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.72.0` から `0.73.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.73.0 は、利用者の入力を差し込む枠を式として評価しないようにする `data-no-eval` を足した版です。宣言の無いページの動きは変わらず、このパッケージの本体（`src`）とデモは変わりません。
- 単体テスト 147 件と E2E 36 件が、公開されたコア 0.73.0 を読んだ状態で通りました。

## 0.5.83 - 2026-12-03

コア 0.72.0 の `data-message-key` / `data-message-key-prefix` に合わせて、宣言した要素へのメッセージの出し方を足しました。

### Added

- **`data-message-key` / `data-message-key-prefix` を宣言した要素には、alert の枠ではなく、要素の中の末尾に `invalid-feedback` を出すようにしました**（設計書「11.4 メッセージ DOM 所有権」）。
  - コア 0.72.0 は、当たる入力欄が無いエラーの `key`（`rules[1].name` など）を、この宣言をした要素（入力欄にしていない一覧の行など）へ渡します。行の中に alert の枠を置くと表示が大きすぎるため、入力欄と同じ見た目にしました。
  - エラーのときは `data-message-level="error"` を付け、コアの `data-{event}-scroll-error` のスクロール先になります。`addMessage` の `'success'` では `valid-feedback` にします。
  - `button` など中へ表示を入れられない要素は、宣言があってもこれまでどおり直後に alert を置きます。宣言の無い要素の表示は変わりません。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.71.1` から `0.72.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
- E2E に、宣言した一覧の行へコアがエラーを渡したとき、行の末尾に `invalid-feedback` が出ることの確認を足しました。

## 0.5.82 - 2026-12-02

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.71.0` から `0.71.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.71.1 は、`data-{event}-clipboard` と使用する直前に評価する属性（`data-{event}-toast` など）に、描画のときの開発モードの警告を出さないようにした版で、動きは変わりません。一覧デモ（`demo/admin-table.html`）のコピーボタンは `data-click-clipboard` を使っていますが、行の値で解決するため影響はなく、このパッケージの本体（`src`）とデモは変わりません。
- 単体テスト 140 件と E2E 35 件が、公開されたコア 0.71.1 を読んだ状態で通りました。

## 0.5.81 - 2026-12-02

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.70.1` から `0.71.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.71.0 は、`data-runtime-demo-hosts`（開いたホストによって `demo` と `embedded` を切り替える属性）を足した版です。このパッケージの本体（`src`）・デモ・E2E はこの属性も `data-runtime` も使っていないため、変わりません。
- 単体テスト 140 件と E2E 35 件が、公開されたコア 0.71.0 を読んだ状態で通りました。

## 0.5.80 - 2026-11-16

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.70.0` から `0.70.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.70.1 は、開発環境と CI だけを更新した版で、ライブラリの動作は 0.70.0 と同じです。このパッケージの本体（`src`）とデモは変わりません。
- 単体テスト 140 件と E2E 35 件が、公開されたコア 0.70.1 を読んだ状態で通りました。

### Internal

- GitHub Actions を Node.js 24 で動く版（`actions/checkout`・`actions/setup-node` は v7）へ上げ、CI の Node を 24 に揃えました。
- vitest を 4、`@vitest/coverage-v8` を 4、jsdom を 31 に上げました。

## 0.5.79 - 2026-11-13

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.69.0` から `0.70.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.70.0 は、同じ手続きで自動の取得が走った要素を `data-{event}-refetch` で取り直さないようにした版です。このパッケージの本体（`src`）とデモは `data-{event}-refetch` を使わないため変わりません。
- 単体テスト 140 件と E2E 35 件が、公開されたコア 0.70.0 を読んだ状態で通りました。

## 0.5.78 - 2026-11-07

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.68.0` から `0.69.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.69.0 は、別々のボタンで実行中のロックを共有する `data-click-lock` を足し、`data-prefix` の途中のハイフンを禁止した版です。このパッケージの本体（`src`）とデモは、どちらの属性も使わないため変わりません。
- 単体テスト 140 件と E2E 35 件が、公開されたコア 0.69.0 を読んだ状態で通りました。

## 0.5.77 - 2026-10-26

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.67.0` から `0.68.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.68.0 は、入力した値が関係のない取得の応答や初期化中の取得で既定値へ戻らないようにした版です。このパッケージの本体（`src`）は編集の扱いに関わらないため、変わりません。
  - デモで宣言バインドを持つ入力欄は、`demo/modal-copy.html` の送信用の hidden 値だけです。値は `data-click-copy` で入り、利用者は編集しないため、影響はありません。
- 単体テスト 140 件と E2E 35 件が、公開されたコア 0.68.0 を読んだ状態で通りました。

## 0.5.76 - 2026-10-24

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新と、デモの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.66.0` から `0.67.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.67.0 は、クリップボードへ書けなかったことをトーストで知らせる `data-{event}-clipboard-error-toast` を足した版です。このパッケージの本体（`src`）はこの属性を扱わないため、変わりません。
- `demo/admin-table.html` の「IDをコピー」に `data-click-clipboard-error-toast="コピーできませんでした"`（レベル `error`）を足しました。書けたときのトーストはレベル `success` にしました。
- 書き込みが拒まれたときに失敗のトーストが出ることを確かめる E2E を足し、コピーの E2E の名前と説明を今の書き方に合わせました。
- 単体テスト 140 件と E2E 35 件が、公開されたコア 0.67.0 を読んだ状態で通りました。

## 0.5.75 - 2026-10-24

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新と、デモの書き換えです。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.65.1` から `0.66.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.66.0 は、値をクリップボードへ書く `data-{event}-clipboard` と、送信データを式で変換する `data-{event}-payload-transform` を足した版です。このパッケージの本体（`src`）はどちらの属性も扱わないため、変わりません。
- `demo/admin-table.html` の「IDをコピー」を、登録した関数（`data-click-run-handler="copyText"`）から `data-click-clipboard="{{id}}"` へ書き換え、関数を登録するスクリプトを外しました。トーストは書けたときだけ出ます。
- 単体テスト 140 件と E2E 34 件（コピーの E2E を含む）が、公開されたコア 0.66.0 を読んだ状態で通りました。

## 0.5.74 - 2026-10-24

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.65.0` から `0.65.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.65.1 は、開発モードの未解決参照の診断が正常な構成に出していた誤った警告を直した版です。表示・送信値・本番の動作は変わらないため、このパッケージの本体とデモは変わりません。
- 単体テスト 140 件と E2E 34 件が、公開されたコア 0.65.1 を読んだ状態で通りました。

## 0.5.73 - 2026-10-24

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新と、デモの書き換えです。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.64.0` から `0.65.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.65.0 は CSP モードを既定にしました。`data-click-run` などの本文を JavaScript としては実行しません。このパッケージの本体は `*-run` 系を使っていないため、変わりません。
- 一覧デモ（`demo/admin-table.html`）のコピーボタンを、本文に JavaScript を書く `data-click-run` から、登録した関数を呼ぶ `data-click-run-handler` と `data-click-run-args` へ書き換えました。コピーする値をコードへ埋め込まなくなりました。
- 一覧デモのコピーボタンが行の ID をコピーすることを確かめる E2E を足しました。
- 単体テスト 140 件と E2E 34 件が、公開されたコア 0.65.0 を読んだ状態で通りました。

## 0.5.72 - 2026-10-23

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.63.0` から `0.64.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.64.0 の変更は、認証ガードの 401 / 403 の遷移を取得ごとに切り替える宣言の追加と、`data-fetch` が通信の例外で終わると子孫が構築されないまま残る不具合の修正です。このパッケージの本体とデモは認証ガードを使っておらず、取得の失敗の扱いにも依存していないため、変わりません。
- 単体テスト 140 件と E2E 33 件が、公開されたコア 0.64.0 を読んだ状態で通りました。

## 0.5.71 - 2026-10-23

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.62.3` から `0.63.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.63.0 の変更は、CSP に `'unsafe-eval'` を書かなくても動かせる CSP モード（`data-csp`）と、`*-run` 系から登録した関数を呼ぶ `Haori.handlers`（`-handler` / `-args`）の追加です。CSP モードは既定では無効で、従来の方式の動きは変わりません。このパッケージの本体はどちらも使っておらず、デモの `data-click-run`（`demo/admin-table.html`）も従来の方式のまま動くため、変わりません。
- 単体テスト 140 件と E2E 33 件が、公開されたコア 0.63.0 を読んだ状態で通りました。

## 0.5.70 - 2026-10-23

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.62.2` から `0.62.3` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.62.3 の変更は、描画と式の評価の高速化（描画のキューが次のフレームを待たずに次のタスクで処理を始める、など）と、引数を丸括弧で囲んだ async のアロー関数などが評価できなかった不具合の修正です。このパッケージの本体はコアのキューや式の変換を直接使っていないため、変わりません。
- 単体テスト 140 件と E2E 33 件が、公開されたコア 0.62.3 を読んだ状態で通りました。

## 0.5.69 - 2026-10-22

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.62.1` から `0.62.2` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.62.2 の変更は、式の遮断をすり抜ける 2 つの書き方（標準組み込みへの増減演算子と、配列などで書いた計算プロパティ名）を塞いだことです。このパッケージの本体とデモは、どちらの書き方も使っていないため、変わりません。
- 単体テスト 140 件と E2E 33 件が、公開されたコア 0.62.2 を読んだ状態で通りました。

## 0.5.68 - 2026-10-21

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.62.0` から `0.62.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.62.1 の変更は、編集できる明細行の途中で足した行に、直下の行の `data-form-object` 配下の選択が残る不具合の修正です。このパッケージの本体とデモは `data-form-object` / `data-form-list` を使っていないため、変わりません。
- 単体テスト 140 件と E2E 33 件が、公開されたコア 0.62.1 を読んだ状態で通りました。

## 0.5.67 - 2026-10-21

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.61.1` から `0.62.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.62.0 の変更は、値がコードになる経路を塞いだことです。遷移先と URL 属性の `javascript:` を止め、イベントハンドラ属性（`on*`）の `{{ }}` を評価しなくなりました。このパッケージの本体とデモは、遷移の宣言・イベントハンドラ属性の `{{ }}`・URL 属性への `javascript:` を使っていないため、変わりません。
- 単体テスト 140 件と E2E 33 件が、公開されたコア 0.62.0 を読んだ状態で通りました。

## 0.5.66 - 2026-10-21

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.61.0` から `0.61.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.61.1 の変更は、開発モードの誤った警告 3 つの修正と、`data-{event}-if` で止めたことのログを情報に下げたことです。本番での振る舞いは変わりません。このパッケージの本体は `data-{event}-if`・`data-validity`・File の送信を使っていないため、変わりません。`demo/dismiss-lock.html` の `{{!!_fetch.loading}}` には、開発モードで「別のスコープでは供給されている」警告が出なくなることがあります。
- 単体テスト 140 件と E2E 33 件が、公開されたコア 0.61.1 を読んだ状態で通りました。

## 0.5.65 - 2026-10-20

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.60.0` から `0.61.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.61.0 の変更は、行の多い `data-each` の描画の高速化です。振る舞いとして変わるのは、危険な値の検査が式の参照する名前の値に限られる点と、新しい行の `haori:rowadd` がほかの既存の行の再評価を待たずに発火する点です。このパッケージの本体は `haori:rowadd` / `haori:eachupdate` を購読しておらず、式からストレージを扱ってもいない（`src/collapse_persist.ts` は `sessionStorage` を直接読み書きする）ため、動作は変わりません。本体の変更はありません。
- 単体テスト 140 件と E2E 33 件が、公開されたコア 0.61.0 を読んだ状態で通りました。

## 0.5.64 - 2026-10-17

エラーの表示に、コアの `data-{event}-scroll-error` のスクロール先の印を付けるようにしました。あわせて、参照するコアを 0.60.0 に更新しました。

### Changed

- **全体エラーの枠（`div.alert`）と、`is-invalid` を付けた入力欄に `data-message-level="error"` を付けるようにしました**（`src/message.ts`）。コアの `data-{event}-scroll-error` はこの属性を持つ最初の要素へスクロールしますが、これまで付けていなかったため、エラーの後にスクロールしませんでした。
  - メッセージを消すと外れます。`addMessage()` は `'error'`（省略時を含む）のときに付け、それ以外のレベルでは外します。
  - ボタンの直後に置く枠へのスクロールには、コア 0.60.0 以降が必要です。
- デモ・README・E2E が参照するコア Haori.js を `0.59.5` から `0.60.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.60.0 の変更は、`data-value-type="lines"` と `data-{event}-clear-messages` の追加、同じ名前のラジオへのエラーを最初のラジオへ 1 回だけ渡す修正、`data-{event}-scroll-error` が表示先の直後の兄弟も探す修正です。ラジオの修正により、このパッケージでラジオのグループの枠に同じ文が重なっていた現象も解消します。本体のほかの部分とデモは、追加された宣言を使っていないため変わりません。
- `tests/message_scroll_marker.test.ts`（6 件）を追加しました。単体テスト 140 件と E2E 33 件が、公開されたコア 0.60.0 を読んだ状態で通りました。

## 0.5.63 - 2026-10-16

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.59.4` から `0.59.5` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.59.5 の変更は、外部のスクリプトが DOM に追加した要素を、監視の取り込みのたびに DOM から外して付け直していた不具合の修正です。付け直しで、開いた popover、`showModal()` のモーダル状態、フォーカスが失われていました。このパッケージの本体はダイアログ・トースト・メッセージの要素を DOM に追加しますが、popover と `showModal()` は使っておらず、モーダルのフォーカスは開き終わった後に当てるため、動作は変わりません。本体の変更はありません。
- 単体テスト 134 件と E2E 33 件が、公開されたコア 0.59.5 を読んだ状態で通りました。

## 0.5.62 - 2026-10-08

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.59.3` から `0.59.4` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.59.4 の変更は、`data-bind` の値に含まれる `{{ }}` を式として評価しないようにした修正（セキュリティ）、入力欄の手続きが止まったときや取得を伴うときの値のコミット、`{{{ }}}` の追従、走査した要素を外部のスクリプトが動かしたときの宣言の扱いの修正です。このパッケージの本体とデモは、`data-change-*` / `data-input-*`、`{{{ }}}`、`{{ }}` を含む `data-bind` の値を使っていません。本体はダイアログやメッセージの要素を取り除きますが、取り除いた要素の扱い（外部ライブラリ連携の破棄）は変わらず、動作は変わりません。本体の変更はありません。
- 単体テスト 134 件と E2E 33 件が、公開されたコア 0.59.4 を読んだ状態で通りました。

## 0.5.61 - 2026-10-07

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.59.2` から `0.59.3` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.59.3 の変更は、宣言バインド（`data-attr-value` など）の書き込みを待つ間に確定した入力が、その書き込みで評価結果へ戻っていた不具合と、編集済みの `<select>` で選択肢の `selected` 属性を書くと選択が戻っていた不具合の修正です。このパッケージの本体は宣言バインドを使っていません。デモで使っているのは `demo/modal-copy.html` の `type="hidden"` の入力欄だけで、利用者が編集しないため動作は変わりません。本体の変更はありません。
- 単体テスト 134 件と E2E 33 件が、公開されたコア 0.59.3 を読んだ状態で通りました。

## 0.5.60 - 2026-10-06

### Fixed

- **入れ子のモーダルで、子を閉じた後に Tab キーのフォーカスが親の外へ出ていたのを直しました**（`src/modal.ts`、Issue #9）。
  - Bootstrap の子のフォーカスの閉じ込め（FocusTrap）は、子を閉じても親の閉じ込めを戻しません。子が閉じた後、他のモーダルがまだ開いていれば、その中でいちばん手前のモーダルにこのライブラリがフォーカスを閉じ込めます。Bootstrap の公開されていない内部は使いません。
  - フォーカスがモーダルの外へ出ようとしたら、モーダルの中の最初の操作できる要素（Shift+Tab キーで出たときは最後の要素）へ戻します。操作できる要素の判定と戻し方は Bootstrap の FocusTrap と同じです。`data-bs-focus="false"` を宣言したモーダルでは閉じ込めません。
  - 別のモーダルを開いたとき（Bootstrap が閉じ込めます）と、すべてのモーダルが閉じたときに閉じ込めをやめます。入れ子でないモーダルの動作は変わりません。
- **入れ子のモーダルで、子を閉じると `body` の `modal-open` が外れていたのを直しました**（`src/modal.ts`、Issue #10）。他のモーダルがまだ開いていれば付け直します。
  - Issue #10 は「親が開いたままでも背景がスクロールできる」としていましたが、実測では背景はスクロールしませんでした。スクロールを止める指定（`body` の `overflow: hidden` とスクロールバーの幅の `padding-right`）は、子が閉じても Bootstrap が残します。外れていたのは `modal-open` だけで、画面の CSS がこのクラスを使っている場合に影響していました。
- README（入れ子のモーダルのフォーカス）と設計書（11.7）に規則を書き、設計書の未決事項から 2 行を外しました。

### Added

- 単体テストを 15 件、E2E を 1 件足しました。E2E は、子を閉じた後の Tab キー・Shift+Tab キーの移り先が、親だけを開いたとき（Bootstrap 自身の閉じ込め）と同じ順になることを確かめます。単体テスト 8 件と E2E 1 件は、修正前の本体で落ちることを確かめています。

## 0.5.59 - 2026-10-06

配布物（`dist`）の内容は、版数の表記を除いて変わりません。参照するコアの更新です。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.59.1` から `0.59.2` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.59.2 の変更は、差分更新で新しく作った行の中にある `data-each` の固定要素（`data-each-before` / `data-each-after`）とコンテナ直下のテキストが、式のまま表示されていた不具合の修正です。このパッケージの本体とデモは固定要素を使っていないため、本体の変更はありません。
- 単体テスト 119 件と E2E 32 件が、公開されたコア 0.59.2 を読んだ状態で通りました。

## 0.5.58 - 2026-10-06

### Fixed

- **入れ子のモーダルで、子を開いた直後のフォーカスが親に残り、Esc キーが親へ届いていたのを直しました**（`src/modal.ts`）。
  - Bootstrap は入れ子のモーダルに対応していません。子のフォーカスの閉じ込めは、子へフォーカスを移した後で親の監視を外すため、親を開いてから最初に開いた子では、フォーカスが親の中へ引き戻されていました。Esc キーで子を閉じられず、親の中から Haori の確認ダイアログを開くと、Enter キーで後ろにある親のボタン（× など）が押されていました。
  - 他のモーダルが開いているときだけ、子が開き終わったらフォーカスを子へ移し、子が閉じたら子を開いたボタンなどへ戻します。戻せないときは、いちばん手前に表示されているモーダルへ戻します。子に `data-bs-focus="false"` を宣言すると移しません。入れ子でないモーダルの動作は変わりません。
  - Haori で開いたモーダル、`data-bs-toggle` で開いたモーダル、Haori の確認・通知のダイアログのいずれにも効きます。
  - 規則を README（入れ子のモーダルのフォーカス）と設計書（11.7）に書きました。子を閉じた後に親の中で Tab キーの閉じ込めが効かない点と、親が開いたままでも背景がスクロールできる点は Bootstrap 本体の動作で、このリリースでは直していません。README に注意として書き、設計書の未決事項に残しました。

### Changed

- デモ・README・E2E が参照するコア Haori.js を `0.59.0` から `0.59.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、`playwright/demo.spec.ts`、README / README.ja の CDN 利用例）。
  - コア 0.59.1 の変更は、祖先へ別のキーだけを反映する取り直しの通信中に入力すると、通信より前の未保存の入力が消えていた不具合の修正です。この修正は配下に `data-form-arg` のフォームがある要素へのバインドだけに効きます。このパッケージの本体とデモにはそのような構成が無いため、本体の変更はありません。

### Added

- 単体テストを 16 件、E2E を 2 件足しました。E2E は公開中の Bootstrap 5.3.8 とコアを使い、入れ子のモーダルでの Esc キーと、親の中から開いた確認ダイアログでの Enter キーを確かめます。単体テスト 10 件と E2E 2 件は、修正前の本体で落ちることを確かめています。

## 0.5.57 - 2026-10-06

### Fixed

- **フォームの外のボタンの手続きが失敗したとき、全体エラーの枠（`div.alert`）がボタンの中に入っていたのを直しました**（`src/message.ts`）。
  - コアは、フォームが無いと手続きの対象のボタン自身を表示先として渡します。これまでは `addErrorMessage` / `addMessage` が、入力欄以外のどの要素でも枠を要素の中の先頭へ置いていました。そのため `<button>` の中に `<div>` が入って HTML として不正になり、ボタンの見た目も崩れていました。一覧の行の削除ボタンなど、フォームの外のボタン全般で起きていました。
  - `button`・`a`・子要素を持てない要素（`img`・`hr` などの空要素）では、枠を要素の直後に置きます。`clearMessages` にそれらの要素を渡すと、直後の枠も消します。それ以外の要素は、今までどおり要素の中の先頭に置きます。
  - 設計書（11.4 メッセージ DOM 所有権）と README の API 表に、置き場所の規則を書きました。

### Changed

- デモ・README が参照するコア Haori.js を `0.58.0` から `0.59.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、README / README.ja の CDN 利用例）。
  - コア 0.59.0 の変更は、ダウンロードの保存の失敗に `-error-no-message` と失敗時のアクションが効くようになった点です。このパッケージの `addErrorMessage` / `clearMessages` は、呼ばれ方が変わるだけで、差し替えた関数の扱いは変わりません。

### Added

- 単体テストを 13 件足しました（枠の置き場所・再利用・消去）。E2E を 1 件足しました。公開中のコアと組み合わせ、フォームの外のボタンの取得が 400 で失敗したときに枠がボタンの直後に出ることを確かめます。どちらも、修正前の本体で落ちることを確かめています。
- 参照するコアの版数の検査に、E2E が検証用に返すページ（`playwright/demo.spec.ts`）を含めました。

## 0.5.56 - 2026-10-05

配布物（`dist`）の内容は変わりません。参照するコアの更新と、文書・デモ・E2E の追加です。

### Changed

- デモ・README が参照するコア Haori.js を `0.57.1` から `0.58.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、README / README.ja の CDN 利用例）。
  - **コア 0.58.0 で、このパッケージの本体を直す必要はありません。** 次の点を確かめました。
    - `Haori.clearMessages()` が親要素の表示も消すようになった変更は、このパッケージが差し替える `clearMessages` には及びません。
    - `data-{event}-click` の対象を書いた順に押す変更に当たる宣言（カンマ区切りの複数のセレクタ）は、`src`・`demo` にありません。
    - 失敗した応答のバインド（`data-{event}-error-bind`）と、非イベントの取得の表示の抑止（`data-fetch-error-no-message`）は、このパッケージの `addErrorMessage` を呼ばないだけで、差し替えた関数の扱いは変わりません。

### Added

- README の `data-haori-dismiss-lock` の節に「閉じたときに状態を戻す」を足しました。コア 0.58.0 の `data-on-target` で `hidden.bs.modal` の発火元を指定すると、指定したモーダルが閉じたときだけ手続きを走らせられます（要望 BW）。
- デモ `demo/dismiss-lock.html` に、「報酬の詳細」を閉じた回数だけを数える例を足し、E2E で確かめるようにしました。コア 0.57.1 では、ほかのモーダルを閉じても回数が増えて落ちることを確かめています。
- 単体テスト 90 件、E2E 29 件が通ります。

## 0.5.55 - 2026-10-05

配布物（`dist`）の内容は変わりません。参照するコアの更新と、文書・デモ・E2E の修正です。

### Changed

- デモ・README が参照するコア Haori.js を `0.57.0` から `0.57.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、`demo/dismiss-lock.html`、README / README.ja の CDN 利用例）。
  - **コア 0.57.1 に、このパッケージへの影響はありません。** 内容は、開発モードの厳密比較の診断が `{{x.y === true}}` を未解決参照として誤って警告していた不具合の修正と、注入前の `_fetch` を `{{!!_fetch.loading}}` と書く文書の追加です。画面の動きは変わりません。
- README の `data-haori-dismiss-lock` の節に、`{{!!_fetch.loading}}` と `!!` で真偽へ揃える理由を書きました。`{{_fetch.loading}}` のままだと、取得の前は未解決参照になり、コアの開発モードで警告が出ます（`?.` を付けても出ます）。

### Fixed

- 公開中のデモで E2E が 1 件だけ落ちることがあったのを直しました。基本 API・Procedure 連携・checkbox / radio のデモは、配布物を読み込んでからボタンへ処理を付けるため、ページの読み込みが終わった直後に押すと何も起きないことがありました。
  - デモの準備が終わったら `<html>` に `data-demo-ready="true"` を付け（`demo/demo-setup.js` の `markDemoReady()`）、E2E はこれを待ってから操作するようにしました。
  - スクリプトの読み込みを 1.5 秒遅らせると、修正前は 28 件中 15 件が落ち、修正後はすべて通ります。

## 0.5.54 - 2026-10-04

### Added

- `.modal` に付ける `data-haori-dismiss-lock` を追加しました。属性がある間は、Esc キー・背景のクリック・`data-bs-dismiss`・画面のスクリプトが直接呼ぶ `Modal.hide()` ではモーダルを閉じません。Haori の閉じる操作（`data-{event}-close`、`data-{event}-error-close` などの失敗時のアクション、`Haori.closeDialog()`）では閉じます。`data-haori-dismiss-lock="{{!!_fetch.loading}}"` と書けば、取得中だけ閉じさせないようにできます。取得中にダイアログを閉じて別の行を開くと、前の行の応答が別の行のダイアログへ入ることがあったためです（要望 BV）。
- デモ `demo/dismiss-lock.html` を追加しました。

### Fixed

- 公開中のデモ（GitHub Pages）で、多くのページが動いていなかったのを直しました。公開先はリポジトリ名のサブパス（`/haori-js-bootstrap/`）で配信されますが、デモのビルドがルート始まりのパスでスクリプトを参照していたためです。
  - デモのビルドの参照を相対パスにしました（`demo/vite.config.ts` の `base: './'`）。基本 API・Procedure 連携・checkbox / radio・CDN の各デモが、スクリプトを読めていませんでした。
  - ボタン文言デモの `haori-bootstrap.iife.js` の参照を相対パスにしました。
  - 一覧デモが取得する `data/users-*.json` がビルドに含まれていなかったため、`demo/public/data/` へ移しました。
- 配布物（`dist`）には影響しません。

### Internal

- ビルド済みのデモを GitHub Pages と同じサブパスで配信して確かめる E2E（`npm run test:e2e:pages`、`playwright.pages.config.ts`）を追加しました。この修正の前のデモでは、27 件中 25 件が落ちました。
- E2E の各テストがページを相対パスで開くようにしました（公開構成の設定がサブパスへ差し替えるため）。
- 一覧デモが最後のページまで読み込めることを確かめる E2E を追加しました。
- Modal のイベントの監視を `setupModalEventHandling` / `teardownModalEventHandling` にまとめました（旧 `setupModalTransitionTracking` / `teardownModalTransitionTracking`。公開 API ではありません）。

## 0.5.53 - 2026-10-02

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.56.0` から `0.57.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.57.0 に、このパッケージへの破壊的変更はありません。** 内容は、失敗時のアクションをステータスごとに書き分ける組（`data-{event}-error-{ステータス}-*`）の追加と、`data-{event}-toast-level` / `-error-toast-level` を表示の直前に式として評価する変更です。生値だけを書いたレベルの結果は変わりません。**このパッケージには `data-{event}-toast-level` の宣言も `data-{event}-error-*` の宣言もありません**（`src/`、`demo/`、`playwright/`、`tests/` を確認済み。トーストの要素に付ける独自の `data-haori-toast-level` は対象外です）。
- 単体テスト 83 件と、CDN の `haori@0.57.0` を読む E2E 22 件が通ることを確かめました。

## 0.5.52 - 2026-10-02

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.55.0` から `0.56.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.56.0 に、このパッケージへの破壊的変更はありません。** 内容は、エラー応答の本文の文言を参照する `_fetch.responseMessage` と、応答本文の自動表示を止める `data-{event}-error-no-message` の追加です。宣言しない手続きでは、エラー表示（`Haori.addErrorMessage` / `Haori.addMessage` の呼び出し）は今までどおりです。**このパッケージには `_fetch` の参照も `data-{event}-error-*` の宣言もありません**（`src/`、`demo/`、`playwright/`、`tests/` を確認済み）。
- 単体テスト 83 件と、CDN の `haori@0.56.0` を読む E2E 22 件が通ることを確かめました。

## 0.5.51 - 2026-10-01

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.54.1` から `0.55.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.55.0 に、このパッケージへの破壊的変更はありません。** 内容は、取得が失敗したときにだけ行うアクション（`data-{event}-error-click` / `-error-click-await` / `-error-close` / `-error-toast` / `-error-toast-level` / `-error-status`）の追加です。あわせて `data-{event}-click` のクリック処理を共通の関数にまとめましたが、動作は変わりません。**このパッケージには `data-{event}-error-*` の宣言も `data-{event}-click` の宣言もありません**（`src/`、`demo/`、`playwright/`、`tests/` を確認済み）。
- 単体テスト 83 件と、CDN の `haori@0.55.0` を読む E2E 22 件が通ることを確かめました。

## 0.5.50 - 2026-10-01

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.54.0` から `0.54.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.54.1 に、このパッケージへの破壊的変更はありません。** 内容は、バインド更新に伴う `data-fetch` / `data-import` の再評価が、まだ走査していない子孫と `data-if` の非表示分岐の配下へ及ぶ問題と、`data-if` 属性の書き換えで表示へ戻した `data-each` が行を描き直さない問題の修正です。**このパッケージには `data-fetch` / `data-import` の宣言も、`data-if` と `data-each` を同じ要素へ置いた箇所もありません**（`src/`、`demo/`、`playwright/`、`tests/` を確認済み。`demo/admin-table.html` の `data-intersect-fetch` は手続きのため対象外）。

## 0.5.49 - 2026-09-30

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.53.0` から `0.54.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.54.0 に、このパッケージへの破壊的変更はありません。** 内容は、ダウンロード（`data-{event}-fetch-download`）へ受信の進み具合（`_fetch.receivedBytes` / `_fetch.totalBytes`）と、保存先のフォルダへ書き出す宣言（`data-{event}-fetch-download-folder`）を足したものです。**このパッケージには `data-{event}-fetch-download` が 1 件もありません**（`src/`、`demo/`、`playwright/`、`tests/`、README を確認済み）。

## 0.5.48 - 2026-09-19

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.52.0` から `0.53.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.53.0 に、このパッケージへの破壊的変更はありません。** 内容は、交差監視トリガー（`data-intersect-*`）が抑止の間に来た交差を捨てたまま拾い直さない問題と、再同期のたびに監視を作り直してしまう問題の修正です。`src/` には `data-intersect-*` が 1 件もありません。
- **デモの `demo/admin-table.html`（無限スクロールの一覧）だけが `data-intersect-*` を使います。** `data-intersect-disabled` で読み込み中と終端を抑止しているため、抑止が解けた時点で取りこぼした交差を拾い直すようになります。追い読みが途中で止まらなくなる方向の変化で、表示や操作の手順は変わりません。

## 0.5.47 - 2026-09-14

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.51.0` から `0.52.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.52.0 に、このパッケージへの破壊的変更はありません。** 内容は、`data-if` の分岐の中の要素へ、描画と初期値の反映の前に `data-enhance` の `init` が呼ばれる問題の修正です。挙動が変わるのは `data-enhance`・`data-enhance-new` を使う画面だけで、**このパッケージにはそのどちらも 1 件もありません**（`src/`、`demo/`、`playwright/`、`tests/`、README を確認済み）。

## 0.5.46 - 2026-09-14

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.50.0` から `0.51.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.51.0 に、このパッケージへの破壊的変更はありません。** 内容は、同じ名前の URL パラメータが複数あると `data-url-param` が最後の 1 つしか取り込まない問題と、`<option>` を引き取る連携で `data-each` が描く `<select>` の初期値がウィジェットに出ない問題の修正です。挙動が変わるのは `data-url-param`・`data-{event}-history-data`・`data-{event}-history-form`・`data-enhance` を使う画面だけで、**このパッケージにはそのいずれも 1 件もありません**（`src/`、`demo/`、`playwright/`、`tests/`、README を確認済み）。

## 0.5.45 - 2026-09-13

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.49.0` から `0.50.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.50.0 に、このパッケージへの破壊的変更はありません。** 内容は、まとめて追加したノードの 2 つめ以降が取り込まれない問題、`data-external` なしで入力欄を包む連携で値が保存されない問題、`data-each` で選択肢を描く `<select>` の初期値が外部ウィジェットへ伝わらない問題、初期表示の取得がフォームの初期値を待たない問題、取り外しで子の断片が半分残る問題の修正です。**このパッケージは `data-enhance`・`data-external`・`data-fetch-form`・`data-url-param` のいずれも使っていません**（`src/`、`demo/`、`playwright/`、`tests/`、README を確認済み）。
- ダイアログの組み立てで複数のノードをまとめて追加している箇所（`src/dialog.ts`）は、コアの修正で**取り込みがより確実になる側**の変更です。単体 83 件と型検査は通っています。

## 0.5.44 - 2026-09-13

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.48.1` から `0.49.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.49.0 に、このパッケージへの破壊的変更はありません。** 内容は、クリック手続きのロック解除が起点要素の `data-attr-disabled` の評価結果を消す問題、リセットした入力欄が `data-derive` の配下で空のまま残る問題、マークアップの `<option selected>` / `<input checked>` が供給された値を打ち消す問題の修正と、`data-url-param` を URL の変更時に読み直すようにした変更です。挙動が変わるのは、`data-attr-disabled` を押下の手続きで真にするボタン、`data-derive` がフォームを包む構成、マークアップで既定の選択を書いた入力欄、`data-url-param` を使う画面だけで、**このパッケージにはそのいずれも 1 件もありません**（`src/`、`demo/`、`playwright/`、`tests/`、README を確認済み）。

## 0.5.43 - 2026-09-11

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.48.0` から `0.48.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.48.1 に、このパッケージへの破壊的変更はありません。** 内容は、`data-external` の配下で外部ライブラリが生成した入力がフォーム値に収集される問題、`destroy` で DOM を戻す連携で `data-external` の要素を移動すると `init` が呼ばれず書いた入力も収集から落ちる問題、初期スキャン中に連携が生成した宣言が初期表示で処理されない問題の修正です。挙動が変わるのは `data-external` か `data-enhance`（`data-enhance-new` を含む）を使う画面だけで、**このパッケージにはどちらの宣言も `Haori.enhancers.register()` の呼び出しも 1 件もありません**（`src/`、`demo/`、`playwright/`、`tests/`、README を確認済み）。

## 0.5.42 - 2026-09-09

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.47.6` から `0.48.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.48.0 に、このパッケージへの破壊的変更はありません。** 内容は宣言の追加が 3 件（応答をファイルとして保存する `data-{event}-fetch-download`、クリックの完了待ち `data-{event}-click-await`、`data-enhance` の再同期の契機にフォームのリセットを追加）で、既存の宣言の意味は変わりません。**このパッケージは `data-enhance` も `data-{event}-click` も使っておらず**、ダイアログ・トースト・メッセージ表示の実装は影響を受けません。フォームのリセットの契機は `data-enhance` を宣言した要素にだけ働きます。

## 0.5.41 - 2026-09-03

- **`dialog` / `confirm` / `toast` に文字列以外の message を渡すと `TypeError` で落ちていた問題を修正しました**（課題 8、`src/bootstrap_haori.ts`）。`normalizeMessageText()` が引数を検査せずに `String.prototype.replace` を呼んでいたためです。TypeScript の型は実行時には効かず、公開 API は JavaScript から直接呼べます。正規化の規則はコア側（`Procedure.normalizeAttributeText()`）にそろえ、falsy（`null` / `undefined` / `false` / `0` / 空文字）は空のメッセージ、それ以外は `String()` で文字列にします。公開メソッドの型は `string` のまま残しているため、TypeScript 利用者の型検査は変わりません。
  - `addMessage` / `addErrorMessage` は `textContent` へ代入するため元から落ちませんが、この正規化は通していません（呼び出し側が文字列を決める用途のため）。差と理由を README / README.ja に明記しました。
- デモ・README が参照するコア Haori.js を `0.47.5` から `0.47.6` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.47.6 に、このパッケージへの破壊的変更はありません。** 内容は、`Content-Type` の既定値が `data-{event}-fetch-headers` の指定を上書きする問題、`fetch()` が同期例外を投げる実装で取得状態が固まる問題、非表示のあいだに外部から `style.display` を書き換えると要素が見えてしまう問題の修正です。**このパッケージは `data-{event}-fetch-headers` を 1 件も使っておらず**、`src/` は `display` を書かず、`data-if` を使うのはデモの 2 箇所（どちらも `style` を宣言していない）だけのため影響を受けません。

## 0.5.40 - 2026-09-03

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.47.4` から `0.47.5` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.47.5 に、このパッケージへの破壊的変更はありません。** 内容は、`data-if` で隠した要素が `style` の宣言（`data-attr-style` を含む）で見えてしまう問題の修正と、エンジンが DOM へ書いた属性（追随結果）を宣言として取り込まない範囲の拡大です。**このパッケージの `src/` は `display` を書く箇所が 1 つもなく**（`style.whiteSpace` と `style.width` のみ。`demo/`、`src/` を確認済み）、`data-if` を使うのは `demo/admin-table.html` の 2 箇所だけで、いずれもクラスだけで見た目を決めていて `style` を宣言していないため影響を受けません。`data-each-done` と `data-importing` を書く箇所もありません。

## 0.5.39 - 2026-09-02

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.47.3` から `0.47.4` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.47.4 に、このパッケージへの破壊的変更はありません。** 内容は、祖先が一覧やレコードを持つ編集フォーム（`data-form-arg` を宣言しない構成）で、入力すると `id` などのフィールドが落ち、以降の再取得が届かなくなる問題の修正です。**このパッケージには `<form>` も `data-form` コンテナも 1 件もなく**（`demo/`、`src/` を確認済み）、フォームの双方向コミットを経由する箇所がないため影響を受けません。

## 0.5.38 - 2026-09-02

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.47.2` から `0.47.3` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.47.3 に、このパッケージへの破壊的変更はありません。** 内容は `data-if` の配下へ注入したフェッチ状態（`_fetch`）が消える問題の修正です。挙動が変わるのは `data-{event}-copy` がコピー先へ予約キー（`_fetch` / `_poll`）を運ばなくなる点ですが、**このパッケージには `data-fetch-state` / `data-poll-state` の宣言も、`_fetch` / `_poll` を参照する式も 1 件もありません**（`demo/`、`src/`、README を確認済み）。

## 0.5.37 - 2026-09-02

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.47.0` から `0.47.2` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.47.1 / 0.47.2 に、このパッケージへの破壊的変更はありません。** 内容は `data-if` と `data-each` のまわりの修正で、コアを読み込むデモ 4 件（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`）を確認し、いずれも該当する書き方をしていないことを確かめました。
  - **`data-each-before` / `data-each-after` の宣言は 1 件もありません**（コア 0.47.2 の固定要素の再評価の修正の対象外）。
  - **`data-if-false` を markup へ書いている箇所はありません**（追随結果の取り込みの修正の対象外）。
  - **`data-each-done` を待つコードはありません**（非表示中の完了マーカーの修正の対象外）。
  - **`data-if` / `data-each` の宣言を実行時に書き換えている箇所はありません**（宣言の書き換えの反映の修正の対象外）。
  - **`data-if` と `data-each` を同一要素へ宣言している箇所はありません**（コア 0.47.1 の修正の対象外）。`data-each` は `demo/admin-table.html` の `data-each="users"` と `demo/modal-copy.html` の `data-each="appeals"` で、いずれも `data-if` を併記していません。`demo/admin-table.html` の `data-if` 2 件は「もっと読む」「すべて読み込んだ」の表示制御で、一覧のコンテナではありません。
## 0.5.36 - 2026-08-24

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.46.2` から `0.47.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.47.0 に、このパッケージへの破壊的変更はありません。** 内容は `data-{event}-fetch-method` / `-fetch-content-type` の評価結果の扱いの修正と、`data-form-list` の収集が画面に出ていない配列要素を落としていた問題の修正です。
  - **`data-form-list` の宣言はデモに 1 件もありません。** コアを読み込むデモ 4 件（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`）を確認し、`data-form-list`・`data-{event}-fetch-method`・`data-{event}-fetch-content-type` のいずれの宣言も無いことを確かめました。`data-each` は `demo/admin-table.html` の `data-each="users"` だけで、`data-form-list` とは併用していません。
  - **コアの挙動変更（`data-if` で隠した `data-form-list` の行が配列に残る）の影響はありません。** `demo/admin-table.html` の `data-if` 2 件は「もっと読む」ボタンの表示制御で、行リストの中にはありません。
- 単体 80 件、E2E 22 件が通過しました。E2E は上記デモ 4 件が jsDelivr 上の `haori@0.47.0` を実際に読み込んで確認しています。

## 0.5.35 - 2026-08-24

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.46.1` から `0.46.2` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.46.2 に、このパッケージへの破壊的変更はありません。** 内容は表示メッセージの属性（`data-{event}-confirm` / `-dialog` / `-toast`）の評価結果の扱いの修正です。文字列以外に評価された式で例外になっていた問題が直り、falsy と未解決参照は表示せず、それ以外は文字列にして渡すようになりました。
  - **この修正は本パッケージの表示 API を保護します。** `haori.dialog()` / `confirm()` / `toast()` を差し替える実装は引数を文字列として扱うため（`normalizeMessageText()` が `String.prototype.replace` を呼びます）、コアが数値を渡すと例外になっていました。コアが常に文字列を渡すようになったため、この経路の例外は起きません。
  - **コアの挙動変更（`data-{event}-confirm` が空文字に評価される場合は確認しない）の影響はありません。** コアを読み込むデモ 4 件のうち確認・表示の宣言があるのは `demo/dialog-label.html`（`data-click-confirm="この操作を実行しますか。"`、`data-click-dialog="実行しました。"`）と `demo/admin-table.html`（`data-click-toast="{{id}} をコピーしました"`）で、いずれも空文字にならない宣言です。`demo/procedure.html` はコアを読み込まないモックのため対象外です。
- 単体 80 件、E2E 22 件が通過しました。E2E は `demo/cdn.html`・`demo/admin-table.html`・`demo/modal-copy.html`・`demo/dialog-label.html` が jsDelivr 上の `haori@0.46.2` を実際に読み込んで確認しています。

## 0.5.34 - 2026-08-24

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.46.0` から `0.46.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.46.1 に、このパッケージへの破壊的変更はありません。** コア 0.46.1 は描画の挙動を変えない版で、内容は開発モードの診断の追加 1 件、診断の文言の改善 2 件、文書とテストの例の修正です。
  - **追加された警告は本パッケージには出ません。** `data-each` コンテナに要素の子が 2 つ以上ある構成を警告するものですが、`demo/admin-table.html` の `data-each="users"` と `demo/modal-copy.html` の `data-each="appeals"` はどちらも `<tbody>` に付けて要素の子は `<tr>` 1 つだけで、配置ルールどおりです（E2E の実行でも警告は 0 件でした）。
  - 診断の文言の改善 2 件（入れ子で書き戻し先を解決できない行操作、テンプレートが取れない `data-each`）はいずれもログの内容だけの変更です。行操作（`data-{event}-row-*`）の宣言は本パッケージにありません。
- 単体 80 件、E2E 22 件が通過しました。E2E は `demo/cdn.html`・`demo/admin-table.html`・`demo/modal-copy.html`・`demo/dialog-label.html` が jsDelivr 上の `haori@0.46.1` を実際に読み込んで確認しています。

## 0.5.33 - 2026-08-23

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.45.3` から `0.46.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.46.0 に、このパッケージへの破壊的変更はありません。** 内容は機能追加 3 件（式の正規表現リテラル、評価の集計の `report()`、`data-each-array` の重複キーの仕様明記）、内部実装の変更 1 件（バインド値の Proxy ラップの冪等化）、不具合修正 5 件です。
  - **式の正規表現リテラルは本パッケージが通らない経路です**（`src`・`demo`・`playwright` の式に正規表現リテラルはありません）。あわせて修正された 3 件（書き換えによる化け、`constructor` の遮断漏れ、参照名の誤抽出）も正規表現リテラルを書いた式でのみ現れます。
  - 評価の集計の `report()` も対象外です（本パッケージは評価プロファイル（`__HAORI_EVALUATION_PROFILE__`）を使っていません）。`window.Haori` を包む Proxy の差し替え対象にも含まれません。
  - `data-each-array` と行操作（`data-{event}-row-*`）の宣言はありません。
  - バインド値の Proxy ラップの冪等化は、遮断の内容を変えずに層の重なりを止める内部実装の変更です。
  - **差分更新で再利用した行の子孫が再評価されない問題の修正は、本パッケージのデモが通る経路です。** `demo/admin-table.html` の `data-each="users"` と `demo/modal-copy.html` の `data-each="appeals"` はいずれも `data-each-arg` を指定していないため、再評価の省略はどちらの版でも働きません。表示結果は同じで、キーが一致して再利用した行の再評価が増えます。`data-each-visible` が公開する `visible`（行の外の値）を参照する `demo/admin-table.html` では、行の内容が同値のままでも可視範囲の変化が反映されるようになる方向の修正です。
  - `scan` の進行より先に値が供給された `data-each` が描画されない問題の修正も、デモは静的な `data-bind` で値を供給するため競合が起きません。描画済みの一覧の挙動は変わりません。
- 単体 80 件、E2E 22 件が通過しました。E2E は `demo/cdn.html`・`demo/admin-table.html`・`demo/modal-copy.html`・`demo/dialog-label.html` が jsDelivr 上の `haori@0.46.0` を実際に読み込んで確認しています。

## 0.5.32 - 2026-08-23

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.45.2` から `0.45.3` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.45.3 に、このパッケージへの破壊的変更はありません。** 内容は機能追加 1 件（派生配列の行操作の書き戻し先を宣言する `data-each-array`）と、エラーログの案内の追加です。
  - **本パッケージが通らない経路です**（`src`・`demo`・`playwright` に行操作（`data-{event}-row-*`）と `data-each-array` の宣言はありません）。`demo/admin-table.html` の `data-each="users"` と `demo/modal-copy.html` の `data-each="appeals"` はいずれも表示専用で、式は識別子だけの派生しない配列です（`data-each-key` も宣言済み）。`data-derive` と `data-form-list` の宣言もありません。
  - エラーログの案内の追加は、書き戻し先を決められない行操作にだけ出ます。行操作を使っていないため出力は変わりません。
- 単体 80 件、E2E 22 件が通過しました。E2E は `demo/cdn.html`・`demo/admin-table.html`・`demo/modal-copy.html`・`demo/dialog-label.html` が jsDelivr 上の `haori@0.45.3` を実際に読み込んで確認しています。

## 0.5.31 - 2026-08-22

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.45.1` から `0.45.2` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.45.2 に、このパッケージへの破壊的変更はありません。** 内容は不具合修正 1 件、機能追加 2 件、開発モードの診断の見直し 3 件です。
  - `data-{event}-reset-before` の対象配下で `data-if` が再評価されない問題の修正は、`data-if` の表示判定を正しくするものです。本パッケージのデモは `demo/admin-table.html` に `data-if` を 2 つ持ちますが、`reset-before` は使っていません。
  - 入れ子の `data-each` で行スコープ名を根に持つ配列の行操作は、**本パッケージが通らない経路です**（`src`・`demo`・`playwright` に行操作（`data-{event}-row-*`）の宣言はなく、`data-each` の入れ子もありません）。
  - 開発モードの診断（falsy な `data-if` の報告を非表示への切り替わり時だけにする、式評価の所要時間の集計を明示的な開始まで行わない）は出力のタイミングだけの変更で、描画結果に影響しません。本パッケージは評価プロファイル（`__HAORI_EVALUATION_PROFILE__`）も `Core.dumpScope()` も使っていません。
  - `data-dev="false"` で開発モードを明示的に無効化できるようになりました。デモは `data-dev` を指定していないため、ローカルホストで開くと従来どおり開発モードが有効になります。
- 単体 80 件、E2E 22 件が通過しました。E2E は `demo/cdn.html`・`demo/admin-table.html`・`demo/modal-copy.html`・`demo/dialog-label.html` が jsDelivr 上の `haori@0.45.2` を実際に読み込んで確認しています。

## 0.5.30 - 2026-08-21

配布物（`dist`）の内容は変わりません。参照するコアの更新と、npm 公開の仕組みの変更です。

- デモ・README が参照するコア Haori.js を `0.44.1` から `0.45.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.45.0 / 0.45.1 に、このパッケージへの破壊的変更はありません。** 不具合修正 2 件と開発モードの診断 1 件です。`data-each` の行の中で確定した編集が、そのコミット自身の再描画で失われる問題と、行への `data-{event}-copy` がコピーしていないキーの編集を巻き戻す問題の修正、および型の食い違う厳密比較の警告です。
  - **本パッケージが通らない経路です**（`src`・`demo`・`playwright` に `data-form-list` の編集可能な行、`data-attr-selected` / `data-attr-checked`、行操作（`data-{event}-row-*`）の宣言はありません。`demo/modal-copy.html` の `data-click-copy` はコピー先がモーダルで、編集可能な行ではありません）。
  - 開発モードの警告も対象外です（デモは開発モードを有効にしておらず、`demo/admin-table.html` の `===` は文字列同士の比較です）。
  - 本パッケージは `window.Haori` を Proxy で包んで UI 系メソッドだけを差し替えます。
- **npm 公開の認証を長期トークンから Trusted Publishing（OIDC）へ変更しました**（`.github/workflows/publish-on-release.yml`）。`NPM_TOKEN` の管理と失効による公開失敗が無くなり、出自証明（provenance）が自動で付きます。Trusted Publishing は npm 11.5.1 以降が必要なため、公開ジョブでは公開に使う CLI だけ `npm@^11` へ入れ替えます。
- 単体 80 件、E2E 22 件が通過しました。E2E は `demo/cdn.html`・`demo/admin-table.html`・`demo/modal-copy.html`・`demo/dialog-label.html` が jsDelivr 上の `haori@0.45.1` を実際に読み込んで確認しています。

## 0.5.29 - 2026-08-18

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.44.0` から `0.44.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.44.1 に、このパッケージへの破壊的変更はありません。** 不具合修正 1 件です。`readonly` の入力欄が、フォーカス中は宣言バインド（`data-attr-value` / `value="{{式}}"`）の評価結果に追従しなかった問題の修正です。他の項目から算出した値を入れた欄がタブ移動の行き先になると、値が古いまま残っていました。
  - **本パッケージが通らない経路**です（`src`・`demo`・`playwright` に `readonly` の入力欄はありません。`data-attr-value` の宣言は `demo/modal-copy.html` の `type="hidden"` の欄だけで、非表示の欄はフォーカスされないため今回の修正の前後で挙動が変わりません）。
  - 本パッケージは `window.Haori` を Proxy で包んで UI 系メソッドだけを差し替えます。
- 単体 80 件、E2E 22 件が通過しました。E2E は `demo/cdn.html`・`demo/admin-table.html`・`demo/modal-copy.html`・`demo/dialog-label.html` が jsDelivr 上の `haori@0.44.1` を実際に読み込んで確認しています。

## 0.5.28 - 2026-08-17

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.43.1` から `0.44.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.44.0 に、このパッケージへの破壊的変更はありません。** 追加 1 件と不具合修正 1 件です。
  - 追加は `data-value-type`（入力欄の収集値の型を `boolean` / `number` / `string` で宣言する属性）です。宣言しない限り従来どおりのため、既存のデモ・利用例に影響しません。
  - 修正は、リセット（`data-{event}-reset` / `-reset-before`）が `<form>` でない要素を対象にしたときに、その要素を一時的な `<form>` へ移して元へ戻していた実装を、DOM の構造を変えない方式へ改めたものです。**本パッケージが通らない経路**です（`src`・`demo`・`playwright` に `data-{event}-reset` 系と `data-fetch-bind` の宣言はありません）。
  - 本パッケージは `window.Haori` を Proxy で包んで UI 系メソッドだけを差し替えます。
- 単体 80 件、E2E 22 件が通過しました。E2E は `demo/cdn.html`・`demo/admin-table.html`・`demo/modal-copy.html`・`demo/dialog-label.html` が jsDelivr 上の `haori@0.44.0` を実際に読み込んで確認しています。

## 0.5.27 - 2026-08-06

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.43.0` から `0.43.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.43.1 に、このパッケージへの破壊的変更はありません。** 不具合修正 1 件です。欄から出ずに打鍵した直後にクリア（`data-{event}-reset`）を押すと、フォーカスがボタンへ移らない環境（Safari の `<button>` のクリック、スクリプトからの `click()`）で、編集していない他の欄まで初期化が見送られていた問題の修正です。
  - 修正の対象は、`change` による編集の記録の時点、双方向コミットが運ぶ値の権威、コミットの入力欄への書き戻しの 3 箇所です。**いずれも本パッケージが通らない経路**です（`src`・`demo`・`playwright` に `data-{event}-reset` 系の宣言はなく、値の収集・入力欄への書き戻しにも関与しません）。
  - 本パッケージは `window.Haori` を Proxy で包んで UI 系メソッドだけを差し替えます。
- 単体 80 件、E2E 22 件が通過しました。E2E は `demo/cdn.html`・`demo/admin-table.html`・`demo/modal-copy.html`・`demo/dialog-label.html` が jsDelivr 上の `haori@0.43.1` を実際に読み込んで確認しています。

## 0.5.26 - 2026-08-06

確認ダイアログのボタン文言を、**HTML の属性だけ**で設定できるようにしました。`install()` を呼ぶための JavaScript が不要になります。あわせて参照するコアを更新しました。

- **`<script>` タグの属性で設定できるようにしました**（`data-dialog-ok-label` / `data-dialog-cancel-label`）。IIFE 版を `<script src>` で読み込む構成で、読み込み時に自身のタグの属性を読みます。コア Haori.js が自身の `<script>` タグから `data-prefix` などを読むのと同じ方式です。
- **`<html>` / `<body>` の属性でも設定できるようにしました**（`data-haori-dialog-ok-label` / `data-haori-dialog-cancel-label`）。ESM 版を `import` する構成では、HTML 仕様により自身の `<script>` タグを特定できないため、こちらを使います。
- 優先順位は「`install()` の引数 > `<script>` タグの属性 > `<html>` > `<body>` > 既定値（英語）」です。**既定値は変えていません。** 宣言も引数も無ければ従来どおり `OK` / `Cancel` です。
- 空文字（空白のみ）は未指定として扱い、既定値を使います（文言の無いボタンを作らないため）。
- ボタンの識別属性（`data-haori-confirm-ok` / `data-haori-confirm-cancel` / `data-haori-dialog-ok`）は文言に関わらず変わりません。
- `<body>` の属性は読み込みの時点で `<body>` が解析済みである必要があります。`<head>` で読み込む構成では `<html>` か `<script>` タグの属性を使ってください。
- 宣言で設定できるのはボタンの 2 文言です。他の `install` オプションは従来どおり引数で指定します。
- 一度 `install()` の引数で指定した文言は、文言を省略した再 `install()` でも保持され、宣言では上書きされません（`uninstall()` で解除）。
- デモに「ボタン文言デモ」（`demo/dialog-label.html`）を追加しました。**ページに独自のスクリプトがなく**、`<script>` タグの属性で OK、`<html>` の属性でキャンセルを設定しています。E2E がこのページで実際の IIFE 配布物を読み込んで確認します。
- 参照するコア Haori.js の版数が、デモと README の全箇所で揃っていることを検査するテストを追加しました。コアの版数は `scripts/sync-version.mjs` の対象外で手作業のため、リリース時の取り残しを機械的に止めます。
- デモ・README が参照するコア Haori.js を `0.42.0` から `0.43.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、`demo/dialog-label.html`、README / README.ja の CDN 利用例）。
- **コア 0.43.0 に、このパッケージへの破壊的変更はありません。** 履歴を置き換える遷移（`data-{event}-redirect-replace`）の追加と、リセットに重なった入力が宣言バインドの欄で消える不具合の修正です。
  - どちらの経路も使っていないことを確認しました。`src`・`demo`・`playwright` に `data-{event}-redirect` 系と `data-{event}-reset` 系の宣言はありません。`demo/modal-copy.html` の `data-attr-value="{{appealId}}"` は宣言バインドですが、同じ画面にリセットの宣言が無いため修正された経路を通りません。
  - 本パッケージは値の収集・入力欄への書き戻し・遷移に関与せず、`window.Haori` を Proxy で包んで UI 系メソッドだけを差し替えます。
- 単体 80 件、E2E 22 件が通過しました。E2E は `demo/cdn.html`・`demo/admin-table.html`・`demo/modal-copy.html`・`demo/dialog-label.html` が jsDelivr 上の `haori@0.43.0` を実際に読み込んで確認しています。

## 0.5.25 - 2026-08-06

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.41.4` から `0.42.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
- **コア 0.42.0 に、このパッケージへの破壊的変更はありません。** 不具合修正 5 件（式評価の遮断を素通りできる問題、二重送信、`data-form-detach` の無効化、`data-form-list` を併記したチェックボックス群の収集、送信中のチェックボックス群の保護）と、仕様書への明記です。
  - コア側で**既存の画面の挙動が変わる**のは 3 点です。`type="number"` が数値として採用する文字列を HTML の数値文法に限定（`"0x10"` が `16` ではなく `null` になる）、`click` 手続きのロックを応答が返るまで保持、コンテナへ付けた `data-form-detach` が配下すべてに効く。
- コア 0.42.0 の変更に対し、ライブラリ本体（`src`）とデモの改修はいずれも不要です。**変わった経路を使っていない**ことを確認しました。
  - `src`・`demo`・`playwright` に `data-form-detach`・`data-form-list`・`type="number"`・`data-input-*`・`data-click-no-disabled` の宣言はありません。
  - `demo/checkbox-radio.html` のラジオはスタイルの見本で、バインドも収集もしていません。`src/message.ts` が同名ラジオを DOM から引くのは検証メッセージの配置先を決めるためで、コアの収集・保護とは別経路です。
  - `click` のロックが長くなる変更は、フェッチを伴わない `data-click-copy` / `data-click-run` にも及びます（デモが使うのはこの 2 つ）。ボタンが `disabled` のままになる時間が反映の完了まで延びるだけで、デモの操作と E2E の確認には影響しませんでした。
  - 本パッケージは値の収集・入力欄への書き戻しに関与せず、`window.Haori` を Proxy で包んで UI 系メソッドだけを差し替えます。
- 単体 69 件、E2E 21 件が通過しました。E2E は `demo/cdn.html`・`demo/admin-table.html`・`demo/modal-copy.html` が jsDelivr 上の `haori@0.42.0` を実際に読み込んで確認しています。

## 0.5.24 - 2026-08-05

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.41.2` から `0.41.4` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
- **コア 0.41.3 / 0.41.4 に破壊的変更はありません。** 不具合修正 2 件と、テスト基盤の追加、仕様書への明記です。
  - 0.41.3: 打鍵を伴わない手段（貼り付け・IME 確定・スクリプトからの代入）で入れた値が、行への書き戻しで消える問題の修正（0.41.2 で作り込んだ回帰）。
  - 0.41.4: リセット（`data-{event}-reset`）の途中に打った文字・貼り付けた値が消える問題の修正。あわせて不変条件の常時検査（内部値をバインドデータより先に進めない）と、入力手段の軸を網羅したテストがコア側に入りました。
- コア 0.41.3 / 0.41.4 の変更に対し、ライブラリ本体（`src`）とデモの改修はいずれも不要です。**修正された経路を通らない**ことを確認しました（`src`・`demo`・`playwright` に `data-input-*` の宣言と `data-{event}-reset` の宣言はありません）。本パッケージは値の収集・入力欄への書き戻しに関与せず、`window.Haori` を Proxy で包んで UI 系メソッドだけを差し替えます。
- 単体 69 件、E2E 21 件が通過しました。E2E は `demo/cdn.html`・`demo/admin-table.html`・`demo/modal-copy.html` が jsDelivr 上の `haori@0.41.4` を実際に読み込んで確認しています。

## 0.5.23 - 2026-08-05

表示アニメーション中の操作が失われる不具合の修正 2 件と、ボタン文言の設定追加 1 件です。配布物（`dist`）の内容が変わります。

- **確認ダイアログのフェードイン中に押した操作が無視され、確認が閉じない問題を修正しました**（報告 AI）。Bootstrap は表示アニメーション中の `hide()` を無視するため、フェードイン中（既定 0.15 秒）の押下では `hidden.bs.modal` が発火せず Promise が解決しませんでした。押下ハンドラを `{ once: true }` で登録していたため、無視された 1 回目でハンドラが外れ、押し直しても効かない状態になっていました。報告元の実測では 8 回に 1 回（12%）発生し、そのとき送信（`data-click-fetch`）も実行されていません。
  - 表示完了（`shown.bs.modal`）を待ち、フェードイン中の押下は**閉じる要求として保持して表示完了後に閉じる**ようにしました。押下ハンドラの `{ once: true }` は外し、受け付けるのは最初の要求だけとしました（フェードイン中に OK とキャンセルが続けて押された場合は先に押された結果で確定します）。
  - `dialog()` も同じ構造だったため併せて修正しました。
  - 戻り値の仕様と識別属性は変えていません。
- **`closeDialog()` も、フェードイン中に呼ぶと無視されて Modal が開いたまま残る状態でした**（報告 AI と同種。未報告分を洗い出して修正）。導入時に `show.bs.modal` / `shown.bs.modal` を document で購読して表示アニメーション中の Modal を把握し、その間に呼ばれた場合だけ表示完了を待ってから閉じます。Bootstrap の Modal イベントはバブリングするため、`data-bs-toggle` などでアプリが直接開いた Modal も対象になります。購読は `uninstall()` で解除します。
  - 表示完了後の `closeDialog()` は従来どおり即座に閉じます。戻り値の契約（待たずに解決する）も変えていません。
- **dialog / confirm のボタン文言を install 設定で差し替えられるようにしました**（報告 AH）。`dialogOkLabel`（dialog と confirm の OK。既定 `'OK'`）と `dialogCancelLabel`（confirm のキャンセル。既定 `'Cancel'`）を追加しました。日本語の画面で本文だけが日本語、ボタンが英語になる状態を解消できます。
  - 既定値は英語のままなので、設定しなければ従来と同じ表示です。
  - 識別属性（`data-haori-confirm-ok` / `data-haori-confirm-cancel` / `data-haori-dialog-ok`）は文言に関わらず変わりません。
  - 再 install で文言を省略した場合は、前回の設定を引き継ぎます（`dialogTitle` と同じ扱い）。
- デモ・README が参照するコア Haori.js を `0.41.1` から `0.41.2` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
  - **コア 0.41.2 に破壊的変更はありません。** 不具合修正 1 件（反映待ちの書き込みが打鍵中の文字を消す問題）と、仕様書への明記 1 件（打鍵が編集として扱われる範囲）です。
  - コア 0.41.2 の変更に対し、ライブラリ本体（`src`）とデモの改修はいずれも不要です。修正は `input` イベント時の編集の記録を広げるもので、本パッケージは値の収集・入力欄への書き戻しに関与しません（`window.Haori` を Proxy で包み、UI 系メソッドだけを差し替えます）。デモにも `data-input-*` の宣言はありません。
- 単体 69 件、E2E 21 件が通過しました。単体では Modal スタブをフェードイン（`hide()` を表示中は無視する）を再現するものへ差し替えたため、修正前は dialog 系 18 件のうち 16 件と、`closeDialog` の回帰 1 件が失敗します。E2E には実機 Chrome でフェードイン中に OK を押すケースを追加しました（修正前のビルドでは確認が開いたまま残り、呼び出し元へ結果が返りません）。E2E は `demo/cdn.html`・`demo/admin-table.html`・`demo/modal-copy.html` が jsDelivr 上の `haori@0.41.2` を実際に読み込んで確認しています。

## 0.5.22 - 2026-08-04

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.41.0` から `0.41.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
- **コア 0.41.1 に破壊的変更はありません。** 不具合修正 1 件（画面外の入力欄で検証メッセージが表示されない問題）と、仕様書への明記 1 件（検証 UI の表示タイミング）です。
- コア 0.41.1 の変更に対し、ライブラリ本体（`src`）とデモの改修はいずれも不要です。**修正された経路を通らない**ことを確認しました。
  - 修正は `data-{event}-validate` による検証失敗時の表示処理だけを変えるものです。ライブラリ本体とデモには `data-{event}-validate` の宣言も `required` 属性も無いため、この経路に入りません。
  - デモのスクロール関連の宣言（`demo/admin-table.html` の `data-each-visible-root` / `data-intersect-root`）は可視範囲と交差監視の指定で、検証 UI とは無関係です。
  - 画面内に収まっている入力欄の振る舞いはコア側でも変わっていません。
- 単体 58 件、E2E 20 件が通過しました（`demo/cdn.html`・`demo/admin-table.html`・`demo/modal-copy.html` は jsDelivr 上の `haori@0.41.1` を実際に読み込んで動作を確認しています）。

## 0.5.21 - 2026-08-04

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.40.0` から `0.41.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
- **コア 0.41.0 に破壊的変更はありません。** 不具合修正 3 件と仕様書の明確化 4 件です。
- コア 0.41.0 の変更に対し、ライブラリ本体（`src`）とデモの改修はいずれも不要です。影響の確認結果は次のとおりです。
  - **`data-each-key` の値が重複したときの行の取り違えを修正しました**。デモの `data-each-key` は `demo/admin-table.html` の `id`（5 ページ分 100 件がすべて一意）と `demo/modal-copy.html` の `appealId`（3 件が一意）で、いずれも重複しません。キーが一意な場合の対応付けは修正前と同一です。
  - **行への書き込み（`data-{event}-copy` / `data-{event}-bind` が行要素に解決した場合）で、重複キーの 2 行目以降が 1 行目のレコードへ入る問題を修正しました**。`demo/modal-copy.html` の `data-click-copy` はモーダル（`#acceptModal`）を指しており行要素ではないため、この経路を通りません。
  - **`data-each` の取得元と `data-form-list` の収集先が別の配列になる構成の修正**。デモに `data-form-list` の宣言はありません。
  - **`data-if` で隠した値が保存値・送信データに残る問題の修正**。デモに `data-if` による入力欄の出し分けはありません。
  - **仕様書の明確化 4 件**（JSON 形式の送信データ属性のテンプレート式、`data-each-key` の一意性、交差監視の送信データ属性名、`_poll` の非ミラー）。いずれも実装の振る舞いは変わりません。交差監視については `demo/admin-table.html` が `data-intersect-fetch` を使いますが、送信データ属性（`data-intersect-data`）は指定していません。
- 単体 58 件、E2E 20 件が通過しました（`demo/cdn.html`・`demo/admin-table.html`・`demo/modal-copy.html` は jsDelivr 上の `haori@0.41.0` を実際に読み込んで動作を確認しています）。

## 0.5.20 - 2026-08-04

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.39.2` から `0.40.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
- **コア 0.40.0 には破壊的変更が 1 件ありますが、本パッケージは影響を受けません。** `Haori.Core.setBindingData()` の第 3 引数以降が省略可能な 1 つのオブジェクトへまとまりましたが、本パッケージはこのメソッドを**呼び出しません**。`window.Haori` を Proxy で包み、`dialog` / `confirm` / `toast` / メッセージ系の UI メソッドだけを差し替えて、それ以外は元の実装へそのまま委譲します（`src/install.ts`）。委譲されていることは `tests/install.test.ts` が固定しています。
- コア 0.40.0 の変更に対し、ライブラリ本体（`src`）とデモの改修はいずれも不要です。0.40.0 は値の供給と利用者の編集のどちらが勝つかを構造で決める変更で、本パッケージはそのいずれにも関与しません。影響の確認結果は次のとおりです。
  - **通番と種別による権威の解決に統一されました**。適用可否の判定はコア内部の宛先（入力欄とバインドデータの経路）で行われ、宣言の書き方も既定の振る舞いも変わりません。
  - **`data-bind` 属性へのミラーの取りこぼしを修正しました**。取りこぼしが解消する方向の修正で、デモは属性を読んで状態を復元する構成ではありません。
  - **実行時に付与した `data-fetch` / `data-import` が実行されるようになりました**。デモは属性を実行時に付与しません（`data-intersect-fetch` は宣言済みの属性で、この経路とは別です）。
  - **入れ子の `data-each` で `data-each-key` の宣言を見つけられない問題を修正しました**。`demo/admin-table.html` と `demo/modal-copy.html` の `data-each` はいずれも 1 段で、入れ子はありません。
  - **リセットも 1 つの供給として後勝ちで解決すると仕様に明記されました**。デモに `data-{event}-reset` の宣言はありません。
- 単体 58 件、E2E 20 件が通過しました（`demo/cdn.html`・`demo/admin-table.html`・`demo/modal-copy.html` は jsDelivr 上の `haori@0.40.0` を実際に読み込んで動作を確認しています）。

## 0.5.19 - 2026-08-03

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.39.1` から `0.39.2` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
- コア 0.39.2 の変更に対し、ライブラリ本体（`src`）とデモの改修はいずれも不要です。9 件はすべて値の収集・入力欄への書き戻し・行の対応付け・式評価に関する修正で、本パッケージはそのいずれにも関与しません（`window.Haori` を Proxy で包み、`dialog` / `confirm` / `toast` / メッセージ系の UI メソッドだけを差し替えます）。影響の確認結果は次のとおりです。
  - **リセットに割り込む書き戻しを止めました**。デモに `data-{event}-reset` の宣言はありません。
  - **行の挿入・削除で後続の行の入力欄がずれる問題と、行の値の取り違えを修正しました**。デモに `data-form-list`（編集可能な行リスト）の宣言はありません。`demo/admin-table.html` と `demo/modal-copy.html` の `data-each` は表示専用で、いずれも `data-each-key` を宣言済みです。
  - **外部から `data-bind` 属性を書き換えたときに配下を再評価するようになりました**。本パッケージは `data-bind` 属性を書き換えません（バインドデータの更新はコア API へ委譲します）。
  - **ストレージ参照が例外になる環境で式評価が失敗する問題を修正しました**。コア側の修正で、本パッケージからの利用条件は変わりません。
  - **収集値の重ね合わせで `__proto__` などを読み飛ばすようになりました**。本パッケージはフォーム値を収集しません。
- 編集可能な行リスト（`data-form-list` と `data-each` の併用）を使う利用側では、コア 0.39.2 から `data-each-key` の宣言が推奨になりました。本パッケージのデモは該当しません。
- 単体 58 件、E2E 20 件が通過しました（`demo/cdn.html`・`demo/admin-table.html`・`demo/modal-copy.html` は jsDelivr 上の `haori@0.39.2` を実際に読み込んで動作を確認しています）。

## 0.5.18 - 2026-08-03

配布物（`dist`）の内容は変わりません。参照するコアの更新だけです。

- デモ・README が参照するコア Haori.js を `0.39.0` から `0.39.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
- コア 0.39.1 の変更に対し、ライブラリ本体（`src`）とデモの改修はいずれも不要です。5 件はすべて値収集・入力欄への書き戻し・条件式の評価スコープに関する修正で、本パッケージはそのいずれにも関与しません（`window.Haori` を Proxy で包んで UI 系メソッドだけを差し替えます）。影響の確認結果は次のとおりです。
  - **収集が内部値を書き換えなくなりました**（0.39.0 の回帰修正）。デモに `data-validity` の宣言はなく、入力の確定を続けて行う画面もありません。
  - **チェック状態の判定に DOM の送信値を使うようになりました**。`demo/checkbox-radio.html` のチェックボックス・ラジオはメッセージ表示のデモで、バインドデータからの書き戻し対象ではありません。
  - **候補を `data-each` で流し込む `<select>` へ、候補が揃った時点で値を載せ直すようになりました**。デモに該当する構成はありません。
  - **反映待ちの間に来た値が捨てられなくなり、待機中の利用者編集が保護されるようになりました**。`demo/modal-copy.html` の `data-click-copy` は行の値をまとめて 1 回反映するため、同一フレームで二重に反映する経路はありません。
  - **条件式の評価スコープの修正**: デモに `data-validity` / `data-{event}-if` の宣言はありません。
- 単体 58 件、E2E 20 件が通過しました（`demo/cdn.html`・`demo/admin-table.html`・`demo/modal-copy.html` は jsDelivr 上の `haori@0.39.1` を実際に読み込んで動作を確認しています）。

## 0.5.17 - 2026-08-02

配布物（`dist`）の内容は変わりません。参照するコアの更新と、デモページ・開発時の検査・記述様式の修正です。

- デモ・README が参照するコア Haori.js を `0.38.0` から `0.39.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
- コア 0.39.0 の変更に対し、ライブラリ本体（`src`）とデモの改修はいずれも不要です。影響の確認結果は次のとおりです。
  - **値収集が DOM を真とするようになりました**（イベントを伴わない `element.value` への代入も収集されます。同名グループの checkbox / radio でチェック済みの値も DOM の `value` から取ります）。本パッケージは値収集に関与せず（`window.Haori` を Proxy で包んで UI 系メソッドだけを差し替えます）、デモの入力欄も宣言バインドか利用者操作で値が入るため、DOM と内部値は一致しており収集結果は変わりません。
    - `demo/modal-copy.html` の `<input type="hidden" name="appealId" data-attr-value="{{appealId}}">` は、宣言バインドが `value` 属性・`element.value`・内部値を同じ描画キュータスクで揃えるため変化しません。
    - `demo/checkbox-radio.html` のチェックボックス・ラジオはメッセージ表示のデモで、`<form>` の値収集の対象ではありません。
  - **`data-import` で取り込んだ断片が、取り込み側のバインドスコープを継承するようになりました。** `src/collapse_persist.ts` は「後から挿入された断片にも折りたたみ状態を復元する」処理を持ちますが、MutationObserver で追加ノードを拾って属性を復元するだけで、式の評価スコープには依存しません。
  - 開発モード診断の誤警告修正: 警告出力のみの変更で、式の評価結果は変わりません。
- 単体 58 件、E2E 20 件が通過しました（`demo/cdn.html`・`demo/admin-table.html`・`demo/modal-copy.html` は jsDelivr 上の `haori@0.39.0` を実際に読み込んで動作を確認しています）。
- **デモ 2 ページが読み込む haori-bootstrap の版数が取り残されていた問題を修正しました**。`demo/admin-table.html` と `demo/modal-copy.html` は `0.5.3` を読み込み続けており、13 版分ドリフトしていました。`scripts/sync-version.mjs` の更新対象が `demo/cdn.html` だけだったためです。この 2 ページの E2E は、コアは最新でも本パッケージは公開済み `0.5.3` との組み合わせを見ていました。
  - 2 ページを `sync-version` の更新対象に追加し、`npm version` で他のページと一緒に追従するようにしました（`package.json` の `version` スクリプトの `git add` 対象にも追加）。
  - 公開 IIFE の URL を差し替えるパターンを共通化し、追加漏れが起きにくいようにしました。
  - 参照を公開済みの `0.5.16` へ更新しました。E2E 20 件が、`haori@0.38.0` と `haori-bootstrap@0.5.16` の組み合わせで通過します。
- **`npm run lint` が 281 件のエラーで失敗していた問題を修正しました**。すべて `.mamori/`（Mamori Inspector がローカルに置くディレクトリ。`.git/info/exclude` で除外済みでリポジトリの管理対象外）の 28 ファイル由来でした。`eslint.config.js` の除外に `.mamori` と `test-results` を追加しました。ライブラリのコードに指摘はありません。
- **`npm run format:check` が 34 ファイルで失敗していた問題を修正しました**。
  - Prettier の設定ファイルがありませんでした。既定値で整形するとコード全体の体裁が変わってしまうため、既存の記述様式を測って `.prettierrc.json` に落としました（`printWidth: 100`、`.ts` はシングルクォート、`demo` 配下の `.js` / `.html` はダブルクォート）。桁幅は 80 / 90 / 96 / 100 / 110 を試し、既存コードとの差分が最小になる 100 を採りました。
  - 失敗のうち約半分は改行コードだけの不一致でした。`.gitattributes` に `* text=auto eol=lf` を宣言し、作業ツリーの改行を LF に統一しました（リポジトリに格納される内容は従来から LF のため、差分は生じません）。Windows で `core.autocrlf=true` の場合、この宣言が無いと作業ツリーが CRLF になり、改行だけを理由に失敗します。
  - 残る差は `npm run format` で解消しました。処理の変更はありません。iife 版のビルド成果物はバイト単位で一致し、ES 版は空白を除去すると完全に一致します（折り返し位置だけの差）。
- `npm test` の `posttest` へ `lint` と `format:check` を追加しました。CI は `npm run test` を実行するため、検査漏れが CI とローカルの両方で検知されます。

## 0.5.16 - 2026-08-01

- デモ・README が参照するコア Haori.js を `0.37.1` から `0.38.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
- コア 0.38.0 の変更に対し、ライブラリ本体（`src`）とデモの改修はいずれも不要です。影響の確認結果は次のとおりです。
  - **ブラウザのグローバル `window.Haori` の形が変わりました**（モジュールの名前空間オブジェクト → `Haori` クラス本体）。本パッケージは `window.Haori` を Proxy で包んで UI 系メソッドだけを差し替えるため、包む対象が関数（クラス）になっても成立します。実コア 0.38.0 の配布物と本パッケージのビルドを同一 window へ載せて確認しました。
    - 差し替え後も `Haori.Core` / `Haori.Env` / `Haori.Form` / `Haori.version` / `Haori.waitForRenders` / `Haori.enhancers` が素通しされます。
    - 静的ゲッターの `Haori.runtime` も Proxy 経由で読めます。
    - `uninstall()` で元のグローバルと `runtime` が復元されます。
    - **`install({runtime})` が実際に効くようになりました**。0.37.1 以前のグローバルには `setRuntime` が無く、`Haori.setRuntime が利用できません。runtime 設定は無視されます。` を警告して設定を捨てていました。0.38.0 ではクラスの静的 API として公開されるため、警告は出ず設定が反映されます。本パッケージ側のコード変更は不要です。
  - 0.38.0 の行イベント（`haori:rowadd` / `haori:rowremove` / `haori:rowmove`）と `haori:ready` の実装: いずれも購読しなければ何も起こらない追加です。`src`・`demo`・`tests` にこれらの購読はありません。
  - 0.38.0 の「編集可能な行への書き戻し」の不具合修正 3 件: 対象は `data-each` と `data-form-list` を併用した行です。`src`・`demo`・`tests` に `data-form-list` の指定はありません。
  - 0.38.0 の開発モード診断の誤警告修正: 開発モードでの警告出力のみの変更で、式の評価結果は変わりません。
  - 0.38.0 の公開デモサイトの修正・移行注記の追加: いずれもコア側のリポジトリ内の変更で、本パッケージへの影響はありません。
- 単体 58 件、E2E 20 件が通過しました（`demo/cdn.html`・`demo/admin-table.html`・`demo/modal-copy.html` は jsDelivr 上の `haori@0.38.0` を実際に読み込んで動作を確認しています）。
  - なお `demo/admin-table.html` と `demo/modal-copy.html` が読み込む haori-bootstrap 側は `0.5.3` 固定のままです（`scripts/sync-version.mjs` の更新対象に入っていません）。この 2 ページの E2E は、コアは 0.38.0、本パッケージは公開済み `0.5.3` の組み合わせを見ています。作業ツリーのコードとコア 0.38.0 の組み合わせは、上記の直接確認で担保しています。

## 0.5.15 - 2026-07-31

- デモ・README が参照するコア Haori.js を `0.32.0` から `0.37.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
- コア 0.33.0 〜 0.37.1 の変更に対し、ライブラリ本体（`src`）の改修は不要です。デモは 1 か所の書き方を更新しました（下記 0.33.0）。影響の確認結果は次のとおりです。
  - 0.33.0（編集可能な行への `data-{event}-copy` / `-bind` を配列要素へ書き戻す）: 行への書き戻しは `data-each` と `data-form-list` を併用した行が対象で、`src`・`demo`・`tests` に `data-form-list` の指定はありません。ただし同じ変更で**コピー元の解釈が「その要素自身が持つ値」に変わり**（祖先から継承した値を含めない）、ボタン自身を暗黙のコピー元にしていた `demo/modal-copy.html` の「行 → 共有モーダル」は何もコピーされなくなりました。行に一意な id を付けて `data-click-copy-source="#appeal-row-{{appealId}}"` で行を明示するように更新しました（コア側のデモと同じ書き方です）。
  - 0.34.0（`data-validity` / `data-{event}-if` による手続きのブロック）: これらの属性の指定はありません。
  - 0.35.0（バインド後に実行するアクション属性を使用直前に評価）: `data-click-toast` / `data-click-dialog` の属性値の評価タイミングが変わりますが、差し替える `toast` / `dialog` は評価済みの文字列を受け取るため改修は不要です。デモの宣言はいずれも `{{}}` を含まない静的な文字列です。
  - 0.36.0（行の値反映で解決済みの宣言バインドを優先、別スコープ供給キーの診断）: 対象は `data-each` の行単位の値反映です。`data-attr-value` を使うのは `demo/modal-copy.html` の共有モーダル内の hidden 1 か所で、行の外にあるため対象外です。
  - 0.37.0（`data-enhance` / `data-enhance-new` による外部ライブラリ連携）: 宣言が無ければ何も起こらない追加機能です。本パッケージは `window.Haori` を Proxy で包んで UI 系メソッドだけを差し替えるため、`Haori.enhancers` の参照はそのまま素通しされます。
  - 0.37.1（`data-prefix` で接頭辞を変えたページでの式評価の修正）: `data-prefix` の指定はありません。
- 単体 58 件、E2E 20 件が通過しました（`demo/admin-table.html` と `demo/modal-copy.html` は jsDelivr 上の `haori@0.37.1` を実際に読み込んで動作を確認しています）。

## 0.5.14 - 2026-07-30

- デモ・README が参照するコア Haori.js を `0.31.0` から `0.32.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
- コア 0.32.0 の変更（`data-store` によるブラウザストレージ連携の追加、セレクタを値に取る属性でのテンプレート式評価）に対し、本パッケージのコード改修は不要です。影響の確認結果は次のとおりです。
  - `data-store` 系はすべて `data-store` を宣言した要素だけを対象とします。`src`・`demo`・`tests` に `data-store` の指定はありません。
  - 本パッケージも Bootstrap collapse の開閉状態を sessionStorage へ永続化しますが（`src/collapse_persist.ts`）、属性は `data-haori-persist`、キーは `haori-bootstrap:collapse:` 接頭辞で、コアの `data-store` とは属性もキー空間も重なりません。
  - セレクタ属性のテンプレート式評価は、`{{}}` を含まない静的なセレクタでは従来と同じ結果になります。本パッケージでセレクタを値に取る属性を使うのは `demo/admin-table.html` の `data-intersect-bind="#admin-state"` と `demo/modal-copy.html` の `data-click-copy="#acceptModal"` の 2 箇所だけで、いずれも静的です。
  - 差し替える UI 系メソッド（`dialog` / `confirm` / `toast` / `openDialog` / `closeDialog` / `addErrorMessage` / `addMessage` / `clearMessages`）は、バインドデータの更新やセレクタの解決に関与しません。
- 単体 58 件、E2E 20 件が通過しました（`demo/admin-table.html` と `demo/modal-copy.html` は jsDelivr 上の `haori@0.32.0` を実際に読み込んで動作を確認しています）。

## 0.5.13 - 2026-07-30

- デモ・README が参照するコア Haori.js を `0.30.1` から `0.31.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
- コア 0.31.0 の変更（`data-form-arg` を指定したフォームへ祖先のバインドデータを反映する機能の追加）に対し、本パッケージのコード改修は不要です。影響の確認結果は次のとおりです。
  - 変更はいずれも `data-form-arg` を指定したフォームだけを対象とします。`src`・`demo`・`tests` に `data-form-arg` の指定はありません（双方向コミットの土台、リセットの戻り先、初期表示・祖先更新時の反映のすべてが対象外）。
  - 差し替える UI 系メソッド（`dialog` / `confirm` / `toast` / `openDialog` / `closeDialog` / `addErrorMessage` / `addMessage` / `clearMessages`）は、いずれもフォーム値の書き戻しやバインドデータの更新に関与しません。
  - 送信後に行われた編集の保護がフォーム以外へのバインドにも適用されるようになりました。デモは `demo/admin-table.html` の `#admin-state` と `demo/modal-copy.html` のモーダルへバインドしますが、配下に `data-form-arg` フォームが無いため、追加された経路は該当なしで従来と同じ結果になります。
- 単体 58 件、E2E 20 件が通過しました（`demo/admin-table.html` と `demo/modal-copy.html` は jsDelivr 上の `haori@0.31.0` を実際に読み込んで動作を確認しています）。

## 0.5.12 - 2026-07-30

- デモ・README が参照するコア Haori.js を `0.30.0` から `0.30.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
- コア 0.30.1 の修正（キュー待ちの属性削除が後続の書き込みを消す競合）に対し、本パッケージのコード改修は不要です。影響の確認結果は次のとおりです。
  - 本パッケージはメッセージ表示を差し替えており（`addErrorMessage` / `addMessage` / `clearMessages`）、コアの `data-message` 属性への書き込みは使いません。表示・解除はいずれも DOM を同期的に操作します。したがってコアの不具合が報告している「フェッチエラー再試行時に `data-message` が付かない」現象は本パッケージでは起こりません。
  - ただし解除処理（`clearManagedMessages`）は管理用の印（`data-haori-invalid-target` / `data-haori-valid-target`）を DOM から直接削除するため、その削除はコアの `MutationObserver` の反映経路を通ります。競合が成立すると、直後に付け直した印がコア側の遅延削除で消され、次回の解除で `is-invalid` が外れずフィールドの赤い装飾が残ったままになり得ました。コア 0.30.1 でこの経路が解消され、本パッケージ側の対処は不要です。
  - コンテナ要素（`invalid-feedback` / `alert`）の追加・削除は要素の増減であり、属性削除の経路とは別のため影響を受けません。
- 単体 58 件、E2E 20 件が通過しました（`demo/admin-table.html` と `demo/modal-copy.html` は jsDelivr 上の `haori@0.30.1` を実際に読み込んで動作を確認しています）。

## 0.5.11 - 2026-07-29

- デモ・README が参照するコア Haori.js を `0.29.0` から `0.30.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
- コア 0.30.0 の変更に対し、本パッケージのコード改修は不要です。差し替える UI 系メソッド（`dialog` / `confirm` / `toast` / `openDialog` / `closeDialog` / `addErrorMessage` / `addMessage` / `clearMessages`）はいずれも式評価・バリデーション・フォーム値の書き戻しに関与しません。デモへの影響も次のとおり確認済みです。
  - `data-if` が偽の分岐をバリデーション対象から外す変更（配下のフォームコントロールへ `disabled` を付与）: デモの `data-if` は `demo/admin-table.html` の無限スクロール番兵（`data-if="hasMore"`）と「すべて表示しました」の 2 か所で、いずれも配下に入力要素を持たないため付与対象がありません。
  - 識別子として使えないバインドキーを式のスコープから外す変更: デモ・`src` にドットや記号を含む `name` やバインドキーはありません。追加された `haori.data` は任意利用のため既存の式に影響しません。
  - 入力要素の `data-{event}-bind` が編集済みの印を解除しなくなった修正: デモに `data-change-bind` / `data-input-bind` を使う箇所はありません。
  - `data-{event}-reset` で `data-each` の行が復元されるようになった修正: デモに `data-{event}-reset` / `-reset-before` を使う箇所はありません。
- 単体 58 件、E2E 20 件が通過しました（`demo/admin-table.html` と `demo/modal-copy.html` は jsDelivr 上の `haori@0.30.0` を実際に読み込んで動作を確認しています）。

## 0.5.10 - 2026-07-28

- デモ・README が参照するコア Haori.js を `0.28.0` から `0.29.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
- コア 0.29.0 は破壊的変更を含みますが、本パッケージのコード改修は不要です。差し替える UI 系メソッド（`dialog` / `confirm` / `toast` / `openDialog` / `closeDialog` / `addErrorMessage` / `addMessage` / `clearMessages`）はいずれも宣言バインドの再評価やフォーム値の書き戻しに関与しません。デモへの影響も次のとおり確認済みです。
  - 確定したユーザー編集を宣言バインドの再適用より優先する変更: デモの宣言バインドは `demo/modal-copy.html` の送信用 hidden（`data-attr-value="{{appealId}}"`）だけです。`type="hidden"` は利用者が編集できないため編集済みの印が付かず、再適用の抑止は働きません。加えて式が参照するキーと入力の `name` はどちらも `appealId` で一致しています。値の供給元である `data-click-copy` は印を解除する側の操作でもあります。
  - 双方向コミットが祖先のバインドデータをフォームへ焼き付けなくなった修正: デモのフォーム内の式が参照するキー（`appealId`）は `data-click-copy` がフォーム自身へ供給するため、祖先からの継承に依存していません。
  - `data-form-arg` のコミット先の修正: デモに `data-form-arg` を指定したフォームはありません。
  - `data-{event}-reset` の初期化の修正: デモに `data-{event}-reset` / `-reset-before` を使う箇所はありません。
  - 未解決参照の開発モード警告の追加: デモは開発モード（`data-dev`）を使用しないため出力されません。
- 単体 58 件、E2E 20 件が通過しました（`demo/admin-table.html` と `demo/modal-copy.html` は jsDelivr 上の `haori@0.29.0` を実際に読み込んで動作を確認しています）。

## 0.5.9 - 2026-07-28

- デモ・README が参照するコア Haori.js を `0.27.0` から `0.28.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
- コア 0.28.0 は破壊的変更を含みますが、本パッケージのコード改修は不要です。差し替える UI 系メソッド（`dialog` / `confirm` / `toast` / `openDialog` / `closeDialog` / `addErrorMessage` / `addMessage` / `clearMessages`）はいずれも描画の再評価やフォーム値の直列化に関与しません。デモへの影響も次のとおり確認済みです。
  - `data-each` の行が行外データの更新へ追従する変更: デモの `data-each`（`demo/admin-table.html` の `users`、`demo/modal-copy.html` の `appeals`）はいずれも `data-each-arg` を指定していないため、新しい規則では常に行の子孫を再評価する側になります。描画結果は変わらず、再評価の回数だけが増えます。行数は `admin-table` が可視範囲つきの一覧、`modal-copy` が数行のため、体感できる差はありません。
  - テキストで送る経路の入れ子データの直列化変更: デモに `data-form-list` の行データを GET で送る構成はありません。
  - 同名リスト（入力要素の `data-form-list`）の修正: デモに該当する構成はありません。
  - `<form>` の named access の修正: デモに `name="id"` の入力はなく、開発モード（`data-dev`）も使用していません。
  - 応答の書き戻しで送信後の編集を保護する変更: 保護は編集された入力欄のキーだけを上書きし直すもので、編集が無ければ応答がそのまま反映されます。デモの挙動は変わりません。
- 単体 58 件、E2E 20 件が通過しました（`demo/admin-table.html` と `demo/modal-copy.html` は jsDelivr 上の `haori@0.28.0` を実際に読み込んで動作を確認しています）。

## 0.5.8 - 2026-07-28

- デモ・README が参照するコア Haori.js を `0.26.2` から `0.27.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
- コア 0.27.0 は破壊的変更を含みますが、本パッケージのコード改修は不要です。差し替える UI 系メソッド（`dialog` / `confirm` / `toast` / `openDialog` / `closeDialog` / `addErrorMessage` / `addMessage` / `clearMessages`）はいずれも式評価やフォーム値の収集に関与しません。デモへの影響も次のとおり確認済みです。
  - 未解決参照を正常系として扱う変更（暗黙のオプショナルチェーン、判定する式の真偽決定）: デモの式が参照するキー（`hasMore` / `status` / `name` など）は `data-bind` の初期値と応答 JSON の双方で必ず供給されるため、未解決参照の経路に入りません。`data-intersect-disabled="{{!hasMore}}"` も `hasMore` が常に存在するため真偽決定の規則は働きません。
  - 式の識別子をグローバルへ解決しなくなった変更: デモの式で使う識別子と要素の `id` に重複はありません。`name` / `status` はブラウザの同名グローバルと重なりますが、いずれも行データから供給されるため解決結果は変わりません。
  - 宣言バインドの `value` 同期（`data-attr-value` の収集値反映）: `demo/modal-copy.html` の送信用 hidden が該当し、`data-click-copy` で複製した行の値が送信ペイロードへ載ることを E2E で確認しています。
  - demo ランタイムの通信の正規化: 本パッケージのデモは `data-runtime` を指定しないため対象外です。
- 単体 58 件、E2E 20 件が通過しました（CDN デモは jsDelivr 上の `haori@0.27.0` を実際に読み込んで確認）。デモ各ページの初期表示でコンソールエラーが増えていないことも確認済みです。

## 0.5.7 - 2026-07-26

- デモ・README が参照するコア Haori.js を `0.26.1` から `0.26.2` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
- コア 0.26.2 は、チェック状態（`checked` / `selected`）の収集値と内部値を DOM と一致させる修正です。boolean チェックボックス（`value="true"` / `value="false"`）の収集根拠を内部値から DOM の `checked` へ変更し、宣言バインド（`checked="{{式}}"` / `data-attr-checked` / `data-attr-selected`）でチェック状態を書き換えたときに内部値も同期するようになりました。
- 本パッケージのコード改修は不要です。差し替える UI 系メソッド（`dialog` / `confirm` / `toast` / `openDialog` / `closeDialog` / `addErrorMessage` / `addMessage` / `clearMessages`）はいずれもフォーム値の収集や属性評価に関与せず、デモにもチェックボックスを持つフォームは存在しないため、参照版数のみの更新です。

## 0.5.6 - 2026-07-26

- デモ・README が参照するコア Haori.js を `0.23.0` から `0.26.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
- コア 0.24.0 / 0.25.0 / 0.26.0 / 0.26.1 はいずれも本パッケージのコード改修を伴わないため、参照版数のみの更新です。内訳は次のとおりです。
  - 0.24.0（`<head>` / `<title>` の実行時バインド、`data-if` が false の分岐配下をフォーム値収集から除外）: 本パッケージは `<head>` 系の属性を使用せず、デモの `data-if` も `data-each` 行内の表示切替でフォーム配下にないため影響しません。
  - 0.25.0（組み込みヘルパー `haori.now` / `haori.today` の追加）: 追加のみで既存挙動の変更はなく、本パッケージは未使用です。
  - 0.26.0（`input[type=file]` の値収集、`data-each-rendered-change`、初期スキャン中に発火したイベントの保留・再生）: 初期化順序が変わり、イベントリスナーの登録が初期スキャンより前になりました。本パッケージの `autoEnable()` はスクリプト評価時に同期実行されるため、コアの保留解除（初期化完了時）より必ず先に install が完了し、保留された手続きからも差し替え済みの UI メソッドが使われます。挙動変更「フォームコンテナを持たない `change` / `input` で対象入力の値が送信データへ反映される」は、該当する構成がデモに存在しないため影響しません。
  - 0.26.1（連続編集時にフォームの書き戻しが古い収集値で巻き戻る不具合の修正）: コア内部の修正で、本パッケージが差し替える UI メソッドとは独立しています。
- `window.Haori` の差し替えは UI 系メソッド（`dialog` / `confirm` / `toast` / `openDialog` / `closeDialog` / `addErrorMessage` / `addMessage` / `clearMessages`）のみを Proxy で上書きし、それ以外はコア実装へ委譲する方式のため、コア側の API 追加による追随は不要です。

## 0.5.5 - 2026-06-22

- `openDialog`（`data-click-open` 経由を含む）でダイアログを開く際、対象 `.modal` 配下の管理メッセージ（`invalid-feedback` / `valid-feedback` / `alert` コンテナ）と `is-invalid` / `is-valid` 状態を表示前にクリアするようにしました。これにより、バリデーションエラーを表示したモーダルを一度閉じて再度開いたとき、前回のエラーメッセージや `is-invalid` 状態が残る不具合を修正しました。クリアは open 時のみで、`closeDialog` では行いません（閉じるアニメーション中に消えるのを避けるため）。なお、コア Haori.js 0.22.3 の同種クリアはネイティブ `<dialog>` ＋ コアの `data-message` 方式専用で、Bootstrap modal ＋ 本パッケージの管理メッセージには作用しないため、本パッケージ側での対応が必要でした。

## 0.5.4 - 2026-06-19

- `closeDialog` / `openDialog` に非 `.modal` 要素（例: モーダル内の閉じる/キャンセルボタン）が渡された際、その要素自体を破壊的に `.modal` 化し `hide()` していたため、ダイアログが閉じず押したボタンだけが `display:none` で消える不具合を修正しました。値を省略した `data-{event}-close` ではコア Haori.js が対象をトリガー要素自身（ボタン）に解決して `closeDialog(button)` を呼ぶため、本不具合が発生していました。
- 修正方針: `closeDialog` / `openDialog` に渡された要素が `.modal` でない場合は、要素を modal 化せず祖先方向で最も近い `.modal`（`element.closest('.modal')`）を対象に解決するようにしました。解決できない場合は `.modal` 付与を行わず reject し、コア実装へフォールバックします（フェイルセーフ）。要素が既に `.modal` の場合（明示セレクタ指定など）は従来どおりの挙動です。`prepareModalElement` が任意要素を `.modal` 化して hide する破壊的動作を廃止しました。

## 0.5.3 - 2026-06-15

- デモ・README が参照するコア Haori.js を `0.22.0` から `0.22.1` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
- コア 0.22.1 は 0.22.0 の `data-{event}-run` await のバグ修正です。`return` を書かない単一式の run（例 `data-click-run="save()"`）が await されず多重実行防止が効かなかった不具合を、単一式本体を `return (body)` で捕捉することで修正したものです。本変更はコア側の挙動修正であり、`window.Haori` 差し替え時の必須メソッド追加を伴わないため、本パッケージのコード改修は不要でした。`demo/admin-table.html` の `data-click-run="navigator.clipboard.writeText(...)"`（return 省略の単一式）は 0.22.1 で初めて await されますが、即時 settle するため挙動は実質不変です（コピー完了までボタンがロックされる点はむしろ堅牢化）。

- デモ・README が参照するコア Haori.js を `0.21.0` から最新版 `0.22.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、`demo/modal-copy.html`、README / README.ja の CDN 利用例）。
- コア 0.22.0 では `data-{event}-run` が Promise（thenable）戻り値を `await` し、`click` では await 中も多重実行防止ロックを保持するようになりました（async ハンドラの 2 度押しによる重複送信防止）。本変更はコア側の挙動変更であり、`window.Haori` 差し替え時の必須メソッド追加を伴わないため、本パッケージのコード改修は不要でした。`demo/admin-table.html` の `data-click-run="navigator.clipboard.writeText(...)"` は Promise を返しますが、即時 settle するため挙動は実質不変です（コピー完了までボタンがロックされる点はむしろ堅牢化）。

- デモ・README が参照するコア Haori.js を `0.19.0` から最新版 `0.21.0` に更新しました（`demo/cdn.html`、`demo/admin-table.html`、README / README.ja の CDN 利用例）。
- 管理画面デモ（`demo/admin-table.html`）のフッタ可視行範囲表示を、コア 0.21.0 で追加された `data-each-visible` による宣言的実装へ刷新しました。`data-each` の `<tbody>` に `data-each-visible="visible"` / `data-each-visible-root` / `data-each-visible-margin` を付与し、フッタを `{{visible.firstLabel}} - {{visible.lastLabel}} / {{total}} 件` で描画します。これに伴い可視行範囲を自前計算していた補助スクリプト `demo/admin-table.js` を削除しました（IntersectionObserver による行監視はコア側に移譲）。
- コア 0.20.1 で `window.Haori` 差し替え時の必須メソッドに `clearMessages` が追加されましたが、本パッケージは既に `clearMessages` を差し替え対象として公開済みのため対応は不要でした（append 方式メッセージ表示のフェッチ単位クリアはコア側 `handleFetchError` が担います）。
- 一覧行から共有 Bootstrap モーダルへ行のコンテキストを宣言的に渡すパターン（コアの `data-click-copy` / `-copy-params` を利用）のデモ `demo/modal-copy.html` を追加し、README / README.ja に解説を追記しました。手書きの `show.bs.modal` リスナーや行ごとのモーダル複製を不要にする使い方ガイドです（本パッケージのコード変更は伴いません）。

## 0.5.0 - 2026-06-13

- **破壊的変更:** 本パッケージが付与・参照する識別属性の接頭辞を、すべて `data-haori-bootstrap-*` から `data-haori-*` へ統一しました。旧 `data-haori-bootstrap-*` 属性は廃止されたため、旧属性を HTML に記述・参照している箇所（利用側の HTML、セレクタ、e2e テスト等）は新属性への更新が必要です。
- **破壊的変更:** `dialog` / `confirm` / `toast` が描画する要素の識別属性を、文言・ロケール非依存の e2e 向け安定セレクタとして整理しました。トースト: `data-haori-toast` / `data-haori-toast-container` / `data-haori-toast-accent` / `data-haori-toast-dismiss`。ダイアログ: 情報ダイアログ `data-haori-dialog`、確認ダイアログ `data-haori-confirm`（両者をルート属性で区別可能に）、OK ボタンはそれぞれ `data-haori-dialog-ok` / `data-haori-confirm-ok`、キャンセルは `data-haori-confirm-cancel`、タイトルは `data-haori-dialog-title`。旧 `data-haori-bootstrap-action="ok|cancel"` 属性は廃止しました。
- **破壊的変更:** collapse 永続化属性を `data-haori-bootstrap-persist` から `data-haori-persist` へ変更しました。利用側の HTML に付与している属性名の更新が必要です。
- **破壊的変更:** 管理対象メッセージ関連の内部属性を `data-haori-bootstrap-message-container` / `-owned` / `-invalid-target` / `-valid-target` から、それぞれ `data-haori-message-container` / `data-haori-owned` / `data-haori-invalid-target` / `data-haori-valid-target` へ変更しました。
- トーストのルート要素に正規化済みレベルを示す `data-haori-toast-level="success|warning|error|info"` を追加しました。これによりアクセントのクラス名を解析せずにレベルを検証できます。
- README / README.ja に「e2e 向け安定セレクタ」一覧を公開仕様として明記しました。
- 上記の unit テストと Playwright e2e テストを更新・追加しました。
- CDN デモ e2e の `#haori-version` 検証を、コア haori が `version` 文字列を公開する場合にも読み込み成功と判定できるよう緩和しました（`"loaded"` または版数文字列を許容）。
- デモ・テスト・README が参照するコア Haori.js を最新版 `0.19.0` に更新しました（`demo/cdn.html` の `haori@0.1.5`、`demo/admin-table.html` の `haori@0.14.0`、README の CDN 利用例）。あわせて `demo/admin-table.html` の `haori-bootstrap` 参照を旧 `0.3.2` から本リリース `0.5.0` へ更新しました。

## 0.4.0 - 2026-06-11

- Bootstrap collapse の開閉状態を sessionStorage へ宣言的に永続化する機能を追加しました。collapse 要素（`.collapse`）に `data-haori-bootstrap-persist="キー名"` を付与すると、`shown.bs.collapse` / `hidden.bs.collapse` を監視して開閉状態を保存し、ページ再訪時に復元します。`data-import` で後から挿入されたフラグメントにも `MutationObserver` で復元を適用し、復元時は紐づくトグル要素（`data-bs-toggle="collapse"`）の `aria-expanded` と `collapsed` クラスも同期します。`install()` で有効化、`uninstall()` で解除します。ストレージが利用できない環境（プライベートモード等）では黙って無効化します。
- 上記の unit テストを追加しました。

## 0.3.2 - 2026-06-03

- `install()` 時に `window.Haori` を UI 専用ファサードで全置換していたため、`Haori.Core` / `Haori.waitForRenders` / `Haori.version` などのコア API がブラウザのグローバルから消失していた問題を修正しました。Proxy で UI 系メソッド（dialog / confirm / toast / openDialog / closeDialog / addErrorMessage / addMessage / clearMessages）のみを差し替え、それ以外のコア API・名前付きエクスポートは元の Haori 実装へ委譲するようにしました。これにより、Playwright 等の外部テストから `Haori.waitForRenders()` や `Haori.Core.dumpScope()` を引き続き利用できます。
- コア API（`Core` / `waitForRenders` / `version` 等）の委譲と、UI 系メソッドの差し替えを検証する unit テストを追加しました。

## 0.3.1 - 2026-04-27

- `addMessage()` を追加し、success / warning / info を含むレベル付きメッセージを表示できるようにしました。
- `dialogTitle` を追加し、dialog と confirm にヘッダー付きタイトルを表示できるようにしました。
- `toastPosition` と `toastDelay` を追加し、トーストの表示位置と自動非表示時間を設定できるようにしました。
- トーストに閉じるボタンを追加し、任意のタイミングで dismiss できるようにしました。
- install / uninstall の再実行時に runtime や各種設定が正しく引き継がれるように改善しました。
- README、デモ、E2E / unit テストを更新し、新しい API と挙動を検証できるようにしました。

## 0.3.0 - 2026-04-24

- `install()` に `runtime` サポートを追加し、Bootstrap 経由の Haori で embedded モードと demo モードを切り替えられるようにしました。
- ブラウザデモ時 Procedure 挙動の提案書、README、README.ja を更新し、runtime オプションと demo の挙動を記載しました。
- runtime のインストールと再インストールの挙動を検証する回帰テストを追加しました。

## 0.2.0 - 2026-04-21

- npm パッケージ名を haori-js-bootstrap から haori-bootstrap に変更しました。
- 配布バンドルのファイル名を haori-bootstrap.js と haori-bootstrap.iife.js に変更しました。
- 新しいパッケージ名に合わせて、README、README.ja、デモページ、CDN 参照、リリース手順を更新しました。
- 旧パッケージ名を npm 上で非推奨にできるよう、移行案内を追加しました。

## 0.1.0 - 2026-04-21

- Haori.js Bootstrap の初回公開版です。
- GitHub Release の公開をきっかけに npm リリースを実行する自動化を追加しました。
- dist/ から生成した dist.zip をアップロードするリリース成果物の自動化を追加しました。
- npm でのインストール方法、CDN の利用方法、リリース手順を記載しました。