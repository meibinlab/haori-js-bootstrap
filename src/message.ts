const OWNED_ATTRIBUTE = 'data-haori-owned';
const CONTAINER_ATTRIBUTE = 'data-haori-message-container';
const INVALID_TARGET_ATTRIBUTE = 'data-haori-invalid-target';
const VALID_TARGET_ATTRIBUTE = 'data-haori-valid-target';

/**
 * エラーを表示した要素に付ける印。
 *
 * コアの `data-{event}-scroll-error` は、この属性が `error` の最初の要素へスクロール
 * する。全体エラーの枠と、`is-invalid` を付けた入力欄に付ける。
 */
const LEVEL_ATTRIBUTE = 'data-message-level';

/**
 * alert を中へ入れず直後に置く要素のタグ名（小文字）。
 *
 * button と a は、中へ入れると HTML として不正になり見た目も崩れる。残りは子要素を
 * 持てない HTML の空要素である（input は入力欄として別に扱う）。
 */
const ADJACENT_ALERT_TAGS: ReadonlySet<string> = new Set([
  'button',
  'a',
  'area',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'source',
  'track',
  'wbr',
]);

/**
 * 対象要素が checkbox または radio かどうかを判定する。
 *
 * @param target 判定対象の要素。
 * @return checkbox または radio の input 要素なら true。
 */
function isChoiceInput(target: HTMLElement): target is HTMLInputElement {
  return (
    target instanceof HTMLInputElement && (target.type === 'checkbox' || target.type === 'radio')
  );
}

/**
 * 対象要素が radio input かどうかを判定する。
 *
 * @param target 判定対象の要素。
 * @return radio の input 要素なら true。
 */
function isRadioInput(target: HTMLElement): target is HTMLInputElement {
  return target instanceof HTMLInputElement && target.type === 'radio';
}

/**
 * 対象要素が通常の invalid-feedback を直後に付与するフィールドかどうかを判定する。
 *
 * @param target 判定対象の要素。
 * @return 入力系フィールドなら true。
 */
function isFieldTarget(
  target: HTMLElement,
): target is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement {
  return (
    target instanceof HTMLInputElement ||
    target instanceof HTMLSelectElement ||
    target instanceof HTMLTextAreaElement
  );
}

/**
 * 対象要素が、alert を中ではなく直後に置く要素かどうかを判定する。
 *
 * @param target 判定対象の要素。
 * @return button、a、または子要素を持てない要素なら true。
 */
function isAdjacentAlertTarget(target: HTMLElement): boolean {
  return ADJACENT_ALERT_TAGS.has(target.localName);
}

/**
 * 対象要素が、エラーの key を受け取ると宣言した、中へ表示を入れられる要素かどうかを
 * 判定する。
 *
 * コア（Haori.js 0.72.0 以降）は、当たる入力欄が無いエラーの key を、
 * `data-message-key` / `data-message-key-prefix` を宣言した要素（一覧の行など）へ渡す。
 * button など中へ入れられない要素は、宣言があってもこれまでどおり直後に alert を置く。
 *
 * @param target 判定対象の要素。
 * @return 宣言があり、中へ表示を入れられる要素なら true。
 */
function isMessageKeyTarget(target: HTMLElement): boolean {
  return (
    !isAdjacentAlertTarget(target) &&
    (target.hasAttribute('data-message-key') || target.hasAttribute('data-message-key-prefix'))
  );
}

/**
 * 直後の兄弟要素が管理対象のメッセージコンテナならそれを返す。
 *
 * @param target 基準の要素。
 * @return 直後の管理対象コンテナ。無い場合は undefined。
 */
function getNextOwnedContainer(target: HTMLElement): HTMLElement | undefined {
  const nextElement = target.nextElementSibling;
  return nextElement instanceof HTMLElement &&
    nextElement.getAttribute(CONTAINER_ATTRIBUTE) === 'true'
    ? nextElement
    : undefined;
}

/**
 * 子要素から管理対象のメッセージコンテナを取得する。
 *
 * @param target 検索対象の要素。
 * @return 管理対象コンテナ。見つからない場合は undefined。
 */
function getDirectOwnedContainer(target: HTMLElement): HTMLElement | undefined {
  return Array.from(target.children).find(
    (element): element is HTMLElement =>
      element instanceof HTMLElement && element.getAttribute(CONTAINER_ATTRIBUTE) === 'true',
  );
}

/**
 * 管理対象のメッセージ要素を生成する。
 *
 * @param documentObject 生成に使用する document。
 * @param message 表示するメッセージ。
 * @return 生成したメッセージ要素。
 */
