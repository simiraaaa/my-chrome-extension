<script lang="ts">
  import { onMount } from 'svelte';
  import { SvelteSet } from 'svelte/reactivity';

  import Domain from '../items/Domain.svelte';
  import Tab from '../items/Tab.svelte';

  import {
    decodeBookmarklet,
    groupByDomain,
    parseQuery,
    searchItems,
    type SearchType,
    type SwitcherDomain
  } from '../script/switcher.ts';
  import {
    bookmarkUtil,
    debounce,
    readingListUtil,
    tabUtil,
    type SwitcherItem
  } from '../script/util.ts';

  const LIST_LABELS: Record<SearchType, string> = {
    normal: 'タブ',
    bookmark: 'ブックマーク',
    bookmarklet: 'ブックマークレット',
    readingList: 'リーディングリスト'
  };

  let searchInput = $state<HTMLInputElement>();
  let scrollElement = $state<HTMLDivElement>();
  let searchValue = $state('');
  let searchType = $state<SearchType>('normal');
  let domains = $state.raw<SwitcherDomain[]>([]);
  let selectIndex = $state(0);
  /** 閉じたタブの ID と、削除したリーディングリストの URL */
  const deletedIds = new SvelteSet<SwitcherItem['id']>();

  const items = $derived(domains.flatMap((domain) => domain.tabs));
  const selectedItem = $derived<SwitcherItem | undefined>(items[selectIndex]);
  const selectedDomainIndex = $derived(
    selectedItem ? domains.findIndex((domain) => domain.tabs.includes(selectedItem)) : -1
  );

  let isSearching = true;
  /** 検索中に Enter が押されたので、検索が終わったら選択中の項目を開く */
  let isSubmitPending = false;
  /** 項目を開いている途中の Enter で、同じ項目を重ねて開かない */
  let isOpening = false;
  let lastSearchId = 0;
  /** ホバー操作後、キーボード操作の対象要素をホバーした要素にする */
  let isHoverPriority = false;
  let hoveredItem: SwitcherItem | null = null;

  onMount(() => {
    searchInput?.focus();
    search();
  });

  async function loadItems(type: SearchType): Promise<SwitcherItem[]> {
    switch (type) {
      case 'readingList':
        return readingListUtil.getAll();
      case 'bookmarklet':
        return (await bookmarkUtil.getAll()).filter((item) => item.isBookmarklet);
      case 'bookmark':
        return (await bookmarkUtil.getAll()).filter((item) => !item.isBookmarklet);
      case 'normal': {
        const [tabs, bookmarks] = await Promise.all([
          tabUtil.getAllByAllWindow(),
          bookmarkUtil.getAll()
        ]);
        const bookmarkPaths = new Map(bookmarks.map(({ url, path }) => [url, path]));
        return tabs.map((tab) => ({
          id: tab.id ?? 0,
          title: tab.title || '',
          url: tab.url || '',
          favIconUrl: tab.favIconUrl,
          searchText: bookmarkPaths.get(tab.url || ''),
          tab
        }));
      }
    }
  }

  async function search() {
    const searchId = ++lastSearchId;
    const query = parseQuery(searchValue);
    const found = searchItems(await loadItems(query.searchType), query.text);
    if (searchId !== lastSearchId) return;

    searchType = query.searchType;
    domains = groupByDomain(found, query.searchType);
    selectIndex = 0;
    isSearching = false;
    if (scrollElement) scrollElement.scrollTop = 0;

    if (isSubmitPending) {
      isSubmitPending = false;
      openSelectedItem();
    }
  }

  const debouncedSearch = debounce(search, 64);

  function oninput() {
    // 実行中の検索の結果を捨てる
    lastSearchId++;
    isSearching = true;
    isSubmitPending = false;
    isHoverPriority = false;
    debouncedSearch();
  }

  function onsubmit(e: Event) {
    e.preventDefault();
    if (isSearching) {
      isSubmitPending = true;
    } else {
      openSelectedItem();
    }
  }

  function openSelectedItem() {
    if (selectedItem && !deletedIds.has(selectedItem.id)) openItem(selectedItem);
  }

  async function openItem(item: SwitcherItem) {
    if (isOpening) return;
    isOpening = true;
    try {
      const isOpened = item.isBookmarklet ? await runBookmarklet(item) : await showItem(item);
      if (isOpened) close();
    } finally {
      isOpening = false;
    }
  }

  async function showItem(item: SwitcherItem): Promise<boolean> {
    if (item.tab) {
      await tabUtil.activate(item.tab);
    } else {
      await tabUtil.openUrl(item.url);
    }
    return true;
  }

  async function runBookmarklet({ script }: SwitcherItem): Promise<boolean> {
    const tabId = (await tabUtil.getCurrent())?.id;
    if (tabId === undefined || !script) return false;

    if (!chrome.userScripts) {
      alert('拡張機能の設定画面から「ユーザー スクリプトを許可する」を有効にしてください。');
      return false;
    }

    try {
      await chrome.userScripts.execute({
        js: [{ code: decodeBookmarklet(script) }],
        world: 'MAIN',
        target: { tabId },
        injectImmediately: true
      });
      return true;
    } catch (error) {
      // activeTab の許可は、popup を開いたまま別のサイトへ移ると失効する
      alert(
        `このページではブックマークレットを実行できませんでした。ページを移動した直後なら、拡張機能を開き直してください。\n${error}`
      );
      return false;
    }
  }

  function selectDomain(domain: SwitcherDomain | undefined) {
    if (!domain) return;
    isHoverPriority = false;
    selectIndex = items.indexOf(domain.tabs[0]);
  }

  /** リーディングリストの既読状態をその場で更新（位置変更なし） */
  function toggleReadInPlace({ url, hasBeenRead }: SwitcherItem) {
    readingListUtil.toggleRead(url, !hasBeenRead);
    domains = domains.map((domain) => ({
      ...domain,
      tabs: domain.tabs.map((item) =>
        item.url === url ? { ...item, hasBeenRead: !hasBeenRead } : item
      )
    }));
  }

  /** ショートカットの対象。ホバーした項目が一覧に残っていなければ選択中の項目 */
  function getTargetItem(): SwitcherItem | undefined {
    const hoveredId = isHoverPriority ? hoveredItem?.id : undefined;
    return items.find((item) => item.id === hoveredId) ?? selectedItem;
  }

  function deleteItem(item: SwitcherItem) {
    if (deletedIds.has(item.id)) return;

    if (searchType === 'readingList') {
      readingListUtil.remove(item.url);
    } else if (item.tab?.id !== undefined) {
      chrome.tabs.remove(item.tab.id);
    } else {
      return;
    }
    deletedIds.add(item.id);
  }

  function moveSelection(step: 1 | -1, byDomain: boolean) {
    isHoverPriority = false;
    if (byDomain) {
      selectDomain(domains[selectedDomainIndex + step] ?? domains[selectedDomainIndex]);
    } else {
      selectIndex = Math.max(0, Math.min(items.length - 1, selectIndex + step));
    }
  }

  function onkeydown(e: KeyboardEvent) {
    // IME の変換候補を選ぶ矢印キーなど
    if (e.isComposing) return;

    if (e.ctrlKey) {
      if (e.key !== 'd' && e.key !== 'x') return;
      e.preventDefault();
      const item = getTargetItem();
      if (!item) return;
      if (e.key === 'd') {
        deleteItem(item);
      } else if (searchType === 'readingList') {
        toggleReadInPlace(item);
      }
      return;
    }

    if (e.code === 'ArrowUp' || e.code === 'ArrowDown') {
      e.preventDefault();
      moveSelection(e.code === 'ArrowUp' ? -1 : 1, e.shiftKey);
    } else if (!e.shiftKey && document.activeElement !== searchInput) {
      // 特にショートカットキーではない場合は search に focus
      searchInput?.focus();
    }
  }
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<form
  class="f flex-column s-full"
  {onsubmit}
  {onkeydown}
  onmousemove={() => (isHoverPriority = true)}
