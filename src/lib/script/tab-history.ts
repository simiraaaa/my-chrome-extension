const STORAGE_KEY = 'util_tabHistory';

export type TabHistoryState = {
  /** 古い順のタブ ID。同じ ID は 1 つだけ */
  tabIds: number[];
  /** 現在地が末尾からいくつ戻った位置か */
  offset: number;
};

const EMPTY: TabHistoryState = { tabIds: [], offset: 0 };

function getCurrentId({ tabIds, offset }: TabHistoryState): number | undefined {
  return tabIds[tabIds.length - 1 - offset];
}

/** 表示したタブを末尾に足す。戻っている途中なら、その先の履歴は捨てる */
export function pushTab(state: TabHistoryState, tabId: number): TabHistoryState {
  if (getCurrentId(state) === tabId) return state;

  const past = state.tabIds.slice(0, state.tabIds.length - state.offset);
  return { tabIds: [...past.filter((id) => id !== tabId), tabId], offset: 0 };
}

export function removeTab(state: TabHistoryState, tabId: number): TabHistoryState {
  const index = state.tabIds.indexOf(tabId);
  if (index === -1) return state;

  const tabIds = state.tabIds.filter((id) => id !== tabId);
  const position = state.tabIds.length - 1 - state.offset;
  const nextPosition = Math.max(0, index <= position ? position - 1 : position);
  return { tabIds, offset: Math.max(0, tabIds.length - 1 - nextPosition) };
}

export function replaceTab(state: TabHistoryState, oldId: number, newId: number): TabHistoryState {
  return { ...state, tabIds: state.tabIds.map((id) => (id === oldId ? newId : id)) };
}

/** 現在地から戻る (1) か進む (-1) 向きに、条件に合う最初のタブを探す */
export async function findTab<T>(
  { tabIds, offset }: TabHistoryState,
  step: 1 | -1,
  getTab: (tabId: number) => Promise<T | undefined>
): Promise<{ tab: T; offset: number } | undefined> {
  for (let next = offset + step; next >= 0 && next < tabIds.length; next += step) {
    const tab = await getTab(tabIds[tabIds.length - 1 - next]);
    if (tab) return { tab, offset: next };
  }
}

/** タブ ID はブラウザの再起動で無効になるので、再起動で消える storage.session に置く */
export const tabHistoryStorage = {
  async load(): Promise<TabHistoryState> {
    const stored = await chrome.storage.session.get(STORAGE_KEY);
    return (stored[STORAGE_KEY] as TabHistoryState | undefined) ?? EMPTY;
  },
  save(state: TabHistoryState): Promise<void> {
    return chrome.storage.session.set({ [STORAGE_KEY]: state });
  }
};