function createMessageItem(documentObject: Document, message: string): HTMLDivElement {
  const messageElement = documentObject.createElement('div');
  messageElement.setAttribute(OWNED_ATTRIBUTE, 'true');
  messageElement.textContent = message;
  return messageElement;
}

/**
 * block container の既存メッセージコンテナを取得する。
 *
 * button などは直後、それ以外は直下の子要素から探す。
 *
 * @param target 検索対象の要素。
 * @return 既存コンテナ。見つからない場合は undefined。
 */
function getOwnedDirectChild(target: HTMLElement): HTMLElement | undefined {
  return isAdjacentAlertTarget(target)
    ? getNextOwnedContainer(target)
    : getDirectOwnedContainer(target);
}

/**
 * 生成した alert コンテナを対象要素に対して配置する。
 *
 * button などは直後、それ以外は先頭の子要素として置く。
 *
 * @param target 対象の要素。
 * @param container 配置するコンテナ。
 * @return 戻り値はない。
 */
function placeBlockContainer(target: HTMLElement, container: HTMLElement): void {
  target.insertAdjacentElement(
    isAdjacentAlertTarget(target) ? 'afterend' : 'afterbegin',
    container,
  );
}

/**
 * 指定した radio と同じグループに属する radio 要素一覧を取得する。
 *
 * @param target 基準となる radio 要素。
 * @return 同じグループに属する radio 要素一覧。
 */
