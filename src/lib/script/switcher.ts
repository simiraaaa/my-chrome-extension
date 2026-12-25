import type { SwitcherItem } from './util.ts';

export type SearchType = 'normal' | 'bookmarklet' | 'bookmark' | 'readingList';

export type SwitcherDomain = {
  favIconUrl?: string;
  name: string;
  tabs: SwitcherItem[];
};

const READ_GROUP_NAME = '既読';

/** 先頭の文字で検索対象を決め、残りを検索語として返す */
export function parseQuery(value: string): { searchType: SearchType; text: string } {
  if (value.startsWith('<')) return { searchType: 'readingList', text: value.slice(1) };
  if (value.startsWith('>')) return { searchType: 'bookmarklet', text: value.slice(1) };
  if (/^\s/.test(value)) return { searchType: 'bookmark', text: value.slice(1) };
  return { searchType: 'normal', text: value };
}

/** 文字がこの順で現れれば間に何が挟まっていても一致する正規表現を作る */
export function createFuzzyRegExp(word: string): RegExp {
  const chars = Array.from(word, (char) => char.replace(/[\\^$*+?.()|[\]{}]/, '\\$&'));
  const source = chars.map((char, i) => (i === 0 ? char : `[^${char}]*${char}`)).join('');
  return new RegExp(source, 'iu');
}

function indexOfWord(text: string, lowerCaseWord: string): number {
  const index = text.toLowerCase().indexOf(lowerCaseWord);
  return index === -1 ? Infinity : index;
}

function compareIndex(a: number, b: number): number {
  return a === b ? 0 : a - b;
}

/** 1 語で絞り込み、[部分一致, 曖昧一致] をそれぞれ一致度の高い順で返す */
function filterItems(items: SwitcherItem[], word: string): SwitcherItem[][] {
  const lowerCaseWord = word.toLowerCase();
  const fuzzy = createFuzzyRegExp(word);
  const partMatches: {
    item: SwitcherItem;
    title: string;
    urlIndex: number;
    titleIndex: number;
  }[] = [];
  const fuzzyMatches: { item: SwitcherItem; title: string; count: number }[] = [];

  for (const item of items) {
    const url = item.isBookmarklet ? '' : item.url;
    const title = (item.type === 'bookmark' ? item.path : item.title) || '';
    const searchText = item.searchText ?? '';

    const urlIndex = indexOfWord(url, lowerCaseWord);
    const titleIndex = Math.min(
      indexOfWord(title, lowerCaseWord),
      indexOfWord(searchText, lowerCaseWord)
    );
    if (urlIndex !== Infinity || titleIndex !== Infinity) {
      partMatches.push({ item, title, urlIndex, titleIndex });
      continue;
    }

    const count = Number(fuzzy.test(url)) + Number(fuzzy.test(title) || fuzzy.test(searchText));
    if (count > 0) fuzzyMatches.push({ item, title, count });
  }

  partMatches.sort(
    (a, b) =>
      compareIndex(a.urlIndex, b.urlIndex) ||
      compareIndex(a.titleIndex, b.titleIndex) ||
      a.title.length - b.title.length
  );
  fuzzyMatches.sort((a, b) => b.count - a.count || a.title.length - b.title.length);

  return [partMatches.map(({ item }) => item), fuzzyMatches.map(({ item }) => item)];
}

/** 空白区切りの全部の語に一致する項目を、一致度の高い順で返す */
export function searchItems(items: SwitcherItem[], text: string): SwitcherItem[] {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return items;

  return words
    .reduce<SwitcherItem[][]>(
      (groups, word) =>
        groups.flatMap((group) => filterItems(group, word)).filter((group) => group.length > 0),
      [items]
    )
    .flat()
    .map((item) => ({ ...item, isSearchText: Boolean(item.searchText) }));
}

function getGroupName(item: SwitcherItem, searchType: SearchType): string {
  if (searchType === 'readingList' && item.hasBeenRead) return READ_GROUP_NAME;
  if (item.isBookmarklet) return 'ブックマークレット';

  const host = item.url.match(/^(?:view-source:|blob:)?[^:/?#]+:\/\/([^/?#]*)/)?.[1];
  return host?.replace(/^www\./, '').replace(/:\d+$/, '') || 'その他';
}

/** 項目をドメインごとに分ける。リーディングリストの既読は最後にまとめる */
export function groupByDomain(items: SwitcherItem[], searchType: SearchType): SwitcherDomain[] {
  const domains = new Map<string, SwitcherDomain>();
  for (const item of items) {
    const name = getGroupName(item, searchType);
    const domain = domains.get(name);
    if (domain) {
      domain.tabs.push(item);
    } else {
      domains.set(name, { name, favIconUrl: item.favIconUrl, tabs: [item] });
    }
  }

  const isReadGroup = (domain: SwitcherDomain) =>
    searchType === 'readingList' && domain.name === READ_GROUP_NAME;
  return [...domains.values()].sort((a, b) => Number(isReadGroup(a)) - Number(isReadGroup(b)));
}

/**
 * ブックマークレットの URL を実行できるコードにする。
 * `width:100%` のような、エスケープではない `%` はそのまま残す。
 */
export function decodeBookmarklet(url: string): string {
  return url.slice('javascript:'.length).replace(/(?:%[0-9a-f]{2})+/gi, (escaped) => {
    try {
      return decodeURIComponent(escaped);
    } catch {
      return escaped;
    }
  });
}
