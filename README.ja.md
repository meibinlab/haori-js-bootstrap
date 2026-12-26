# Haori.js Bootstrap

Haori.js Bootstrap は、Haori.js 向けの Bootstrap ベース UI 拡張ライブラリです。

Version: 0.5.91

## 概要

- 正式名称: Haori.js Bootstrap
- パッケージ識別子: haori-bootstrap
- 参照元 Haori.js リポジトリ: https://github.com/meibinlab/haori-js
- GitHub リポジトリ: https://github.com/meibinlab/haori-js-bootstrap
- 対応 Bootstrap バージョン: 5.3.x
- 配布形式: ESM と IIFE

npm パッケージ名は `haori-js-bootstrap` から `haori-bootstrap` へ変更し、旧 package は deprecated にしました。既存利用者は新しい package 名へ移行してください。GitHub リポジトリ名は変更していません。

Haori.js の dialog、confirm、toast、openDialog、closeDialog、addErrorMessage、clearMessages などの UI 系静的メソッドを Bootstrap ベース実装へ差し替えつつ、既存の Procedure 連携を維持します。

## インストール

npm からインストールします。

```bash
npm install haori-bootstrap
```

利用時は、アプリケーション側で Haori.js と Bootstrap CSS/JS を別途読み込んでください。

## CDN 利用

ブラウザ直読み込み時は、次の順で依存を読み込みます。

1. Haori.js
2. Bootstrap CSS
3. bootstrap.bundle.js
4. haori-bootstrap

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css"
/>
<script src="https://cdn.jsdelivr.net/npm/haori@0.77.1/dist/haori.iife.js"></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/haori-bootstrap@0.5.91/dist/haori-bootstrap.iife.js"></script>
```

IIFE 版は、window.Haori と window.bootstrap が利用可能な場合に自動で有効化されます。

## ESM 利用

ESM 版も、window.Haori と window.bootstrap が利用可能な場合は import 時点で自動有効化されます。

```js
import 'haori-bootstrap';
```

既定設定を上書きしたい場合は install を明示的に呼び出します。

```js
import { install } from 'haori-bootstrap';