function getRadioGroupTargets(target: HTMLInputElement): HTMLInputElement[] {
  if (target.name) {
    const rootNode = target.form ?? target.ownerDocument;
    const escapedName =
      typeof CSS !== 'undefined' && typeof CSS.escape === 'function'
        ? CSS.escape(target.name)
        : target.name.replace(/(["\\])/g, '\\$1');
    const groupTargets = Array.from(
      rootNode.querySelectorAll<HTMLInputElement>(`input[type="radio"][name="${escapedName}"]`),
    );
    if (groupTargets.length > 0) {
      return groupTargets;
    }
  }

  return [target];
}

/**
 * 複数要素の最も近い共通祖先要素を返す。
 *
 * @param elements 判定対象の要素一覧。
 * @return 共通祖先要素。見つからない場合は undefined。
 */
function findCommonAncestor(elements: readonly HTMLElement[]): HTMLElement | undefined {
  const [firstElement, ...restElements] = elements;
  if (!firstElement) {
    return undefined;
  }

  let candidate: HTMLElement | null = firstElement;
  while (candidate) {
    if (restElements.every((element) => candidate?.contains(element))) {
      return candidate;
    }
    candidate = candidate.parentElement;
  }

  return undefined;
}

/**
 * radio group のメッセージ挿入先を解決する。
 *
 * @param target 対象の radio 要素。
 * @return 挿入先の要素。見つからない場合は undefined。
 */
function resolveRadioMessageHost(target: HTMLInputElement): HTMLElement | undefined {
  const groupTargets = getRadioGroupTargets(target);
  const wrappers = groupTargets
    .map((element) => element.closest('.form-check'))
    .filter((element): element is HTMLElement => element instanceof HTMLElement);

  if (wrappers.length > 1) {
    const commonAncestor = findCommonAncestor(wrappers);
    if (commonAncestor && !wrappers.includes(commonAncestor)) {
      return commonAncestor;
    }
  }

  return resolveChoiceMessageHost(target);
}

/**
 * checkbox と radio のメッセージ挿入先を解決する。
 *
 * @param target 対象の input 要素。
 * @return 挿入先の form-check 要素。見つからない場合は undefined。
 */
function resolveChoiceMessageHost(target: HTMLInputElement): HTMLElement | undefined {
  const closestFormCheck = target.closest('.form-check');
  return closestFormCheck instanceof HTMLElement ? closestFormCheck : undefined;
}

/**
 * 通常フィールドの直後に invalid-feedback コンテナを取得または生成する。
 *
 * @param target 対象の要素。
 * @return 取得または生成したコンテナ。
 */
function ensureFieldContainer(target: HTMLElement): HTMLElement {
  const nextElement = target.nextElementSibling;
  if (
    nextElement instanceof HTMLElement &&
    nextElement.getAttribute(CONTAINER_ATTRIBUTE) === 'true'
  ) {
    return nextElement;
  }

  const container = document.createElement('div');
  container.className = 'invalid-feedback d-block';
  container.setAttribute(OWNED_ATTRIBUTE, 'true');
  container.setAttribute(CONTAINER_ATTRIBUTE, 'true');
  target.insertAdjacentElement('afterend', container);
  return container;
}

/**
 * checkbox と radio 用に form-check 末尾の invalid-feedback を取得または生成する。
 *
 * @param target 対象の input 要素。
 * @return 取得または生成したコンテナ。
 */
function ensureChoiceContainer(target: HTMLInputElement): HTMLElement {
  const hostElement = isRadioInput(target)
    ? resolveRadioMessageHost(target)
    : resolveChoiceMessageHost(target);
  if (!hostElement) {
    return ensureFieldContainer(target);
  }

  const existingContainer = getDirectOwnedContainer(hostElement);
  if (existingContainer) {
    return existingContainer;
  }

  const container = document.createElement('div');
  container.className = 'invalid-feedback d-block';
  container.setAttribute(OWNED_ATTRIBUTE, 'true');
  container.setAttribute(CONTAINER_ATTRIBUTE, 'true');
  hostElement.appendChild(container);
  return container;
}

/**
 * container target の先頭（button などは直後）に alert コンテナを取得または生成する。
 *
 * @param target 対象の要素。
 * @return 取得または生成したコンテナ。
 */
function ensureBlockContainer(target: HTMLElement): HTMLElement {
  const existingContainer = getOwnedDirectChild(target);
  if (existingContainer) {
    return existingContainer;
  }

  const container = document.createElement('div');
  container.className = 'alert alert-danger';
  container.setAttribute(LEVEL_ATTRIBUTE, 'error');
  container.setAttribute('role', 'alert');
  container.setAttribute(OWNED_ATTRIBUTE, 'true');
  container.setAttribute(CONTAINER_ATTRIBUTE, 'true');
  placeBlockContainer(target, container);
  return container;
}

/**
 * is-invalid 状態を付け、このライブラリが付けた印とエラーの印を付ける。
 *
 * @param target 状態を付ける要素。
 * @return 戻り値はない。
 */
function markInvalidState(target: HTMLElement): void {
  target.classList.add('is-invalid');
  target.setAttribute(INVALID_TARGET_ATTRIBUTE, 'true');
  target.setAttribute(LEVEL_ATTRIBUTE, 'error');
}

/**
 * このライブラリが付けた is-invalid 状態だけを外す。
 *
 * @param target 状態を解除する要素。
 * @return 戻り値はない。
 */
function removeOwnedInvalidState(target: HTMLElement): void {
  if (target.getAttribute(INVALID_TARGET_ATTRIBUTE) !== 'true') {
    return;
  }

  target.classList.remove('is-invalid');
  target.removeAttribute(INVALID_TARGET_ATTRIBUTE);
  target.removeAttribute(LEVEL_ATTRIBUTE);
}

/**
 * このライブラリが付けた is-valid 状態だけを外す。
 *
 * @param target 状態を解除する要素。
 * @return 戻り値はない。
 */
function removeOwnedValidState(target: HTMLElement): void {
  if (target.getAttribute(VALID_TARGET_ATTRIBUTE) !== 'true') {
    return;
  }

  target.classList.remove('is-valid');
  target.removeAttribute(VALID_TARGET_ATTRIBUTE);
}

/**
 * レベルに応じた alert クラスを返す。
 *
 * @param level メッセージレベル。
 * @return 対応する alert クラス文字列。
 */
function resolveBlockAlertClass(level?: string): string {
  switch (level) {
    case 'success':
      return 'alert alert-success';
    case 'warning':
      return 'alert alert-warning';
    case 'info':
      return 'alert alert-info';
    default:
      return 'alert alert-danger';
  }
}

/**
 * alert コンテナに、エラーのときだけエラーの印を付ける。
 *
 * 印の有無は `resolveBlockAlertClass()` が `alert-danger` を選ぶ条件と同じにする。
 *
 * @param container 対象の alert コンテナ。
 * @param level メッセージレベル。
 * @return 戻り値はない。
 */
function markBlockLevel(container: HTMLElement, level?: string): void {
  if (level === 'success' || level === 'warning' || level === 'info') {
    container.removeAttribute(LEVEL_ATTRIBUTE);
  } else {
    container.setAttribute(LEVEL_ATTRIBUTE, 'error');
  }
}

/**
 * レベルに応じた feedback クラスを返す。
 *
 * @param level メッセージレベル。
 * @return 対応する feedback クラス文字列。
 */
function resolveFieldFeedbackClass(level?: string): string {
  return level === 'success' ? 'valid-feedback d-block' : 'invalid-feedback d-block';
}

/**
 * choice input に対して、このライブラリが付けた invalid 状態を付与する。
 *
 * @param target 対象の input 要素。
 * @return 戻り値はない。
 */
function markChoiceInvalidState(target: HTMLInputElement): void {
  const targets = isRadioInput(target) ? getRadioGroupTargets(target) : [target];
  targets.forEach((element) => {
    markInvalidState(element);
  });
}

/**
 * choice input に対して、このライブラリが付けた invalid 状態を解除する。
 *
 * @param target 対象の input 要素。
 * @return 戻り値はない。
 */
function clearChoiceInvalidState(target: HTMLInputElement): void {
  const targets = isRadioInput(target) ? getRadioGroupTargets(target) : [target];
  targets.forEach((element) => {
    removeOwnedInvalidState(element);
  });
}

/**
 * レベルに応じたフィールド用コンテナを取得または生成する。
 *
 * @param target 対象要素。
 * @param level メッセージレベル。
 * @return 取得または生成したコンテナ。
 */
function ensureFieldContainerForLevel(target: HTMLElement, level?: string): HTMLElement {
  const nextElement = target.nextElementSibling;
  if (
    nextElement instanceof HTMLElement &&
    nextElement.getAttribute(CONTAINER_ATTRIBUTE) === 'true'
  ) {
    nextElement.className = resolveFieldFeedbackClass(level);
    return nextElement;
  }

  const container = document.createElement('div');
  container.className = resolveFieldFeedbackClass(level);
  container.setAttribute(OWNED_ATTRIBUTE, 'true');
  container.setAttribute(CONTAINER_ATTRIBUTE, 'true');
  target.insertAdjacentElement('afterend', container);
  return container;
}

/**
 * レベルに応じた choice 用コンテナを取得または生成する。
 *
 * @param target 対象の input 要素。
 * @param level メッセージレベル。
 * @return 取得または生成したコンテナ。
 */
function ensureChoiceContainerForLevel(target: HTMLInputElement, level?: string): HTMLElement {
  const hostElement = isRadioInput(target)
    ? resolveRadioMessageHost(target)
    : resolveChoiceMessageHost(target);
  if (!hostElement) {
    return ensureFieldContainerForLevel(target, level);
  }

  const existingContainer = getDirectOwnedContainer(hostElement);
  if (existingContainer) {
    existingContainer.className = resolveFieldFeedbackClass(level);
    return existingContainer;
  }

  const container = document.createElement('div');
  container.className = resolveFieldFeedbackClass(level);
  container.setAttribute(OWNED_ATTRIBUTE, 'true');
  container.setAttribute(CONTAINER_ATTRIBUTE, 'true');
  hostElement.appendChild(container);
  return container;
}

/**
 * エラーの key を受け取ると宣言した要素の末尾に、レベルに応じた feedback コンテナを
 * 取得または生成する。
 *
 * 行の中に alert の枠を置くと表示が大きすぎるため、入力欄と同じ feedback にする。
 * エラーのときだけエラーの印を付け、コアの `data-{event}-scroll-error` のスクロール先に
 * する。
 *
 * @param target 宣言した要素。
 * @param level メッセージレベル。
 * @return 取得または生成したコンテナ。
 */
function ensureMessageKeyContainerForLevel(target: HTMLElement, level?: string): HTMLElement {
  const container = getDirectOwnedContainer(target) ?? document.createElement('div');
  container.className = resolveFieldFeedbackClass(level);
  markBlockLevel(container, level);
  // 消すとき（clearManagedMessages）はコンテナの印で探す。
  container.setAttribute(CONTAINER_ATTRIBUTE, 'true');
  target.appendChild(container);
  return container;
}

/**
 * レベルに応じたブロック用コンテナを取得または生成する。
 *
 * @param target 対象要素。
 * @param level メッセージレベル。
 * @return 取得または生成したコンテナ。
 */
function ensureBlockContainerForLevel(target: HTMLElement, level?: string): HTMLElement {
  const existingContainer = getOwnedDirectChild(target);
  if (existingContainer) {
    existingContainer.className = resolveBlockAlertClass(level);
    markBlockLevel(existingContainer, level);
    return existingContainer;
  }

  const container = document.createElement('div');
  container.className = resolveBlockAlertClass(level);
  markBlockLevel(container, level);
  container.setAttribute('role', 'alert');
  container.setAttribute(OWNED_ATTRIBUTE, 'true');
  container.setAttribute(CONTAINER_ATTRIBUTE, 'true');
  placeBlockContainer(target, container);
  return container;
}

/**
 * 管理対象のエラーメッセージを追加する。
 *
 * @param target 追加先の要素。
 * @param message 表示するメッセージ。
 * @return 完了時に解決される Promise。
 */
export function addManagedErrorMessage(target: HTMLElement, message: string): Promise<void> {
  const container = isChoiceInput(target)
    ? ensureChoiceContainer(target)
    : isFieldTarget(target)
      ? ensureFieldContainer(target)
      : isMessageKeyTarget(target)
        ? ensureMessageKeyContainerForLevel(target, 'error')
        : ensureBlockContainer(target);
  container.appendChild(createMessageItem(document, message));

  if (isChoiceInput(target)) {
    markChoiceInvalidState(target);
  } else if (isFieldTarget(target)) {
    markInvalidState(target);
  }

  return Promise.resolve();
}

/**
 * 管理対象のメッセージをレベル付きで追加する。
 *
 * @param target 追加先の要素。
 * @param message 表示するメッセージ。
 * @param level メッセージレベル (error / success / warning / info)。省略時は error。
 * @return 完了時に解決される Promise。
 */
export function addManagedMessage(
  target: HTMLElement,
  message: string,
  level?: string,
): Promise<void> {
  const container = isChoiceInput(target)
    ? ensureChoiceContainerForLevel(target, level)
    : isFieldTarget(target)
      ? ensureFieldContainerForLevel(target, level)
      : isMessageKeyTarget(target)
        ? ensureMessageKeyContainerForLevel(target, level)
        : ensureBlockContainerForLevel(target, level);
  container.appendChild(createMessageItem(document, message));

  if (isChoiceInput(target)) {
    const targets = isRadioInput(target) ? getRadioGroupTargets(target) : [target];
    if (level === 'success') {
      targets.forEach((element) => {
        removeOwnedInvalidState(element);
        element.classList.add('is-valid');
        element.setAttribute(VALID_TARGET_ATTRIBUTE, 'true');
      });
    } else if (!level || level === 'error') {
      targets.forEach((element) => removeOwnedValidState(element));
      markChoiceInvalidState(target);
    } else {
      targets.forEach((element) => {
        removeOwnedValidState(element);
        removeOwnedInvalidState(element);
      });
    }
  } else if (isFieldTarget(target)) {
    if (level === 'success') {
      removeOwnedInvalidState(target);
      target.classList.add('is-valid');
      target.setAttribute(VALID_TARGET_ATTRIBUTE, 'true');
    } else if (!level || level === 'error') {
      removeOwnedValidState(target);
      markInvalidState(target);
    } else {
      removeOwnedValidState(target);
      removeOwnedInvalidState(target);
    }
  }

  return Promise.resolve();
}

/**
 * 管理対象のメッセージを削除する。
 *
 * @param parentOrTarget 削除対象の親要素または対象要素。
 * @return 完了時に解決される Promise。
 */
export function clearManagedMessages(parentOrTarget: HTMLElement): Promise<void> {
  if (isChoiceInput(parentOrTarget)) {
    const hostElement = isRadioInput(parentOrTarget)
      ? resolveRadioMessageHost(parentOrTarget)
      : resolveChoiceMessageHost(parentOrTarget);
    const ownedContainer = hostElement ? getDirectOwnedContainer(hostElement) : undefined;
    ownedContainer?.remove();
    clearChoiceInvalidState(parentOrTarget);
    const choiceTargets = isRadioInput(parentOrTarget)
      ? getRadioGroupTargets(parentOrTarget)
      : [parentOrTarget];
    choiceTargets.forEach((element) => removeOwnedValidState(element));
  } else if (isFieldTarget(parentOrTarget)) {
    const nextElement = parentOrTarget.nextElementSibling;
    if (
      nextElement instanceof HTMLElement &&
      nextElement.getAttribute(CONTAINER_ATTRIBUTE) === 'true'
    ) {
      nextElement.remove();
    }
    removeOwnedInvalidState(parentOrTarget);
    removeOwnedValidState(parentOrTarget);
  } else if (isAdjacentAlertTarget(parentOrTarget)) {
    getNextOwnedContainer(parentOrTarget)?.remove();
  }

  const ownedContainers = parentOrTarget.querySelectorAll<HTMLElement>(
    `[${CONTAINER_ATTRIBUTE}="true"]`,
  );
  ownedContainers.forEach((element) => {
    element.remove();
  });

  const invalidTargets = parentOrTarget.querySelectorAll<HTMLElement>(
    `[${INVALID_TARGET_ATTRIBUTE}="true"]`,
  );
  invalidTargets.forEach((element) => {
    removeOwnedInvalidState(element);
  });

  const validTargets = parentOrTarget.querySelectorAll<HTMLElement>(
    `[${VALID_TARGET_ATTRIBUTE}="true"]`,
  );
  validTargets.forEach((element) => {
    removeOwnedValidState(element);
  });

  return Promise.resolve();
}
