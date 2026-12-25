import {
  findTab,
  pushTab,
  removeTab,
  replaceTab,
  tabHistoryStorage,
  type TabHistoryState
} from './script/tab-history.ts';
import { readingListUtil, tabUtil } from './script/util.ts';

let lastTask: Promise<void> = Promise.resolve();

/** 履歴の読み込みから保存までが、続けて届くイベントの間で入り交じらないように 1 つずつ実行する */
function enqueue(task: () => Promise<void>): Promise<void> {
  lastTask = lastTask.then(task).catch((error) => console.error(error));
  return lastTask;
}

function updateHistory(update: (state: TabHistoryState) => TabHistoryState): Promise<void> {
  return tabHistoryStorage.load().then((state) => tabHistoryStorage.save(update(state)));
}

/** 履歴の移動で切り替えたタブ。これで届く onActivated は、新しく表示したタブとして扱わない */
const movedTabIds = new Set<number>();

function moveInHistory(step: 1 | -1): Promise<void> {
  return enqueue(async () => {
    const state = await tabHistoryStorage.load();
    const found = await findTab(state, step, (tabId) => tabUtil.get(tabId).catch(() => undefined));
    if (!found) return;

    const { id, active } = found.tab;
    if (!active) movedTabIds.add(id!);
    try {
      await tabUtil.activate(found.tab);
    } catch (error) {
      movedTabIds.delete(id!);
      throw error;
    }
    await tabHistoryStorage.save({ ...state, offset: found.offset });
  });
}

async function addCurrentTabToReadingList(): Promise<void> {
  const tab = await tabUtil.getCurrent();
  // chrome:// や edge:// などの内部ページは追加できない
  if (!tab?.title || !tab.url || !/^https?:\/\//.test(tab.url)) return;

  try {
    await readingListUtil.addAsUnread(tab.title, tab.url);
  } catch (error) {
    console.error('addReadingList error:', error);
    return;
  }

  chrome.action.setBadgeBackgroundColor({ color: [0, 0, 0, 0] });
  chrome.action.setBadgeText({ text: '✅' });
  setTimeout(() => chrome.action.setBadgeText({ text: '' }), 3000);
}

/** 見ているウィンドウのタブだけを記録する。ほかのウィンドウのタブは、そこへ移ったときに記録する */
function recordTab(windowId: number, tabId?: number): Promise<void> {
  return enqueue(async () => {
    const current = await tabUtil.getCurrent();
    if (current?.windowId !== windowId) return;

    const viewedId = tabId ?? current.id;
    if (viewedId !== undefined) await updateHistory((state) => pushTab(state, viewedId));
  });
}

/** ブラウザの起動時と拡張機能の読み込み時は履歴が空なので、最初に戻る先として今のタブを記録する */
async function recordCurrentTab(): Promise<void> {
  const current = await tabUtil.getCurrent();
  if (current) await recordTab(current.windowId, current.id);
}

chrome.runtime.onStartup.addListener(recordCurrentTab);
chrome.runtime.onInstalled.addListener(recordCurrentTab);

chrome.windows.onFocusChanged.addListener((windowId) => {
  if (windowId !== chrome.windows.WINDOW_ID_NONE) recordTab(windowId);
});

chrome.tabs.onActivated.addListener(({ tabId, windowId }) => {
  if (!movedTabIds.delete(tabId)) recordTab(windowId, tabId);
});

chrome.tabs.onRemoved.addListener((tabId) => {
  enqueue(() => updateHistory((state) => removeTab(state, tabId)));
});

// メモリ節約のために破棄されたタブは、同じタブのまま ID が変わる
chrome.tabs.onReplaced.addListener((newId, oldId) => {
  enqueue(() => updateHistory((state) => replaceTab(state, oldId, newId)));
});

chrome.commands.onCommand.addListener((command) => {
  switch (command) {
    case 'backTab':
      return moveInHistory(1);
    case 'forwardTab':
      return moveInHistory(-1);
    case 'addReadingList':
      return addCurrentTabToReadingList();
  }
});
