import { a as e, r as t } from "./util.js";
// src/lib/script/tab-history.ts
var n = "util_tabHistory", r = {
	tabIds: [],
	offset: 0
};
function i({ tabIds: e, offset: t }) {
	return e[e.length - 1 - t];
}
function a(e, t) {
	let n = e.tabIds.indexOf(t);
	if (n === -1) return e;
	let r = e.tabIds.filter((e) => e !== t), i = e.tabIds.length - 1 - e.offset, a = Math.max(0, n <= i ? i - 1 : i);
	return {
		tabIds: r,
		offset: Math.max(0, r.length - 1 - a)
	};
}
async function o({ tabIds: e, offset: t }, n, r) {
	for (let i = t + n; i >= 0 && i < e.length; i += n) {
		let t = await r(e[e.length - 1 - i]);
		if (t) return {
			tab: t,
			offset: i
		};
	}
}
var s = {
	async load() {
		return (await chrome.storage.session.get(n))[n] ?? r;
	},
	save(e) {
		return chrome.storage.session.set({ [n]: e });
	}
}, c = Promise.resolve();
function l(e) {
	return c = c.then(e).catch((e) => console.error(e));
}
function u(e) {
	return s.load().then((t) => s.save(e(t)));
}
var d = /* @__PURE__ */ new Set();
function f(t) {
	return l(async () => {
		let n = await s.load(), r = await o(n, t, (t) => e.get(t).catch(() => void 0));
		if (!r) return;
		let { id: i, active: a } = r.tab;
		a || d.add(i);
		try {
			await e.activate(r.tab);
		} catch (e) {
			throw d.delete(i), e;
		}
		await s.save({
			...n,
			offset: r.offset
		});
	});
}
async function p() {
	let n = await e.getCurrent();
	if (n?.title && n.url && /^https?:\/\//.test(n.url)) {
		try {
			await t.addAsUnread(n.title, n.url);
		} catch (e) {
			console.error("addReadingList error:", e);
			return;
		}
		chrome.action.setBadgeBackgroundColor({ color: [
			0,
			0,
			0,
			0
		] }), chrome.action.setBadgeText({ text: "✅" }), setTimeout(() => chrome.action.setBadgeText({ text: "" }), 3e3);
	}
}
function m(t, n) {
	return l(async () => {
		let r = await e.getCurrent();
		if (r?.windowId !== t) return;
		let a = n ?? r.id;
		a !== void 0 && await u((e) => function(e, t) {
			return i(e) === t ? e : {
				tabIds: [...e.tabIds.slice(0, e.tabIds.length - e.offset).filter((e) => e !== t), t],
				offset: 0
			};
		}(e, a));
	});
}
async function h() {
	let t = await e.getCurrent();
	t && await m(t.windowId, t.id);
}
chrome.runtime.onStartup.addListener(h), chrome.runtime.onInstalled.addListener(h), chrome.windows.onFocusChanged.addListener((e) => {
	e !== chrome.windows.WINDOW_ID_NONE && m(e);
}), chrome.tabs.onActivated.addListener(({ tabId: e, windowId: t }) => {
	d.delete(e) || m(t, e);
}), chrome.tabs.onRemoved.addListener((e) => {
	l(() => u((t) => a(t, e)));
}), chrome.tabs.onReplaced.addListener((e, t) => {
	l(() => u((n) => function(e, t, n) {
		return {
			...e,
			tabIds: e.tabIds.map((e) => e === t ? n : e)
		};
	}(n, t, e)));
}), chrome.commands.onCommand.addListener((e) => {
	switch (e) {
		case "backTab": return f(1);
		case "forwardTab": return f(-1);
		case "addReadingList": return p();
	}
});