install({
  fallbackToNative: true,
  runtime: 'demo',
});
```

## 公開 API

| API | 目的 | 戻り値 |
| ---- | ---- | ---- |
| dialog(message) | 情報表示ダイアログ | Promise<void> |
| confirm(message) | 確認ダイアログ | Promise<boolean> |
| toast(message, level) | トースト通知 | Promise<void> |
| openDialog(element) | 対象の Modal を開く（`.modal` 自身またはその子孫を渡す。非 `.modal` の場合は祖先方向で最も近い `.modal` に解決）。表示前に対象 Modal 配下の管理メッセージと `is-invalid` / `is-valid` 状態をクリアするため、再表示時はクリーンな状態で開く。 | Promise<void> |
| closeDialog(element) | 対象の Modal を閉じる（`.modal` 自身またはその子孫を渡す。非 `.modal` の場合は祖先方向で最も近い `.modal` に解決）。表示アニメーション中に呼んだ場合は、表示完了を待ってから閉じる | Promise<void> |
| addErrorMessage(target, message) | 管理対象エラーメッセージの追加。入力欄・`button`・`a`・子要素を持てない要素（`img` など）には要素の直後へ、それ以外には要素の中の先頭へ出します。ただし `data-message-key` / `data-message-key-prefix` を宣言した要素（コア 0.72.0 以降で、当たる入力欄が無いエラーの `key` を受け取る一覧の行など）には、要素の中の末尾へ `invalid-feedback` を出します（`addMessage` の `'success'` では `valid-feedback`）。全体エラーの枠と `is-invalid` を付けた入力欄、宣言した要素の `invalid-feedback` には `data-message-level="error"` を付けるため、コアの `data-{event}-scroll-error` がそこへスクロールします（コア 0.60.0 以降）。メッセージを消すと外れます。 | Promise<void> |
| addMessage(target, message, level?) | レベル付き管理対象メッセージを追加（`'error'` \| `'success'` \| `'warning'` \| `'info'`）。再呼び出し時は Bootstrap 検証クラス（`is-invalid` / `is-valid`）も切り替わります。`'error'` のときは `addErrorMessage` と同じく `data-message-level="error"` を付け、それ以外のレベルでは外します。 | Promise<void> |
| clearMessages(parentOrTarget) | 管理対象メッセージのみ削除 | Promise<void> |
| install(options) | Bootstrap 対応 Haori を再適用し、runtime を含めて設定を上書き | void |
| uninstall() | 元の Haori 実装を復元 | void |

### install オプション

| オプション | 型 | デフォルト | 説明 |
| ---- | ---- | ---- | ---- |
| toastPosition | `'top-start' \| 'top-center' \| 'top-end' \| 'bottom-start' \| 'bottom-center' \| 'bottom-end'` | `'bottom-end'` | トーストコンテナの表示位置。変更は次のトースト表示時に反映されます。 |
| toastDelay | `number` | Bootstrap デフォルト (5000ms) | トースト通知の自動非表示までの時間 (ms)。 |
| dialogTitle | `string` | 未指定（ヘッダーなし） | dialog / confirm のヘッダーに表示するタイトル。 |
| dialogOkLabel | `string` | `'OK'` | dialog / confirm の OK ボタンの文言。 |
| dialogCancelLabel | `string` | `'Cancel'` | confirm のキャンセルボタンの文言。 |

ボタンの識別属性（`data-haori-confirm-ok` / `data-haori-confirm-cancel` / `data-haori-dialog-ok`）は文言を変えても変わりません。文言で要素を探していない限り、既存のセレクターはそのまま動きます。

### 宣言だけでボタン文言を設定する

ボタンの文言は **HTML の属性だけ**で設定できます。`install()` を呼ぶための JavaScript は不要です。

```html
<!-- 自身の <script> タグの属性で設定する（IIFE 版） -->
<script src="/js/haori.iife.js"></script>
<script
  src="/js/haori-bootstrap.iife.js"
  data-dialog-ok-label="OK"
  data-dialog-cancel-label="キャンセル"
></script>
```

```html
<!-- <html>（または <body>）の属性で設定する。ESM 版を import する構成でも効きます -->
<html lang="ja" data-haori-dialog-ok-label="OK" data-haori-dialog-cancel-label="キャンセル"></html>
```

- 優先順位は「`install()` の引数 > `<script>` タグの属性 > `<html>` > `<body>` > 既定値（英語）」です。
- 一度 `install()` の引数で指定した文言は、その後に文言を省略して `install()` を呼び直しても保持され、宣言では上書きされません（`uninstall()` で解除されます）。
- `<script>` タグの属性が効くのは **IIFE 版**（`haori-bootstrap.iife.js`）を `<script src>` で読み込んだ場合だけです。ESM 版を `type="module"` や `import` で読み込むと、HTML 仕様により自身のタグを特定できないため、`<html>` / `<body>` の属性を使ってください。
- `<body>` の属性は、読み込みの時点で `<body>` が解析済みである必要があります。`<head>` で読み込む構成では `<html>` か `<script>` タグの属性を使ってください。
- 空文字（空白のみ）は未指定として扱い、既定値を使います（文言の無いボタンを作らないため）。
- 宣言で設定できるのはボタンの 2 文言です。他の `install` オプションは引数で指定してください。

## Procedure 連携例

既存の Procedure は、data-click-* と data-click-*-message をそのまま利用できます。

```html
<button
  type="button"
  data-click-confirm="deleteUser"
  data-click-confirm-message="ユーザーを削除しますか。\nこの操作は元に戻せません。"
>
  削除
</button>

<button
  type="button"
  data-click-toast="notifySaved"
  data-click-toast-message="保存しました。\n一覧を再読み込みしてください。"
>
  保存通知
