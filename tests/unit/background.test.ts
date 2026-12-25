import { afterEach, beforeEach, expect, it, vi } from 'vitest';

type Listener = (...args: never[]) => unknown;

class FakeEvent {
  #listeners: Listener[] = [];
  addListener = (listener: Listener) => this.#listeners.push(listener);
  emit(...args: unknown[]) {
    setTimeout(() => this.#listeners.forEach((listener) => listener(...(args as never[]))));
  }
}

/** ウィンドウとタブの状態を持ち、Chrome と同じ順でイベントを送る */
class FakeBrowser {
  tabs: { id: number; windowId: number; active: boolean }[] = [];
  canActivate = true;
  focusedWindowId = 0;
  onActivated = new FakeEvent();
  onRemoved = new FakeEvent();
  onFocusChanged = new FakeEvent();
  onCommand = new FakeEvent();
  onReplaced = new FakeEvent();
  onStartup = new FakeEvent();
  onInstalled = new FakeEvent();
  #stored: Record<string, unknown> = {};

  get activeTabId() {
    return this.tabs.find((tab) => tab.active && tab.windowId === this.focusedWindowId)?.id;
  }

  activate(id: number) {
    const target = this.tabs.find((tab) => tab.id === id);
    if (!target) throw new Error(`No tab with id: ${id}.`);
    if (target.active) return;
    for (const tab of this.tabs) if (tab.windowId === target.windowId) tab.active = tab === target;
    this.onActivated.emit({ tabId: id, windowId: target.windowId });
  }

  focus(windowId: number) {
    if (this.focusedWindowId === windowId) return;
    this.focusedWindowId = windowId;
    this.onFocusChanged.emit(windowId);
  }

  open(id: number, windowId: number) {
    this.tabs.push({ id, windowId, active: false });
    this.activate(id);
  }

  remove(id: number) {
    this.tabs = this.tabs.filter((tab) => tab.id !== id);
    this.onRemoved.emit(id, { isWindowClosing: false });
  }

  /** メモリ節約による破棄。同じタブのまま ID だけが変わる */
  discard(id: number, newId: number) {
    this.tabs.find((tab) => tab.id === id)!.id = newId;
    this.onReplaced.emit(newId, id);
  }

