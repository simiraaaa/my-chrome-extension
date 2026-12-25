import { beforeEach, describe, expect, it, vi } from 'vitest';
import { bookmarkUtil, readingListUtil, tabUtil } from '../../src/lib/script/util.ts';

const calls: string[] = [];
const moveTabs = vi.fn();
const addEntry = vi.fn();
const updateEntry = vi.fn();
let entries: Partial<chrome.readingList.ReadingListEntry>[];
let windows: { id: number; tabs: Partial<chrome.tabs.Tab>[] }[];
let bookmarkTree: unknown[];

beforeEach(() => {
  calls.length = 0;
  entries = [];
  windows = [];
  moveTabs.mockReset();
  addEntry.mockReset();
  updateEntry.mockReset();
  vi.stubGlobal('chrome', {
    runtime: { getURL: (path: string) => `chrome-extension://id${path}` },
    bookmarks: { getTree: async () => bookmarkTree },
    readingList: {
      query: async ({ url }: { url?: string }) =>
        entries.filter((entry) => url === undefined || entry.url === url),
      addEntry,
      updateEntry
    },
    windows: {
      getAll: async () => windows,
      getCurrent: async () => ({ id: 1 }),
      update: async (id: number) => calls.push(`window ${id}`)
    },
    tabs: { move: moveTabs, update: async (id: number) => calls.push(`tab ${id}`) }
  });
});

describe('bookmarkUtil.getAll', () => {
  it('最上位のフォルダを除いたパスを付け、ブックマークレットを区別する', async () => {
    bookmarkTree = [
      {
        id: '0',
        title: '',
        children: [
          {
            id: '1',
            title: 'ブックマーク バー',
            children: [
              { id: '5', title: 'a/b', url: 'https://a.test/' },
              {
                id: '6',
                title: '仕事',
                children: [
                  { id: '7', title: '経費', url: 'https://b.test/' },
                  { id: '8', title: '翻訳', url: 'javascript:void 0' }
                ]
              },
              { id: '9', title: '空のフォルダ', children: [] }
            ]
          }
        ]
      }
    ];

    expect(await bookmarkUtil.getAll()).toEqual([
      expect.objectContaining({ id: '5', title: 'a/b', path: 'ab', url: 'https://a.test/' }),
      expect.objectContaining({ id: '7', path: '仕事/経費' }),
      expect.objectContaining({
        id: '8',
        path: '仕事/翻訳',
        isBookmarklet: true,
        script: 'javascript:void 0'
      })
    ]);
  });
});

describe('tabUtil', () => {
  it('ピン留めを先に、グループのタブは動かさずに URL 順で並べる', async () => {
    const tab = (id: number, url: string, rest = {}) => ({ id, url, groupId: -1, ...rest });
    windows = [
      {
        id: 1,
        tabs: [
          tab(1, 'https://z.test/', { pinned: true }),
          tab(2, 'https://b.test/', { pinned: true }),
          tab(3, 'https://m.test/', { pinned: false }),
          tab(4, 'https://y.test/', { pinned: false, groupId: 7 }),
          tab(5, 'https://a.test/', { pinned: false })
        ]
      },
      { id: 2, tabs: [tab(6, 'https://a.test/', { groupId: 8 })] }
    ];
    await tabUtil.sort();
    expect(moveTabs.mock.calls).toEqual([[[2, 1, 5, 3], { index: -1 }]]);
  });

  it('別ウィンドウのタブは、タブを切り替えてからウィンドウを移す', async () => {
    await tabUtil.activate({ id: 9, windowId: 2 } as chrome.tabs.Tab);
    expect(calls).toEqual(['tab 9', 'window 2']);
  });

  it('同じウィンドウのタブならウィンドウを移さない', async () => {
    await tabUtil.activate({ id: 9, windowId: 1 } as chrome.tabs.Tab);
    expect(calls).toEqual(['tab 9']);
  });
});

describe('readingListUtil', () => {
  it('未読を全件、既読を新しい順に 30 件まで返す', async () => {
    entries = Array.from({ length: 80 }, (_, i) => ({
      url: `https://${i}.test/`,
      title: String(i),
      hasBeenRead: i % 2 === 0,
      creationTime: i
    }));
    const items = await readingListUtil.getAll();
    expect(items).toHaveLength(70);
    expect(items[0].title).toBe('79');
    expect(items[40]).toMatchObject({ title: '78', hasBeenRead: true });
    expect(items[69].title).toBe('20');
  });

  it('無ければ追加し、既読なら未読に戻し、未読なら何もしない', async () => {
    entries = [
      { url: 'https://read.test/', hasBeenRead: true },
      { url: 'https://unread.test/', hasBeenRead: false }
    ];
    await readingListUtil.addAsUnread('新', 'https://new.test/');
    await readingListUtil.addAsUnread('既読', 'https://read.test/');
    await readingListUtil.addAsUnread('未読', 'https://unread.test/');
    expect(addEntry.mock.calls).toEqual([
      [{ title: '新', url: 'https://new.test/', hasBeenRead: false }]
    ]);
    expect(updateEntry.mock.calls).toEqual([[{ url: 'https://read.test/', hasBeenRead: false }]]);
  });
});
