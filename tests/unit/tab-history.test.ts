import { describe, expect, it } from 'vitest';
import {
  findTab,
  pushTab,
  removeTab,
  type TabHistoryState
} from '../../src/lib/script/tab-history.ts';

const state = (tabIds: number[], offset = 0): TabHistoryState => ({ tabIds, offset });

describe('pushTab', () => {
  it('末尾に足し、同じタブは 1 つにまとめる', () => {
    expect(pushTab(state([]), 1)).toEqual(state([1]));
    expect(pushTab(state([1, 2, 3]), 1)).toEqual(state([2, 3, 1]));
  });

  it('戻っている途中なら、その先の履歴を捨ててから足す', () => {
    expect(pushTab(state([1, 2, 3], 1), 4)).toEqual(state([1, 2, 4]));
  });

  it('現在地と同じタブなら、進む先の履歴を残す', () => {
    expect(pushTab(state([1, 2, 3], 1), 2)).toEqual(state([1, 2, 3], 1));
  });
});

describe('removeTab', () => {
  it.each([
    ['現在地より前', state([1, 2, 3], 1), 1, state([2, 3], 1)],
    ['現在地より後', state([1, 2, 3], 1), 3, state([1, 2], 0)],
    ['現在地', state([1, 2, 3], 1), 2, state([1, 3], 1)],
    ['先頭にいるときの現在地', state([1, 2, 3], 2), 1, state([2, 3], 1)],
    ['最後の 1 つ', state([1]), 1, state([])],
    ['履歴に無いタブ', state([1, 2], 1), 9, state([1, 2], 1)]
  ])('%sを消す', (_, before, tabId, after) => {
    expect(removeTab(before, tabId)).toEqual(after);
  });
});

describe('findTab', () => {
  const alive =
    (...ids: number[]) =>
    async (id: number) =>
      ids.includes(id) ? id : undefined;

  it('戻る向きと進む向きに隣のタブを返す', async () => {
    expect(await findTab(state([1, 2, 3], 1), 1, alive(1, 2, 3))).toEqual({ tab: 1, offset: 2 });
    expect(await findTab(state([1, 2, 3], 1), -1, alive(1, 2, 3))).toEqual({ tab: 3, offset: 0 });
  });

  it('取得できないタブを飛ばす', async () => {
    expect(await findTab(state([1, 2, 3]), 1, alive(1, 3))).toEqual({ tab: 1, offset: 2 });
  });

  it('行き先が無ければ何も返さない', async () => {
    expect(await findTab(state([1, 2]), 1, alive(2))).toBeUndefined();
    expect(await findTab(state([1, 2]), -1, alive(1, 2))).toBeUndefined();
    expect(await findTab(state([]), 1, alive())).toBeUndefined();
  });
});