</button>
```

- message は HTML として解釈せず、プレーンテキストとして描画します。
- message 中の `\n` は改行へ正規化され、dialog、confirm、toast で複数行表示されます。
- `dialog` / `confirm` / `toast` の message は文字列以外も受け取ります。falsy（`null` / `undefined` / `false` / `0` / 空文字）は空のメッセージとして扱い、それ以外は `String()` で文字列にします。Haori.js が属性値へ行う正規化と同じ規則です。
- `addMessage` / `addErrorMessage` はこの正規化を行いません。値をそのまま `textContent` へ代入するため、`\n` は書いたままの文字として残り、`0` は `0` と表示されます。入力欄に添えるテキストは呼び出し側が文字列を決める用途であり、メッセージ本文を描く `dialog` / `confirm` / `toast` とは扱いを分けています。
- data-click-* の解釈とイベント実行は Haori.js / Procedure 側が担当します。

## collapse 開閉状態の永続化

Bootstrap collapse 要素に `data-haori-persist="キー名"` を付与すると、開閉状態を sessionStorage に保存し、ページ再訪時に復元します。

```html
<button data-bs-toggle="collapse" data-bs-target="#sideMenu">メニュー</button>
<div class="collapse" id="sideMenu" data-haori-persist="side-menu">
  ...
</div>
```

- `shown.bs.collapse` / `hidden.bs.collapse` を監視して `shown` / `hidden` を保存します。
- `install()` 時に既存要素を復元し、`data-import` などで後から挿入されたフラグメントにも `MutationObserver` で復元を適用します。
- 復元時は紐づくトグル要素（`data-bs-toggle="collapse"` で `data-bs-target` / `href` が当該 collapse を指すもの）の `aria-expanded` と `collapsed` クラスも同期します。トグル同期には collapse 要素の `id` が必要です。
- 保存キーごとに状態を区別します。同一キーを複数要素に付けると状態を共有します。
- ストレージが使えない環境（プライベートモード等）では黙って無効化し、例外は送出しません。
- `uninstall()` で監視を解除します。

## 一覧行から共有モーダルへコンテキストを渡す

一覧（`data-each` の各行）の操作ボタンから**共有モーダル**（1 つだけ）を開き、その行のコンテキスト（対象 ID・種別など）をモーダル内で使いたい場合は、Haori コアの宣言的な `data-{event}-copy` を利用します。手書きの `show.bs.modal` リスナーや、行ごとのモーダル複製は不要です。

`data-{event}-copy` はバインディング値を対象要素のスコープへコピーするアクションで、`data-{event}-fetch` とは独立に動作します。`data-{event}-form` が無い場合のコピー元は**トリガ要素の `data-bind` / 継承済みバインディングデータ**（＝その行のスコープ）です。`data-{event}-copy-params` で転送するキーを `&` 区切りで選び（先頭 `!` は除外）、コピー先の既存キーは保持しつつ同名キーだけを上書きします。

```html
<!-- 行ボタン（data-each 内）: 共有モーダルを開きつつ、行のスコープをコピーする -->
<button
  data-bs-toggle="modal"
  data-bs-target="#acceptModal"
  data-click-copy="#acceptModal"
  data-click-copy-params="appealId&targetType"
>
  承認
</button>

<!-- 共有モーダル: スコープのルートにするため data-bind を付与し、コピー値を参照する -->
<div class="modal" id="acceptModal" data-bind="{}">
  <input type="hidden" name="appealId" data-attr-value="{{appealId}}" />
  <p>{{ targetType == 'account' ? '利用停止を解除します。' : 'コンテンツを復元します。' }}</p>
