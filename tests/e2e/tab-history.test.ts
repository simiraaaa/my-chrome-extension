import type { Worker } from '@playwright/test';
import { expect, test } from './fixtures.ts';

const activeUrl = (worker: Worker) =>
  worker.evaluate(async () => {
    const [tab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
    return tab?.url;
  });

const press = (worker: Worker, command: 'backTab' | 'forwardTab') =>
  worker.evaluate((command) => {
    const { onCommand } = chrome.commands as unknown as {
      onCommand: { dispatch: (command: string) => void };
    };
    onCommand.dispatch(command);
  }, command);

const history = (worker: Worker) =>
  worker.evaluate(async () => {
    const { util_tabHistory } = await chrome.storage.session.get<{
      util_tabHistory?: { tabIds: number[] };
    }>('util_tabHistory');
    return util_tabHistory?.tabIds ?? [];
  });

async function openTabs(worker: Worker, urls: string[]) {
  const ids: number[] = [];
  for (const url of urls) {
    const id = await worker.evaluate(async (url) => (await chrome.tabs.create({ url })).id!, url);
    await expect.poll(async () => (await history(worker)).at(-1)).toBe(id);
    ids.push(id);
  }
  await expect.poll(() => activeUrl(worker)).toBe(urls.at(-1));
  return ids;
}

const expectActive = (worker: Worker, url: string) =>
  expect.poll(() => activeUrl(worker)).toBe(url);

test('前のタブへ戻り、元のタブへ進める', async ({ worker }) => {
  await openTabs(worker, ['https://a.test/', 'https://b.test/', 'https://c.test/']);

  await press(worker, 'backTab');
  await expectActive(worker, 'https://b.test/');
  await press(worker, 'backTab');
  await expectActive(worker, 'https://a.test/');
  await press(worker, 'forwardTab');
  await expectActive(worker, 'https://b.test/');
  await press(worker, 'forwardTab');
  await expectActive(worker, 'https://c.test/');
});

test('拡張機能を読み込んだときに見ていたタブへ戻れる', async ({ worker }) => {
  await expect.poll(async () => (await history(worker)).length).toBe(1);
  await openTabs(worker, ['https://a.test/']);

  await press(worker, 'backTab');
  await expectActive(worker, 'about:blank');
});

test('メモリ節約のために破棄されたタブへ戻り、元のタブへ進める', async ({ worker }) => {
  const [a] = await openTabs(worker, ['https://a.test/', 'https://b.test/']);
  const discarded = await worker.evaluate((id) => chrome.tabs.discard(id), a);
  expect(discarded!.id).not.toBe(a);

  await press(worker, 'backTab');
  await expectActive(worker, 'https://a.test/');
  await press(worker, 'forwardTab');
  await expectActive(worker, 'https://b.test/');
});

test('閉じたタブしか残っていないときに戻っても、その後の履歴が壊れない', async ({ worker }) => {
  const [initial] = await worker.evaluate(async () =>
    (await chrome.tabs.query({})).map((tab) => tab.id!)
  );
  const [a] = await openTabs(worker, ['https://a.test/', 'https://b.test/', 'https://c.test/']);
  await worker.evaluate((ids) => chrome.tabs.remove(ids), [initial, a]);

  await press(worker, 'backTab');
  await expectActive(worker, 'https://b.test/');
  await press(worker, 'backTab');
  await press(worker, 'forwardTab');
  await expectActive(worker, 'https://c.test/');
});

test('見ていないウィンドウでアクティブになったタブは履歴に入れない', async ({ worker }) => {
  await openTabs(worker, ['https://a.test/', 'https://b.test/']);
  const hidden = await worker.evaluate(async () => {
    const window = await chrome.windows.create({ url: 'https://other.test/', focused: false });
    return (await chrome.tabs.create({ windowId: window!.id, url: 'https://hidden.test/' })).id!;
  });
  await press(worker, 'backTab');
  await expectActive(worker, 'https://a.test/');
  expect(await history(worker)).not.toContain(hidden);
});
