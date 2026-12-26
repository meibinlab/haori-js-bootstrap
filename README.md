# Haori.js Bootstrap

Haori.js Bootstrap is a Bootstrap-based UI extension library for Haori.js.

Version: 0.5.90

## Overview

- Official name: Haori.js Bootstrap
- Package identifier: haori-bootstrap
- Upstream Haori.js repository: https://github.com/meibinlab/haori-js
- GitHub repository: https://github.com/meibinlab/haori-js-bootstrap
- Supported Bootstrap version: 5.3.x
- Distributed formats: ESM and IIFE

The npm package has been renamed from `haori-js-bootstrap` to `haori-bootstrap`, and the previous package is now deprecated. Existing installations should migrate to the new package name. The GitHub repository name remains unchanged.

The library replaces Haori.js static UI methods such as dialog, confirm, toast, openDialog, closeDialog, addErrorMessage, and clearMessages with Bootstrap-based behavior while keeping existing Procedure integration intact.

## Installation

Install from npm:

```bash
npm install haori-bootstrap
```

This package expects Haori.js and Bootstrap CSS/JS to be available in the application.

## CDN Usage

Load dependencies in this order for browser direct loading:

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
<script src="https://cdn.jsdelivr.net/npm/haori-bootstrap@0.5.90/dist/haori-bootstrap.iife.js"></script>
```

The IIFE build auto-enables when both window.Haori and window.bootstrap are available.

## ESM Usage

The ESM build also auto-enables on import when window.Haori and window.bootstrap are available.

```js
import 'haori-bootstrap';
```

When you need to override default options, call install explicitly.

```js
import { install } from 'haori-bootstrap';

install({
  fallbackToNative: true,
  runtime: 'demo',
});
```

## Public API

| API | Purpose | Return value |
| ---- | ---- | ---- |
| dialog(message) | Informational dialog | Promise<void> |
| confirm(message) | Confirmation dialog | Promise<boolean> |
| toast(message, level) | Toast notification | Promise<void> |
| openDialog(element) | Open the target's modal (pass the `.modal` itself or a descendant; a non-`.modal` element resolves to its nearest ancestor `.modal`). Managed messages and `is-invalid` / `is-valid` state under the modal are cleared before it is shown, so a reopened form starts clean. | Promise<void> |
| closeDialog(element) | Close the target's modal (pass the `.modal` itself or a descendant; a non-`.modal` element resolves to its nearest ancestor `.modal`). When called during the show animation, it waits for the animation to finish and then closes | Promise<void> |
| addErrorMessage(target, message) | Append managed error messages. Form controls, `button`, `a`, and elements that cannot have children (such as `img`) get them right after the element; other elements get them as their first child. Elements declaring `data-message-key` / `data-message-key-prefix` (rows that receive error keys matching no input, core 0.72.0 or later) get an `invalid-feedback` as their last child instead (`valid-feedback` for `addMessage` with `'success'`). The error alert, every field marked `is-invalid`, and the `invalid-feedback` of a declaring element also get `data-message-level="error"`, so the core's `data-{event}-scroll-error` scrolls to them (core 0.60.0 or later); clearing the messages removes it. | Promise<void> |
| addMessage(target, message, level?) | Append a level-aware managed message (`'error'` \| `'success'` \| `'warning'` \| `'info'`). Switches Bootstrap validation classes (`is-invalid` / `is-valid`) on re-call. With `'error'` it adds `data-message-level="error"` like `addErrorMessage`; other levels remove it. | Promise<void> |
| clearMessages(parentOrTarget) | Remove only managed messages | Promise<void> |
| install(options) | Re-apply Bootstrap-backed Haori with overridden options, including runtime | void |
| uninstall() | Restore the original Haori implementation | void |

### install options

| Option | Type | Default | Description |
| ---- | ---- | ---- | ---- |
| toastPosition | `'top-start' \| 'top-center' \| 'top-end' \| 'bottom-start' \| 'bottom-center' \| 'bottom-end'` | `'bottom-end'` | Toast container position. The new position takes effect the next time a toast is shown. |
| toastDelay | `number` | Bootstrap default (5000ms) | Auto-hide delay in milliseconds for toast notifications. |
| dialogTitle | `string` | none (no header) | Header title shown by dialog and confirm. |
| dialogOkLabel | `string` | `'OK'` | Label of the OK button in dialog and confirm. |
| dialogCancelLabel | `string` | `'Cancel'` | Label of the cancel button in confirm. |

The identifying attributes (`data-haori-confirm-ok`, `data-haori-confirm-cancel`, `data-haori-dialog-ok`) do not change with the label, so selectors keep working.

### Setting the button labels declaratively

The button labels can be set with **HTML attributes alone** — no JavaScript is needed to call `install()`.

```html
<!-- On the script tag itself (IIFE build) -->
<script src="/js/haori.iife.js"></script>
<script
  src="/js/haori-bootstrap.iife.js"
  data-dialog-ok-label="OK"
  data-dialog-cancel-label="Abbrechen"