</div>
```

- `data-{event}-copy` / `-copy-params` / `-copy-source` は Haori **コア**の機能です（本パッケージ固有ではありません）。詳細な仕様は haori-js のドキュメントを参照してください。
- 共有モーダルには `data-bind`（空の `{}` で可）を付け、コピー値がマージされるスコープのルートにします。
- 文言の出し分けは、コピーしたキーをモーダル側の `{{ ... }}` で直接参照すれば足りるため、キーのリネームや計算は通常不要です。
- 動作例は `demo/modal-copy.html` を参照してください。

## 取得中にモーダルを閉じさせない

`.modal` に `data-haori-dismiss-lock` を付けると、属性がある間は Esc キー・背景のクリック・`data-bs-dismiss` ではモーダルを閉じません。Haori の閉じる操作（`data-{event}-close`、`data-{event}-error-close` などの失敗時のアクション、`Haori.closeDialog()`）では閉じます。

```html
<div class="modal fade" id="reward-dialog" tabindex="-1"
  data-haori-dismiss-lock="{{!!_fetch.loading}}">
  <div class="modal-dialog"><div class="modal-content">
    <button type="button" class="btn-close" data-bs-dismiss="modal"
      disabled="{{!!_fetch.loading}}"></button>
    <button type="button"
      data-click-fetch="/api/rewards/{{reward.id}}.json"
      data-click-fetch-state="#reward-dialog"
      data-click-error-close="#reward-dialog">取り直し</button>
  </div></div>
</div>
```

- 属性の値は見ません。属性があれば閉じません（値を書かずに付けると、常に Haori の閉じる操作でだけ閉じるモーダルになります）。
- 式で書いた場合は、Haori コアが通常の属性として評価します。結果が `false` / `null` / `undefined` になると属性が消え、Bootstrap の既定どおり閉じられるようになります。`true` なら `"true"` が入ります。
- `_fetch` を参照するときは、上の例のように `{{!!_fetch.loading}}` と `!!` で真偽へ揃えてください。理由は 2 つです。
  - `_fetch` は最初の取得まで注入されません。`{{_fetch.loading}}` のままだと、取得の前は未解決参照になり、Haori コアの開発モードで警告が出ます（`?.` を付けても出ます）。`!!` を付けると「無い＝偽」として結論が出るため、警告は出ません。
  - `0` や空文字の結果では属性が残り、閉じなくなります。
- `_fetch` は、`data-{event}-fetch-state` で `.modal` 自身かその祖先へ注入してください。`.modal` の内側の要素へ注入すると、`.modal` の属性からは参照できません。
- 画面のスクリプトが直接呼ぶ `bootstrap.Modal` の `hide()` でも閉じません。閉じる操作は `hide.bs.modal` を取り消して止めます。
- 止めたときに、`data-bs-backdrop="static"` のような揺れる表示は出しません。閉じるボタンを押せなくするには、上の例のように `disabled` を式で書きます（Bootstrap は `disabled` の `data-bs-dismiss` を処理しません）。
- 属性がある間に `data-bs-toggle` で別のモーダルを開くと、前のモーダルは閉じずに残ります。
- 属性の書き換えは Haori コアの描画を経るため、取得の開始・終了から少し遅れて切り替わります。
- 動作例は `demo/dismiss-lock.html` を参照してください。

### モーダルの `aria-hidden`

このライブラリは、開いているモーダルに `aria-hidden` を付けません。表示中や表示アニメーション中のモーダルをもう一度開いても、閉じる操作を画面のスクリプトが `hide.bs.modal` で取り消しても、開いている間は支援技術から見えたままです。`aria-hidden` の付け外しは Bootstrap が行います（表示時に外し、閉じ終わると付けます）。

### 閉じたときに状態を戻す

Bootstrap の `hidden.bs.modal` は、閉じたモーダルから発火します。Haori コア 0.58.0 以降の `data-on-target` で発火元を指定すると、そのモーダルが閉じたときだけ手続きを走らせられます。閉じ方（Esc キー・背景のクリック・`data-bs-dismiss`・Haori の閉じる操作）は問いません。

```html
<div id="state" data-bind='{"subOpen": false}'>
  <span hidden id="sub-closed" data-click-data='{"subOpen": false}'
    data-click-bind="#state" data-click-bind-merge></span>
  <!-- #sub-modal が閉じたときだけ #sub-closed を押す。ほかのモーダルが閉じても走らない -->
  <div data-on="hidden.bs.modal" data-on-target="#sub-modal"
    data-on-click="#sub-closed"></div>
