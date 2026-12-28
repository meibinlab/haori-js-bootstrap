import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { type BrowserContext, test as base } from '@playwright/test';

/** 1601-01-01 から 1970-01-01 までのミリ秒（Chrome が日時の基準に使う）。 */
const WINDOWS_EPOCH_OFFSET_MS = 11644473600000n;

/**
 * 使い捨てのプロファイルのフォルダを作り、パスワードの確認を済ませた記録を書く。
 *
 * <p>Chrome は新しいプロファイルで起動すると、Windows のアカウントのパスワードが
 * 空かどうかを、空のパスワードでのログオンで確かめる。失敗は Windows のログオン
 * 失敗として数えられ、10 分間に 10 回でアカウントがロックされる。確認済みの記録
 * （`Local State`）を先に置いておくと、このログオンを試さない。日時は
 * 1601-01-01 からのマイクロ秒で、文字列で書く。
 *
 * @return 作ったフォルダのパス。
 */
function createProfile(): string {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'haori-bootstrap-e2e-'));
  const now = (BigInt(Date.now()) + WINDOWS_EPOCH_OFFSET_MS) * 1000n;
  fs.writeFileSync(
    path.join(directory, 'Local State'),
    JSON.stringify({
      password_manager: {
        os_password_blank: false,
        os_password_last_changed: now.toString(),
      },
    }),
  );
  return directory;
}

/**
 * プロファイルのフォルダを消す。消せなくてもテストは止めない。
 *
 * @param directory 消すフォルダのパス。
 */
function removeProfile(directory: string): void {
  try {
    fs.rmSync(directory, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
  } catch (error) {
    console.warn(`プロファイルを消せませんでした: ${directory}`, error);
  }
}

/**
 * E2E で使う `test`。
 *
 * <p>Windows では、テストごとに使い捨てのプロファイル（{@link createProfile}）を作り、
 * `launchPersistentContext` で Chrome を起動する。Playwright の標準の起動
 * （`launch()`）はプロファイルのフォルダを指定できないため、`context` を差し替える。
 * 設定の `use` のうち、この設定で使う項目（`channel`・`headless`・`Desktop Chrome` の表示領域と
 * UA・`baseURL`・`video`）を渡す。ほかの項目を設定に足すときは、ここでも渡すこと。
 * Windows 以外ではこの問題が無いため、標準の `test` をそのまま使う。
 */
export const test =
  process.platform === 'win32'
    ? base.extend<{ context: BrowserContext }>({
        context: async (
          {
            playwright,
            browserName,
            channel,
            headless,
            launchOptions,
            viewport,
            userAgent,
            deviceScaleFactor,
            isMobile,
            hasTouch,
            baseURL,
            video,
          },
          use,
          testInfo,
        ) => {
          const videoMode = typeof video === 'string' ? video : video.mode;
          const recordsVideo = videoMode !== 'off';
          const directory = createProfile();
          try {
            const context = await playwright[browserName].launchPersistentContext(directory, {
              ...launchOptions,
              channel,
              headless,
              viewport,
              userAgent,
              deviceScaleFactor,
              isMobile,
              hasTouch,
              baseURL,
              recordVideo: recordsVideo ? { dir: testInfo.outputPath('videos') } : undefined,
            });
            await use(context);
            // 閉じた後は動画のオブジェクトを使えないため、パスを先に取っておく。
            const videoPaths: string[] = [];
            for (const page of context.pages()) {
              const recorded = page.video();
              if (recorded) videoPaths.push(await recorded.path());
            }
            await context.close();
            const keepsVideo =
              videoMode === 'on' ||
              (videoMode === 'retain-on-failure' && testInfo.status !== testInfo.expectedStatus);
            for (const videoPath of videoPaths) {
              if (keepsVideo) {
                await testInfo.attach('video', { path: videoPath, contentType: 'video/webm' });
              } else {
                fs.rmSync(videoPath, { force: true });
              }
            }
          } finally {
            removeProfile(directory);
          }
        },
        // 起動時に開いている最初のタブは使わず、新しいタブを開く。最初のタブでは、
        // 入れ子のモーダルを閉じた後の Tab キーの移り先が標準の起動と変わり、
        // 「keeps Tab focus inside the parent after the child is closed」が毎回落ちた。
        page: async ({ context }, use) => {
          await use(await context.newPage());
        },
      })
    : base;

export { expect } from '@playwright/test';