></script>
```

```html
<!-- On <html> (or <body>) — this also works when importing the ESM build -->
<html lang="de" data-haori-dialog-ok-label="OK" data-haori-dialog-cancel-label="Abbrechen"></html>
```

- Precedence is: `install()` argument > script tag attribute > `<html>` > `<body>` > default (English).
- A label once passed to `install()` is kept when `install()` is called again without it, and is not overridden by the declaration (`uninstall()` clears it).
- The script tag attributes only apply to the **IIFE build** (`haori-bootstrap.iife.js`) loaded with `<script src>`. When the ESM build is loaded with `type="module"` or `import`, the HTML specification makes the own tag unavailable, so use the `<html>` / `<body>` attributes.
- `<body>` attributes require `<body>` to be parsed at load time. Use `<html>` or the script tag when loading from `<head>`.
- A blank value (whitespace only) is treated as unspecified and falls back to the default, so a label-less button is never produced.
- Only the two button labels can be declared; pass the other install options as arguments.

## Procedure Integration Example

Existing Procedure flows can keep using data-click-* and data-click-*-message attributes.

```html
<button
  type="button"
  data-click-confirm="deleteUser"
  data-click-confirm-message="Delete this user?\nThis action cannot be undone."
>
  Delete
</button>

<button
  type="button"
  data-click-toast="notifySaved"
  data-click-toast-message="Saved successfully.\nPlease refresh the list."
>
  Show saved toast
</button>
```

- Messages are rendered as plain text, not HTML.
- Literal `\n` sequences are normalized to line breaks for dialog, confirm, and toast.
- Non-string messages are accepted by `dialog`, `confirm`, and `toast`. Falsy values (`null`, `undefined`, `false`, `0`, `''`) render as an empty message; anything else is converted with `String()`. This matches the normalization Haori.js applies to attribute values.
- `addMessage` and `addErrorMessage` do not apply that normalization. The value is assigned to `textContent`, so a literal `\n` stays as written and `0` renders as `0`. They render field-level text where the caller controls the exact string; `dialog` / `confirm` / `toast` render a whole message body, which is why only those normalize.
- Haori.js and Procedure remain responsible for interpreting data-click-* attributes and dispatching static method calls.

## Persisting collapse state

Add `data-haori-persist="key"` to a Bootstrap collapse element to persist its open/closed state in `sessionStorage` and restore it on the next visit.

```html
<button data-bs-toggle="collapse" data-bs-target="#sideMenu">Menu</button>
<div class="collapse" id="sideMenu" data-haori-persist="side-menu">
  ...