</div>
```

- `data-on-target` を書かないと、どのモーダルが閉じても走ります。
- 入れ子のモーダルで、子が開いている間は親を閉じさせない（親に `data-haori-dismiss-lock="{{!!subOpen}}"`）構成でも、子を Esc キー・背景のクリックで閉じたときに `subOpen` を下ろせます。

### 入れ子のモーダルのフォーカス

開いているモーダルの上に別のモーダルを開いたとき（入れ子のモーダル）、フォーカスを子へ移し、子が閉じたら親へ戻します。Bootstrap は入れ子のモーダルに対応しておらず、子を開いても、フォーカスが親の中へ引き戻されることがあるためです。そのままでは、Esc キーが親へ届いて子が閉じず、Haori の確認ダイアログを親の中から開くと、Enter キーで後ろにある親のボタンが押されます。

- 子が開き終わったとき（`shown.bs.modal`）、他のモーダルも開いていて、フォーカスが子の外にあれば、子のモーダル自身へフォーカスを移します。子の中の入力欄などへ先にフォーカスを移していれば、そのままにします。
- 子が閉じたとき（`hidden.bs.modal`）、他のモーダルがまだ開いていて、フォーカスがそのどれにも無ければ、子を開く直前に親の中でフォーカスがあった要素（子を開いたボタンなど）へ戻します。その要素が消えた・無効になったなどで戻せないときは、開いているモーダルのうち文書の中で最後にあるもの（いちばん手前に表示されるもの）へ戻します。
- 子のモーダルに `data-bs-focus="false"` を宣言すると、子へフォーカスを移しません。
- Haori で開いたモーダル、`data-bs-toggle` で開いたモーダル、Haori の確認・通知のダイアログのいずれにも効きます。他のモーダルが開いていないときは何もしません。
- 子が閉じた後、他のモーダルがまだ開いていれば、その中でいちばん手前のモーダルに Tab キーのフォーカスを閉じ込めます。Bootstrap は子を閉じても親の閉じ込めを戻さないため、このライブラリが代わりに閉じ込めます。フォーカスがモーダルの外へ出ようとしたら、モーダルの中の最初の操作できる要素（Shift+Tab キーで出たときは最後の要素）へ戻します。操作できる要素が無ければ、モーダル自身へ戻します。
  - いちばん手前のモーダルに `data-bs-focus="false"` を宣言すると、閉じ込めません。
  - 別のモーダルを開くと閉じ込めをやめます（開いたモーダルは Bootstrap が閉じ込めます）。すべてのモーダルが閉じたときもやめます。
- 子が閉じると Bootstrap は `body` から `modal-open` を外しますが、他のモーダルがまだ開いていれば付け直します。背景のスクロールを止める指定（`body` の `overflow: hidden` と、スクロールバーの幅の `padding-right`）は、子が閉じても Bootstrap が残すため、親が開いている間は背景はスクロールしません。

## e2e 向け安定セレクタ

`dialog` / `confirm` / `toast` が描画する要素には、文言・ロケールに依存しない安定した識別属性を付与しています。Playwright などの e2e テストでは、表示文言やボタン名ではなくこれらの属性でセレクタを組むことを推奨します（文言変更やロケール差で壊れません）。

| 要素 | 属性 | 値 |
| ---- | ---- | ---- |
| トーストルート | `data-haori-toast` | `"true"` |
| トーストのレベル | `data-haori-toast-level` | `"success"` \| `"warning"` \| `"error"` \| `"info"` |
| トーストの閉じるボタン | `data-haori-toast-dismiss` | `"true"` |
| トーストコンテナ | `data-haori-toast-container` | `"true"` |
| 情報ダイアログのルート | `data-haori-dialog` | `"true"` |
| 情報ダイアログの OK ボタン | `data-haori-dialog-ok` | `"true"` |
| 確認ダイアログのルート | `data-haori-confirm` | `"true"` |
| 確認ダイアログの OK ボタン | `data-haori-confirm-ok` | `"true"` |
| 確認ダイアログのキャンセルボタン | `data-haori-confirm-cancel` | `"true"` |
| ダイアログのタイトル | `data-haori-dialog-title` | `"true"` |
| 管理対象メッセージのコンテナ | `data-haori-message-container` | `"true"` |

```ts
// 例: 文言に依存せず確認ダイアログを操作する
await page.locator('[data-haori-confirm-ok="true"]').click();

