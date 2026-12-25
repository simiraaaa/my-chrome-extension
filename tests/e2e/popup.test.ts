import type { Worker } from '@playwright/test';
import { expect, test } from './fixtures.ts';

const activeUrls = (worker: Worker) =>
  worker.evaluate(async () => (await chrome.tabs.query({ active: true })).map((tab) => tab.url));

test('開いているタブを検索して Enter で切り替える', async ({ worker, openPage, openPopup }) => {
  await openPage('https://alpha.test/');
  await openPage('https://beta.test/');
  const popup = await openPopup();
  await expect(popup.getByText('https://alpha.test/')).toBeVisible();

  await popup.getByRole('searchbox').fill('alpha');
  await expect(popup.getByText('https://beta.test/')).toBeHidden();
  await popup.getByRole('searchbox').press('Enter');

  await expect.poll(() => activeUrls(worker)).toContain('https://alpha.test/');
});

test('スペースで始めるとブックマークを検索する', async ({ worker, openPopup }) => {
  await worker.evaluate(() =>
    chrome.bookmarks.create({ title: 'レシピ集', url: 'https://recipe.test/' })
  );
  const popup = await openPopup();

  await popup.getByRole('searchbox').fill(' レシピ');

  await expect(popup.getByText('↓↑ ブックマーク')).toBeVisible();
  await expect(popup.getByText('https://recipe.test/')).toBeVisible();
});

test('リーディングリストを表示し、既読の切り替えと削除ができる', async ({ worker, openPopup }) => {
  await worker.evaluate(() =>
    chrome.readingList.addEntry({ title: '記事', url: 'https://article.test/', hasBeenRead: false })
  );
  const entries = () => worker.evaluate(() => chrome.readingList.query({}));
  const popup = await openPopup();
  const search = popup.getByRole('searchbox');

  await search.fill('<');
  await expect(popup.getByText('https://article.test/')).toBeVisible();

  await search.press('Control+x');
  await expect(popup.getByTitle('既読')).toBeVisible();
  await expect.poll(async () => (await entries())[0]?.hasBeenRead).toBe(true);

  await search.press('Control+d');
  await expect.poll(entries).toEqual([]);
});

test('favicon は popup で表示でき、Web ページからは読めない', async ({
  extensionId,
  openPage,
  openPopup
}) => {
  const src = `chrome-extension://${extensionId}/_favicon/?pageUrl=https%3A%2F%2Falpha.test%2F&size=32`;
  const load = (src: string) =>
    new Promise<string>((resolve) => {
      const image = new Image();
      image.onload = () => resolve('loaded');
      image.onerror = () => resolve('blocked');
      image.src = src;
    });

  const popup = await openPopup();
  expect(await popup.evaluate(load, src)).toBe('loaded');

  const page = await openPage('https://evil.test/');
  expect(await page.evaluate(load, src)).toBe('blocked');
});

test('window.open では開けない chrome:// のブックマークを開く', async ({ worker, openPopup }) => {
  await worker.evaluate(() =>
    chrome.bookmarks.create({ title: 'バージョン', url: 'chrome://version/' })
  );
  const popup = await openPopup();
  await popup.getByRole('searchbox').fill(' バージョン');
  await popup.getByRole('searchbox').press('Enter');
  await expect.poll(() => activeUrls(worker)).toContain('chrome://version/');
});

test('タブソートで、ピン留めとグループを保ったまま URL 順に並べる', async ({
  worker,
  openPopup
}) => {
  await worker.evaluate(async () => {
    const create = (name: string, pinned = false) =>
      chrome.tabs.create({ url: `https://${name}.test/`, pinned });
    await create('z', true);
    await create('b', true);
    await create('m');
    const grouped = await create('y');
    await create('a');
    const alsoGrouped = await create('c');
    await chrome.tabs.group({ tabIds: [grouped.id!, alsoGrouped.id!] });
  });
  const popup = await openPopup();
  const tabs = () =>
    worker.evaluate(async () =>
      (await chrome.tabs.query({})).map(({ url, pinned, groupId }) => ({
        name: url?.match(/^https:\/\/(\w+)\.test/)?.[1],
        pinned,
        grouped: groupId !== -1
      }))
    );
  await expect.poll(async () => (await tabs()).filter(({ name }) => name)).toHaveLength(6);

  await popup.getByRole('button', { name: 'タブソート' }).click();

  const names = async (filter: { pinned: boolean; grouped: boolean }) =>
    (await tabs())
      .filter((tab) => tab.name && tab.pinned === filter.pinned && tab.grouped === filter.grouped)
      .map(({ name }) => name);
  await expect.poll(() => names({ pinned: false, grouped: false })).toEqual(['a', 'm']);
  expect(await names({ pinned: true, grouped: false })).toEqual(['b', 'z']);
  expect(await names({ pinned: false, grouped: true })).toEqual(['y', 'c']);
});

test('既読で入っているページをもう一度追加すると未読に戻る', async ({ worker, openPage }) => {
  const page = await openPage('https://article.test/');
  await page.bringToFront();
  await worker.evaluate(async () => {
    await chrome.readingList.addEntry({
      title: '記事',
      url: 'https://article.test/',
      hasBeenRead: true
    });
    const { onCommand } = chrome.commands as unknown as {
      onCommand: { dispatch: (name: string) => void };
    };
    onCommand.dispatch('addReadingList');
  });
  await expect
    .poll(() => worker.evaluate(async () => (await chrome.readingList.query({}))[0]?.hasBeenRead))
    .toBe(false);
});