</div>
```

- Listens to `shown.bs.collapse` / `hidden.bs.collapse` and stores `shown` / `hidden`.
- `install()` restores existing elements and applies restoration to fragments inserted later (e.g. via `data-import`) through a `MutationObserver`.
- On restore it also syncs the associated toggles (`data-bs-toggle="collapse"` whose `data-bs-target` / `href` points to the collapse) — their `aria-expanded` and `collapsed` class. Toggle syncing requires the collapse element to have an `id`.
- State is keyed by the attribute value; reusing a key across elements shares their state.
- When storage is unavailable (e.g. private mode) the feature silently disables itself and never throws.
- `uninstall()` removes the listeners and observer.

## Passing row context to a shared modal

When you open a single shared Bootstrap modal from per-row buttons (inside `data-each`) and need the row's context (e.g. a target id or type) inside the modal, use Haori core's declarative `data-{event}-copy`. No hand-written `show.bs.modal` listener or per-row modal duplication is required.

`data-{event}-copy` copies binding values into the target element's scope and runs independently of `data-{event}-fetch`. When `data-{event}-form` is absent, the copy source is the trigger element's own / inherited binding data — i.e. the current row scope. `data-{event}-copy-params` selects which keys to forward (`&`-separated; a leading `!` excludes), and existing keys on the target are preserved while same-named keys are overwritten.

```html
<!-- Row button (inside data-each): open the shared modal and copy the row scope -->
<button
  data-bs-toggle="modal"
  data-bs-target="#acceptModal"
  data-click-copy="#acceptModal"
  data-click-copy-params="appealId&targetType"
>
  Approve
</button>

<!-- Shared modal: give it data-bind to make it a scope root, then reference copied values -->
<div class="modal" id="acceptModal" data-bind="{}">
  <input type="hidden" name="appealId" data-attr-value="{{appealId}}" />
  <p>{{ targetType == 'account' ? 'Lift the suspension.' : 'Restore the content.' }}</p>
</div>
```

- `data-{event}-copy` / `-copy-params` / `-copy-source` are Haori **core** features (not specific to this package); see the haori-js documentation for full semantics.
- Give the shared modal a `data-bind` (an empty `{}` is fine) so it acts as a binding scope root the copied values merge into.
- Wording can be branched on the copied keys directly in the modal via `{{ ... }}`, so renaming/computing keys is usually unnecessary.
- See `demo/modal-copy.html` for a working example.

## Keeping a modal open while fetching

Add `data-haori-dismiss-lock` to a `.modal` to stop the Escape key, backdrop clicks and `data-bs-dismiss` from closing it while the attribute is present. Haori's own close operations (`data-{event}-close`, failure actions such as `data-{event}-error-close`, and `Haori.closeDialog()`) still close it.

```html
<div class="modal fade" id="reward-dialog" tabindex="-1"
  data-haori-dismiss-lock="{{!!_fetch.loading}}">
  <div class="modal-dialog"><div class="modal-content">
    <button type="button" class="btn-close" data-bs-dismiss="modal"
      disabled="{{!!_fetch.loading}}"></button>
    <button type="button"
      data-click-fetch="/api/rewards/{{reward.id}}.json"
      data-click-fetch-state="#reward-dialog"
      data-click-error-close="#reward-dialog">Reload</button>
  </div></div>
