import {
  test as base,
  chromium,
  type BrowserContext,
  type Page,
  type Worker
} from '@playwright/test';
import { resolve } from 'node:path';

const extensionPath = process.env.EXTENSION_PATH ?? resolve(import.meta.dirname, '../..');

type Fixtures = {
  context: BrowserContext;
  worker: Worker;
  extensionId: string;
  openPage: (url: string) => Promise<Page>;
  /** popup.html をタブで開く。Playwright は拡張機能の本物の popup を操作できない */
  openPopup: () => Promise<Page>;
};

export const test = base.extend<Fixtures>({
  context: async ({}, use) => {
    const context = await chromium.launchPersistentContext('', {
      channel: 'chromium',
      args: [`--disable-extensions-except=${extensionPath}`, `--load-extension=${extensionPath}`]
    });
    // 外部へ通信しないように、どの URL にもホスト名を題名にしたページを返す
    await context.route(/^https?:/, (route) =>
      route.fulfill({
        contentType: 'text/html',
        body: `<!doctype html><title>${new URL(route.request().url()).hostname}</title>`
      })
    );
    await use(context);
    await context.close();
  },
  worker: async ({ context }, use) => {
    await use(context.serviceWorkers()[0] ?? (await context.waitForEvent('serviceworker')));
  },
  extensionId: async ({ worker }, use) => {
    await use(new URL(worker.url()).host);
  },
  openPage: async ({ context }, use) => {
    await use(async (url) => {
      const page = await context.newPage();
      await page.goto(url);
      return page;
    });
  },
  openPopup: async ({ context, extensionId }, use) => {
    await use(async () => {
      const popup = await context.newPage();
      await popup.goto(`chrome-extension://${extensionId}/popup.html`);
      return popup;
    });
  }
});

export { expect } from '@playwright/test';