>
  <input
    class="input w-full fs12 flex-fixed letter-spacing-1"
    type="search"
    {oninput}
    bind:this={searchInput}
    bind:value={searchValue}
  />
  <div tabIndex="-1" class="outline-none f w-full overflow-hidden">
    <div class="flex-fixed w200 h-full f flex-column border-right">
      <div class="bg-lightgray w-full p6 fs12 text-center flex-fixed">Shift + ↓↑</div>
      <div class="s-full overflow-scroll">
        {#each domains as domain, index (domain.name)}
          <Domain
            name={domain.name}
            favIconUrl={domain.favIconUrl}
            selected={index === selectedDomainIndex}
            onclick={() => selectDomain(domain)}
          />
        {/each}
      </div>
    </div>
    <div class="s-full f flex-column">
      <div class="bg-lightgray w-full p6 fs12 text-center flex-fixed">
        ↓↑ {LIST_LABELS[searchType]}
      </div>
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <div
        class="overflow-scroll s-full"
        bind:this={scrollElement}
        onmouseleave={() => (hoveredItem = null)}
      >
        {#each domains as domain (domain.name)}
          <div>
            <div class="bg-whitesmoke border-bottom w-full py8 px6 fs12 flex-fixed">
              {domain.name}
            </div>
            {#each domain.tabs as item (item.id)}
              <Tab
                class={deletedIds.has(item.id) ? 'opacity-50 pointer-none' : ''}
                favIconUrl={item.favIconUrl}
                title={item.isSearchText ? item.searchText : item.title}
                url={item.url}
                onclick={() => openItem(item)}
                selected={item === selectedItem}
                onmouseenter={() => (hoveredItem = item)}
                hasBeenRead={item.hasBeenRead}
                isReadingList={searchType === 'readingList'}
                onToggleRead={() => toggleReadInPlace(item)}
              />
            {/each}
          </div>
        {/each}
      </div>
    </div>
  </div>
</form>