</div>
```

- The value is not inspected: the modal stays open whenever the attribute is present. Adding it without a value makes a modal that only Haori's close operations can close.
- When written as an expression, Haori core evaluates it as an ordinary attribute. A result of `false` / `null` / `undefined` removes the attribute, and the modal closes as Bootstrap normally does. `true` writes `"true"`.
- When referring to `_fetch`, normalize to a boolean with `!!`, as in `{{!!_fetch.loading}}` above, for two reasons:
  - `_fetch` is not injected until the first fetch. A plain `{{_fetch.loading}}` is an unresolved reference before that, and Haori core warns in development mode (adding `?.` does not help). With `!!`, the expression concludes "absent means false" and no warning is shown.
  - A result of `0` or an empty string keeps the attribute, and the modal stays locked.
- Inject `_fetch` into the `.modal` itself or one of its ancestors with `data-{event}-fetch-state`. State injected into an element inside the `.modal` is not visible to the `.modal`'s attributes.
- A `hide()` call on the `bootstrap.Modal` instance from page scripts is stopped too: the lock works by cancelling `hide.bs.modal`.
- No bounce animation (as with `data-bs-backdrop="static"`) is shown when a close is stopped. To disable the close button, bind `disabled` as in the example (Bootstrap ignores `data-bs-dismiss` on disabled elements).
- Opening another modal with `data-bs-toggle` while the attribute is present leaves the locked modal open underneath.
- Attribute updates go through Haori core's rendering, so the lock switches slightly after the fetch starts or ends.
- See `demo/dismiss-lock.html` for a working example.

### `aria-hidden` on modals

This library does not add `aria-hidden` to an open modal. The modal stays visible to assistive technologies while it is open, even if it is opened again while it is shown or fading in, or if a page script cancels closing through `hide.bs.modal`. Bootstrap manages `aria-hidden` itself: it removes the attribute when the modal is shown and adds it after the modal is hidden.

### Resetting state when a modal is closed

Bootstrap fires `hidden.bs.modal` from the modal that was closed. With `data-on-target` (Haori core 0.58.0 or later) you can run a procedure only when that modal is closed, however it was closed (Escape, backdrop click, `data-bs-dismiss`, or Haori's own close operations).

```html
<div id="state" data-bind='{"subOpen": false}'>
  <span hidden id="sub-closed" data-click-data='{"subOpen": false}'
    data-click-bind="#state" data-click-bind-merge></span>
  <!-- Click #sub-closed only when #sub-modal is closed; other modals do not trigger it -->
  <div data-on="hidden.bs.modal" data-on-target="#sub-modal"
    data-on-click="#sub-closed"></div>
</div>
```

- Without `data-on-target`, the procedure runs whenever any modal is closed.
- For nested modals where the parent stays open while a child is open (`data-haori-dismiss-lock="{{!!subOpen}}"` on the parent), this lets you clear `subOpen` even when the child is closed with Escape or a backdrop click.

### Focus in nested modals

When a modal is opened on top of another open modal (a nested modal), focus moves to the child and returns to the parent when the child is closed. Bootstrap does not support nested modals, and opening a child can pull focus back into the parent. Without this, Escape reaches the parent instead of closing the child, and when a Haori confirm dialog is opened from inside a modal, Enter clicks a button of the parent behind it.

- When the child has been shown (`shown.bs.modal`), another modal is open and focus is outside the child, focus moves to the child modal itself. If focus was already moved to an element inside the child, such as an input, it is kept.
- When the child is hidden (`hidden.bs.modal`), another modal is still open and focus is in none of them, focus returns to the element that had focus in the parent just before the child was opened (such as the button that opened it). If that element cannot take focus (it was removed or disabled), focus moves to the open modal that comes last in the document (the one shown in front).
- Add `data-bs-focus="false"` to the child modal to keep focus from moving to it.
- This applies to modals opened by Haori, modals opened with `data-bs-toggle`, and Haori's confirm and alert dialogs. Nothing happens when no other modal is open.
- After the child is hidden, if other modals are still open, Tab focus is trapped inside the one shown in front. Bootstrap does not restore the parent's focus trap when the child is closed, so this library traps focus instead. When focus tries to leave the modal, it moves to the first focusable element inside it (the last one when leaving with Shift+Tab), or to the modal itself when it has no focusable element.
  - Add `data-bs-focus="false"` to the front modal to keep it from trapping focus.
  - The trap stops when another modal is opened (Bootstrap traps focus in that one) and when all modals are closed.
- Bootstrap removes `modal-open` from `body` when the child is hidden; it is added back while other modals are still open. The scroll lock on `body` (`overflow: hidden` and the `padding-right` for the scrollbar width) is kept by Bootstrap when the child is closed, so the page behind does not scroll while the parent is open.

## Stable selectors for e2e

The elements rendered by `dialog` / `confirm` / `toast` carry stable identifier attributes that do not depend on wording or locale. In e2e tests (e.g. Playwright), prefer building selectors from these attributes instead of visible text or button names — they survive copy changes and localization.

| Element | Attribute | Value |
| ---- | ---- | ---- |
| Toast root | `data-haori-toast` | `"true"` |
| Toast level | `data-haori-toast-level` | `"success"` \| `"warning"` \| `"error"` \| `"info"` |
| Toast dismiss button | `data-haori-toast-dismiss` | `"true"` |
| Toast container | `data-haori-toast-container` | `"true"` |
| Info dialog root | `data-haori-dialog` | `"true"` |
| Info dialog OK button | `data-haori-dialog-ok` | `"true"` |
| Confirm dialog root | `data-haori-confirm` | `"true"` |
| Confirm dialog OK button | `data-haori-confirm-ok` | `"true"` |
| Confirm dialog cancel button | `data-haori-confirm-cancel` | `"true"` |
| Dialog title | `data-haori-dialog-title` | `"true"` |
| Managed message container | `data-haori-message-container` | `"true"` |

```ts
// Operate the confirm dialog without depending on wording
await page.locator('[data-haori-confirm-ok="true"]').click();

