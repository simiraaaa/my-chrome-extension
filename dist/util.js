var e = { async getAll() {
	let e = [], t = (n, r, a) => {
		let o = n.title.replaceAll("/", ""), s = r && a > 2 ? `${r}/${o}` : o;
		if (n.children) {
			n.children.forEach((e) => t(e, s, a + 1));
			return;
		}
		let c = n.url || "", l = {
			id: n.id,
			title: n.title,
			url: c,
			path: s,
			type: "bookmark"
		};
		e.push(c.startsWith("javascript:") ? {
			...l,
			url: "bookmarklet",
			script: c,
			isBookmarklet: !0
		} : {
			...l,
			favIconUrl: i(c)
		});
	};
	return (await chrome.bookmarks.getTree()).forEach((e) => t(e, "", 0)), e;
} }, t = {
	get(e) {
		return chrome.tabs.get(e);
	},
	async getCurrent() {
		let [e] = await chrome.tabs.query({
			windowId: chrome.windows.WINDOW_ID_CURRENT,
			active: !0
		});
		return e;
	},
	async sort() {
		let e = await chrome.windows.getAll({
			windowTypes: ["normal"],
			populate: !0
		});
		await Promise.all(e.map(async ({ tabs: e = [] }) => {
			let t = e.filter((e) => e.groupId === -1).sort(n).flatMap((e) => e.id ?? []);
			t.length > 0 && await chrome.tabs.move(t, { index: -1 });
		}));
	},
	async getAllByAllWindow() {
		return (await chrome.windows.getAll({ populate: !0 })).flatMap(({ tabs: e = [] }) => e);
	},
	async activate(e) {
		e.id !== void 0 && (await chrome.tabs.update(e.id, { active: !0 }), (await chrome.windows.getCurrent()).id !== e.windowId && await chrome.windows.update(e.windowId, { focused: !0 }));
	},
	async openUrl(e) {
		let n = (e = "") => e.replace(/\/$/, ""), r = (await t.getAllByAllWindow()).find((t) => n(t.url) === n(e));
		if (r) await t.activate(r);
		else if (/^https?:/.test(e)) open(e);
		else {
			let n = await t.getCurrent();
			await chrome.tabs.create({
				url: e,
				index: n && n.index + 1
			});
		}
	}
};
function n(e, t) {
	if (e.pinned !== t.pinned) return e.pinned ? -1 : 1;
	let [n, r] = [e.url || "", t.url || ""];
	return n < r ? -1 : Number(n > r);
}
var r = {
	async getAll() {
		let e = await chrome.readingList.query({});
		e.sort((e, t) => t.creationTime - e.creationTime);
		let t = e.filter((e) => !e.hasBeenRead), n = e.filter((e) => e.hasBeenRead).slice(0, 30);
		return [...t, ...n].map(({ title: e, url: t, hasBeenRead: n }) => ({
			id: t,
			title: e,
			url: t,
			favIconUrl: i(t),
			type: "readingList",
			hasBeenRead: n
		}));
	},
	async addAsUnread(e, t) {
		let [n] = await chrome.readingList.query({ url: t });
		n ? n.hasBeenRead && await chrome.readingList.updateEntry({
			url: t,
			hasBeenRead: !1
		}) : await chrome.readingList.addEntry({
			title: e,
			url: t,
			hasBeenRead: !1
		});
	},
	remove(e) {
		return chrome.readingList.removeEntry({ url: e });
	},
	toggleRead(e, t) {
		return chrome.readingList.updateEntry({
			url: e,
			hasBeenRead: t
		});
	}
};
function i(e) {
	let t = new URL(chrome.runtime.getURL("/_favicon/"));
	return t.searchParams.set("pageUrl", e), t.searchParams.set("size", "32"), t.toString();
}
function a(e, t) {
	let n;
	return () => {
		clearTimeout(n), n = setTimeout(e, t);
	};
}
function o(e) {
	e.scrollIntoView({
		block: "nearest",
		inline: "nearest"
	});
}
export { t as a, o as i, a as n, r, e as t };