  api() {
    const area = {
      get: async (key: string, callback?: (stored: unknown) => void) => {
        const stored = structuredClone({ [key]: this.#stored[key] });
        await new Promise((resolve) => setTimeout(resolve, 1));
        callback?.(stored);
        return stored;
      },
      set: async (values: object) => void Object.assign(this.#stored, structuredClone(values))
    };
    return {
      storage: { session: area, local: area },
      commands: { onCommand: this.onCommand },
      runtime: { onStartup: this.onStartup, onInstalled: this.onInstalled },
      windows: {
        WINDOW_ID_NONE: -1,
        WINDOW_ID_CURRENT: -2,
        onFocusChanged: this.onFocusChanged,
        getCurrent: async () => ({ id: this.focusedWindowId }),
        update: async (id: number) => this.focus(id)
      },
      tabs: {
        onActivated: this.onActivated,
        onRemoved: this.onRemoved,
        onReplaced: this.onReplaced,
        get: async (id: number) => {
          const tab = this.tabs.find((tab) => tab.id === id);
          if (!tab) throw new Error(`No tab with id: ${id}.`);
          return { ...tab };
        },
        query: async ({ windowId, active }: { windowId: number; active: boolean }) => {
          const id = windowId === -2 ? this.focusedWindowId : windowId;
          return this.tabs.filter((tab) => tab.windowId === id && tab.active === active);
        },
        update: async (id: number) => {
          if (!this.canActivate) throw new Error('Tabs cannot be edited right now');
          this.activate(id);
        }
      }
    };
  }
}

let browser: FakeBrowser;
const settle = () => vi.advanceTimersByTimeAsync(100);
async function press(...commands: ('backTab' | 'forwardTab')[]) {
  for (const command of commands) browser.onCommand.emit(command);
  await settle();
  return browser.activeTabId;
}
async function view(id: number, windowId: number) {
  browser.focus(windowId);
  browser.open(id, windowId);
  await settle();
}

beforeEach(async () => {
  browser = new FakeBrowser();
  vi.stubGlobal('chrome', browser.api());
  vi.resetModules();
  await import('../../src/lib/background.ts');
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

it('ウィンドウをまたいで戻り、元のタブまで進める', async () => {
  await view(1, 10);
  await view(2, 10);
  await view(3, 20);

  expect(await press('backTab')).toBe(2);
  expect(await press('backTab')).toBe(1);
  expect(await press('forwardTab')).toBe(2);
  expect(await press('forwardTab')).toBe(3);
});

it('別ウィンドウで裏にあるタブへ 1 回で戻り、そのまま進める', async () => {
  await view(1, 10);
  await view(3, 20);
  browser.tabs.push({ id: 2, windowId: 10, active: false });
  browser.focus(10);
  browser.activate(2);
  await settle();
  browser.focus(20);
  await settle();
  browser.tabs.forEach((tab) => {
    if (tab.windowId === 10) tab.active = tab.id === 1;
  });

  expect(await press('backTab')).toBe(2);
  expect(await press('forwardTab')).toBe(3);
});

it('続けて届いたイベントを取りこぼさない', async () => {
  browser.focusedWindowId = 10;
  for (const id of [1, 2, 3, 4]) browser.open(id, 10);
  await settle();
  expect(await press('backTab')).toBe(3);
  expect(await press('backTab')).toBe(2);
  expect(await press('backTab')).toBe(1);
});

it('戻る先のタブが閉じられていたら、その前のタブへ戻る', async () => {
  await view(1, 10);
  await view(2, 10);
  await view(3, 10);
  browser.remove(2);
  await settle();
  expect(await press('backTab')).toBe(1);
  expect(await press('forwardTab')).toBe(3);
});

it('見ていないウィンドウでアクティブになったタブは記録しない', async () => {
  await view(1, 10);
  await view(2, 10);
  browser.open(3, 20);
  await settle();
  await view(4, 10);
  expect(await press('backTab')).toBe(2);
});

it('続けて 2 回戻っても、進む先の履歴が残る', async () => {
  for (const id of [1, 2, 3, 4]) await view(id, 10);
  expect(await press('backTab', 'backTab')).toBe(2);
  expect(await press('forwardTab', 'forwardTab')).toBe(4);
  expect(await press('backTab', 'backTab', 'backTab')).toBe(1);
});

it('別々のウィンドウのタブへ続けて戻っても、進む先の履歴が残る', async () => {
  await view(1, 10);
  await view(2, 20);
  await view(3, 30);
  expect(await press('backTab', 'backTab')).toBe(1);
  expect(await press('forwardTab')).toBe(2);
  expect(await press('forwardTab')).toBe(3);
});

it('切り替えに失敗しても、次に戻るときにタブを飛ばさない', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  for (const id of [1, 2, 3]) await view(id, 10);
  browser.canActivate = false;
  expect(await press('backTab')).toBe(3);
  browser.canActivate = true;
  expect(await press('backTab')).toBe(2);

  browser.activate(3);
  await settle();
  browser.activate(2);
  await settle();
  expect(await press('backTab')).toBe(3);
});

it('閉じたタブを履歴から消す', async () => {
  for (const id of [1, 2, 3]) await view(id, 10);
  browser.remove(2);
  await settle();
  const stored = chrome.storage.session.get('util_tabHistory');
  await settle();
  expect(await stored).toEqual({ util_tabHistory: { tabIds: [1, 3], offset: 0 } });
});

it.each(['onStartup', 'onInstalled'] as const)(
  '%s のときに見ていたタブへ戻れる',
  async (eventName) => {
    browser.focusedWindowId = 10;
    browser.tabs = [{ id: 1, windowId: 10, active: true }];
    browser[eventName].emit();
    await settle();
    await view(2, 10);
    expect(await press('backTab')).toBe(1);
  }
);

it('破棄されて ID が変わったタブへ戻り、元のタブへ進める', async () => {
  for (const id of [1, 2, 3]) await view(id, 10);
  browser.discard(2, 20);
  await settle();
  expect(await press('backTab')).toBe(20);
  expect(await press('backTab')).toBe(1);
  expect(await press('forwardTab', 'forwardTab')).toBe(3);
});
