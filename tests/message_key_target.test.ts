import { beforeEach, describe, expect, it, vi } from 'vitest';

import { install, uninstall } from '../src/install';

/**
 * テスト用の簡易 Haori スタブを生成する。
 *
 * @return テスト用 Haori スタブ。
 */
function createHaoriStub() {
  return {
    dialog: vi.fn(),
    confirm: vi.fn().mockResolvedValue(true),
    toast: vi.fn(),
    openDialog: vi.fn(),
    closeDialog: vi.fn(),
    addErrorMessage: vi.fn(),
    clearMessages: vi.fn(),
  };
}

/** install 後に差し替わる表示 API。 */
type MessageApi = {
  addErrorMessage: (target: HTMLElement, message: string) => Promise<void>;
  addMessage: (target: HTMLElement, message: string, level?: string) => Promise<void>;
  clearMessages: (target: HTMLElement) => Promise<void>;
};

/**
 * 差し替わった表示 API を返す。
 *
 * @return 表示 API。
 */
function api(): MessageApi {
  return window.Haori as unknown as MessageApi;
}

/**
 * 宣言を書いた行の要素をフォームの中に作る。
 *
 * @param attribute 宣言の属性名。
 * @param tag 行の要素のタグ名。
 * @return 行の要素。
 */
function createRow(attribute: string, tag = 'div'): HTMLElement {
  const form = document.createElement('form');
  const row = document.createElement(tag);
  row.setAttribute(attribute, 'rules[1]');
  row.textContent = 'B';
  form.appendChild(row);
  document.body.appendChild(form);
  return row;
}

// 期待値の根拠は doc/Haori.js Bootstrap初期設計書.md の「11.4 メッセージ DOM 所有権」の
// 「target が data-message-key または data-message-key-prefix を宣言した要素（上の button
// などを除く）の場合は、target の末尾の子要素として invalid-feedback 互換（d-block）の
// 所有コンテナを生成する」。
describe('messages for elements declaring data-message-key', () => {
  beforeEach(() => {
    uninstall();
    vi.restoreAllMocks();
    document.body.innerHTML = '';
    window.Haori = createHaoriStub();
    Reflect.deleteProperty(window, 'bootstrap');
    install();
  });

  it.each([['data-message-key'], ['data-message-key-prefix']])(
    'places an invalid-feedback marked as error at the end of an element declaring %s',
    async (attribute) => {
      const row = createRow(attribute);

      await api().addErrorMessage(row, '使えない文字があります');

      const feedback = row.lastElementChild as HTMLElement;
      expect(feedback.className).toBe('invalid-feedback d-block');
      expect(feedback.textContent).toBe('使えない文字があります');
      expect(feedback.getAttribute('data-message-level')).toBe('error');
      expect(row.firstChild?.textContent).toBe('B');
      expect(row.querySelector('.alert')).toBeNull();
    },
  );

  it('uses the same container for the second message', async () => {
    // 「2 回目以降は同じコンテナを再利用する」
    const row = createRow('data-message-key');

    await api().addErrorMessage(row, '1 つめ');
    await api().addErrorMessage(row, '2 つめ');

    const feedbacks = row.querySelectorAll('.invalid-feedback');
    expect(feedbacks).toHaveLength(1);
    expect(feedbacks[0].textContent).toBe('1 つめ2 つめ');
  });

  it('uses valid-feedback without the error marker for success', async () => {
    // 「level が success の場合は valid-feedback にする」「エラーのとき（level が error
    // か省略）だけ、コンテナに data-message-level="error" を付け」
    const row = createRow('data-message-key');

    await api().addMessage(row, '保存しました', 'success');

    const feedback = row.lastElementChild as HTMLElement;
    expect(feedback.className).toBe('valid-feedback d-block');
    expect(feedback.hasAttribute('data-message-level')).toBe(false);
  });

  it('switches the class and the error marker when the level changes', async () => {
    // 「エラーのとき（level が error か省略）だけ、コンテナに data-message-level="error"
    // を付け」。2 回目以降は同じコンテナを再利用する
    const row = createRow('data-message-key-prefix');

    await api().addMessage(row, '誤りがあります', 'error');
    await api().addMessage(row, '注意', 'warning');

    const feedback = row.lastElementChild as HTMLElement;
    expect(row.querySelectorAll('[data-haori-message-container]')).toHaveLength(1);
    expect(feedback.className).toBe('invalid-feedback d-block');
    expect(feedback.hasAttribute('data-message-level')).toBe(false);
  });

  it('removes the container when the form is cleared', async () => {
    // 「11.4 メッセージ DOM 所有権」の「clearMessages は HTMLElement を受け取り、その要素
    // 配下の所有コンテナ…を削除する」
    const row = createRow('data-message-key');
    await api().addErrorMessage(row, '使えない文字があります');

    await api().clearMessages(row.parentElement as HTMLElement);

    expect(row.innerHTML).toBe('B');
  });

  it('keeps placing an alert right after a button that declares data-message-key', async () => {
    // 「（上の button などを除く）」
    const button = createRow('data-message-key', 'button');

    await api().addErrorMessage(button, '受け付けられません');

    const alert = button.nextElementSibling as HTMLElement;
    expect(alert.classList.contains('alert-danger')).toBe(true);
    expect(button.children).toHaveLength(0);
  });
});
