import { describe, expect, it } from 'vitest';
import {
  createFuzzyRegExp,
  decodeBookmarklet,
  groupByDomain,
  parseQuery,
  searchItems
} from '../../src/lib/script/switcher.ts';
import type { SwitcherItem } from '../../src/lib/script/util.ts';

const item = (url: string, title = '', rest: Partial<SwitcherItem> = {}): SwitcherItem => ({
  id: url,
  url,
  title,
  ...rest
});
const urls = (items: SwitcherItem[]) => items.map(({ url }) => url);

describe('parseQuery', () => {
  it.each([
    ['', 'normal', ''],
    ['foo', 'normal', 'foo'],
    ['<foo', 'readingList', 'foo'],
    ['>foo', 'bookmarklet', 'foo'],
    [' foo', 'bookmark', 'foo'],
    ['\u3000foo', 'bookmark', 'foo'],
    ['a<b', 'normal', 'a<b']
  ])('%j は %s の検索になる', (value, searchType, text) => {
    expect(parseQuery(value)).toEqual({ searchType, text });
  });
});

describe('createFuzzyRegExp', () => {
  it('文字がこの順で現れれば一致する', () => {
    expect(createFuzzyRegExp('gh').test('google hangouts')).toBe(true);
    expect(createFuzzyRegExp('hg').test('google h')).toBe(false);
  });

  it('記号と絵文字を文字そのものとして扱う', () => {
    const symbols = '!"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~😀';
    for (const symbol of symbols) {
      expect(createFuzzyRegExp(`a${symbol}`).test(`a-x-${symbol}`), symbol).toBe(true);
      expect(createFuzzyRegExp(`a${symbol}`).test('axx'), symbol).toBe(false);
    }
  });
});

describe('searchItems', () => {
  it('検索語が無ければそのまま返す', () => {
    const items = [item('https://a.com/')];
    expect(searchItems(items, ' ')).toBe(items);
  });

  it('空白区切りの全部の語に一致する項目だけを返す', () => {
    const items = [item('https://a.com/', 'foo bar'), item('https://b.com/', 'foo')];
    expect(urls(searchItems(items, 'foo bar'))).toEqual(['https://a.com/']);
  });

  it('部分一致を曖昧一致より先に並べる', () => {
    const items = [item('https://x.com/', 'f-o-o'), item('https://y.com/', 'foo')];
    expect(urls(searchItems(items, 'foo'))).toEqual(['https://y.com/', 'https://x.com/']);
  });

  it('大文字を含む URL も部分一致として扱う', () => {
    const items = [item('https://q.com/', 'readme notes'), item('https://z.com/README.md', 'x')];
    expect(urls(searchItems(items, 'README'))[0]).toBe('https://z.com/README.md');
  });

  it('別名でブックマークしたタブも、タブの題名との一致で順位が決まる', () => {
    const items = [
      item('https://other.com/', 'How to clean an inbox for good'),
      item('https://mail.com/', 'Inbox - Mail', { searchText: 'メール' })
    ];
    expect(urls(searchItems(items, 'inbox'))[0]).toBe('https://mail.com/');
  });

  it('タブをブックマークの名前で見つけられる', () => {
    const [found] = searchItems([item('https://a.com/', 'x', { searchText: '仕事/経費' })], '経費');
    expect(found).toMatchObject({ url: 'https://a.com/', isSearchText: true });
  });

  it('一致する項目が無くなったあとの語で、処理が倍々に増えない', () => {
    const text = Array(24).fill('zz').join(' ');
    expect(searchItems([item('https://a.test/', 'abc')], text)).toEqual([]);
  });

  it('ブックマークレットは URL では一致しない', () => {
    const items = [item('bookmarklet', '翻訳', { isBookmarklet: true })];
    expect(searchItems(items, 'bookmark')).toEqual([]);
    expect(searchItems(items, '翻訳')).toHaveLength(1);
  });
});

describe('groupByDomain', () => {
  const names = (items: SwitcherItem[]) => groupByDomain(items, 'normal').map(({ name }) => name);

  it.each([
    ['https://www.example.com/a', 'example.com'],
    ['http://localhost:3000/', 'localhost'],
    ['https://example.com', 'example.com'],
    ['https://web.archive.org/web/2020/https://example.com/', 'web.archive.org'],
    ['https://a.com/login?next=https://b.com/x', 'a.com'],
    ['view-source:https://a.com/', 'a.com'],
    ['blob:https://a.com/1234', 'a.com'],
    ['chrome://extensions/', 'extensions'],
    ['about:blank', 'その他'],
    ['file:///Users/me/a.html', 'その他'],
    ['data:text/html,<a href="https://a.com/">', 'その他'],
    ['', 'その他']
  ])('%s は %s に入る', (url, name) => {
    expect(names([item(url)])).toEqual([name]);
  });

  it('同じドメインを、最初に現れた位置へまとめる', () => {
    const items = [item('https://a.com/1'), item('https://b.com/'), item('https://a.com/2')];
    expect(groupByDomain(items, 'normal').map(({ tabs }) => urls(tabs))).toEqual([
      ['https://a.com/1', 'https://a.com/2'],
      ['https://b.com/']
    ]);
  });

  it('リーディングリストの既読は、検索の順位が高くても最後に置く', () => {
    const items = [
      item('https://foo.com/', 'foo', { hasBeenRead: true }),
      item('https://u.com/x-foo', 'x', { hasBeenRead: false })
    ];
    expect(groupByDomain(items, 'readingList').map(({ name }) => name)).toEqual(['u.com', '既読']);
  });
});

describe('decodeBookmarklet', () => {
  it.each([
    ['javascript:alert(1)', 'alert(1)'],
    ['javascript:alert(%22%E3%81%82%22)', 'alert("あ")'],
    [
      "javascript:document.body.style.width='100%';void 0",
      "document.body.style.width='100%';void 0"
    ],
    ['javascript:alert(5%2)', 'alert(5%2)'],
    ['javascript:alert("%20%FF")', 'alert("%20%FF")']
  ])('%s', (url, code) => {
    expect(decodeBookmarklet(url)).toBe(code);
  });
});
