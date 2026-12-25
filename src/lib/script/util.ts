export type SwitcherItem = {
  id: string | number;
  title: string;
  url: string;
  favIconUrl?: string;
  /** 題名の代わりに検索できる文字 (タブと同じ URL のブックマークのパス) */
  searchText?: string;
  /** 題名の代わりに searchText を表示する */
  isSearchText?: boolean;
  isBookmarklet?: boolean;
  /** ブックマークレットの元の URL (`javascript:...`) */
  script?: string;
  /** ブックマークの `フォルダ名/タイトル` */
  path?: string;
  type?: 'bookmark' | 'readingList';
  hasBeenRead?: boolean;
  tab?: chrome.tabs.Tab;
};

const TAB_GROUP_ID_NONE = -1;
const MAX_READ_ENTRIES = 30;

export const bookmarkUtil = {
  /** フォルダの階層をなくし、パス付きの一覧にする。パスに「ブックマーク バー」などの最上位は含めない */
  async getAll(): Promise<SwitcherItem[]> {
    const items: SwitcherItem[] = [];
    const walk = (node: chrome.bookmarks.BookmarkTreeNode, parentPath: string, depth: number) => {
      const name = node.title.replaceAll('/', '');
      const path = parentPath && depth > 2 ? `${parentPath}/${name}` : name;
      if (node.children) {
        node.children.forEach((child) => walk(child, path, depth + 1));
        return;
      }

      const url = node.url || '';
      const item: SwitcherItem = { id: node.id, title: node.title, url, path, type: 'bookmark' };
      items.push(
        url.startsWith('javascript:')
          ? { ...item, url: 'bookmarklet', script: url, isBookmarklet: true }
          : { ...item, favIconUrl: faviconURL(url) }
      );
    };

    const tree = await chrome.bookmarks.getTree();
    tree.forEach((root) => walk(root, '', 0));
    return items;
  }
};

export const tabUtil = {
  get(tabId: number) {
    return chrome.tabs.get(tabId);
  },

  async getCurrent(): Promise<chrome.tabs.Tab | undefined> {
    const [tab] = await chrome.tabs.query({
      windowId: chrome.windows.WINDOW_ID_CURRENT,
      active: true
    });
    return tab;
  },

  // TODO: サブドメインで分割、優先順位を考慮する (オプションページで設定)
  /** ウィンドウごとに URL 順で並べる。タブグループは、移動するとグループから外れるので動かさない */
  async sort() {
    const windows = await chrome.windows.getAll({ windowTypes: ['normal'], populate: true });
    await Promise.all(
      windows.map(async ({ tabs = [] }) => {
        const tabIds = tabs
          .filter((tab) => tab.groupId === TAB_GROUP_ID_NONE)
          .sort(compareTabs)
          .flatMap((tab) => tab.id ?? []);
        if (tabIds.length > 0) await chrome.tabs.move(tabIds, { index: -1 });
      })
    );
  },

  async getAllByAllWindow() {
    const windows = await chrome.windows.getAll({ populate: true });
    return windows.flatMap(({ tabs = [] }) => tabs);
  },

  async activate(tab: chrome.tabs.Tab) {
    if (tab.id === undefined) return;

    // 先にウィンドウを移すと、popup が閉じて残りの処理が止まり、履歴にも移動先の元のタブが残る
    await chrome.tabs.update(tab.id, { active: true });
    const currentWindow = await chrome.windows.getCurrent();
    if (currentWindow.id !== tab.windowId) {
      await chrome.windows.update(tab.windowId, { focused: true });
    }
  },

  /** すでに開いているタブがあれば切り替え、無ければ今のタブの隣に開く */
  async openUrl(url: string) {
    const trimSlash = (url = '') => url.replace(/\/$/, '');
    const tabs = await tabUtil.getAllByAllWindow();
    const opened = tabs.find((tab) => trimSlash(tab.url) === trimSlash(url));
    if (opened) {
      await tabUtil.activate(opened);
    } else if (/^https?:/.test(url)) {
      // chrome.tabs.create と違い、開いたタブを閉じると元のタブへ戻り、タブグループも引き継ぐ
      open(url);
    } else {
      // chrome:// や file:// は window.open では開けない
      const current = await tabUtil.getCurrent();
      await chrome.tabs.create({ url, index: current && current.index + 1 });
    }
  }
};

/** ピン留めしたタブを先にする。混ぜて移動すると、ピン留めしていないタブの順番が崩れる */
function compareTabs(a: chrome.tabs.Tab, b: chrome.tabs.Tab): number {
  if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
  const [aUrl, bUrl] = [a.url || '', b.url || ''];
  return aUrl < bUrl ? -1 : Number(aUrl > bUrl);
}

export const readingListUtil = {
  /** 未読は全件、既読は最大 30 件を、それぞれ新しい順で返す */
  async getAll(): Promise<SwitcherItem[]> {
    const entries = await chrome.readingList.query({});
    entries.sort((a, b) => b.creationTime - a.creationTime);

    const unread = entries.filter((entry) => !entry.hasBeenRead);
    const read = entries.filter((entry) => entry.hasBeenRead).slice(0, MAX_READ_ENTRIES);
    return [...unread, ...read].map(({ title, url, hasBeenRead }) => ({
      id: url,
      title,
      url,
      favIconUrl: faviconURL(url),
      type: 'readingList',
      hasBeenRead
    }));
  },

  /** 追加する。すでに既読で入っていれば未読に戻す */
  async addAsUnread(title: string, url: string) {
    const [entry] = await chrome.readingList.query({ url });
    if (!entry) {
      await chrome.readingList.addEntry({ title, url, hasBeenRead: false });
    } else if (entry.hasBeenRead) {
      await chrome.readingList.updateEntry({ url, hasBeenRead: false });
    }
  },

  remove(url: string) {
    return chrome.readingList.removeEntry({ url });
  },

  toggleRead(url: string, hasBeenRead: boolean) {
    return chrome.readingList.updateEntry({ url, hasBeenRead });
  }
};

export function faviconURL(pageUrl: string): string {
  const url = new URL(chrome.runtime.getURL('/_favicon/'));
  url.searchParams.set('pageUrl', pageUrl);
  url.searchParams.set('size', '32');
  return url.toString();
}

export function debounce(func: () => void, ms: number): () => void {
  let id: ReturnType<typeof setTimeout>;
  return () => {
    clearTimeout(id);
    id = setTimeout(func, ms);
  };
}

export function scrollIntoNearest(element: Element) {
  element.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