// Assert the toast level
await expect(page.locator('[data-haori-toast="true"]').last())
  .toHaveAttribute('data-haori-toast-level', 'success');
```

> These attributes are maintained as a stable public contract. Info dialogs (`data-haori-dialog`) and confirm dialogs (`data-haori-confirm`) are distinguished by their root attribute.

## Build & Publish

Local verification:

```bash
npm install
npm run compile
npm run test
npm run build
npm pack --dry-run
```

Demo E2E tests (Chrome required):

```bash
npm run test:e2e        # against the dev server
npm run test:e2e:pages  # against the built demo, served under the same subpath as GitHub Pages
```

Put static JSON that the demos fetch under `demo/public/data/`. Files placed directly under `demo/` are left out of the build and return 404 only on the published site.

Regular release flow:

```bash
npm version patch
git push origin main --follow-tags
```

After pushing, publish a GitHub Release from the generated version tag. The release workflow then publishes the package and uploads `dist.zip` automatically.

Example next patch release after `0.5.90`:

```bash
# version becomes 0.5.91
npm version patch
git push origin main --follow-tags
```

Create and publish the GitHub Release for the pushed tag such as `0.5.91`.

Release automation:

- `npm version patch` also keeps the exported `version` constant, README examples, CDN demo, and Playwright CDN checks in sync.
- publish-on-release.yml builds the package and runs npm publish with npm trusted publishing (OIDC), which also attaches provenance.
- release-archive.yml builds dist/ and uploads dist.zip to the same GitHub Release.

First release only:

- If the current version is not published yet, skip `npm version patch` and create/push the tag for that version directly.
- Register this repository and `publish-on-release.yml` as a trusted publisher in the npm package settings. Authentication uses OIDC, so no long-lived token is needed.

Example for the first `0.3.1` release after the package rename:

```bash
git push origin main
git tag 0.3.1
git push origin 0.3.1
```

First release checklist:

1. Confirm the npm package name `haori-bootstrap` is still available.
2. Register the trusted publisher (this repository and `publish-on-release.yml`) in the npm package settings.
3. Run local verification and `npm pack --dry-run`.
4. Push the release tag.
5. Publish a GitHub Release from that tag.

## Documents

- Japanese README: [README.ja.md](README.ja.md)
- Initial design: [doc/Haori.js Bootstrap初期設計書.md](doc/Haori.js Bootstrap初期設計書.md)
- Browser demo procedure proposal: [doc/ブラウザデモ時Procedure挙動仕様提案.md](doc/%E3%83%96%E3%83%A9%E3%82%A6%E3%82%B6%E3%83%87%E3%83%A2%E6%99%82Procedure%E6%8C%99%E5%8B%95%E4%BB%95%E6%A7%98%E6%8F%90%E6%A1%88.md)
- Changelog: [CHANGELOG.md](CHANGELOG.md)

## Notes

- Bootstrap CSS and JS are provided by the application side.
- Haori.js is treated as a prerequisite and is not bundled into this package.
- Browser direct loading for CDN consumers uses dist/haori-bootstrap.iife.js.
- The published npm entry is dist/haori-bootstrap.js with types at dist/index.d.ts.
- Browser demo transport normalization is discussed in the proposal document above and is not part of the current public API.
