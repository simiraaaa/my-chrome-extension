import { a as e, i as t, n, r, t as i } from "./util.js";
// node_modules/svelte/src/internal/shared/utils.js
var a = Array.isArray, o = Array.prototype.indexOf, s = Array.prototype.includes, c = Array.from, l = Object.defineProperty, u = Object.getOwnPropertyDescriptor, d = Object.getOwnPropertyDescriptors, f = Object.prototype, p = Array.prototype, m = Object.getPrototypeOf, h = Object.isExtensible, g = () => {};
function _() {
	var e, t;
	return {
		promise: new Promise((n, r) => {
			e = n, t = r;
		}),
		resolve: e,
		reject: t
	};
}
// node_modules/svelte/src/internal/client/constants.js
var v = 1 << 24, y = 1024, b = 2048, x = 4096, S = 8192, C = 16384, w = 32768, ee = 1 << 25, te = 65536, ne = 1 << 19, T = 1 << 25, re = 1 << 21, ie = 1 << 22, E = 1 << 23, ae = 1 << 26, oe = Symbol("$state"), se = Symbol("component"), ce = Symbol("legacy props"), le = Symbol("attributes"), ue = Symbol("class"), de = Symbol("style"), fe = Symbol("text"), pe = Symbol("form reset"), me = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), he = {}, D = Symbol("uninitialized");
function ge(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
function _e() {
	console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
// node_modules/svelte/src/internal/client/dom/hydration.js
var O = !1;
function et(e) {
	O = e;
}
var k;
function tt(e) {
	if (e === null) throw ge(), he;
	return k = e;
}
function nt() {
	return tt(/* @__PURE__ */ fa(k));
}
function A(e) {
	if (O) {
		if (/* @__PURE__ */ fa(k) !== null) throw ge(), he;
		k = e;
	}
}
function rt(e = !0) {
	for (var t = 0, n = k;;) {
		if (to(n) === 8) {
			var r = co(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ fa(n);
		e && so(n), n = i;
	}
}
function it(e) {
	if (!e || to(e) !== 8) throw ge(), he;
	return co(e) ?? "";
}
// node_modules/svelte/src/internal/client/reactivity/equality.js
function at(e) {
	return e === this.v;
}
function ot(e) {
	return !function(e, t) {
		return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
	}(e, this.v);
}
function st() {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ct() {
	throw Error("https://svelte.dev/e/invalid_bundler_config");
}
function lt() {
	throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
// node_modules/svelte/src/internal/client/dom/task.js
var ut = [];
function dt() {
	var e = ut;
	ut = [], function(e) {
		for (var t = 0; t < e.length; t++) e[t]();
	}(e);
}
function ft(e) {
	if (ut.length === 0 && !ir) {
		var t = ut;
		queueMicrotask(() => {
			t === ut && dt();
		});
	}
	ut.push(e);
}
function pt() {
	for (; ut.length > 0;) dt();
}
// node_modules/svelte/src/internal/client/reactivity/status.js
var mt = ~(b | x | y);
function j(e, t) {
	e.f = e.f & mt | t;
}
function ht(e) {
	e.f & 512 || e.edges === null ? j(e, y) : j(e, x);
}
// node_modules/svelte/src/internal/client/context.js
var M = null;
function gt(e) {
	M = e;
}
function _t(e, t = !1, n) {
	M = {
		p: M,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: J,
		l: null
	};
}
function en(e) {
	var t = M, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) ds(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, M = t.p, tn(e);
}
function tn(e = {}) {
	return l(e, se, { value: !0 }), e;
}
function nn() {
	return !0;
}
// node_modules/svelte/src/internal/client/custom-renderer/state.js
var N = null;
// node_modules/svelte/src/internal/client/reactivity/async.js
function rn(e, t, n, r) {
	r(t.map(nn() ? on : cn));
}
function an(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
/*#__NO_SIDE_EFFECTS__*/
function on(e) {
	var t = 2 | b;
	return J !== null && (J.f |= ne), {
		ctx: M,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: at,
		f: t,
		fn: e,
		reactions: null,
		rv: 0,
		v: D,
		wv: 0,
		parent: J,
		ac: null
	};
}
/*#__NO_SIDE_EFFECTS__*/
function sn(e) {
	let t = /* @__PURE__ */ on(e);
	return sl(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function cn(e) {
	let t = /* @__PURE__ */ on(e);
	return t.equals = ot, t;
}
function ln(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) W(t[n]);
	}
}
function un(e) {
	var t = J, n = e.parent;
	if (!el && n !== null && e.v !== D && n.f & 24576) return console.warn("https://svelte.dev/e/derived_inert"), ht(e), e.v;
	al(n);
	try {
		return ln(e), uu(e);
	} finally {
		al(t);
	}
}
function dn(e) {
	var t = e;
	if (su(t)) {
		var n = L?.records, r = n?.get(t), i = r === void 0 ? null : au(t);
		if (r !== void 0 && nu(r.deps, r.dv, i)) {
			if (ou(i)) return;
			n.delete(t), gu(t, r);
		} else un(t);
	}
}
function fn(e) {
	return e;
}
function pn(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && id(t);
}
// node_modules/svelte/src/internal/client/reactivity/batch.js
var mn = null, hn = null, P = null, gn = null, F = null;
function _n(e) {
	F = e;
}
function er(e) {
	var t = F = {
		reverted_values: new Map(F?.reverted_values),
		derived_cache: /* @__PURE__ */ new Map(),
		parent: F
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function tr(e) {
	for (var t = F; t !== null; t = t.parent) t.reverted_values.delete(e), t.derived_cache.clear();
}
var I = null, nr = null, L = null, rr = null, ir = !1, ar = null, or = null, sr = 0, cr = null, lr = 0, ur = 1, dr = null, fr = 0, pr = [], mr = [], hr = class e {
	id = ur++;
	started = !1;
	linked = !0;
	prev = null;
	next = null;
	async_deriveds = /* @__PURE__ */ new Map();
	current = /* @__PURE__ */ new Map();
	previous = /* @__PURE__ */ new Map();
	records = null;
	folded = [];
	#e = null;
	#t = null;
	#n = /* @__PURE__ */ new Map();
	#r = [];
	#i = null;
	#a = /* @__PURE__ */ new Map();
	#o = [];
	#s = /* @__PURE__ */ new Set();
	#c = /* @__PURE__ */ new Set();
	is_fork = !1;
	merged = null;
	merge_requests = /* @__PURE__ */ new Set();
	constructor() {
		hn === null ? mn = hn = this : (hn.next = this, this.prev = hn), hn = this;
	}
	#l() {
		return !1;
	}
	#u(e) {
		if (this.#s.has(e)) return !0;
		if (this.#c.has(e)) return !1;
		if (e.f & 33554432) return !0;
		for (var t = this.folded.length - 1; t >= 0; t--) {
			var n = this.folded[t];
			if (n.#s.has(e)) return !0;
			if (n.#c.has(e)) return !1;
		}
		return !1;
	}
	is_skipped(e) {
		for (var t = e; t !== null; t = t.parent) if (this.#u(t)) return !0;
		return !1;
	}
	is_blocked_by(e, t = null) {
		return !1;
	}
	is_boundary_ready(e) {
		return !0;
	}
	skip_effect(e) {
		this.#s.add(e), this.#c.delete(e);
	}
	unskip_effect(e) {
		(this.#s.delete(e) || !this.#c.has(e) && e.f & 33554432) && this.revalidate_branch(e), this.#c.add(e);
	}
	get has_skipped_branches() {
		return this.#s.size > 0;
	}
	unskip_new_effect(e) {
		this.#c.add(e);
	}
	revalidate_branch(e) {
		for (var t = e.first; t !== null; t = t.next) {
			var n = t.f;
			!(n & 24576) && !this.#u(t) && (!(n & 131168) && t.fn !== null && this.schedule(t, x), this.revalidate_branch(t));
		}
	}
	#d(e) {
		var t = [];
		for (let i of this.#o) if (!(i.f & 24576 || !(i.f & 6144))) {
			for (var n = i, r = !1; n.parent !== null;) if ((n = n.parent).f & 96) {
				if (n.wv === e) {
					r = !0;
					break;
				}
				n.wv = e;
			}
			r || t.push(n);
		}
		return this.#o = [], t;
	}
	#f() {
		for (var e = this; e !== null;) e = e.#p();
	}
	#p() {
		if (P = gn = this, this.#r.length > 0) {
			for (let e of this.#r) {
				var t = this.#n.get(e) ?? 0;
				t <= 1 ? this.#n.delete(e) : this.#n.set(e, t - 1);
			}
			this.#r.length = 0;
		}
		if (F?.derived_cache.clear(), this.started = !0, dr = this.id, this.#a.size > 0) {
			for (let [e, t] of this.#a) this.#x(e, t);
			this.#a.clear();
		}
		this.activate();
		var n = ar = [], r = [], i = or = [];
		for (fr + 1; this.#o.length > 0;) {
			sr++ > 1e3 && (this.#C(), _r());
			var a = ++fr, o = this.#d(a);
			pr.push(o), mr.push(a);
			try {
				for (let e = 0; e < o.length; e++) {
					var s = o[e];
					s.f & 16384 || this.#m(s, n, r, a);
				}
			} catch (e) {
				let t = this.#l();
				if (t) this.#y(r), this.#y(n), this.#y(this.#o), this.#y(i);
				else {
					for (let e of this.#o) j(e, y);
					for (let e of i) j(e, y);
				}
				this.#o = [];
				for (let e of o) li(e, 0);
				throw t || this.discard(), e;
			} finally {
				pr.pop(), mr.pop();
			}
			if (this.#o.length > 0) {
				for (let e of r) this.#o.push(e);
				for (let e of n) this.#o.push(e);
				r.length = 0, n.length = 0;
			}
		}
		if (P = null, i.length > 0) {
			var c = e.ensure();
			for (let e of i) e.f & 1024 || c.schedule(e, x);
		}
		if (or = ar = null, this.merge_requests.size > 0) {
			let e = Array.from(this.merge_requests, an).filter((e) => e !== this && e.linked && !e.is_fork).sort((e, t) => e.id - t.id);
			if (this.merge_requests.clear(), e.length > 0) {
				this.#y(r), this.#y(n);
				for (var l = this, u = e.length; u--;) {
					var d = e[u];
					d !== l && (d.#_(l), l = d);
				}
				return l;
			}
		}
		let f = this.#h();
		if (f) return this.#y(r), this.#y(n), f.#_(this), f;
		this.#S(!0), this.#b(this.#e);
		var p = ei, m = ti;
		try {
			ei = !0, ai(n, ai(r));
		} finally {
			ei = p, ti = m;
		}
		this.#i?.resolve();
		var h = P;
		if (this.#n.size === 0 && (this.#o.length === 0 || h !== null) && this.#C(), h !== null && F !== null) for (let [e, t] of F.reverted_values) h.previous.get(e)?.wv !== t.wv && F.reverted_values.delete(e);
		return h;
	}
	#m(e, t, n, r) {
		e.wv = r - 1;
		for (var i = e.first; i !== null;) {
			var a = i.f, o = !!(a & 96);
			if (!(o && i.wv < r || a & 139264 || this.#u(i)) && i.fn !== null) {
				o ? a & 64 && (i.wv = r - 1) : a & 4 ? t.push(i) : a & 1048576 ? n.push(i) : su(i) && id(i);
				var s = i.first;
				if (s !== null) {
					i = s;
					continue;
				}
			}
			for (; i !== null;) {
				var c = i.next;
				if (c !== null) {
					i = c;
					break;
				}
				i = i.parent;
			}
		}
	}
	#h() {
		for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && this.#g(e)) return e;
		return null;
	}
	#g(e) {
		for (let t of this.current.keys()) if (e.current.has(t)) return !0;
		return !1;
	}
	#_(e) {
		for (let t of e.merge_requests) this.merge_requests.add(t);
		e.merge_requests.clear();
		for (let [t, n] of e.current) {
			if (!this.previous.has(t)) {
				let n = e.previous.get(t);
				n && this.previous.set(t, n);
			}
			this.current.set(t, n);
		}
		for (let [t, n] of e.records ?? []) t.f & 16 || (this.records?.get(t), (this.records ??= /* @__PURE__ */ new Map()).set(t, n), e.records?.delete(t));
		if (e.#r.length > 0) {
			for (let t of e.#r) this.#r.push(t);
			e.#r.length = 0;
		}
		if (e.#a.size > 0) {
			for (let [t, n] of e.#a) this.#v(t, n);
			e.#a.clear();
		}
		let t = () => e.discard();
		this.oncommit(t), this.ondiscard(t), e.merged = this, e.#C();
	}
	#v(e, t) {
		(t === 2048 || this.#a.get(e) !== 2048) && this.#a.set(e, t);
	}
	#y(e) {
		for (var t = 0; t < e.length; t += 1) {
			var n = e[t], r = n.f & (b | x);
			r !== 0 && (this.#v(n, n.dv === null ? x : r), j(n, y));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = oi(this, e);
		a === void 0 && ((a = o?.previous.get(e)) !== void 0 || e.v === D && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & E) !== 0,
			assigned: (e.f & ae) !== 0
		}), a !== void 0 && this.previous.set(e, a)), el ? tr(e) : a !== void 0 && (F?.reverted_values.set(e, a), F?.derived_cache.clear());
		var s = {
			v: t,
			wv: n ? e.wv : eu(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & ie) !== 0
		};
		this.current.set(e, s), ei && (ti ??= /* @__PURE__ */ new Set()).add(e), I?.set(e, s), n && gl(), nr?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && si(e, s), n || (cr = null, lr = 0, this.mark(e, b, i), cr = null, fs && ui.size > 0 && di === 0 && _i());
	}
	deactivate() {
		P = gn = I = nr = L = null;
	}
	flush() {
		var e = er(this.previous);
		try {
			this.#f();
		} finally {
			sr = 0, or = ar = rr = null, F = e.parent, this.deactivate();
		}
	}
	discard() {
		this.#b(this.#t), this.#C(), this.#i?.resolve();
	}
	commit_writes() {}
	increment(e) {}
	decrement(e) {}
	oncommit(e) {
		(this.#e ??= /* @__PURE__ */ new Map()).set(e, ri?.size ? ri : null);
	}
	ondiscard(e) {
		(this.#t ??= /* @__PURE__ */ new Map()).set(e, ri?.size ? ri : null);
	}
	#b(e) {
		e !== null && e.size !== 0 && (ld(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = er();
				for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
				try {
					n(this);
				} finally {
					F = t.parent;
				}
			}
		}), e.clear());
	}
	settled() {
		return (this.#i ??= _()).promise;
	}
	static ensure() {
		if (P === null) {
			let t = P = new e();
			gn === null && !ir && ft(() => {
				t.started || t.flush();
			});
		}
		return P;
	}
	activate() {
		P = this, L = this, dr !== this.id && (dr = null), I = nr = null;
	}
	with_view(e) {
		return L === this ? e() : ci(() => (this.activate(), e()));
	}
	get_record(e) {
		return this.records?.get(e);
	}
	mark(e, t, n = null) {
		var r = e.reactions;
		if (r !== null) {
			var i = nn(), a = r.length;
			if ((lr += a) > 1e5 && cr === null && (cr = /* @__PURE__ */ new Set()), cr !== null) {
				if (cr.has(e)) return;
				cr.add(e);
			}
			for (var o = 0; o < a; o++) {
				var s = r[o], c = s.f;
				if (i || s !== J) {
					var l = (c & b) === 0;
					if (fs && c & 131072) this.is_fork || (l && j(s, t), ui.add(s));
					else if (c & 2) {
						l && j(s, t);
						var u = s;
						nr?.delete(u), this.mark(u, x, n);
					} else if (l) {
						var d = s;
						c & 16 && ni !== null && (j(d, t), ni.add(d)), n === null ? this.schedule(d, t) : (j(d, t), n.push(d));
					}
				}
			}
		}
	}
	schedule(e, t) {
		rr = e, gn === this || !this.started && !this.is_fork && e === G || !this.started && !this.is_fork && this.prev === null && this.next === null && L === null ? this.#x(e, t) : (e.f & 2097152 || (t = x), this.#v(e, t));
	}
	#x(e, t) {
		e.f & 2048 || j(e, t), this.#o.push(e);
	}
	#S(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [n, r] of t) n.f & 16386 || (e && gu(n, r), ed(n));
		}
	}
	#C() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null ? mn = t : e.next = t, t === null ? hn = e : t.prev = e, this.linked = !1, this.#S();
		}
	}
};
function gr(e) {
	var t = ir, n = L === P ? null : L;
	ir = !0;
	try {
		var r;
		for (e && (gr(), r = e());;) {
			if (pt(), P === null) return r;
			P.flush();
		}
	} finally {
		ir = t, L = n;
	}
}
function _r() {
	try {
		st();
	} catch (e) {
		os(e, rr);
	}
}
var ei = !1, ti = null, ni = null, ri = null;
function ii(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function ai(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !P?.is_skipped(i) && !ii(i) && su(i)) {
			ni = /* @__PURE__ */ new Set();
			var a = ll;
			if (id(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && oc(i), ni?.size > 0) {
				var o = F;
				t !== null && er(t);
				var s = ri;
				ri = new Map(t);
				try {
					for (let e of ni) {
						if (e.f & 24576 || P?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) ni.has(n) && (ni.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || P?.is_skipped(n) || id(n);
						}
					}
				} finally {
					ri = s, ni?.clear(), F = o;
				}
			}
			if (ll !== a && P !== null && ti !== null) for (let e of ti) {
				var c = P.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		ti?.clear();
	}
	return ni = null, t;
}
function oi(e, t) {
	for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
	return n;
}
function si(e, t) {
	gl(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | E : e.f & ~E, e.f & 2 && (e.f |= ae, ht(e));
}
function ci(e) {
	var t = I, n = nr, r = L;
	I = nr = L = null;
	try {
		return e();
	} finally {
		I = t, nr = n, L = r;
	}
}
function li(e, t) {
	if (!(t !== 0 && e.f & 32 && e.wv < t)) {
		j(e, y);
		for (var n = e.first; n !== null;) li(n, t), n = n.next;
	}
}
// node_modules/svelte/src/internal/client/reactivity/sources.js
var ui = /* @__PURE__ */ new Set(), di = 0;
function fi(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: at,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function R(e, t) {
	let n = fi(e, t);
	return sl(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function pi(e, t = !1, n = !0) {
	let r = fi(e);
	return t || (r.equals = ot), r;
}
function mi(e) {
	G !== null && (!K || G.f & 131072) && nn() && G.f & 4325394 && (ol === null || !ol.has(e)) && function() {
		throw Error("https://svelte.dev/e/state_unsafe_mutation");
	}();
}
function hi(e, t, n = !1) {
	return mi(e), z(e, t, n);
}
function z(e, t, n = !1) {
	return gi(e, n ? ia(t) : t, or);
}
function gi(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = I?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = hr.ensure();
		(e.f & 67110914) == 2050 && un(e), a.capture(e, t, r, !1, n), nn() && J !== null && J.f & 1024 && !(J.f & 96) && (Z === null ? function(e) {
			Z = e;
		}([e]) : Z.push(e));
	} else el && tr(e);
	return t;
}
function _i() {
	ci(ea);
}
function ea() {
	for (let e of ui) {
		e.f & 1024 && j(e, x);
		let t;
		try {
			t = su(e);
		} catch {
			t = !0;
		}
		t && id(e);
	}
	ui.clear();
}
function ta(e) {
	z(e, e.v + 1);
}
function na(e) {
	return (I?.get(e) ?? e).v;
}
function ra(e) {
	return ((el && e.wv <= tl ? F?.reverted_values.get(e) : void 0) ?? I?.get(e) ?? e).v;
}
function ia(e) {
	if (typeof e != "object" || !e || oe in e || se in e) return e;
	let t = m(e);
	if (t !== f && t !== p) return e;
	var n = /* @__PURE__ */ new Map(), r = a(e), i = /* @__PURE__ */ R(0), o = null, s = dl, c = (e) => {
		if (dl === s) return e();
		var t = G, n = dl;
		q(null), fl(s);
		var r = e();
		return q(t), fl(n), r;
	};
	r && n.set("length", /* @__PURE__ */ R(e.length, o));
	var l = (e, t) => c(() => {
		var e = t?.writable ? t.value : D, n = /* @__PURE__ */ R(e, o);
		try {
			n.v = ia(e);
		} catch {}
		return n;
	});
	return new Proxy(e, {
		defineProperty(e, t, r) {
			"value" in r && r.configurable !== !1 && r.enumerable !== !1 && r.writable !== !1 || function() {
				throw Error("https://svelte.dev/e/state_descriptors_fixed");
			}(), mi(i);
			var a = n.get(t);
			return a === void 0 ? c(() => {
				var e = /* @__PURE__ */ R(r.value, o);
				return n.set(t, e), e;
			}) : z(a, r.value, !0), !0;
		},
		deleteProperty(e, t) {
			mi(i);
			var r = n.get(t);
			return r === void 0 && t in e && (r = l(t, u(e, t)), n.set(t, r)), r !== void 0 && (z(r, D), ta(i)), !0;
		},
		get(t, r, i) {
			if (r === oe) return e;
			var a = n.get(r), s = r in t;
			if (a === void 0 && (!s || u(t, r)?.writable) && (a = c(() => /* @__PURE__ */ R(ia(s ? t[r] : D), o)), n.set(r, a)), a !== void 0) {
				var l = Q(a);
				return l === D ? void 0 : l;
			}
			return Reflect.get(t, r, i);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var r = Reflect.getOwnPropertyDescriptor(e, t), i = n.get(t);
			if (i !== void 0) {
				var a = Q(i);
				if (a === D) return;
				if (r && "value" in r) r.value = a;
				else return {
					enumerable: !0,
					configurable: !0,
					value: a,
					writable: !0
				};
			}
			return r;
		},
		has(e, t) {
			if (t === oe) return !0;
			var r = n.get(t), i = r === void 0 && Reflect.has(e, t);
			return r !== void 0 || (J !== null || G !== null) && (!i || u(e, t)?.writable) ? (r === void 0 && (r = c(() => /* @__PURE__ */ R(i ? ia(e[t]) : D, o)), n.set(t, r)), Q(r) !== D) : i;
		},
		set(e, t, a, o) {
			mi(i);
			var s = n.get(t), d = t in e;
			if (r && t === "length") for (var f = a; f < na(s); f += 1) {
				var p = n.get(f + "");
				p === void 0 && f in e && (p = l(f + "", u(e, f)), n.set(f + "", p)), p !== void 0 && z(p, D);
			}
			var m = u(e, t);
			if (s === void 0) (!d || m?.writable) && (s = l(t, m), z(s, ia(a)), n.set(t, s));
			else {
				d = na(s) !== D;
				var h = c(() => ia(a));
				z(s, h);
			}
			if (m?.set && m.set.call(o, a), !d) {
				if (r && typeof t == "string") {
					var g = n.get("length"), _ = Number(t);
					Number.isInteger(_) && _ >= na(g) && z(g, _ + 1);
				}
				ta(i);
			}
			return !0;
		},
		ownKeys(e) {
			Q(i);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = n.get(e);
				return t === void 0 || ra(t) !== D;
			});
			for (var [r, a] of n) ra(a) !== D && !(r in e) && t.push(r);
			return t;
		},
		setPrototypeOf() {
			throw Error("https://svelte.dev/e/state_prototype_fixed");
		}
	});
}
function aa(e) {
	try {
		if (typeof e == "object" && e && oe in e) return e[oe];
	} catch {}
	return e;
}
function oa(e, t) {
	return Object.is(aa(e), aa(t));
}
// node_modules/svelte/src/internal/client/dom/operations.js
var sa, ca = ct, la = ct;
function ua() {
	return document.createTextNode("");
}
function da() {
	return document.createTextNode("");
}
/*@__NO_SIDE_EFFECTS__*/
function B(e) {
	return ca.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function fa(e) {
	return la.call(e);
}
function V(e, t) {
	if (!O) return /* @__PURE__ */ B(e);
	var n = /* @__PURE__ */ B(k);
	if (n === null) n = ao(k, ua());
	else if (t && to(n) !== 3) {
		var r = ua();
		return oo(n, r), tt(r), r;
	}
	return t && eo(n), tt(n), n;
}
function pa(e, t = !1) {
	if (!O) return /* @__PURE__ */ B(e);
	var n = V(e, t);
	return A(e), n;
}
function H(e, t = 1, n = !1) {
	let r = O ? k : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ fa(r);
	if (!O) return r;
	if (n) {
		if (to(r) !== 3) {
			var a = ua();
			return r === null ? i && function(e, t) {
				e.after(t);
			}(i, a) : oo(r, a), tt(a), a;
		}
		eo(r);
	}
	return tt(r), r;
}
function ma() {
	return ri !== null && (J.f & w) !== 0;
}
function ha(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function ga() {
	return document.createDocumentFragment();
}
function _a(e, t, n = "") {
	if (t.startsWith("xlink:")) e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
	else return e.setAttribute(t, n);
}
function eo(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && to(t) === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function to(e) {
	if (e != null) return e.nodeType;
}
function no(e) {
	return e.nodeName;
}
function ro(e) {
	return e.lastChild;
}
function io(e) {
	return e.parentNode;
}
function ao(e, t) {
	return e.appendChild(t);
}
function oo(e, t) {
	e.before(t);
}
function so(e) {
	e.remove();
}
function co(e) {
	return e.nodeValue;
}
function lo(e, t) {
	e.value = t ?? "";
}
function uo(e, t) {
	e.checked = t;
}
function fo(e, t) {
	let n = e.value;
	e.defaultValue = t, e.value = n;
}
function po(e, t) {
	let n = e.checked;
	e.defaultChecked = t, e.checked = n;
}
function mo(e, t) {
	return e.getAttribute(t);
}
function ho(e, t) {
	e.removeAttribute(t);
}
function go(e, t) {
	return e.hasAttribute(t);
}
function _o(e, t) {
	return document.importNode(e, t);
}
function es(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function ts(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
function ns(e, t, n, r) {
	e.style.setProperty(t, n, r);
}
function rs(e, t) {
	e.style.removeProperty(t);
}
function is(e, t, n) {
	e.classList.toggle(t, n);
}
// node_modules/svelte/src/internal/client/error-handling.js
function as(e) {
	var t = J;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	os(e, t);
}
function os(e, t) {
	if (e === he) throw e;
	if (!(t !== null && t.f & 16384)) {
		for (; t !== null;) {
			if (t.f & 128 && !(t.f & 33570816)) {
				if (!(t.f & 32768)) throw e;
				try {
					t.b.error(e);
					return;
				} catch (t) {
					e = t;
				}
			}
			t = t.parent;
		}
		throw e;
	}
}
// node_modules/svelte/src/internal/client/reactivity/effects.js
function ss(e) {
	J === null && (G === null && function(e) {
		throw Error("https://svelte.dev/e/effect_orphan");
	}(e), function() {
		throw Error("https://svelte.dev/e/effect_in_unowned_derived");
	}()), el && function(e) {
		throw Error("https://svelte.dev/e/effect_in_teardown");
	}(e);
}
function cs(e, t) {
	var n = J;
	n !== null && n.f & 8192 && (e |= S);
	var r = {
		ctx: M,
		deps: null,
		dv: null,
		edges: null,
		nodes: null,
		f: e | b | 512,
		first: null,
		fn: t,
		last: null,
		next: null,
		parent: n,
		b: n && n.b,
		prev: null,
		teardown: null,
		wv: 0,
		ac: null,
		r: N
	}, i = r;
	if (e & 4) ar === null ? hr.ensure().schedule(r, b) : ar.push(r);
	else if (t !== null) {
		try {
			id(r);
		} catch (e) {
			throw W(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= te));
	}
	if (i !== null && (i.parent = n, n !== null && function(e, t) {
		var n = t.last;
		n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
	}(i, n), G !== null && G.f & 2 && !(e & 64))) {
		var a = G;
		(a.effects ??= []).push(i);
	}
	return r;
}
function ls(e) {
	let t = cs(8, null);
	return j(t, y), t.teardown = e, t;
}
function us(e) {
	ss("$effect");
	var t = J.f;
	if (!G && t & 32 && M !== null && !M.i) {
		var n = M;
		(n.e ??= []).push(e);
	} else return ds(e);
}
function ds(e) {
	return cs(4, e);
}
var fs = !1;
function ps(e) {
	hr.ensure();
	let t = cs(64 | ne, e);
	return (e = {}) => new Promise((n) => {
		e.outro ? sc(t, () => {
			W(t), n(void 0);
		}) : (W(t), n(void 0));
	});
}
function ms(e) {
	return cs(4, e);
}
function hs(e, t = 0) {
	return cs(8 | t, e);
}
function gs(e, t = [], n = [], r = []) {
	rn(r, t, n, (t) => {
		cs(8, () => {
			e(...t.map(Q));
		});
	});
}
function _s(e, t = 0) {
	return cs(16 | t, e);
}
function ec(e, t = 0) {
	return cs(v | t, e);
}
function U(e) {
	return cs(32 | ne, e);
}
function tc(e) {
	var t = e.teardown;
	if (t !== null) {
		e.teardown = null;
		let n = el, r = tl, i = F, a = G;
		nl(!0), q(null);
		try {
			t.call(null);
		} catch (t) {
			os(t, e.parent);
		} finally {
			nl(n, r), _n(i), q(a);
		}
	}
}
function nc(e, t = !1, n = null) {
	var r = n === null ? e.first : n.next;
	for (n === null && (e.first = e.last = null); r !== null;) {
		var i = r.next;
		r.f & 64 ? (n !== null && oc(r), ic(r)) : W(r, t), r = i;
	}
}
function rc(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 64 ? (oc(t), ic(t)) : t.f & 32 || W(t), t = n;
	}
}
function ic(e) {
	e.parent = e.prev = e.next = null, function(e) {
		for (let t = mr.length - 1; t >= 0; t--) e.wv >= mr[t] && pr[t].push(e);
	}(e);
}
function W(e, t = !0) {
	var n = !1;
	try {
		(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (ac(e.nodes.start, e.nodes.end), n = !0), e.f |= ee, nc(e, t && !n), rd(e);
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) e.stop();
		tc(e);
	} finally {}
	e.f ^= ee, e.f |= C;
	var i = e.parent;
	i !== null && i.first !== null && oc(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function ac(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : /* @__PURE__ */ fa(e);
		so(e), e = n;
	}
}
function oc(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function sc(e, t, n = !0) {
	var r = [];
	e.f |= 256, cc(e, r, !0);
	var i = () => {
		n && W(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = F, s = () => {
			if (!--a) {
				var e = F;
				try {
					o && (o.derived_cache.clear(), _n(o)), i();
				} finally {
					o && _n(e);
				}
			}
		};
		for (var c of r) c.out(s);
	} else i();
}
function cc(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= S;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 33554496)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				cc(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function lc(e) {
	if (e.f & 8448) {
		var t = (e.f & T) === 0;
		t && (e.f &= -257), uc(e, !0, t);
	}
}
function uc(e, t, n) {
	e.f &= ~S, e.f & 1024 || hr.ensure().schedule(e, x);
	for (var r = e.first; r !== null;) {
		var i = r.next, a = !!(r.f & 65536) || !!(r.f & 32);
		r.f & 33554752 || uc(r, a ? t : !1, n), r = i;
	}
	var o = e.nodes && e.nodes.t;
	if (n && o !== null) for (let e of o) (e.is_global || t) && e.in();
}
function dc(e, t) {
	if (e.nodes) try {
		for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
			var i = n === r ? null : /* @__PURE__ */ fa(n);
			ao(t, n), n = i;
		}
	} finally {}
}
// node_modules/svelte/src/internal/client/legacy.js
var fc = null;
// node_modules/svelte/src/internal/client/dom/elements/misc.js
function pc(e, t) {
	if (t) {
		let t = document.body;
		e.autofocus = !0, ft(() => {
			document.activeElement === t && e.focus();
		});
	}
}
var mc = !1;
function hc() {
	mc || (mc = !0, es(document, "reset", (e) => {
		Promise.resolve().then(() => {
			if (!e.defaultPrevented) for (let t of e.target.elements) t[pe]?.();
		});
	}, { capture: !0 }));
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function gc(e) {
	var t = G, n = J;
	q(null), al(null);
	try {
		return e();
	} finally {
		q(t), al(n);
	}
}
function _c(e, t, n, r = n) {
	e.addEventListener(t, () => gc(n));
	let i = e[pe];
	e[pe] = i ? () => {
		i(), r(!0);
	} : () => r(!0), hc();
}
// node_modules/svelte/src/internal/client/runtime.js
var el = !1, tl = 0;
function nl(e, t = ll) {
	el = e, tl = t;
}
var rl = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, G = null, il = null, K = !1;
function q(e) {
	G = e;
}
var J = null;
function al(e) {
	J = e;
}
var ol = null;
function sl(e) {
	G !== null && (G.f & 2097152 || G.f & 2) && (ol ??= /* @__PURE__ */ new Set()).add(e);
}
var Y = null, X = 0, cl = null, Z = null, ll = 1, ul = 0, dl = ul;
function fl(e) {
	dl = e;
}
var pl = 0, ml = null, hl = 0;
function gl() {
	pl !== 0 && (ml?.clear(), hl++);
}
function _l() {
	pl = 0, ml = null;
}
function eu(e = !1) {
	return e || gl(), ++ll;
}
function tu(e) {
	return I === null ? (dn(e), e.wv) : e.f & 2 ? fn(e).wv : (I.get(e) ?? e).wv;
}
function nu(e, t, n = null) {
	if (e !== null) {
		pl !== 0 && I !== null && (pl += t.length) > 1e5 && (ml ??= /* @__PURE__ */ new Map());
		for (var r = 0; r < t.length; r++) {
			var i = tu(e[r]);
			if (ou(n)) return !0;
			if (i !== t[r]) return !1;
		}
	}
	return !0;
}
function ru(e, t, n = null, r = null) {
	if (e !== null) for (var i = 0; i < e.length; i++) {
		if (ou(n)) return !1;
		var a = e[i];
		if (a.f & 2) {
			var o = a;
			if (I === null ? dn(a) : o = fn(a), ou(n)) return !1;
			if (o.wv > t) {
				if (o === a ? a.f & 67108864 : !("dv" in o)) return !0;
				if (r === null) r = /* @__PURE__ */ new Set();
				else if (r.has(o)) continue;
				if (ru(o.deps, t, n, r)) return !0;
				r.add(o);
			}
		} else if (tu(a) > t) return !0;
	}
	return !1;
}
function iu(e) {
	return !!(e.f & 4194320) && L?.get_record(e) || e;
}
function au(e) {
	var t = e.f & 2 ? e.parent : e;
	return ou(t) ? null : t;
}
function ou(e) {
	return e !== null && !!(e.f & 16384);
}
function su(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if ((t & 67110912) == 2048) return !0;
	var n = au(e);
	if (t & 67108864) {
		if (ru(e.deps, e.wv, n)) return !0;
	} else {
		var r = iu(e), i = r.deps, a = r.dv;
		if (a === null) return !0;
		if (I === null) {
			var o = pl !== 0, s = hl;
			if (o && (pl += a.length) > 1e5 && (ml ??= /* @__PURE__ */ new Map(), !(t & 512) && ml.get(e) === null)) return !1;
			if (!nu(i, a, n)) return !0;
			o && (t & 514) == 2 && s === hl && !ou(n) && ml?.set(e, null);
		} else if (!nu(i, a, n)) return !0;
	}
	return ou(n) || t & 512 && j(e, y), !1;
}
function cu(e, t, n) {
	var r = e.reactions;
	if (r !== null && !(ol !== null && ol.has(e))) for (var i = n === void 0 ? b : x, a = 0; a < r.length; a++) {
		var o = r[a];
		if (o.f & 2) {
			var s = o;
			if ((n ??= /* @__PURE__ */ new Set()).has(s)) continue;
			n.add(s), cu(s, t, n);
		} else t === o && hr.ensure().schedule(t, i);
	}
}
var lu = null;
function uu(e) {
	var t = Y, n = X, r = cl, i = Z, a = G, o = il, s = ol, c = M, l = K, u = dl, d = e.f;
	Y = null, X = 0, Z = cl = null, G = d & 96 ? null : e, ol = null, il = e, gt(e.ctx), K = !1, dl = ++ul;
	var f = lu;
	lu = null;
	try {
		e.f |= re;
		var p = (0, e.fn)();
		if (e.f |= w, du(e, d, p, !1), nn() && Z !== null && !K && (Y !== null || X > 0) && !(e.f & 6146)) for (var m = 0; m < Z.length; m++) cu(Z[m], e);
		return a !== null && a !== e && Z !== null && (i === null ? i = Z : i.push(...Z)), p;
	} catch (t) {
		var h = t;
		try {
			h = as(t);
		} finally {
			du(e, d, h, h === t);
		}
		return h;
	} finally {
		if (lu?.signal, o !== null && o !== e) {
			if (ul++, o.deps !== null) for (let e = 0; e < n; e += 1) o.deps[e].rv = ul;
			if (t !== null) for (let e of t) e.rv = ul;
		}
		e.f ^= re, Y = t, X = n, cl = r, Z = i, G = a, il = o, ol = s, gt(c), K = l, dl = u, lu = f;
	}
}
function du(e, t, n, r) {
	var i = e.deps, a = X + (Y === null ? 0 : Y.length), o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && el) {
			for (var s = 0, c = 0; c < a; c++) {
				var l = c < X ? i[c] : Y[c - X];
				s = Math.max(s, cd(l));
			}
			rl = {
				v: n,
				wv: s,
				e: r,
				assigned: (t & ae) !== 0
			};
		} else if (t & 2 && I === null && mn !== null && mn.next !== null && mu(e, t), Y === null && I === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var u = 0; u < a; u++) o[u] = i[u].wv;
			o.length !== a && (o.length = a), t & 2 && fu(e, n, r);
		} else pu(e, t, a, n, r);
	}
}
function fu(e, t, n) {
	var r = e.f & ~ae;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = eu(!0), r = n ? r | E : r & ~E), e.f = r, ht(e);
}
function pu(e, t, n, r, i) {
	var a = !(t & 4194304) && (t & 32784) != 32784 ? !1 : L !== null && L === P;
	if (I !== null && t & 2) {
		var o = I.get(e);
		o !== void 0 && o.wv !== e.wv && (a = !0);
	}
	var c = e.deps, l = c;
	(Y !== null || X !== c?.length) && (l = X === 0 ? Y : c.slice(0, X).concat(Y ?? []));
	for (var u = !a && I === null && e.dv !== null ? e.dv : [], d = 0; d < n; d++) {
		var f = l[d];
		u[d] = hu(f), I !== null && t & 2 && (u[d] !== f.wv || (f.f & 1026) == 2) && (a = !0);
	}
	u.length !== n && (u.length = n), !a && I !== null && t & 2 && mu(e, t);
	var p = a || _u(e), m = G !== null && !K && !!(e.f & 512), h = e.edges;
	if (a && h !== null) {
		if (Y !== null) {
			e.edges = h = h.slice();
			for (f of Y) s.call(h, f) || (h.push(f), m && (f.reactions ??= []).push(e));
		}
	} else if (!p && h === c) {
		if (h !== null) for (d = X; d < h.length; d++) nd(e, h[d]);
		if (m && Y !== null) for (f of Y) (f.reactions ??= []).push(e);
		e.edges = l;
	} else {
		var g = new Set(l);
		if (p) for (var _ = mn; _ !== null; _ = _.next) for (f of _.records?.get(e)?.deps ?? []) g.add(f);
		var v = p ? Array.from(g) : l;
		for (f of h ?? []) g.delete(f) || nd(e, f);
		if (m) for (f of g) (f.reactions ??= []).push(e);
		e.edges = v;
	}
	if (a) {
		var y = L;
		(y.records ??= /* @__PURE__ */ new Map()).set(e, t & 2 ? {
			deps: l,
			dv: u,
			v: r,
			e: i,
			wv: function(e, t, n, r) {
				return e.wv;
			}(e, y, r, i),
			ac: lu
		} : {
			deps: l,
			dv: u,
			ac: lu
		});
	} else e.deps = l, e.dv = u, t & 2 && (fu(e, r, i), L?.records?.delete(e));
}
function mu(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) for (var r, i = mn; i !== null; i = i.next) i !== L && !i.records?.has(e) && (r ??= {
		deps: e.deps,
		dv: n.slice(),
		v: e.v,
		wv: e.wv,
		e: (t & E) !== 0
	}, (i.records ??= /* @__PURE__ */ new Map()).set(e, r));
}
function hu(e) {
	if (I === null) return e.wv;
	if (e.f & 2) {
		var t = nr.get(e);
		return t === void 0 ? cl?.get(e) ?? -1 : t.wv;
	}
	return (I.get(e) ?? e).wv;
}
function gu(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | E : n.f & ~E) & ~ae, ht(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function _u(e) {
	for (var t = mn; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function ed(e) {
	var t = e.edges, n = e.deps;
	if (!(t === n || _u(e))) {
		for (var r of t) n !== null && s.call(n, r) || nd(e, r);
		e.edges = n;
	}
}
function td(e, t) {
	var n = e.reactions ??= [];
	s.call(n, t) || n.push(t);
}
function nd(e, t) {
	let n = t.reactions;
	if (n !== null) {
		var r = o.call(n, e);
		if (r !== -1) {
			var i = n.length - 1;
			i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
		}
	}
	if (n === null && t.f & 2 && (Y === null || !s.call(Y, t))) {
		var a = t;
		a.f & 512 && (a.f ^= 512, nr?.delete(a)), a.v !== D && ht(a), function(e) {
			if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = g), rd(t), nc(t));
		}(a), rd(a);
	}
}
function rd(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) nd(e, t[n]);
}
function id(e) {
	var t = e.f;
	if (!(t & 16384)) {
		j(e, y);
		var n = J;
		J = e;
		try {
			if (t & 16777232 ? rc(e) : nc(e), tc(e), e.f & 16384) return;
			var r = uu(e);
			e.teardown = typeof r == "function" ? r : null, t & 96 || (e.wv = ll);
		} finally {
			J = n;
		}
	}
}
async function ad() {
	await Promise.resolve(), function(e) {
		return gr(e);
	}();
}
function Q(e) {
	var t = e.f, n = !!(t & 2), r = !1;
	fc?.add(e);
	var i = null;
	if (G !== null && !K && !(J !== null && J.f & 16384) && (ol === null || !ol.has(e))) {
		r = n && !(e.f & 512) && !!(G.f & 512);
		var a = G.deps;
		if (G.f & 2097152) e.rv < ul && (e.rv = ul, Y === null && a !== null && a[X] === e ? X++ : Y === null ? Y = [e] : Y.push(e));
		else {
			i = G;
			var o = G.edges;
			o !== null && s.call(o, e) || (G.edges = o === null ? [e] : [...o, e]), td(e, G);
		}
	}
	if (el) {
		var c = sd(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var l;
	if (n) {
		var u = e, d = (u.f & w) === 0;
		if (r && (u.f |= 512), !(t & 512) && !d && pl === 0) {
			pl = 1;
			try {
				I === null ? dn(u) : l = fn(u);
			} finally {
				_l();
			}
		} else I === null ? dn(u) : l = fn(u);
		if (l !== void 0 && !(u.f & 512) && G !== null && !K && G.f & 2097152) {
			var f = (cl ??= /* @__PURE__ */ new Map()).get(u);
			cl.set(u, f === void 0 || f === l.wv ? l.wv : -1);
		}
		r && !d && (pn(u), od(u));
	} else I !== null && (l = I.get(e));
	if (i !== null && function(e, t, n) {
		var r = iu(e), i = r.deps;
		r.dv === null || i !== null && s.call(i, t) || (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
	}(i, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e) {
		if (l.e) throw l.v;
		return l.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function od(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) td(t, e), t.f & 2 && !(t.f & 512) && (pn(t), od(t));
}
function sd(e) {
	var t = e.wv > tl ? void 0 : F?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = e, r = (F ?? er()).derived_cache, i = r.get(n);
	if (i !== void 0) return i;
	var a = t ?? I?.get(n), o = a === void 0 ? (n.f & ae) !== 0 : a.assigned, s = a === void 0 && !o ? n.dv : null, c = n.deps ?? [], l = o || s !== null, u = s?.length ?? c.length;
	a ??= {
		v: n.v,
		wv: n.wv,
		e: (n.f & E) !== 0,
		assigned: (n.f & ae) !== 0
	};
	for (var d = 0; l && d < u; d++) {
		var f = cd(c[d]);
		l = s === null ? f <= a.wv : f === s[d];
	}
	return l ? i = a : (un(n), i = rl, a.wv < i.wv && !a.e && !i.e && n.equals.call(a, i.v) && (i.wv = a.wv)), r.set(n, i), i;
}
function cd(e) {
	return (sd(e) ?? I?.get(e) ?? e).wv;
}
function ld(e) {
	var t = K;
	try {
		return K = !0, e();
	} finally {
		K = t;
	}
}
// node_modules/svelte/src/utils.js
function ud(e) {
	return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
var dd = [
	"beforeinput",
	"click",
	"change",
	"dblclick",
	"contextmenu",
	"focusin",
	"focusout",
	"input",
	"keydown",
	"keyup",
	"mousedown",
	"mousemove",
	"mouseout",
	"mouseover",
	"mouseup",
	"pointerdown",
	"pointermove",
	"pointerout",
	"pointerover",
	"pointerup",
	"touchend",
	"touchmove",
	"touchstart"
];
function fd(e) {
	return dd.includes(e);
}
var pd = /* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split("."), md = {
	formnovalidate: "formNoValidate",
	ismap: "isMap",
	nomodule: "noModule",
	playsinline: "playsInline",
	readonly: "readOnly",
	defaultvalue: "defaultValue",
	defaultchecked: "defaultChecked",
	srcobject: "srcObject",
	novalidate: "noValidate",
	allowfullscreen: "allowFullscreen",
	disablepictureinpicture: "disablePictureInPicture",
	disableremoteplayback: "disableRemotePlayback"
};
function hd(e) {
	return e = e.toLowerCase(), md[e] ?? e;
}
[...pd];
var gd = ["touchstart", "touchmove"];
function _d(e) {
	return gd.includes(e);
}
// node_modules/svelte/src/internal/client/dom/elements/events.js
var ef = Symbol("events"), tf = Symbol("propagation stopped at"), nf = /* @__PURE__ */ new Set(), rf = /* @__PURE__ */ new Set();
function af(e, t, n, r = {}) {
	var i = N != null;
	function a(...e) {
		if (i) return gc(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || pf.call(t, a), r.capture || a[tf] !== t) return gc(() => n?.call(this, a));
	}
	return es(t, e, a, r), a;
}
function of(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = af(e, t, n, a);
	N == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && ls(() => {
		ts(t, e, o, a);
	});
}
function sf(e, t, n) {
	(t[ef] ??= {})[e] = n;
}
function cf(e) {
	for (var t = 0; t < e.length; t++) nf.add(e[t]);
	for (var n of rf) n(e);
}
var lf = /* @__PURE__ */ new Map();
function uf(e) {
	var t = /* @__PURE__ */ new Set(), n = (n) => {
		for (var r = 0; r < n.length; r++) {
			var i = n[r];
			if (!t.has(i)) {
				t.add(i);
				var a = _d(i);
				for (let t of [e, document]) {
					var o = lf.get(t);
					o === void 0 && (o = /* @__PURE__ */ new Map(), lf.set(t, o));
					var s = o.get(i);
					s === void 0 ? (t.addEventListener(i, pf, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
				}
			}
		}
	};
	return n(c(nf)), rf.add(n), () => {
		for (var r of t) for (let t of [e, document]) {
			var i = lf.get(t), a = i.get(r);
			--a == 0 ? (t.removeEventListener(r, pf), i.delete(r), i.size === 0 && lf.delete(t)) : i.set(r, a);
		}
		rf.delete(n);
	};
}
var df = null, ff = !1;
function pf(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[tf] === t)) {
		n || delete e[tf];
		var r = t.ownerDocument, i = e.type, a = e.composedPath?.() || [], o = a[0] || e.target;
		df = e, ff || (ff = !0, setTimeout(() => {
			ff = !1, df = null;
		}));
		var s = 0, c = df === e && e[ef];
		if (c) {
			var u = a.indexOf(c);
			if (u !== -1 && (t === document || t === window)) {
				e[ef] = t;
				return;
			}
			var d = a.indexOf(t);
			if (d === -1) return;
			u <= d && (s = u);
		}
		if ((o = a[s] || e.target) !== t) {
			l(e, "currentTarget", {
				configurable: !0,
				get() {
					return o || r;
				}
			});
			var f = G, p = J;
			q(null), al(null);
			try {
				for (var m, h = []; o !== null && o !== t;) {
					try {
						var g = o[ef]?.[i];
						g == null || o.disabled && e.target !== o || g.call(o, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[tf] = t);
						break;
					}
					s++, o = s < a.length ? a[s] : null;
				}
				if (m) {
					for (let e of h) queueMicrotask(() => {
						throw e;
					});
					throw m;
				}
			} finally {
				o = null, e[ef] = t, delete e.currentTarget, q(f), al(p);
			}
		}
	}
}
// node_modules/svelte/src/internal/client/dom/reconciler.js
var mf = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function hf(e) {
	var t, n = ha("template");
	return function(e, t) {
		e.innerHTML = t;
	}(n, (t = e.replaceAll("<!>", "<!---->"), mf?.createHTML(t) ?? t)), n.content;
}
// node_modules/svelte/src/internal/client/dom/template.js
function gf(e, t) {
	var n = J;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
/*#__NO_SIDE_EFFECTS__*/
function _f(e, t) {
	var n = !!(t & 1), r, i = !e.startsWith("<!>");
	return () => {
		if (O) return gf(k, null), k;
		r === void 0 && (r = hf(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ B(r)));
		var t = _o(r, !0);
		return n ? gf(/* @__PURE__ */ B(t), ro(t)) : gf(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function ep(e, t, n = "svg") {
	var r = !e.startsWith("<!>"), i = !!(t & 1), a = `<${n}>${r ? e : "<!>" + e}</${n}>`, o;
	return () => {
		if (O) return gf(k, null), k;
		if (!o) {
			var e = /* @__PURE__ */ B(hf(a));
			if (i) for (o = ga(); /* @__PURE__ */ B(e);) ao(o, /* @__PURE__ */ B(e));
			else o = /* @__PURE__ */ B(e);
		}
		var t = _o(o, !0);
		return i ? gf(/* @__PURE__ */ B(t), ro(t)) : gf(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function tp(e, t) {
	return /* @__PURE__ */ ep(e, t, "svg");
}
function np(e, t) {
	if (O) {
		var n = J;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = k), nt();
	} else e !== null && oo(e, t);
}
// node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var rp = te | ne, ip = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = O ? k : null;
	#n;
	#r;
	#i;
	#a = null;
	#o = null;
	#s = null;
	#c = null;
	local_pending_count = 0;
	#l = [];
	effect_pending = null;
	effect_pending_subscriber = null;
	constructor(e, t, n, r) {
		this.#e = e, this.#n = t, this.#r = (e) => {
			var t = J;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = J.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = _s(() => {
			if (O) {
				let e = it(this.#t);
				if (nt(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, rp), O && (this.#e = k);
	}
	#u() {
		var e = O;
		try {
			this.#a = U(() => this.#r(this.#e));
		} catch (t) {
			e && et(!0), this.error(t);
		}
	}
	#d(e) {
		let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#f(e);
		ft(r), t && (this.#s = U(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? _e() : (t = !0, n && lt(), this.#s !== null && sc(this.#s, () => {
				this.#s = null;
			}), this.#h(() => {
				this.#m();
			})));
		};
		return {
			reset: r,
			invoke_onerror: () => {
				if (!this.#p()) try {
					n = !0, this.#n.onerror?.(e, r), n = !1;
				} catch (e) {
					os(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#p() {
		return (this.#i.f & (C | ee)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = U(() => {
				this.#r(this.#e);
			}), hr.ensure();
		} catch (e) {
			this.error(e);
		}
	}
	defer_effect(e) {
		this.#l.push(e);
	}
	#h(e) {
		var t = J, n = G, r = M;
		al(this.#i), q(this.#i), gt(this.#i.ctx);
		try {
			return hr.ensure().with_view(e);
		} finally {
			al(t), q(n), gt(r);
		}
	}
	is_ready(e) {
		return e.is_boundary_ready(this.#a);
	}
	reveal() {
		if (this.is_pending = !1, this.#o && sc(this.#o, () => {
			this.#o = null;
		}), this.#c) try {
			oo(this.#e, this.#c), this.#c = null;
		} finally {}
	}
	queue_effects(e) {
		for (let t of this.#l) j(t, b), e.push(t);
		this.#l.length = 0;
	}
	update_effect_pending(e) {}
	error(e) {
		throw e;
	}
};
function ap(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[fe] ??= co(e)) && (e[fe] = n, function(e, t) {
		e.nodeValue = t;
	}(e, `${n}`));
}
function op(e, t) {
	return function(e, t) {
		return sp(e, t);
	}(e, t);
}
function sp(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = ps(() => {
		var o = n ?? ao(t, da());
		new ip(o, { pending: () => {} }, (t) => {
			_t({});
			var n = M;
			if (a && (n.c = a), i && (r.$$events = i), O && gf(t, null), l = e(t, r) || tn(), O && (J.nodes.end = k, k === null || to(k) !== 8 || co(k) !== "]")) throw ge(), he;
			en();
		}, s);
		var u = c ? null : uf(t);
		return () => {
			if (u?.(), o !== n) {
				var e = io(o);
				e && function(e, t) {
					return e.removeChild(t);
				}(e, o);
			}
		};
	});
	return cp.set(l, u), l;
}
var cp = /* @__PURE__ */ new WeakMap(), lp = class {
	anchor;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Set();
	#i = !0;
	#a = null;
	constructor(e, t = !0) {
		this.anchor = e, this.#i = t, this.#a = N;
	}
	#o = (e) => {
		if (this.#e.has(e)) try {
			var t = this.#e.get(e), n = this.#t.get(t);
			if (n) lc(n), this.#r.delete(t);
			else {
				var r = this.#n.get(t);
				r && (this.#t.set(t, r.effect), this.#n.delete(t), so(ro(r.fragment)), oo(this.anchor, r.fragment), n = r.effect, n.f &= ~T, lc(n));
			}
			this.#s(e);
			for (let [e, r] of this.#t) {
				if (e === t || this.#r.has(e)) continue;
				let i = () => {
					if (Array.from(this.#e.values()).includes(e)) {
						var t = ga();
						dc(r, t), r.f |= T, lc(r), ao(t, da()), this.#n.set(e, {
							effect: r,
							fragment: t
						});
					} else W(r);
					this.#r.delete(e), this.#t.delete(e);
				};
				this.#i || !n ? (this.#r.add(e), sc(r, i, !1)) : i();
			}
		} finally {}
	};
	#s = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (W(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = P, r = ma();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = ga(), a = da();
				ao(i, a);
				var o = U(() => t(a));
				o.f |= T, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, U(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), O && (this.anchor = k), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			n.oncommit(this.#o), n.ondiscard(this.#s);
		} else if (this.#o(n), n !== null && n.has_skipped_branches) {
			var s = this.#t.get(e);
			s !== void 0 && n.unskip_effect(s);
		}
	}
};
// node_modules/svelte/src/internal/client/dom/blocks/if.js
function up(e, t, n = !1) {
	var r;
	O && (r = k, nt());
	var i = new lp(e);
	function a(e, t) {
		if (O) {
			var n = it(r);
			if (e !== parseInt(n.substring(1))) {
				var a = rt();
				tt(a), i.anchor = a, et(!1), i.ensure(e, t), et(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	_s(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, a(n, t);
		}), e || a(-1, null);
	}, n ? te : 0);
}
// node_modules/clsx/dist/clsx.mjs
function dp(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = dp(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
// node_modules/svelte/src/internal/shared/attributes.js
function fp(e) {
	return typeof e == "object" ? function() {
		for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = dp(e)) && (r && (r += " "), r += t);
		return r;
	}(e) : e ?? "";
}
var pp = [..." 	\n\r\f\xA0\v﻿"];
function mp(e, t, n) {
	var r = e == null ? "" : "" + e;
	if (t && (r = r ? r + " " + t : t), n) {
		for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
		else if (r.length) for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
			var s = o + a;
			(o === 0 || pp.includes(r[o - 1])) && (s === r.length || pp.includes(r[s])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(s + 1) : o = s;
		}
	}
	return r === "" ? null : r;
}
function hp(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function gp(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function _p(e, t) {
	if (t) {
		var n = "", r, i;
		if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
			e = String(e).replaceAll(/\/\*.*?\*\//g, "").trim();
			var a = !1, o = 0, s = !1, c = [];
			r && c.push(...Object.keys(r).map(gp)), i && c.push(...Object.keys(i).map(gp));
			var l = 0, u = -1;
			let t = e.length;
			for (var d = 0; d < t; d++) {
				var f = e[d];
				if (s ? f === "/" && e[d - 1] === "*" && (s = !1) : a ? a === f && (a = !1) : f === "/" && e[d + 1] === "*" ? s = !0 : f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" && o--, !s && a === !1 && o === 0) {
					if (f === ":" && u === -1) u = d;
					else if (f === ";" || d === t - 1) {
						if (u !== -1) {
							var p = gp(e.substring(l, u).trim());
							if (!c.includes(p)) {
								f !== ";" && d++;
								var m = e.substring(l, d).trim();
								n += " " + m + ";";
							}
						}
						l = d + 1, u = -1;
					}
				}
			}
		}
		return r && (n += hp(r)), i && (n += hp(i, !0)), (n = n.trim()) === "" ? null : n;
	}
	return e == null ? null : String(e);
}
// node_modules/svelte/src/internal/client/dom/blocks/each.js
function em(e, t, n) {
	for (var r = [], i = t.length, a, o = 0; o < i; o++) {
		let n = t[o];
		sc(n, () => {
			if (a) {
				if (a.pending.delete(n), a.done.add(n), a.pending.size === 0) {
					var t = e.outrogroups;
					nm(e, c(a.done)), t.delete(a), t.size === 0 && (e.outrogroups = null);
				}
			} else r.push(n);
		}, !1);
	}
	if (r.length === i) {
		var s = n !== null && e.pending.size === 0;
		if (s) {
			var l = n, u = io(l);
			(function(e) {
				e.textContent = "";
			})(u), ao(u, l), e.items.clear();
		}
		nm(e, t, !s);
	} else {
		a = {
			pending: new Set(t),
			done: new Set(r)
		};
		for (let e of r) a.pending.delete(e);
		(e.outrogroups ??= /* @__PURE__ */ new Set()).add(a);
	}
}
function tm(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function nm(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? tm(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= T, dc(a, ga()), lc(a), a !== e.effect.last && ($(e, a.prev, a.next), $(e, e.effect.last, a), $(e, a, null))) : W(t[i], n);
	}
}
function rm(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var im = /* @__PURE__ */ new WeakMap(), am = {};
function om() {
	var e = im.get(N ?? am);
	if (e) return e;
	var t = da();
	return im.set(N ?? am, t), t;
}
function sm(e, t, n, r, i, o = null) {
	var s = e, l = /* @__PURE__ */ new Map();
	if (t & 4) {
		var u = e;
		s = O ? tt(/* @__PURE__ */ B(u)) : ao(u, da());
	}
	O && nt();
	var d = null, f = /* @__PURE__ */ cn(() => {
		var e = n();
		return a(e) ? e : e == null ? [] : c(e);
	}), p = /* @__PURE__ */ new Map(), m = 0;
	function h(e) {
		if (!(v.effect.f & 16384)) {
			try {
				if (v.pending.delete(e), m === 1) return;
				var n = Q(f);
				v.fallback = d, lm(v, n, s, t, r), d !== null && (n.length === 0 ? d.f & 33554432 ? (d.f ^= T, dm(d, null, s)) : lc(d) : sc(d, () => {
					d = null;
				}));
			} finally {}
			_();
		}
	}
	function g(e) {
		v.pending.delete(e), v.effect.f & 16384 || _();
	}
	function _() {
		for (var e, t = v.effect.last; t !== null;) {
			var n = t.prev;
			if (t.f & 32 && t !== d) {
				if (!(t.f & 33554432)) break;
				!(e ??= tm(v)).has(t) && !rm(v, t) && W(t);
			}
			t = n;
		}
	}
	var v = {
		effect: _s(() => {
			var e = ++m === 1, a = Q(f), c = a.length;
			let u = !1;
			O && it(s) === "[!" != (c === 0) && (s = rt(), tt(s), et(!1), u = !0);
			for (var _ = /* @__PURE__ */ new Set(), v = P, y = ma() || !1, b = 0; b < c; b += 1) {
				O && to(k) === 8 && co(k) === "]" && (s = k, u = !0, et(!1));
				var x = a[b], S = r(x, b), C = e ? null : l.get(S);
				C ? (C.v && gi(C.v, x), C.i && gi(C.i, b), y && v.unskip_effect(C.e)) : (C = um(l, e ? s : om(), x, S, b, i, t, n), e || (C.e.f |= T), y && v.unskip_new_effect(C.e), l.set(S, C)), _.add(S);
			}
			if (c === 0 && o && !d && (e ? d = U(() => o(s)) : (d = U(() => o(om())), d.f |= T, y && v.unskip_new_effect(d))), y && d !== null && (c === 0 ? v.unskip_effect(d) : v.skip_effect(d)), c > _.size && function(e, t, n) {
				throw Error("https://svelte.dev/e/each_key_duplicate");
			}("", "", ""), O && c > 0 && tt(rt()), !e || y) {
				if (p.set(v, _), y) {
					if (l.size !== _.size) for (let [e, t] of l) _.has(e) || v.skip_effect(t.e);
					v.oncommit(h), v.ondiscard(g);
				} else if (h(v), v !== null && v.has_skipped_branches) {
					for (let e of _) {
						var w = l.get(e);
						w !== void 0 && v.unskip_effect(w.e);
					}
					c === 0 && d !== null && v.unskip_effect(d);
				}
			}
			u && et(!0), Q(f);
		}),
		flags: t,
		items: l,
		pending: p,
		outrogroups: null,
		fallback: d
	};
	O && (s = k);
}
function cm(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function lm(e, t, n, r, i) {
	var a = !!(r & 8), o = t.length, s = e.items, l = cm(e.effect.first), u, d = null, f, p = [], m = [], h, g, _, v;
	if (a) for (v = 0; v < o; v += 1) h = t[v], g = i(h, v), (_ = s.get(g).e).f & 33554432 || (_.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(_));
	for (v = 0; v < o; v += 1) {
		if (h = t[v], g = i(h, v), _ = s.get(g).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(_), t.done.delete(_);
		if (_.f & 8192 && (lc(_), a && (_.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(_))), _.f & 33554432) {
			if (_.f ^= T, a && _.nodes?.a?.unfix(), _ === l) dm(_, null, n), lc(_);
			else {
				var y = d ? d.next : l;
				_ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), $(e, d, _), $(e, _, y), dm(_, y, n), lc(_), d = _, p = [], m = [], l = cm(d.next);
				continue;
			}
		}
		if (_ !== l) {
			if (u !== void 0 && u.has(_)) {
				if (p.length < m.length) {
					var b = m[0], x;
					d = b.prev;
					var S = p[0], C = p[p.length - 1];
					for (x = 0; x < p.length; x += 1) dm(p[x], b, n);
					for (x = 0; x < m.length; x += 1) u.delete(m[x]);
					$(e, S.prev, C.next), $(e, d, S), $(e, C, b), l = b, d = C, --v, p = [], m = [];
				} else u.delete(_), dm(_, l, n), $(e, _.prev, _.next), $(e, _, d === null ? e.effect.first : d.next), $(e, d, _), d = _;
				continue;
			}
			for (p = [], m = []; l !== null && l !== _;) (u ??= /* @__PURE__ */ new Set()).add(l), m.push(l), l = cm(l.next);
			if (l === null) continue;
		}
		_.f & 33554432 || p.push(_), d = _, l = cm(_.next);
	}
	if (e.outrogroups !== null) {
		for (let t of e.outrogroups) t.pending.size === 0 && (nm(e, c(t.done)), e.outrogroups?.delete(t));
		e.outrogroups.size === 0 && (e.outrogroups = null);
	}
	if (l !== null || u !== void 0) {
		var w = [];
		if (u !== void 0) for (_ of u) _.f & 8192 || w.push(_);
		for (; l !== null;) !(l.f & 33562624) && l !== e.fallback && w.push(l), l = cm(l.next);
		var ee = w.length;
		if (ee > 0) {
			var te = r & 4 && o === 0 ? n : null;
			if (a) {
				for (v = 0; v < ee; v += 1) {
					var ne = w[v].nodes?.a;
					ne?.measure(), ne?.capture_size();
				}
				for (v = 0; v < ee; v += 1) w[v].nodes?.a?.set_position();
				for (v = 0; v < ee; v += 1) w[v].nodes?.a?.set_transform();
			}
			em(e, w, te);
		}
	}
	a && ft(() => {
		if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
	});
}
function um(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? fi(n) : /* @__PURE__ */ pi(n, !1, !1) : null, l = o & 2 ? fi(i) : null;
	return {
		v: c,
		i: l,
		e: U(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function dm(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ fa(r);
		if (oo(a, r), r === i) return;
		r = o;
	}
}
function $(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// node_modules/svelte/src/internal/client/dom/elements/attachments.js
function fm(e, t) {
	var n = void 0, r;
	ec(() => {
		n !== (n = t()) && (r &&= (W(r), null), n && (r = U(() => {
			ms(() => n(e));
		})));
	});
}
// node_modules/svelte/src/internal/client/dom/elements/class.js
function pm(e, t, n, r, i, a) {
	var o = e[ue];
	if (O || o !== n || o === void 0) {
		var s = mp(n, r, a);
		O && s === mo(e, "class") || (s == null ? ho(e, "class") : t ? e.className = s : _a(e, "class", s)), e[ue] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && is(e, c, l);
	}
	return a;
}
// node_modules/svelte/src/internal/client/dom/elements/style.js
function mm(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? rs(e, i) : ns(e, i, a, r));
	}
}
function hm(e, t, n, r) {
	var i = e[de];
	if (O || i !== t) {
		var a = _p(t, r);
		O && a === mo(e, "style") || (a == null ? ho(e, "style") : function(e, t) {
			e.style.cssText = t;
		}(e, a)), e[de] = t;
	} else r && (Array.isArray(r) ? (mm(e, n?.[0], r[0]), mm(e, n?.[1], r[1], "important")) : mm(e, n, r));
	return r;
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function gm(e, t) {
	t ? go(e, "selected") || _a(e, "selected", "") : ho(e, "selected");
}
function _m(e, t) {
	var n = !("__defaultValue" in e);
	(n || e.__defaultValue !== t) && (e.__defaultValue = t, eh(e, !n || "__value" in e));
}
function eh(e, t) {
	var n = e.__defaultValue, r = e.multiple, i = r ? n ?? [] : null;
	if (!r || a(i)) {
		var o = e.selectedIndex, s = t && r ? new Set(e.selectedOptions) : null;
		for (var c of e.options) {
			var l = rh(c);
			gm(c, r ? i.includes(l) : oa(l, n));
		}
		if (t) {
			if (s !== null) for (c of e.options) {
				var u = s.has(c);
				c.selected !== u && (c.selected = u);
			}
			else e.selectedIndex !== o && (e.selectedIndex = o);
		}
	}
}
function th(e, t, n = !1) {
	if (e.multiple) {
		if (t == null) return;
		if (!a(t)) return console.warn("https://svelte.dev/e/select_multiple_invalid_value"), void 0;
		for (var r of e.options) r.selected = t.includes(rh(r));
	} else {
		for (r of e.options) if (oa(rh(r), t)) {
			r.selected = !0;
			return;
		}
		n && t === void 0 || (e.selectedIndex = -1);
	}
}
function nh(e) {
	var t = new MutationObserver((t) => {
		t.every(ih) || ("__defaultValue" in e && eh(e, !1), "__value" in e && th(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), ls(() => {
		t.disconnect();
	});
}
function rh(e) {
	return "__value" in e ? e.__value : e.value;
}
function ih(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// node_modules/svelte/src/internal/client/dom/elements/attributes.js
var ah = Symbol("class"), oh = Symbol("style"), sh = Symbol("is custom element"), ch = Symbol("is html"), lh = me ? "link" : "LINK", uh = me ? "input" : "INPUT", dh = me ? "option" : "OPTION", fh = me ? "select" : "SELECT";
function ph(e) {
	if (O) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, go(e, "value")) {
					var n = e.value;
					mh(e, "value", null), e.value = n;
				}
				if (go(e, "checked")) {
					var r = e.checked;
					mh(e, "checked", null), e.checked = r;
				}
			}
		};
		e[pe] = n, ft(n), hc();
	}
}
function mh(e, t, n, r) {
	var i = _h(e);
	if (!(O && (i[t] = mo(e, t), t === "src" || t === "srcset" || t === "href" && no(e) === lh))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? ho(e, t) : typeof n != "string" && tg(e).has(t) ? e[t] = n : (!O || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && _a(e, t, n));
	}
}
function hh(e, t, n, r, i = !1, a = !1) {
	O && i && no(e) === uh && ("defaultValue" in n || "defaultChecked" in n || ph(e));
	var o = _h(e), s = o[sh], c = !o[ch];
	let l = O && s;
	l && et(!1);
	var u = t || {}, d = no(e) === dh, f = no(e) === fh;
	try {
		for (var p in t) !(p in n) && p[0] + p[1] !== "$$" && (n[p] = null);
		n.class ? n.class = fp(n.class) : (r || n[ah]) && (n.class = null), n[oh] && (n.style ??= null);
		var m = tg(e);
		if (N == null && no(e) === uh && "type" in n && ("value" in n || "__value" in n)) {
			var h = n.type;
			(h !== u.type || h === void 0 && e.hasAttribute("type")) && (u.type = h, mh(e, "type", h, a));
		}
		for (let i in n) {
			let l = n[i];
			if (d && i === "value" && l == null) e.value = e.__value = "", u[i] = l;
			else if (i === "class") pm(e, N == null && e.namespaceURI === "http://www.w3.org/1999/xhtml", l, r, t?.[ah], n[ah]), u[i] = l, u[ah] = n[ah];
			else if (i === "style") hm(e, l, t?.[oh], n[oh]), u[i] = l, u[oh] = n[oh];
			else {
				var g = u[i];
				if (l !== g || l === void 0 && go(e, i)) {
					u[i] = l;
					var _ = i[0] + i[1];
					if (_ !== "$$" && !(_ !== "on" && i.length > 2 && _.toLowerCase() === "on")) {
						if (_ === "on") {
							let t = {}, n = "$$" + i, r = i.slice(2);
							var v = N == null && fd(r);
							if (ud(r) && (r = r.slice(0, -7), t.capture = !0), !v && g) {
								if (l != null) continue;
								ts(e, r, u[n], t), u[n] = null;
							}
							v ? (sf(r, e, l), cf([r])) : l != null && (u[n] = af(r, e, function(...e) {
								u[i].apply(this, e);
							}, t));
						} else if (i === "style") mh(e, i, l);
						else if (i === "autofocus") N == null ? pc(e, !!l) : l ? _a(e, i, l) : ho(e, i);
						else if (!s && (i === "__value" || i === "value" && l != null)) e.__value = l, (g == null || N != null || typeof l != "string" || e.value !== l) && lo(e, l);
						else if (i === "selected" && d) gm(e, l);
						else {
							var y = i;
							c || (y = hd(y));
							var b = y === "defaultValue" || y === "defaultChecked";
							if (f && y === "defaultValue") continue;
							if (l == null && !s && !b) {
								if (o[i] = null, (y === "value" || y === "checked") && N == null) {
									let n = e, r = t === void 0;
									if (y === "value") {
										let e = n.defaultValue;
										ho(n, y), fo(n, e), lo(n, n.__value = r ? e : null);
									} else {
										let e = n.defaultChecked;
										ho(n, y), po(n, e), uo(n, r ? e : !1);
									}
								} else ho(e, i), y === "value" && (e.__value = null);
							} else b && N != null ? (y === "defaultValue" ? fo(e, l) : po(e, l), y in o && (o[y] = D)) : b || (s || typeof l != "string") && m.has(y) ? (e[y] = l, y in o && (o[y] = D)) : (N != null || typeof l != "function") && mh(e, y, l, a);
						}
					}
				}
			}
		}
	} finally {
		l && et(!0);
	}
	return u;
}
function gh(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
	rn(i, n, r, (n) => {
		var r = void 0, i = {}, c = no(e) === fh, l = !1;
		if (ec(() => {
			var u = t(...n.map(Q)), d = hh(e, r, u, a, o, s);
			if (l && c) {
				var f = e;
				"defaultValue" in u && _m(f, u.defaultValue), "value" in u && th(f, u.value);
			}
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || W(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var p = u[t];
				t.description !== "@attach" || r && p === r[t] || (i[t] && W(i[t]), i[t] = U(() => fm(e, () => p))), d[t] = p;
			}
			r = d;
		}), c) {
			var u = e;
			ms(() => {
				var e = r;
				"defaultValue" in e && _m(u, e.defaultValue), th(u, e.value, !0), nh(u);
			});
		}
		l = !0;
	});
}
function _h(e) {
	return e[le] ??= {
		[sh]: no(e).includes("-"),
		[ch]: N == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var eg = /* @__PURE__ */ new Map();
function tg(e) {
	var t = mo(e, "is"), n = t || no(e), r = eg.get(n);
	if (r) return r;
	r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || eg.set(n, r);
	for (var i, a = e, o = Element.prototype; o !== a;) {
		for (var s in i = d(a)) i[s].set && s !== "innerHTML" && s !== "textContent" && s !== "innerText" && r.add(s);
		a = m(a);
	}
	return r;
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function ng(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	_c(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = rg(e) ? ig(a) : a, n(a), P !== null && r.add(P), await ad(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (O && e.defaultValue !== e.value || ld(t) == null && e.value) && (n(rg(e) ? ig(e.value) : e.value), P !== null && r.add(P)), hs(() => {
		var n = t();
		e === document.activeElement && r.has(L) || rg(e) && n === ig(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
function rg(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function ig(e) {
	return e === "" ? null : +e;
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/this.js
function ag(e, t) {
	return e === t || e?.[oe] === t;
}
function og(e = tn(), t, n, r) {
	var i = M.r, a = J;
	return ms(() => {
		var o, s;
		return hs(() => {
			o = s, s = r?.() || [], ld(() => {
				ag(n(...s), e) || (t(e, ...s), o && ag(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && ag(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
// node_modules/svelte/src/internal/client/reactivity/store.js
var sg = !1;
function cg(e) {
	var t = sg;
	try {
		return sg = !1, [e(), sg];
	} finally {
		sg = t;
	}
}
// node_modules/svelte/src/internal/client/reactivity/props.js
var lg = {
	get(e, t) {
		if (!e.exclude.has(t)) return e.props[t];
	},
	set(e, t) {
		return !1;
	},
	getOwnPropertyDescriptor(e, t) {
		if (!e.exclude.has(t) && t in e.props) return {
			enumerable: !0,
			configurable: !0,
			value: e.props[t]
		};
	},
	has(e, t) {
		return !e.exclude.has(t) && t in e.props;
	},
	ownKeys(e) {
		return Reflect.ownKeys(e.props).filter((t) => !e.exclude.has(t));
	}
};
/*#__NO_SIDE_EFFECTS__*/
function ug(e, t, n) {
	return new Proxy({
		props: e,
		exclude: t
	}, lg);
}
function dg(e, t, n, r) {
	var i = !!(n & 8), a = !!(n & 16), o = r, s = !0, c = void 0, l = () => a ? (c ??= /* @__PURE__ */ on(r), Q(c)) : (s && (s = !1, o = a ? ld(r) : r), o);
	let d;
	if (i) {
		var f = oe in e || ce in e;
		d = u(e, t)?.set ?? (f && t in e ? (n) => e[t] = n : void 0);
	}
	var p, m = !1;
	i ? [p, m] = cg(() => e[t]) : p = e[t], p === void 0 && r !== void 0 && (p = l(), d && (function(e) {
		throw Error("https://svelte.dev/e/props_invalid_value");
	}(t), d(p)));
	var h = () => {
		var n = e[t];
		return n === void 0 ? l() : (s = !0, n);
	};
	if (!(n & 4)) return h;
	if (d) {
		var g = e.$$legacy;
		return (function(e, t) {
			return arguments.length > 0 ? ((!t || g || m) && d(t ? h() : e), e) : h();
		});
	}
	var _ = (n & 1 ? on : cn)(h);
	i && Q(_);
	var v = J;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? Q(_) : i ? ia(e) : e;
			return hi(_, n), o !== void 0 && (o = n), e;
		}
		return v.f & 16384 ? _.v : Q(_);
	});
}
// node_modules/svelte/src/index-client.js
function fg(e) {
	M === null && function(e) {
		throw Error("https://svelte.dev/e/lifecycle_outside_component");
	}("onMount"), us(() => {
		let t = ld(e);
		if (typeof t == "function") return t;
	});
}
// node_modules/svelte/src/internal/disclose-version.js
(function() {
	if (sa === void 0) {
		sa = window;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		ca = u(t, "firstChild").get, la = u(t, "nextSibling").get, h(e) && (e[ue] = void 0, e[le] = null, e[de] = void 0, e.__e = void 0), h(n) && (n[fe] = void 0);
	}
})(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
// node_modules/svelte/src/reactivity/set.js
var pg = [
	"forEach",
	"isDisjointFrom",
	"isSubsetOf",
	"isSupersetOf"
], mg = [
	"difference",
	"intersection",
	"symmetricDifference",
	"union"
], hg = !1, gg = class e extends Set {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ R(0);
	#n = /* @__PURE__ */ R(0);
	#r = dl || -1;
	constructor(e) {
		if (super(), e) {
			for (var t of e) super.add(t);
			this.#n.v = super.size;
		}
		hg || this.#a();
	}
	#i(e) {
		return dl === this.#r ? /* @__PURE__ */ R(e) : fi(e);
	}
	#a() {
		hg = !0;
		var t = e.prototype, n = Set.prototype;
		for (let e of pg) t[e] = function(...t) {
			return Q(this.#t), n[e].apply(this, t);
		};
		for (let r of mg) t[r] = function(...t) {
			Q(this.#t);
			var i = n[r].apply(this, t);
			return new e(i);
		};
	}
	has(e) {
		var t = super.has(e), n = this.#e, r = n.get(e);
		if (r === void 0) {
			if (!t) return Q(this.#t), !1;
			r = this.#i(!0), n.set(e, r);
		}
		return Q(r), t;
	}
	add(e) {
		return mi(this.#t), super.has(e) || (super.add(e), z(this.#n, super.size), ta(this.#t)), this;
	}
	delete(e) {
		var t = this.#e, n = t.get(e);
		mi(this.#t);
		var r = super.delete(e);
		return n !== void 0 && (t.delete(e), z(n, !1)), r && (z(this.#n, super.size), ta(this.#t)), r;
	}
	clear() {
		if (mi(this.#t), super.size !== 0) {
			super.clear();
			var e = this.#e;
			for (var t of e.values()) z(t, !1);
			e.clear(), z(this.#n, 0), ta(this.#t);
		}
	}
	keys() {
		return this.values();
	}
	values() {
		return Q(this.#t), super.values();
	}
	entries() {
		return Q(this.#t), super.entries();
	}
	[Symbol.iterator]() {
		return this.keys();
	}
	get size() {
		return Q(this.#n);
	}
}, _g = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"favIconUrl",
	"name",
	"selected"
]), e_ = /* @__PURE__ */ _f("<button><div class=\"mr4 flex-fixed s20 f fh bg-white rounded-4\"><img class=\"object-fit-cover s16\" alt=\"\"/></div> <div><div class=\"line-clamp-2 word-break-all white-space-pre-wrap w-full fs12 lh12\"> </div></div></button>");
function t_(e, n) {
	let r = dg(n, "selected", 3, !1), i = /* @__PURE__ */ ug(n, _g);
	var a = e_();
	gh(a, () => ({
		class: `f fm w-full text-left p4 border-bottom cursor-pointer ${r() ? "bg-link text-white" : "hover-bg-primary hover-text-white"}`,
		type: "button",
		...i
	}));
	var o = V(a), s = pa(o), c = H(o, 2), l = pa(V(c), !0);
	A(c), A(a), fm(a, () => r() && t), gs(() => {
		mh(s, "src", n.favIconUrl || void 0), ap(l, n.name);
	}), np(e, a);
}
// src/lib/items/Tab.svelte
var n_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"class",
	"selected",
	"favIconUrl",
	"title",
	"url",
	"hasBeenRead",
	"isReadingList",
	"onToggleRead"
]), r_ = /* @__PURE__ */ tp("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#999\" stroke=\"#999\" stroke-width=\"2\"></circle><polyline points=\"7 12.5 10.5 16 17 9\" fill=\"none\" stroke=\"white\" stroke-width=\"2.2\"></polyline></svg>"), i_ = /* @__PURE__ */ tp("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"></circle><polyline points=\"7 12.5 10.5 16 17 9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"></polyline></svg>"), a_ = /* @__PURE__ */ _f("<div class=\"flex-fixed ml-auto pl6 f fh\" role=\"button\" tabindex=\"0\"><!></div>"), o_ = /* @__PURE__ */ _f("<button><div class=\"mr4 flex-fixed s24 f fh bg-white rounded-4\"><img class=\"object-fit-cover s20\" alt=\"\"/></div> <div class=\"f-1 overflow-hidden\"><div class=\"line-clamp-1 word-break-all white-space-pre-wrap w-full fs12 lh12\"> </div> <div> </div></div> <!></button>");
function s_(e, n) {
	_t(n, !0);
	let r = dg(n, "selected", 3, !1), i = dg(n, "title", 3, ""), a = dg(n, "hasBeenRead", 3, !1), o = dg(n, "isReadingList", 3, !1), s = /* @__PURE__ */ ug(n, n_);
	var c = o_();
	gh(c, () => ({
		class: `${n.class ?? ""} f fm w-full p4 border-bottom cursor-pointer text-left ${r() ? "bg-link text-white" : "hover-bg-primary hover-text-white"}`,
		type: "button",
		...s
	}));
	var l = V(c), u = pa(l), d = H(l, 2), f = V(d), p = pa(f, !0), m = H(f, 2), h = pa(m, !0);
	A(d);
	var g = H(d, 2), _ = (e) => {
		var t = a_(), r = V(t), i = (e) => {
			np(e, r_());
		}, o = (e) => {
			np(e, i_());
		};
		up(r, (e) => {
			a() ? e(i) : e(o, -1);
		}), A(t), gs(() => mh(t, "title", a() ? "既読" : "未読")), sf("click", t, (e) => {
			e.stopPropagation(), n.onToggleRead?.();
		}), np(e, t);
	};
	up(g, (e) => {
		o() && e(_);
	}), A(c), fm(c, () => r() && t), gs(() => {
		mh(u, "src", n.favIconUrl || void 0), ap(p, i()), pm(m, 1, `line-clamp-1 word-break-all white-space-pre-wrap w-full fs10 parent-hover-text-white lh12 ${r() ? "text-white" : "text-weak"}`), ap(h, n.url);
	}), np(e, c), en();
}
cf(["click"]);
// src/lib/script/switcher.ts
var c_ = "既読";
function l_(e) {
	return e.startsWith("<") ? {
		searchType: "readingList",
		text: e.slice(1)
	} : e.startsWith(">") ? {
		searchType: "bookmarklet",
		text: e.slice(1)
	} : /^\s/.test(e) ? {
		searchType: "bookmark",
		text: e.slice(1)
	} : {
		searchType: "normal",
		text: e
	};
}
function u_(e, t) {
	let n = e.toLowerCase().indexOf(t);
	return n === -1 ? 1e400 : n;
}
function d_(e, t) {
	return e === t ? 0 : e - t;
}
function f_(e, t) {
	let n = t.toLowerCase(), r = function(e) {
		let t = Array.from(e, (e) => e.replace(/[\\^$*+?.()|[\]{}]/, "\\$&")).map((e, t) => t === 0 ? e : `[^${e}]*${e}`).join("");
		return new RegExp(t, "iu");
	}(t), i = [], a = [];
	for (let t of e) {
		let e = t.isBookmarklet ? "" : t.url, o = (t.type === "bookmark" ? t.path : t.title) || "", s = t.searchText ?? "", c = u_(e, n), l = Math.min(u_(o, n), u_(s, n));
		if (c !== 1e400 || l !== 1e400) {
			i.push({
				item: t,
				title: o,
				urlIndex: c,
				titleIndex: l
			});
			continue;
		}
		let u = Number(r.test(e)) + Number(r.test(o) || r.test(s));
		u > 0 && a.push({
			item: t,
			title: o,
			count: u
		});
	}
	return i.sort((e, t) => d_(e.urlIndex, t.urlIndex) || d_(e.titleIndex, t.titleIndex) || e.title.length - t.title.length), a.sort((e, t) => t.count - e.count || e.title.length - t.title.length), [i.map(({ item: e }) => e), a.map(({ item: e }) => e)];
}
function p_(e, t) {
	let n = t.split(/\s+/).filter(Boolean);
	return n.length === 0 ? e : n.reduce((e, t) => e.flatMap((e) => f_(e, t)).filter((e) => e.length > 0), [e]).flat().map((e) => ({
		...e,
		isSearchText: !!e.searchText
	}));
}
function m_(e, t) {
	return t === "readingList" && e.hasBeenRead ? c_ : e.isBookmarklet ? "ブックマークレット" : (e.url.match(/^(?:view-source:|blob:)?[^:/?#]+:\/\/([^/?#]*)/)?.[1])?.replace(/^www\./, "").replace(/:\d+$/, "") || "その他";
}
function h_(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = m_(r, t), i = n.get(e);
		i ? i.tabs.push(r) : n.set(e, {
			name: e,
			favIconUrl: r.favIconUrl,
			tabs: [r]
		});
	}
	let r = (e) => t === "readingList" && e.name === c_;
	return [...n.values()].sort((e, t) => Number(r(e)) - Number(r(t)));
}
function g_(e) {
	return e.slice(11).replace(/(?:%[0-9a-f]{2})+/gi, (e) => {
		try {
			return decodeURIComponent(e);
		} catch {
			return e;
		}
	});
}
// src/lib/modules/TabSwitcher.svelte
var __ = /* @__PURE__ */ _f("<div><div class=\"bg-whitesmoke border-bottom w-full py8 px6 fs12 flex-fixed\"> </div> <!></div>"), e1 = /* @__PURE__ */ _f("<form class=\"f flex-column s-full\"><input class=\"input w-full fs12 flex-fixed letter-spacing-1\" type=\"search\"/> <div tabindex=\"-1\" class=\"outline-none f w-full overflow-hidden\"><div class=\"flex-fixed w200 h-full f flex-column border-right\"><div class=\"bg-lightgray w-full p6 fs12 text-center flex-fixed\">Shift + ↓↑</div> <div class=\"s-full overflow-scroll\"></div></div> <div class=\"s-full f flex-column\"><div class=\"bg-lightgray w-full p6 fs12 text-center flex-fixed\"> </div> <div class=\"overflow-scroll s-full\"></div></div></div></form>");
function t1(t, a) {
	_t(a, !0);
	let o = {
		normal: "タブ",
		bookmark: "ブックマーク",
		bookmarklet: "ブックマークレット",
		readingList: "リーディングリスト"
	}, s = /* @__PURE__ */ R(void 0), c = /* @__PURE__ */ R(void 0), l = /* @__PURE__ */ R(""), u = /* @__PURE__ */ R("normal"), d = /* @__PURE__ */ R([]), f = /* @__PURE__ */ R(0), p = new gg(), m = /* @__PURE__ */ sn(() => Q(d).flatMap((e) => e.tabs)), h = /* @__PURE__ */ sn(() => Q(m)[Q(f)]), g = /* @__PURE__ */ sn(() => Q(h) ? Q(d).findIndex((e) => e.tabs.includes(Q(h))) : -1), _ = !0, v = !1, y = !1, b = 0, x = !1, S = null;
	fg(() => {
		Q(s)?.focus(), w();
	});
	async function C(t) {
		switch (t) {
			case "readingList": return r.getAll();
			case "bookmarklet": return (await i.getAll()).filter((e) => e.isBookmarklet);
			case "bookmark": return (await i.getAll()).filter((e) => !e.isBookmarklet);
			case "normal": {
				let [t, n] = await Promise.all([e.getAllByAllWindow(), i.getAll()]), r = new Map(n.map(({ url: e, path: t }) => [e, t]));
				return t.map((e) => ({
					id: e.id ?? 0,
					title: e.title || "",
					url: e.url || "",
					favIconUrl: e.favIconUrl,
					searchText: r.get(e.url || ""),
					tab: e
				}));
			}
		}
	}
	async function w() {
		let e = ++b, t = l_(Q(l)), n = p_(await C(t.searchType), t.text);
		e === b && (hi(u, t.searchType, !0), hi(d, h_(n, t.searchType)), hi(f, 0), _ = !1, Q(c) && (Q(c).scrollTop = 0), v && (v = !1, te()));
	}
	let ee = n(w, 64);
	function te() {
		Q(h) && !p.has(Q(h).id) && ne(Q(h));
	}
	async function ne(e) {
		if (!y) {
			y = !0;
			try {
				(e.isBookmarklet ? await re(e) : await T(e)) && close();
			} finally {
				y = !1;
			}
		}
	}
	async function T(t) {
		return t.tab ? await e.activate(t.tab) : await e.openUrl(t.url), !0;
	}
	async function re({ script: t }) {
		let n = (await e.getCurrent())?.id;
		if (n === void 0 || !t) return !1;
		if (!chrome.userScripts) return alert("拡張機能の設定画面から「ユーザー スクリプトを許可する」を有効にしてください。"), !1;
		try {
			return await chrome.userScripts.execute({
				js: [{ code: g_(t) }],
				world: "MAIN",
				target: { tabId: n },
				injectImmediately: !0
			}), !0;
		} catch (e) {
			return alert(`このページではブックマークレットを実行できませんでした。ページを移動した直後なら、拡張機能を開き直してください。
${e}`), !1;
		}
	}
	function ie(e) {
		e && (x = !1, hi(f, Q(m).indexOf(e.tabs[0]), !0));
	}
	function E({ url: e, hasBeenRead: t }) {
		r.toggleRead(e, !t), hi(d, Q(d).map((n) => ({
			...n,
			tabs: n.tabs.map((n) => n.url === e ? {
				...n,
				hasBeenRead: !t
			} : n)
		})));
	}
	function ae(e) {
		if (!p.has(e.id)) {
			if (Q(u) === "readingList") r.remove(e.url);
			else if (e.tab?.id !== void 0) chrome.tabs.remove(e.tab.id);
			else return;
			p.add(e.id);
		}
	}
	function oe(e, t) {
		x = !1, t ? ie(Q(d)[Q(g) + e] ?? Q(d)[Q(g)]) : hi(f, Math.max(0, Math.min(Q(m).length - 1, Q(f) + e)), !0);
	}
	var se = e1(), ce = V(se);
	ph(ce), og(ce, (e) => hi(s, e), () => Q(s));
	var le = H(ce, 2), ue = V(le), de = H(V(ue), 2);
	sm(de, 23, () => Q(d), (e) => e.name, (e, t, n) => {
		{
			let r = /* @__PURE__ */ sn(() => Q(n) === Q(g));
			t_(e, {
				get name() {
					return Q(t).name;
				},
				get favIconUrl() {
					return Q(t).favIconUrl;
				},
				get selected() {
					return Q(r);
				},
				onclick: () => ie(Q(t))
			});
		}
	}), A(de), A(ue);
	var fe = H(ue, 2), pe = V(fe), me = pa(pe), he = H(pe, 2);
	sm(he, 21, () => Q(d), (e) => e.name, (e, t) => {
		var n = __(), r = V(n), i = pa(r, !0);
		sm(H(r, 2), 17, () => Q(t).tabs, (e) => e.id, (e, t) => {
			{
				let n = /* @__PURE__ */ sn(() => p.has(Q(t).id) ? "opacity-50 pointer-none" : ""), r = /* @__PURE__ */ sn(() => Q(t).isSearchText ? Q(t).searchText : Q(t).title), i = /* @__PURE__ */ sn(() => Q(t) === Q(h)), a = /* @__PURE__ */ sn(() => Q(u) === "readingList");
				s_(e, {
					get class() {
						return Q(n);
					},
					get favIconUrl() {
						return Q(t).favIconUrl;
					},
					get title() {
						return Q(r);
					},
					get url() {
						return Q(t).url;
					},
					onclick: () => ne(Q(t)),
					get selected() {
						return Q(i);
					},
					onmouseenter: () => S = Q(t),
					onmouseleave: () => S = null,
					get hasBeenRead() {
						return Q(t).hasBeenRead;
					},
					get isReadingList() {
						return Q(a);
					},
					onToggleRead: () => E(Q(t))
				});
			}
		}), A(n), gs(() => ap(i, Q(t).name)), np(e, n);
	}), A(he), og(he, (e) => hi(c, e), () => Q(c)), A(fe), A(le), A(se), gs(() => ap(me, `↓↑ ${o[Q(u)] ?? ""}`)), of("submit", se, function(e) {
		e.preventDefault(), _ ? v = !0 : te();
	}), sf("keydown", se, function(e) {
		if (!e.isComposing) {
			if (e.ctrlKey) {
				if (e.key !== "d" && e.key !== "x" || (e.preventDefault(), _)) return;
				let t = function() {
					let e = x ? S?.id : void 0;
					return Q(m).find((t) => t.id === e) ?? Q(h);
				}();
				if (!t) return;
				e.key === "d" ? ae(t) : Q(u) === "readingList" && E(t);
			} else e.code === "ArrowUp" || e.code === "ArrowDown" ? (e.preventDefault(), oe(e.code === "ArrowUp" ? -1 : 1, e.shiftKey)) : !e.shiftKey && document.activeElement !== Q(s) && Q(s)?.focus();
		}
	}), sf("mousemove", se, () => x = !0), sf("input", ce, function() {
		b++, _ = !0, v = !1, x = !1, ee();
	}), ng(ce, () => Q(l), (e) => hi(l, e)), np(t, se), en();
}
cf([
	"keydown",
	"mousemove",
	"input"
]);
// src/lib/Main.svelte
var n1 = /* @__PURE__ */ _f("<main class=\"svelte-18mg5l2\"><div class=\"f flex-column s-full\"><div class=\"f flex-column h0 flex-auto w-full\"><!></div> <button type=\"button\" class=\"button primary flex-fixed\">タブソート</button></div></main>");
function r1(t, n) {
	_t(n, !0);
	var r = n1();
	of("keydown", sa, (e) => {
		(e.metaKey || e.ctrlKey) && e.key === "p" && (e.preventDefault(), close());
	});
	var i = V(r), a = V(i);
	t1(V(a), {}), A(a);
	var o = H(a, 2);
	A(i), A(r), sf("click", o, async function() {
		await e.sort(), close();
	}), np(t, r), en();
}
cf(["click"]);
export { r1 as Main, op as mount };
