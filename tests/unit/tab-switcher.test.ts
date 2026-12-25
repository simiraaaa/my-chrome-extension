import { fireEvent, render, screen } from '@testing-library/svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import TabSwitcher from '../../src/lib/modules/TabSwitcher.svelte';

type FakeTab = {
  id: number;
  index?: number;
  url: string;
  title: string;
  windowId?: number;
  favIconUrl?: string;
};

let tabs: FakeTab[];
let bookmarks: { id: string; title: string; url: string }[];
let readingList: { url: string; title: string; hasBeenRead: boolean; creationTime: number }[];
let tabQueryDelay: number[];

const removeTab = vi.fn();
const updateTab = vi.fn();
const createTab = vi.fn();
const removeEntry = vi.fn();
const updateEntry = vi.fn();
const executeScript = vi.fn();
const queryTabs = vi.fn();

afterEach(() => {
  vi.useRealTimers();
});

beforeEach(() => {
  vi.useFakeTimers();
  tabs = [
    { id: 1, index: 0, url: 'https://alpha.test/', title: 'Alpha', favIconUrl: '' },
    { id: 2, url: 'https://beta.test/', title: 'Beta' },
    { id: 3, url: 'https://gamma.test/', title: 'Gamma' }
  ];
  bookmarks = [];
  readingList = [];
  tabQueryDelay = [];
  for (const mock of [removeTab, updateTab, createTab, removeEntry, updateEntry, executeScript]) {
    mock.mockReset().mockResolvedValue(undefined);
  }
  queryTabs.mockReset().mockImplementation(async (query: { active?: boolean }) => {
    const result = query.active ? [tabs[0]] : tabs.map((tab) => ({ windowId: 1, ...tab }));
    const delay = tabQueryDelay.shift();
    if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
    return result;
  });

  vi.stubGlobal('close', vi.fn());
  vi.stubGlobal('open', vi.fn());
  vi.stubGlobal('alert', vi.fn());
  vi.stubGlobal('chrome', {
    runtime: { getURL: (path: string) => `chrome-extension://id${path}` },
    windows: {
      WINDOW_ID_CURRENT: -2,
      getAll: async () => [{ id: 1, tabs: await queryTabs({}) }],
      getCurrent: async () => ({ id: 1 }),
      update: vi.fn()
    },
    tabs: { query: queryTabs, remove: removeTab, update: updateTab, create: createTab },
    bookmarks: {
      getTree: async () => [{ id: '0', title: '', children: bookmarks }]
    },
    readingList: { query: async () => readingList, removeEntry, updateEntry },
    userScripts: { execute: executeScript }
  });
});

const input = () => screen.getByRole<HTMLInputElement>('searchbox');
const row = (url: string, index = 0) => screen.getAllByText(url)[index].closest('button')!;
const type = (value: string) => fireEvent.input(input(), { target: { value } });
const press = (key: string, init: KeyboardEventInit = {}) =>
  fireEvent.keyDown(input(), { key, code: key, ...init });
const submit = () => fireEvent.submit(input().form!);
const settle = (ms = 120) => vi.advanceTimersByTimeAsync(ms);
async function hover(element: Element) {
  await fireEvent.mouseEnter(element);
  await fireEvent.mouseMove(element);
}
async function open() {
  render(TabSwitcher);
  await settle();
}

it('favicon の無いタブに、壊れた画像の印を出さない', async () => {
  const { container } = render(TabSwitcher);
  await settle();
  expect(container.querySelectorAll('img').length).toBeGreaterThan(0);
  expect(container.querySelectorAll('img[src=""]')).toHaveLength(0);
});