// 例: トーストのレベルを検証する
await expect(page.locator('[data-haori-toast="true"]').last())
  .toHaveAttribute('data-haori-toast-level', 'success');
```

> 上記属性は安定した公開契約として維持します。情報ダイアログ (`data-haori-dialog`) と確認ダイアログ (`data-haori-confirm`) はルート属性で区別できます。

## Build & Publish

ローカル確認手順:

```bash
npm install
npm run compile
npm run test
npm run build
npm pack --dry-run
```

デモの E2E（Chrome が必要です）:

```bash
npm run test:e2e        # 開発サーバーで確かめる
npm run test:e2e:pages  # ビルド済みのデモを GitHub Pages と同じサブパスで配信して確かめる
```

デモが取得する静的な JSON は `demo/public/data/` に置きます。`demo/` 直下に置くとビルドに含まれず、公開先でだけ 404 になります。

通常リリース手順:

```bash
npm version patch
git push origin main --follow-tags
```

push 後に、そのタグから GitHub Release を published にします。公開 workflow が npm publish と `dist.zip` 添付を自動で実行します。

次回 patch リリースの例:

```bash
# version が 0.5.92 になる
npm version patch
git push origin main --follow-tags
```

その後、push 済みタグの GitHub Release を作成して published にします。例として次回は `0.5.92` タグになります。

自動公開:

- `npm version patch` で、src/index.ts の公開用 `version` 定数、README の例、CDN デモ、Playwright の CDN 確認も package.json と同期されます。
- publish-on-release.yml がパッケージを build し、npm の Trusted Publishing（OIDC）で npm publish を実行します。出自証明（provenance）が自動で付きます。
- release-archive.yml が dist/ を build し、dist.zip を同じ GitHub Release へ添付します。

初回公開のみ:

- current version が未公開の場合は、`npm version patch` を実行せず、対象 version のタグをそのまま作成して push します。
- npm のパッケージ設定で、この repository と `publish-on-release.yml` を Trusted Publisher として登録します（認証は OIDC で行うため、長期トークンは使いません）。

名称変更後の初回 `0.3.1` 公開の例:

```bash
git push origin main
git tag 0.3.1
git push origin 0.3.1
```

初回公開チェックリスト:

1. npm 上で `haori-bootstrap` の名前が空いていることを確認する。
2. npm のパッケージ設定で Trusted Publisher（この repository と `publish-on-release.yml`）を登録する。
3. ローカル確認と `npm pack --dry-run` を実行する。
4. リリースタグを push する。
5. そのタグから GitHub Release を published にする。

## 文書

- English README: [README.md](README.md)
- 初期設計書: [doc/Haori.js Bootstrap初期設計書.md](doc/Haori.js Bootstrap初期設計書.md)
- ブラウザデモ時の Procedure 挙動提案: [doc/ブラウザデモ時Procedure挙動仕様提案.md](doc/%E3%83%96%E3%83%A9%E3%82%A6%E3%82%B6%E3%83%87%E3%83%A2%E6%99%82Procedure%E6%8C%99%E5%8B%95%E4%BB%95%E6%A7%98%E6%8F%90%E6%A1%88.md)
- 変更履歴: [CHANGELOG.md](CHANGELOG.md)

## 補足

- Bootstrap CSS と JS は利用者側で用意する前提です。
- Haori.js は前提依存として扱い、本ライブラリへ同梱しません。
- CDN でブラウザ直読み込みする場合の配布物は dist/haori-bootstrap.iife.js です。
- npm 公開時のエントリは dist/haori-bootstrap.js、型定義は dist/index.d.ts です。
- ブラウザデモ時の通信正規化は上記の提案書で検討しており、現時点の公開 API には含めていません。