describe('検索と Enter', () => {
  it('Enter で先頭の検索結果へ切り替える', async () => {
    await open();
    await type('beta');
    await submit();
    await settle();
    expect(updateTab).toHaveBeenCalledWith(2, { active: true });
  });

  it('結果が無いときの Enter は、次の検索結果に効かない', async () => {
    await open();
    await type('zzz');
    await settle();
    await submit();
    await type('beta');
    await settle();
    expect(updateTab).not.toHaveBeenCalled();

    await submit();
    await settle();
    expect(updateTab).toHaveBeenCalledWith(2, { active: true });
  });

  it('検索中に Enter を押しても、そのあと入力を続けたら切り替えない', async () => {
    await open();
    await type('alpha');
    await submit();
    await type('beta');
    await settle();
    expect(updateTab).not.toHaveBeenCalled();
  });

  it('1 文字の入力で検索は 1 回だけ走る', async () => {
    await open();
    queryTabs.mockClear();
    await type('b');
    await settle();
    expect(queryTabs).toHaveBeenCalledTimes(1);
  });

  it('遅れて終わった古い検索が、新しい検索の結果を上書きしない', async () => {
    await open();
    tabQueryDelay = [200];
    await type('alpha');
    await settle(80);
    await type('beta');
    await settle(300);
    expect(screen.queryByText('https://alpha.test/')).toBeNull();
    expect(screen.getByText('https://beta.test/')).toBeTruthy();
  });

  it('入力したあとに終わった古い検索では、Enter を押しても開かない', async () => {
    await open();
    tabQueryDelay = [200];
    await type('alpha');
    await settle(230);
    await type('beta');
    await settle(40);
    await submit();
    await settle();
    expect(updateTab.mock.calls).toEqual([[2, { active: true }]]);
  });

  it('矢印キーで選んだあとに入力すると、新しい結果の先頭を選ぶ', async () => {
    await open();
    await press('ArrowDown');
    await type('test');
    await settle();
    await submit();
    await settle();
    expect(updateTab).toHaveBeenCalledWith(2, { active: true });
  });

  it('同じ URL を開いたどのタブも、ブックマークの名前で見つかる', async () => {
    tabs[2].url = tabs[0].url;
    bookmarks = [{ id: '10', title: '経費', url: 'https://alpha.test/' }];
    await open();
    await type('経費');
    await settle();
    expect(screen.getAllByText('https://alpha.test/')).toHaveLength(2);
  });

  it('IME の変換中の矢印キーでは選択を動かさない', async () => {
    await open();
    await press('ArrowDown', { isComposing: true });
    await submit();
    await settle();
    expect(updateTab).toHaveBeenCalledWith(1, { active: true });
  });

  it('結果が無いときに矢印キーを押しても、次の検索で先頭を選ぶ', async () => {
    await open();
    await type('zzz');
    await settle();
    await press('ArrowDown');
    await press('ArrowUp', { shiftKey: true });
    await type('beta');
    await settle();
    await submit();
    await settle();
    expect(updateTab).toHaveBeenCalledWith(2, { active: true });
  });

  it('Shift + 矢印キーでドメインを移る', async () => {
    tabs.splice(1, 0, { id: 4, url: 'https://alpha.test/2', title: 'Alpha 2' });
    await open();
    await press('ArrowDown', { shiftKey: true });
    await submit();
    await settle();
    expect(updateTab).toHaveBeenCalledWith(2, { active: true });
  });
});

describe('Ctrl + D', () => {
  const ctrlD = () => press('d', { ctrlKey: true });

  it('同じ URL のタブが複数あるとき、ホバーしているほうを閉じる', async () => {
    tabs[1].url = tabs[0].url;
    await open();
    await hover(row('https://alpha.test/', 1));
    await ctrlD();
    expect(removeTab.mock.calls).toEqual([[2]]);
  });

  it('入力して一覧が変わったあとは、前にホバーしたタブではなく選択中のタブを閉じる', async () => {
    await open();
    await hover(row('https://gamma.test/'));
    await type('beta');
    await settle();
    await ctrlD();
    expect(removeTab.mock.calls).toEqual([[2]]);
  });

  it('入力したあともホバーしたタブが一覧に残っていても、選択中のタブを閉じる', async () => {
    await open();
    await hover(row('https://gamma.test/'));
    await type('test');
    await settle();
    await ctrlD();
    expect(removeTab.mock.calls).toEqual([[2]]);
  });

  it('ドメインを選んだあとは、そのドメインのタブを閉じる', async () => {
    await open();
    await hover(row('https://gamma.test/'));
    await fireEvent.click(screen.getAllByText('beta.test')[0].closest('button')!);
    await ctrlD();
    expect(removeTab.mock.calls).toEqual([[2]]);
  });

  it('マウスがタブから見出しへ移ったあとは、選択中のタブを閉じる', async () => {
    await open();
    await hover(row('https://gamma.test/'));
    await fireEvent.mouseLeave(row('https://gamma.test/'));
    await fireEvent.mouseMove(screen.getAllByText('beta.test')[1]);
    await ctrlD();
    expect(removeTab.mock.calls).toEqual([[1]]);
  });

  it('検索が終わるまでは、前の結果のタブを閉じない', async () => {
    await open();
    await type('beta');
    await ctrlD();
    expect(removeTab).not.toHaveBeenCalled();

    await settle();
    await ctrlD();
    expect(removeTab.mock.calls).toEqual([[2]]);
  });

  it('タブの無いブックマークには何もしない', async () => {
    bookmarks = [{ id: '10', title: 'レシピ', url: 'https://recipe.test/' }];
    await open();
    await type(' レシピ');
    await settle();
    await ctrlD();
    await submit();
    await settle();
    expect(removeTab).not.toHaveBeenCalled();
    expect(window.open).toHaveBeenCalledWith('https://recipe.test/');
  });

  it('閉じたタブへは Enter で切り替えない', async () => {
    await open();
    await ctrlD();
    await submit();
    await settle();
    expect(updateTab).not.toHaveBeenCalled();
  });
});

describe('ブックマークとリーディングリスト', () => {
  it('開いていないブックマークは、閉じると元のタブへ戻れるように window.open で開く', async () => {
    bookmarks = [{ id: '10', title: 'レシピ', url: 'https://recipe.test/' }];
    await open();
    await type(' レシピ');
    await submit();
    await settle();
    expect(window.open).toHaveBeenCalledWith('https://recipe.test/');
    expect(createTab).not.toHaveBeenCalled();
  });

  it('window.open で開けない URL のブックマークは chrome.tabs.create で開く', async () => {
    bookmarks = [{ id: '10', title: '設定', url: 'chrome://settings/' }];
    await open();
    await type(' 設定');
    await submit();
    await settle();
    expect(createTab).toHaveBeenCalledWith({ url: 'chrome://settings/', index: 1 });
  });

  it('開いているブックマークは、そのタブへ切り替える', async () => {
    bookmarks = [{ id: '10', title: '別名', url: 'https://beta.test' }];
    await open();
    await type(' 別名');
    await submit();
    await settle();
    expect(updateTab).toHaveBeenCalledWith(2, { active: true });
    expect(createTab).not.toHaveBeenCalled();
  });

  it('エスケープではない % を含むブックマークレットを実行する', async () => {
    bookmarks = [
      { id: '10', title: '幅', url: "javascript:document.body.style.width='100%';void 0" }
    ];
    await open();
    await type('>幅');
    await submit();
    await settle();
    expect(executeScript).toHaveBeenCalledWith(
      expect.objectContaining({
        js: [{ code: "document.body.style.width='100%';void 0" }],
        target: { tabId: 1 }
      })
    );
  });

  it('実行中に Enter を押しても、ブックマークレットを重ねて実行しない', async () => {
    bookmarks = [{ id: '10', title: '遅い', url: 'javascript:void 0' }];
    executeScript.mockImplementation(() => new Promise((resolve) => setTimeout(resolve, 1000)));
    await open();
    await type('>遅い');
    await submit();
    await settle();
    await submit();
    await settle(2000);
    expect(executeScript).toHaveBeenCalledTimes(1);
    expect(close).toHaveBeenCalledTimes(1);
  });

  it('ユーザー スクリプトが許可されていなければ、閉じずに設定を案内する', async () => {
    vi.stubGlobal('chrome', { ...chrome, userScripts: undefined });
    bookmarks = [{ id: '10', title: '翻訳', url: 'javascript:void 0' }];
    await open();
    await type('>翻訳');
    await submit();
    await settle();
    expect(alert).toHaveBeenCalledWith(expect.stringContaining('ユーザー スクリプトを許可する'));
    expect(close).not.toHaveBeenCalled();
  });

  it('ブックマークレットを実行できなければ、閉じずに知らせる', async () => {
    bookmarks = [{ id: '10', title: '翻訳', url: 'javascript:void 0' }];
    executeScript.mockRejectedValue(new Error('Cannot access contents of url'));
    await open();
    await type('>翻訳');
    await submit();
    await settle();
    expect(alert).toHaveBeenCalledWith(expect.stringContaining('Cannot access contents of url'));
    expect(close).not.toHaveBeenCalled();
  });

  it('既読の切り替えと削除を、選択中の項目に行う', async () => {
    readingList = [
      { url: 'https://new.test/', title: 'New', hasBeenRead: false, creationTime: 2 },
      { url: 'https://old.test/', title: 'Old', hasBeenRead: false, creationTime: 1 }
    ];
    await open();
    await type('<');
    await settle();
    await press('ArrowDown');
    await press('x', { ctrlKey: true });
    expect(updateEntry).toHaveBeenCalledWith({ url: 'https://old.test/', hasBeenRead: true });
    expect(screen.getAllByTitle('既読')).toHaveLength(1);

    await press('d', { ctrlKey: true });
    expect(removeEntry).toHaveBeenCalledWith({ url: 'https://old.test/' });
  });
});
