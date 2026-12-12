// node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: p, getPrototypeOf: m } = Object, h = globalThis, g = h.trustedTypes, _ = g ? g.emptyScript : "", v = h.reactiveElementPolyfillSupport, y = (e, t) => e, b = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? _ : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, x = (e, t) => !l(e, t), S = {
	attribute: !0,
	type: String,
	converter: b,
	reflect: !1,
	useDefault: !1,
	hasChanged: x
};
Symbol.metadata ??= Symbol("metadata"), h.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var C = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = S) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? S;
	}
	static _$Ei() {
		if (this.hasOwnProperty(y("elementProperties"))) return;
		let e = m(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(y("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(y("properties"))) {
			let e = this.properties, t = [...f(e), ...p(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? b : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? b : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? x)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
C.elementStyles = [], C.shadowRootOptions = { mode: "open" }, C[y("elementProperties")] = /* @__PURE__ */ new Map(), C[y("finalized")] = /* @__PURE__ */ new Map(), v?.({ ReactiveElement: C }), (h.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var w = globalThis, T = (e) => e, E = w.trustedTypes, D = E ? E.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, O = "$lit$", k = `lit$${Math.random().toFixed(9).slice(2)}$`, A = "?" + k, j = `<${A}>`, M = document, N = () => M.createComment(""), ee = (e) => e === null || typeof e != "object" && typeof e != "function", te = Array.isArray, ne = (e) => te(e) || typeof e?.[Symbol.iterator] == "function", re = "[ 	\n\f\r]", ie = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ae = /-->/g, oe = />/g, se = RegExp(`>|${re}(?:([^\\s"'>=/]+)(${re}*=${re}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), ce = /'/g, le = /"/g, ue = /^(?:script|style|textarea|title)$/i, de = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), P = de(1), F = de(2), fe = Symbol.for("lit-noChange"), I = Symbol.for("lit-nothing"), pe = /* @__PURE__ */ new WeakMap(), me = M.createTreeWalker(M, 129);
function he(e, t) {
	if (!te(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return D === void 0 ? t : D.createHTML(t);
}
var ge = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = ie;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === ie ? c[1] === "!--" ? o = ae : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = se) : (ue.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = se) : o = oe : o === se ? c[0] === ">" ? (o = i ?? ie, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? se : c[3] === "\"" ? le : ce) : o === le || o === ce ? o = se : o === ae || o === oe ? o = ie : (o = se, i = void 0);
		let d = o === se && e[t + 1].startsWith("/>") ? " " : "";
		a += o === ie ? n + j : l >= 0 ? (r.push(s), n.slice(0, l) + O + n.slice(l) + k + d) : n + k + (l === -2 ? t : d);
	}
	return [he(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, _e = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = ge(t, n);
		if (this.el = e.createElement(l, r), me.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = me.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(O)) {
					let t = u[o++], n = i.getAttribute(e).split(k), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? Se : r[1] === "?" ? Ce : r[1] === "@" ? we : xe
					}), i.removeAttribute(e);
				} else e.startsWith(k) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (ue.test(i.tagName)) {
					let e = i.textContent.split(k), t = e.length - 1;
					if (t > 0) {
						i.textContent = E ? E.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], N()), me.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], N());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === A) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(k, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += k.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = M.createElement("template");
		return n.innerHTML = e, n;
	}
};
function ve(e, t, n = e, r) {
	if (t === fe) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = ee(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = ve(e, i._$AS(e, t.values), i, r)), t;
}
var ye = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? M).importNode(t, !0);
		me.currentNode = r;
		let i = me.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new be(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new Te(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = me.nextNode(), a++);
		}
		return me.currentNode = M, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, be = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = I, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = ve(this, e, t), ee(e) ? e === I || e == null || e === "" ? (this._$AH !== I && this._$AR(), this._$AH = I) : e !== this._$AH && e !== fe && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ne(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== I && ee(this._$AH) ? this._$AA.nextSibling.data = e : this.T(M.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = _e.createElement(he(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new ye(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = pe.get(e.strings);
		return t === void 0 && pe.set(e.strings, t = new _e(e)), t;
	}
	k(t) {
		te(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(N()), this.O(N()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = T(e).nextSibling;
			T(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, xe = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = I, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = I;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = ve(this, e, t, 0), a = !ee(e) || e !== this._$AH && e !== fe, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = ve(this, r[n + o], t, o), s === fe && (s = this._$AH[o]), a ||= !ee(s) || s !== this._$AH[o], s === I ? e = I : e !== I && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === I ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, Se = class extends xe {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === I ? void 0 : e;
	}
}, Ce = class extends xe {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== I);
	}
}, we = class extends xe {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = ve(this, e, t, 0) ?? I) === fe) return;
		let n = this._$AH, r = e === I && n !== I || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== I && (n === I || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, Te = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		ve(this, e);
	}
};
(0, w.litHtmlPolyfillSupport)?.(_e, be), (w.litHtmlVersions ??= []).push("3.3.3");
var Ee = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new be(t.insertBefore(N(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, De = globalThis, Oe = class extends C {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ee(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return fe;
	}
};
Oe._$litElement$ = !0, Oe.finalized = !0, De.litElementHydrateSupport?.({ LitElement: Oe }), (0, De.litElementPolyfillSupport)?.({ LitElement: Oe }), (De.litElementVersions ??= []).push("4.2.2");
// node_modules/@lit/reactive-element/decorators/custom-element.js
var ke = (e) => (t, n) => {
	n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
		customElements.define(e, t);
	});
}, Ae = {
	attribute: !0,
	type: String,
	converter: b,
	reflect: !1,
	hasChanged: x
}, je = (e = Ae, t, n) => {
	let { kind: r, metadata: i } = n, a = globalThis.litPropertyMetadata.get(i);
	if (a === void 0 && globalThis.litPropertyMetadata.set(i, a = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), a.set(n.name, e), r === "accessor") {
		let { name: r } = n;
		return {
			set(n) {
				let i = t.get.call(this);
				t.set.call(this, n), this.requestUpdate(r, i, e, !0, n);
			},
			init(t) {
				return t !== void 0 && this.C(r, void 0, e, t), t;
			}
		};
	}
	if (r === "setter") {
		let { name: r } = n;
		return function(n) {
			let i = this[r];
			t.call(this, n), this.requestUpdate(r, i, e, !0, n);
		};
	}
	throw Error("Unsupported decorator location: " + r);
};
function L(e) {
	return (t, n) => typeof n == "object" ? je(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function R(e) {
	return L({
		...e,
		state: !0,
		attribute: !1
	});
}
// node_modules/@lit/reactive-element/decorators/base.js
var Me = (e, t, n) => (n.configurable = !0, n.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(e, t, n), n);
// node_modules/@lit/reactive-element/decorators/query.js
function Ne(e, t) {
	return (n, r, i) => {
		let a = (t) => t.renderRoot?.querySelector(e) ?? null;
		if (t) {
			let { get: e, set: t } = typeof r == "object" ? n : i ?? (() => {
				let e = Symbol();
				return {
					get() {
						return this[e];
					},
					set(t) {
						this[e] = t;
					}
				};
			})();
			return Me(n, r, { get() {
				let n = e.call(this);
				return n === void 0 && (n = a(this), (n !== null || this.hasUpdated) && t.call(this, n)), n;
			} });
		}
		return Me(n, r, { get() {
			return a(this);
		} });
	};
}
// src/api/mse-player.ts
var Pe = [
	"avc1.640029",
	"avc1.64002A",
	"avc1.640033",
	"hvc1.1.6.L153.B0",
	"hev1.1.6.L153.B0",
	"mp4a.40.2",
	"mp4a.40.5",
	"flac",
	"opus"
], Fe = globalThis.ManagedMediaSource ?? globalThis.MediaSource;
function Ie() {
	return Fe ? Pe.filter((e) => Fe.isTypeSupported(`video/mp4; codecs="${e}"`)).join(",") : "";
}
var Le = class {
	constructor(e, t, n) {
		this.video = e, this.getUrl = t, this.onState = n, this.queue = [], this.retry = 0, this.lastData = 0, this.stopped = !0;
	}
	start() {
		this.stopped = !1, this.connect();
	}
	stop() {
		this.stopped = !0, clearTimeout(this.timer), clearInterval(this.watchdog), this.teardown(), this.onState("stopped");
	}
	teardown() {
		try {
			this.ws?.close();
		} catch {}
		if (this.ws = void 0, this.sb = void 0, this.queue = [], this.ms && this.ms.readyState === "open") try {
			this.ms.endOfStream();
		} catch {}
		this.ms = void 0, this.video.removeAttribute("src"), "srcObject" in this.video && (this.video.srcObject = null);
		try {
			this.video.load();
		} catch {}
		this.objectUrl &&= (URL.revokeObjectURL(this.objectUrl), void 0);
	}
	scheduleRetry(e) {
		if (this.stopped) return;
		this.teardown(), this.onState("error", e);
		let t = Math.min(3e4, 1e3 * 2 ** this.retry++);
		this.timer = window.setTimeout(() => this.connect(), t);
	}
	async connect() {
		if (this.stopped) return;
		if (!Fe) {
			this.onState("unsupported", "Prohlížeč nepodporuje MSE");
			return;
		}
		let e = Ie();
		if (!/hvc1|hev1|avc1/.test(e)) {
			this.onState("unsupported", "Prohlížeč neumí H.264 ani H.265");
			return;
		}
		this.onState("connecting");
		let t;
		try {
			t = await this.getUrl();
		} catch (e) {
			this.scheduleRetry(String(e));
			return;
		}
		if (this.stopped) return;
		let n = new WebSocket(t);
		n.binaryType = "arraybuffer", this.ws = n, n.onopen = () => n.send(JSON.stringify({
			type: "mse",
			value: e
		})), n.onerror = () => this.scheduleRetry("Spojení selhalo"), n.onclose = () => {
			this.ws === n && this.scheduleRetry("Spojení ukončeno");
		}, n.onmessage = (e) => {
			if (typeof e.data == "string") {
				let t = JSON.parse(e.data);
				t.type === "mse" ? this.initSource(t.value) : t.type === "error" && this.scheduleRetry(t.value);
			} else this.lastData = performance.now(), this.queue.push(e.data), this.pump();
		}, clearInterval(this.watchdog), this.lastData = performance.now(), this.watchdog = window.setInterval(() => {
			performance.now() - this.lastData > 15e3 && this.scheduleRetry("Žádná data 15 s"), this.keepLive();
		}, 2e3);
	}
	initSource(e) {
		if (!/hvc1|hev1|avc1/.test(e)) {
			this.onState("unsupported", "Video kodek kamery prohlížeč neumí"), this.stopped = !0, this.teardown();
			return;
		}
		let t = new Fe();
		this.ms = t, t.addEventListener("sourceopen", () => {
			try {
				this.sb = t.addSourceBuffer(e), this.sb.mode = "segments", this.sb.addEventListener("updateend", () => {
					this.trim(), this.pump();
				}), this.pump();
			} catch (e) {
				this.scheduleRetry(String(e));
			}
		}, { once: !0 }), globalThis.ManagedMediaSource && t instanceof globalThis.ManagedMediaSource ? (this.video.disableRemotePlayback = !0, this.video.srcObject = t) : (this.objectUrl = URL.createObjectURL(t), this.video.src = this.objectUrl), this.video.muted = !0, this.video.play().catch(() => {});
	}
	pump() {
		let e = this.sb;
		if (!e || e.updating || !this.queue.length) return;
		let t = this.queue.shift();
		try {
			e.appendBuffer(t);
		} catch (e) {
			e?.name === "QuotaExceededError" ? (this.queue.unshift(t), this.trim(!0)) : this.scheduleRetry(String(e));
		}
	}
	trim(e = !1) {
		let t = this.sb;
		if (!t || t.updating || !t.buffered.length) return;
		let n = t.buffered.start(0), r = t.buffered.end(t.buffered.length - 1);
		if (e || r - n > 20) try {
			t.remove(n, Math.max(n, r - 10));
		} catch {}
		else this.video.readyState >= 2 && this.retry > 0 && (this.retry = 0);
		this.video.readyState >= 2 && this.onState("live");
	}
	keepLive() {
		let e = this.sb;
		if (!e || !e.buffered.length) return;
		let t = e.buffered.end(e.buffered.length - 1);
		t - this.video.currentTime > 3 && (this.video.currentTime = t - .5), this.video.paused && this.video.play().catch(() => {});
	}
};
// src/components/demo-canvas.ts
function Re(e, t, n, r, i) {
	let a = e.width, o = e.height, s = e.getContext("2d");
	s.fillStyle = "#0d1014", s.fillRect(0, 0, a, o);
	let c = [
		"#3a4250",
		"#2e5b46",
		"#5b4a2e",
		"#2e4a5b",
		"#4a2e5b",
		"#5b2e3a",
		"#3a3a3a"
	], l = a / c.length;
	c.forEach((e, t) => {
		s.fillStyle = e, s.fillRect(t * l, o * .18, l + 1, o * .5);
	});
	let u = (i * 40 + r * 97) % (a + 60) - 30;
	s.fillStyle = "#cfd6df", s.fillRect(u, o * .72, 30, 14), s.fillStyle = "#FFD23F", s.font = `600 ${Math.round(o / 7)}px system-ui`, s.textAlign = "center", s.fillText("DEMO", a / 2, o * .5), s.font = `${Math.round(o / 14)}px system-ui`, s.fillStyle = "#e8ecf1", s.fillText(`${t} · ${n}`, a / 2, o * .86);
}
// src/time/tz.ts
var ze = /* @__PURE__ */ new Map();
function Be(e) {
	let t = ze.get(e);
	return t || (t = new Intl.DateTimeFormat("en-GB", {
		timeZone: e,
		hourCycle: "h23",
		weekday: "short",
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit"
	}), ze.set(e, t)), t;
}
var Ve = {
	Mon: 0,
	Tue: 1,
	Wed: 2,
	Thu: 3,
	Fri: 4,
	Sat: 5,
	Sun: 6
};
function He(e, t) {
	let n = {};
	for (let r of Be(t).formatToParts(/* @__PURE__ */ new Date(Math.floor(e) * 1e3))) n[r.type] = r.value;
	return {
		year: +n.year,
		month: +n.month,
		day: +n.day,
		hour: n.hour % 24,
		minute: +n.minute,
		second: +n.second,
		weekday: Ve[n.weekday] ?? 0
	};
}
function Ue(e, t) {
	let n = He(e, t);
	return Date.UTC(n.year, n.month - 1, n.day, n.hour, n.minute, n.second) / 1e3 - Math.floor(e);
}
function We(e, t, n, r = 0, i = 0, a = 0, o) {
	let s = Date.UTC(e, t - 1, n, r, i, a) / 1e3, c = Ue(s, o), l = s - c, u = Ue(l, o);
	return u !== c && (l = s - u), l;
}
function Ge(e, t) {
	let n = He(e, t);
	return We(n.year, n.month, n.day, 0, 0, 0, t);
}
function Ke(e, t, n) {
	let r = He(e + 43200, n), i = new Date(Date.UTC(r.year, r.month - 1, r.day + t));
	return We(i.getUTCFullYear(), i.getUTCMonth() + 1, i.getUTCDate(), 0, 0, 0, n);
}
function qe(e, t) {
	let n = Ke(e, 1, t), r = [], i = /* @__PURE__ */ new Set();
	for (let a = e; a < n; a += 3600) {
		let e = He(a, t).hour;
		r.push({
			start: a,
			end: Math.min(a + 3600, n),
			hour: e,
			label: String(e).padStart(2, "0"),
			repeat: i.has(e)
		}), i.add(e);
	}
	return r;
}
var Je = [
	"Po",
	"Út",
	"St",
	"Čt",
	"Pá",
	"So",
	"Ne"
];
function Ye(e, t) {
	let n = Ge(e, t), r = [];
	for (let e = 6; e >= 0; e--) {
		let i = Ke(n, -e, t);
		r.push({
			start: i,
			end: Ke(i, 1, t),
			label: Je[He(i + 43200, t).weekday],
			isToday: e === 0
		});
	}
	return r;
}
var Xe = (e) => String(e).padStart(2, "0");
function Ze(e, t) {
	let n = He(e, t);
	return `${Xe(n.hour)}:${Xe(n.minute)}:${Xe(n.second)}`;
}
function Qe(e, t) {
	let n = He(e, t);
	return `${Xe(n.hour)}:${Xe(n.minute)}`;
}
function $e(e, t) {
	let n = He(e, t);
	return `${n.year}-${Xe(n.month)}-${Xe(n.day)}_${Xe(n.hour)}-${Xe(n.minute)}-${Xe(n.second)}`;
}
function et(e, t, n) {
	let r = e.trim(), i = /^(\d{1,2})[:.](\d{2})(?:[:.](\d{2}))?$/.exec(r) || /^(\d{2})(\d{2})(\d{2})?$/.exec(r);
	if (!i) return null;
	let a = +i[1], o = +i[2], s = i[3] ? +i[3] : 0;
	if (a > 23 || o > 59 || s > 59) return null;
	let c = He(t + 43200, n);
	return We(c.year, c.month, c.day, a, o, s, n);
}
// src/components/styles.ts
var tt = o`
  :host {
    color-scheme: dark;
    --cc-bg: #13171C; --cc-surface: #1B2027; --cc-surface-2: #252B34;
    --cc-line: #3A424D; --cc-video: #000000;
    --cc-text: #E8ECF1; --cc-text-2: #A9B2BE; --cc-text-3: #8A94A1;
    --cc-disabled: #5C6570; --cc-disabled-bg: #171B21;
    --cc-live: #34C77B; --cc-rec: #F0A03C;
    --cc-select: #7CC4FF; --cc-on-select: #0B1A26;
    --cc-avail: #3A7299; --cc-avail-bg: #1C2E3D; --cc-gap: #2A3038;
    --cc-motion: #B48CFF; --cc-person: #FF7A90; --cc-car: #5FD4D0;
    --cc-offline: #FF5A4F; --cc-pending: #A9B2BE;
    --cc-focus: #FFFFFF; --cc-demo: #FFD23F;
    --cc-font: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", sans-serif;
    --cc-fs-xs: 12px; --cc-fs-s: 14px; --cc-fs-m: 16px; --cc-fs-l: 20px; --cc-fs-time: 28px;
    --cc-radius-1: 2px; --cc-radius-2: 3px; --cc-radius-3: 4px;
    --cc-touch: 44px;
    --cc-focus-ring: 0 0 0 2px var(--cc-focus), 0 0 0 4px #000;
    --cc-safe-t: env(safe-area-inset-top, 0px); --cc-safe-r: env(safe-area-inset-right, 0px);
    --cc-safe-b: env(safe-area-inset-bottom, 0px); --cc-safe-l: env(safe-area-inset-left, 0px);
    font-family: var(--cc-font);
    font-size: var(--cc-fs-m);
    color: var(--cc-text);
  }
  * { box-sizing: border-box; }
  button {
    font: inherit; color: inherit; background: var(--cc-surface-2);
    border: 1px solid var(--cc-line); border-radius: var(--cc-radius-2);
    min-height: var(--cc-touch); min-width: var(--cc-touch); padding: 0 12px;
    cursor: pointer; touch-action: manipulation; -webkit-tap-highlight-color: transparent;
    font-size: var(--cc-fs-s);
  }
  button:disabled, button[aria-disabled="true"] { color: var(--cc-disabled); background: var(--cc-disabled-bg); border-color: var(--cc-surface-2); cursor: default; }
  button:focus-visible, input:focus-visible, select:focus-visible, [tabindex]:focus-visible { outline: none; box-shadow: var(--cc-focus-ring); }
  input, select {
    font: inherit; font-size: var(--cc-fs-m); color: var(--cc-text);
    background: var(--cc-bg); border: 1px solid var(--cc-line); border-radius: var(--cc-radius-2);
    min-height: var(--cc-touch); padding: 0 10px;
  }
  .num { font-variant-numeric: tabular-nums; }
  @media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
`;
// \0@oxc-project+runtime@0.161.0/helpers/esm/decorate.js
function z(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// src/components/cc-tile.ts
var nt = (e) => F`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`, rt = F`<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" stroke="none"/>`, it = nt(F`${rt}<path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>`), at = nt(F`${rt}<path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>`), ot = nt(F`<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/>`), st = nt(F`<path d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/>`), ct = class extends Oe {
	constructor(...e) {
		super(...e), this.label = "", this.selected = !1, this.maximized = !1, this.playback = !1, this.active = !0, this.playbackLabel = "", this.noRecording = !1, this.sound = !1, this.live = "stopped", this.detail = "", this.snap = "", this.stream = "";
	}
	static {
		this.styles = [tt, o`
    :host { display: block; position: relative; background: var(--cc-video); aspect-ratio: 16 / 9; min-width: 0; overflow: hidden; border-radius: var(--cc-radius-1); }
    :host([maximized]) { aspect-ratio: auto; height: 100%; }
    .hit { position: absolute; inset: 0; background: none; border: 0; padding: 0; border-radius: 0; min-height: 0; width: 100%; height: 100%; }
    video, img, canvas, ::slotted(*) { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; background: var(--cc-video); }
    :host([selected]) .ring { position: absolute; inset: 0; box-shadow: inset 0 0 0 2px var(--cc-select); pointer-events: none; z-index: 3; }
    .bar { position: absolute; left: 0; right: 0; top: 0; display: flex; justify-content: space-between; gap: 4px; padding: 4px; pointer-events: none; z-index: 2; }
    .tag { background: rgba(0,0,0,.72); font-size: var(--cc-fs-xs); line-height: 20px; height: 20px; padding: 0 6px; border-radius: var(--cc-radius-1); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
    .name { color: var(--cc-text); max-width: 60%; }
    .st-live { color: var(--cc-live); } .st-rec { color: var(--cc-rec); }
    .st-pending { color: var(--cc-pending); } .st-off { color: var(--cc-offline); } .st-none { color: var(--cc-text-2); }
    .demo { position: absolute; left: 4px; bottom: 4px; background: var(--cc-demo); color: #000; font-size: var(--cc-fs-xs); font-weight: 600; padding: 0 6px; line-height: 18px; border-radius: var(--cc-radius-1); z-index: 2; }
    .msg { position: absolute; inset: 0; display: grid; place-items: center; text-align: center; padding: 8px; font-size: var(--cc-fs-xs); color: var(--cc-text-2); z-index: 1; pointer-events: none; }
    .snd, .max { width: 40px; height: 40px; min-height: 40px; padding: 0; display: grid; place-items: center; color: var(--cc-text); }
    .snd svg, .max svg { width: 22px; height: 22px; }
    .snd[aria-pressed="true"] { color: var(--cc-select); }
    video { background: #000; }
    .snd { position: absolute; left: 2px; bottom: 2px; z-index: 4; background: rgba(0,0,0,.6); border: 0; }
    .max { position: absolute; right: 2px; bottom: 2px; z-index: 4; background: rgba(0,0,0,.6); border: 0; }
    .hatch { background: repeating-linear-gradient(45deg, var(--cc-gap) 0 2px, transparent 2px 6px); }
  `];
	}
	desiredStream() {
		return this.cam ? this.maximized || !this.cam.hasSub ? this.cam.name : `${this.cam.name}_sub` : "";
	}
	updated(e) {
		let t = this.renderRoot.querySelector("video"), n = this.sound && !this.playback;
		t && t.muted === n && (t.muted = !n);
		let r = !this.playback && this.active && this.cam?.online !== !1;
		if (this.source?.demo) {
			this.syncDemo(r || this.playback);
			return;
		}
		let i = this.desiredStream();
		r ? (!this.player || i !== this.stream || e.has("source")) && this.startLive(i) : this.stopLive();
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.stopLive(), cancelAnimationFrame(this.demoRaf);
	}
	startLive(e) {
		this.stopLive();
		let t = this.video;
		t && (this.stream = e, this.player = new Le(t, () => this.source.liveSocketUrl(e), (e, t) => {
			this.live = e, this.detail = t ?? "", e === "unsupported" && this.startSnapshots();
		}), this.player.start());
	}
	stopLive() {
		this.player?.stop(), this.player = void 0, this.stream = "", clearInterval(this.snapTimer), this.snapTimer = void 0, this.snap = "";
	}
	startSnapshots() {
		clearInterval(this.snapTimer);
		let e = () => {
			this.snap = this.source.snapshotUrl(this.cam);
		};
		e(), this.snapTimer = window.setInterval(e, 1500);
	}
	syncDemo(e) {
		if (cancelAnimationFrame(this.demoRaf), !e || !this.canvas) return;
		let t = this.cam.online ? "live" : "error";
		this.live !== t && (this.live = t);
		let n = this.cam.name.length, r = () => {
			let e = this.canvas;
			e.width = 320, e.height = 180, this.cam.online && Re(e, this.label, this.playback ? "ukázkový záznam" : "ukázkový živý obraz", n, performance.now() / 1e3), this.playback || (this.demoRaf = requestAnimationFrame(() => setTimeout(r, 200)));
		};
		r();
	}
	status() {
		if (this.cam?.online === !1) return P`<span class="tag st-off">⚠ Offline</span>`;
		if (this.playback) return this.noRecording ? P`<span class="tag st-none">░ Bez záznamu</span>` : P`<span class="tag st-rec num">▶ ${this.playbackLabel}</span>`;
		switch (this.live) {
			case "live": return P`<span class="tag st-live">● Živě</span>`;
			case "unsupported": return P`<span class="tag st-pending">◌ Snímky</span>`;
			case "error": return P`<span class="tag st-off" title=${this.detail}>⚠ Obnovuji…</span>`;
			default: return P`<span class="tag st-pending">◌ Připojuji…</span>`;
		}
	}
	fire(e) {
		this.dispatchEvent(new CustomEvent(e, {
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		let e = this.source?.demo;
		return P`
      ${e ? P`<canvas></canvas>` : P`<video muted playsinline autoplay disablepictureinpicture poster="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
          ?hidden=${this.playback || this.live === "unsupported"}></video>`}
      ${this.snap && !this.playback ? P`<img alt="" src=${this.snap} />` : I}
      ${this.playback && !e ? P`<slot></slot>` : I}
      ${this.playback && this.noRecording ? P`<div class="msg hatch"></div>` : I}
      ${this.cam?.online === !1 ? P`<div class="msg">Kamera neodpovídá.</div>` : I}
      <div class="bar"><span class="tag name" translate="no">${this.label}</span>${this.status()}</div>
      ${e ? P`<span class="demo">DEMO</span>` : I}
      <button class="hit" aria-label=${`${this.label}${this.selected ? ", vybraná" : ""}`} aria-pressed=${this.selected ? "true" : "false"}
        @click=${() => this.fire("tile-select")} @dblclick=${() => this.fire("tile-maximize")}></button>
      <div class="ring"></div>
      ${this.selected && !e ? P`<button class="snd" aria-label=${this.sound ? "Vypnout zvuk" : "Zapnout zvuk"} aria-pressed=${this.sound ? "true" : "false"} @click=${() => this.fire("tile-sound")}>${this.sound ? at : it}</button>` : I}
      ${this.selected ? P`<button class="max" aria-label=${this.maximized ? "Zpět do mřížky" : "Maximalizovat"} @click=${() => this.fire("tile-maximize")}>${this.maximized ? st : ot}</button>` : I}
    `;
	}
};
z([L({ attribute: !1 })], ct.prototype, "cam", void 0), z([L({ attribute: !1 })], ct.prototype, "source", void 0), z([L()], ct.prototype, "label", void 0), z([L({
	type: Boolean,
	reflect: !0
})], ct.prototype, "selected", void 0), z([L({
	type: Boolean,
	reflect: !0
})], ct.prototype, "maximized", void 0), z([L({ type: Boolean })], ct.prototype, "playback", void 0), z([L({ type: Boolean })], ct.prototype, "active", void 0), z([L()], ct.prototype, "playbackLabel", void 0), z([L({ type: Boolean })], ct.prototype, "noRecording", void 0), z([L({ type: Boolean })], ct.prototype, "sound", void 0), z([R()], ct.prototype, "live", void 0), z([R()], ct.prototype, "detail", void 0), z([R()], ct.prototype, "snap", void 0), z([Ne("video")], ct.prototype, "video", void 0), z([Ne("canvas")], ct.prototype, "canvas", void 0), ct = z([ke("cc-tile")], ct);
// src/api/types.ts
var lt = {
	slots: [],
	names: {},
	export: {
		pre: 120,
		post: 300
	}
}, ut = (e) => typeof e == "string" ? JSON.parse(e) : e, dt = class {
	constructor(e, t = "frigate") {
		this.hass = e, this.instance = t, this.demo = !1, this.ptzCache = /* @__PURE__ */ new Map();
	}
	setHass(e) {
		this.hass = e;
	}
	get tz() {
		return this.hass.config.time_zone || "Europe/Prague";
	}
	now() {
		return Date.now() / 1e3;
	}
	base() {
		return this.hass.auth.data.hassUrl.replace(/\/$/, "");
	}
	async listCameras() {
		let e = Object.values(this.hass.states).filter((e) => e.entity_id.startsWith("camera.") && e.attributes.camera_name && (!this.hass.entities || this.hass.entities[e.entity_id]?.platform === "frigate")), t = {};
		try {
			let e = await this.hass.fetchWithAuth(`/api/frigate/${this.instance}/go2rtc/api/streams`);
			e.ok && (t = await e.json());
		} catch {}
		return (await Promise.all(e.map(async (e) => {
			let n = String(e.attributes.camera_name);
			return {
				name: n,
				entityId: e.entity_id,
				title: String(e.attributes.friendly_name ?? n),
				ptz: await this.hasPtz(n),
				online: e.state !== "unavailable",
				hasSub: `${n}_sub` in t
			};
		}))).sort((e, t) => e.title.localeCompare(t.title, "cs"));
	}
	async hasPtz(e) {
		if (this.ptzCache.has(e)) return this.ptzCache.get(e);
		let t = !1;
		try {
			t = !!ut(await this.hass.callWS({
				type: "frigate/ptz/info",
				instance_id: this.instance,
				camera: e
			})).features?.includes("pt");
		} catch {
			t = !1;
		}
		return this.ptzCache.set(e, t), t;
	}
	async summary(e) {
		return ut(await this.hass.callWS({
			type: "frigate/recordings/summary",
			instance_id: this.instance,
			camera: e
		}));
	}
	async recordings(e, t, n) {
		return ut(await this.hass.callWS({
			type: "frigate/recordings/get",
			instance_id: this.instance,
			camera: e,
			after: Math.floor(t),
			before: Math.ceil(n)
		})).map((e) => ({
			start: e.start_time,
			end: e.end_time,
			motion: e.motion ?? 0,
			objects: e.objects ?? 0
		}));
	}
	async reviews(e, t, n) {
		return ut(await this.hass.callWS({
			type: "frigate/reviews/get",
			instance_id: this.instance,
			cameras: [e],
			after: t,
			before: n,
			limit: 500
		})).map((e) => ({
			id: e.id,
			start: e.start_time,
			end: e.end_time ?? null,
			severity: e.severity,
			labels: e.data?.objects ?? []
		}));
	}
	async liveSocketUrl(e) {
		let t = `/api/frigate/${this.instance}/mse/api/ws?src=${encodeURIComponent(e)}`, n = await this.hass.callWS({
			type: "auth/sign_path",
			path: t,
			expires: 60
		});
		return this.base().replace(/^http/, "ws") + n.path;
	}
	snapshotUrl(e) {
		let t = this.hass.states[e.entityId]?.attributes.access_token;
		return t ? `${this.base()}/api/camera_proxy/${e.entityId}?token=${t}&t=${Date.now()}` : "";
	}
	vodUrl(e, t, n) {
		return `${this.base()}/api/frigate/${this.instance}/vod/${encodeURIComponent(e)}/start/${Math.floor(t)}/end/${Math.ceil(n)}/master.m3u8`;
	}
	async authHeader() {
		return this.hass.auth.expired && await this.hass.auth.refreshAccessToken(), { Authorization: `Bearer ${this.hass.auth.data.access_token}` };
	}
	async exportStart(e) {
		return this.hass.callWS({
			type: "frigate_cctv/export/start",
			...e,
			start: Math.floor(e.start),
			end: Math.ceil(e.end)
		});
	}
	async exportList() {
		return this.hass.callWS({ type: "frigate_cctv/export/list" });
	}
	async exportThumb(e) {
		let t = await this.hass.callWS({
			type: "frigate_cctv/export/thumb",
			export_id: e
		});
		return t.jpeg ? `data:image/jpeg;base64,${t.jpeg}` : null;
	}
	async exportDelete(e) {
		await this.hass.callWS({
			type: "frigate_cctv/export/delete",
			export_id: e
		});
	}
	async exportFileUrl(e, t = 300) {
		let n = await this.hass.callWS({
			type: "auth/sign_path",
			path: `/api/frigate_cctv/file/${encodeURIComponent(e)}`,
			expires: t
		});
		return this.base() + n.path;
	}
	async ptzMove(e, t) {
		await this.hass.callService("frigate", "ptz", {
			entity_id: e.entityId,
			action: "move",
			argument: t
		});
	}
	async ptzStop(e) {
		await this.hass.callService("frigate", "ptz", {
			entity_id: e.entityId,
			action: "stop"
		});
	}
	async loadConfig() {
		try {
			return {
				...lt,
				...await this.hass.callWS({ type: "frigate_cctv/config/get" })
			};
		} catch {
			return {
				...lt,
				is_admin: !!this.hass.user?.is_admin
			};
		}
	}
	async saveConfig(e) {
		let { is_admin: t, ...n } = e;
		return this.hass.callWS({
			type: "frigate_cctv/config/set",
			config: n
		});
	}
}, ft = [
	{
		name: "demo_vjezd",
		entityId: "camera.demo_vjezd",
		title: "DEMO Vjezd",
		ptz: !0,
		online: !0,
		hasSub: !0
	},
	{
		name: "demo_zahrada",
		entityId: "camera.demo_zahrada",
		title: "DEMO Zahrada",
		ptz: !1,
		online: !0,
		hasSub: !0
	},
	{
		name: "demo_garaz",
		entityId: "camera.demo_garaz",
		title: "DEMO Garáž",
		ptz: !0,
		online: !0,
		hasSub: !0
	},
	{
		name: "demo_chodba",
		entityId: "camera.demo_chodba",
		title: "DEMO Chodba",
		ptz: !1,
		online: !0,
		hasSub: !0
	},
	{
		name: "demo_dvur",
		entityId: "camera.demo_dvur",
		title: "DEMO Dvůr",
		ptz: !1,
		online: !1,
		hasSub: !0
	},
	{
		name: "demo_branka",
		entityId: "camera.demo_branka",
		title: "DEMO Branka",
		ptz: !0,
		online: !0,
		hasSub: !0
	}
];
function pt(e) {
	let t = Math.sin(e) * 1e4;
	return t - Math.floor(t);
}
var mt = (e) => [...e].reduce((e, t) => e + t.charCodeAt(0), 0);
function ht(e, t) {
	let n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60);
	return !(e === "demo_dvur" || e === "demo_garaz" && n % 3 == 0 && r >= 20 && r < 35 || e === "demo_branka" && r >= 50);
}
var gt = class {
	constructor(e = "Europe/Prague") {
		this.demo = !0, this.cfg = {
			...lt,
			is_admin: !0
		}, this.jobs = [], this.tz = e;
	}
	now() {
		return Date.now() / 1e3;
	}
	async listCameras() {
		return ft.map((e) => ({ ...e }));
	}
	async summary(e) {
		let t = this.now(), n = [];
		for (let r = 0; r < 7; r++) {
			let i = Math.floor(t / 86400) * 86400 - r * 86400, a = [];
			for (let n = 0; n < 24; n++) {
				let o = i + n * 3600;
				o > t || !ht(e, o + 60) || r === 5 && e === "demo_zahrada" || a.push({
					hour: String(n).padStart(2, "0"),
					duration: 3600,
					motion: Math.round(pt(o + mt(e)) * 5e3)
				});
			}
			n.push({
				day: (/* @__PURE__ */ new Date(i * 1e3)).toISOString().slice(0, 10),
				hours: a
			});
		}
		return n.filter((e) => e.hours.length);
	}
	async recordings(e, t, n) {
		let r = [], i = Math.min(n, this.now());
		for (let n = Math.floor(t / 10) * 10; n < i; n += 10) {
			if (!ht(e, n)) continue;
			let t = pt(n * .01 + mt(e)), i = t > .8 ? Math.round(t * 120) : 0;
			r.push({
				start: n,
				end: n + 10,
				motion: i,
				objects: +(t > .97)
			});
		}
		return r;
	}
	async reviews(e, t, n) {
		let r = [];
		for (let i = Math.ceil(t / 600) * 600; i < Math.min(n, this.now()); i += 600) {
			let t = pt(i + mt(e));
			t > .6 && ht(e, i + 137) && r.push({
				id: `demo-${e}-${i}`,
				start: i + 137,
				end: i + 160,
				severity: t > .85 ? "alert" : "detection",
				labels: [t > .85 ? "person" : "car"]
			});
		}
		return r;
	}
	async liveSocketUrl() {
		throw Error("demo");
	}
	snapshotUrl() {
		return "";
	}
	vodUrl() {
		return "";
	}
	async authHeader() {
		return {};
	}
	async exportStart(e) {
		let t = {
			id: `demo${this.jobs.length + 1}`,
			...e,
			file: e.file.replace(/\.mp4$/, "_DEMO.txt"),
			status: "queued",
			bytes: 0,
			error: "",
			created: Date.now() / 1e3,
			finished: 0
		};
		this.jobs.unshift(t);
		let n = Math.round((e.end - e.start) * 2e3);
		setTimeout(() => {
			t.status = "running";
		}, 300);
		let r = setInterval(() => {
			t.bytes += n / 8, t.bytes >= n && (t.bytes = n, t.status = "done", t.finished = Date.now() / 1e3, clearInterval(r));
		}, 250);
		return { ...t };
	}
	async exportList() {
		return this.jobs.map((e) => ({ ...e }));
	}
	async exportThumb() {
		let e = document.createElement("canvas");
		e.width = 320, e.height = 180;
		let t = e.getContext("2d");
		return t.fillStyle = "#252B34", t.fillRect(0, 0, 320, 180), t.fillStyle = "#FFD23F", t.font = "bold 36px sans-serif", t.textAlign = "center", t.fillText("DEMO", 160, 102), e.toDataURL("image/png");
	}
	async exportDelete(e) {
		this.jobs = this.jobs.filter((t) => t.id !== e);
	}
	async exportFileUrl(e) {
		return URL.createObjectURL(new Blob([`DEMO EXPORT – nejde o skutečný záznam.\n${e}\n`], { type: "text/plain" }));
	}
	async ptzMove() {
		await new Promise((e) => setTimeout(e, 50));
	}
	async ptzStop() {}
	async loadConfig() {
		return { ...this.cfg };
	}
	async saveConfig(e) {
		return this.cfg = {
			...e,
			is_admin: !0
		}, this.cfg;
	}
};
// src/time/recordings.ts
function _t(e, t = 2) {
	let n = [...e].sort((e, t) => e.start - t.start), r = [];
	for (let e of n) {
		let n = r[r.length - 1];
		n && e.start <= n.end + t ? n.end = Math.max(n.end, e.end) : r.push({
			start: e.start,
			end: e.end
		});
	}
	return r;
}
function vt(e, t) {
	return e.some((e) => t >= e.start && t < e.end);
}
function yt(e, t) {
	let n = null, r = null;
	for (let i of e) i.end <= t ? n = Math.max(n ?? -1e400, i.end - 1) : i.start > t && (r === null || i.start < r) && (r = i.start);
	return {
		before: n,
		after: r
	};
}
function bt(e, t) {
	for (let n of [...e].sort((e, t) => e.start - t.start)) if (n.start > t + .5) return n.start;
	return null;
}
function xt(e, t) {
	let n = [...e].sort((e, t) => e.start - t.start), r = n.find((e) => t >= e.start && t < e.end), i = r ? r.start : t, a = null;
	for (let e of n) e.end <= i && (a = e.start);
	return a;
}
function St(e, t, n) {
	let r = 0;
	for (let i of e) r += Math.max(0, Math.min(i.end, n) - Math.max(i.start, t));
	return r;
}
function Ct(e, t, n) {
	let r = [], i = 0;
	for (let a of [...e].sort((e, t) => e.start - t.start)) {
		let e = Math.max(a.start, t), o = Math.min(a.end, n);
		o <= e || (r.push({
			wallStart: e,
			wallEnd: o,
			videoStart: i
		}), i += o - e);
	}
	return r;
}
function wt(e, t) {
	for (let n of e) if (t >= n.wallStart && t < n.wallEnd) return n.videoStart + (t - n.wallStart);
	return null;
}
function Tt(e, t) {
	for (let n of e) {
		let e = n.wallEnd - n.wallStart;
		if (t >= n.videoStart && t < n.videoStart + e) return n.wallStart + (t - n.videoStart);
	}
	let n = e[e.length - 1];
	return n && t >= n.videoStart ? n.wallEnd : null;
}
function Et(e, t, n, r, i, a = 3600) {
	let o = Math.floor(e - t), s = Math.ceil(e + n);
	s > i && (s = Math.floor(i));
	let c = Math.max(0, s - o), l = St(r, o, s);
	return c <= 0 ? {
		start: o,
		end: s,
		covered: l,
		total: c,
		ok: !1,
		reason: "empty"
	} : c > a ? {
		start: o,
		end: s,
		covered: l,
		total: c,
		ok: !1,
		reason: "too_long"
	} : l <= 0 ? {
		start: o,
		end: s,
		covered: l,
		total: c,
		ok: !1,
		reason: "no_recording"
	} : {
		start: o,
		end: s,
		covered: l,
		total: c,
		ok: !0
	};
}
function Dt(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let [e, r, i] = n.day.split("-").map(Number);
		for (let a of n.hours) a.duration > 0 && t.set(Date.UTC(e, r - 1, i, +a.hour) / 1e3, {
			duration: a.duration,
			motion: a.motion
		});
	}
	return t;
}
function Ot(e, t, n) {
	for (let r = Math.floor(t / 3600) * 3600; r < n; r += 3600) if (e.has(r)) return !0;
	return !1;
}
// src/components/cc-timeline.ts
var kt = class extends Oe {
	constructor(...e) {
		super(...e), this.start = 0, this.end = 3600, this.segments = [], this.ranges = [], this.reviews = [], this.cursor = 0, this.disabled = !1, this.detectionOff = !1, this.tz = "Europe/Prague", this.dragging = !1, this.dragTs = null;
	}
	static {
		this.styles = [tt, o`
    :host { display: block; position: relative; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; -webkit-touch-callout: none; }
    .wrap { position: relative; height: 80px; touch-action: none; cursor: pointer; border-radius: var(--cc-radius-1); }
    :host([disabled]) .wrap { cursor: default; opacity: .4; }
    canvas { display: block; width: 100%; height: 100%; }
    .note { position: absolute; left: 6px; top: 0; font-size: var(--cc-fs-xs); color: var(--cc-text-3); pointer-events: none; }
  `];
	}
	connectedCallback() {
		super.connectedCallback(), this.ro = new ResizeObserver(() => this.draw()), this.updateComplete.then(() => this.ro?.observe(this.canvas));
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.ro?.disconnect();
	}
	updated() {
		this.draw();
	}
	x(e, t) {
		return (e - this.start) / (this.end - this.start) * t;
	}
	ts(e) {
		let t = this.canvas.getBoundingClientRect(), n = Math.min(1, Math.max(0, (e - t.left) / t.width));
		return this.start + n * (this.end - this.start);
	}
	draw() {
		let e = this.canvas;
		if (!e) return;
		let t = window.devicePixelRatio || 1, n = e.clientWidth, r = e.clientHeight;
		if (!n || !r) return;
		e.width !== Math.round(n * t) && (e.width = Math.round(n * t), e.height = Math.round(r * t));
		let i = e.getContext("2d");
		i.setTransform(t, 0, 0, t, 0, 0);
		let a = getComputedStyle(this), o = (e) => a.getPropertyValue(e).trim();
		i.clearRect(0, 0, n, r), i.fillStyle = o("--cc-surface"), i.fillRect(0, 0, n, 64), i.save(), i.beginPath(), i.rect(0, 0, n, 64), i.clip(), i.strokeStyle = o("--cc-gap"), i.lineWidth = 1.5;
		for (let e = -64; e < n; e += 6) i.beginPath(), i.moveTo(e, 64), i.lineTo(e + 64, 0), i.stroke();
		i.restore();
		for (let e of this.ranges) {
			let t = this.x(Math.max(e.start, this.start), n), r = this.x(Math.min(e.end, this.end), n);
			r <= t || (i.fillStyle = o("--cc-avail-bg"), i.fillRect(t, 0, r - t, 64), i.fillStyle = o("--cc-avail"), i.fillRect(t, 50, Math.max(1, r - t), 10));
		}
		let s = 1;
		for (let e of this.segments) s = Math.max(s, e.motion);
		i.fillStyle = o("--cc-motion");
		for (let e of this.segments) {
			if (!e.motion) continue;
			let t = this.x(e.start, n), r = this.x(e.end, n), a = Math.max(2, Math.sqrt(e.motion / s) * 34);
			i.fillRect(t, 50 - a, Math.max(1, r - t - .5), a);
		}
		for (let e of this.reviews) {
			let t = this.x(e.start, n);
			if (t < 0 || t > n) continue;
			let r = e.labels.includes("person");
			i.fillStyle = o(r ? "--cc-person" : "--cc-car"), r ? (i.beginPath(), i.arc(t, 7, 4, 0, Math.PI * 2), i.fill()) : i.fillRect(t - 4, 3, 8, 8);
		}
		i.fillStyle = o("--cc-text-3"), i.strokeStyle = o("--cc-line"), i.font = `12px ${o("--cc-font")}`, i.textBaseline = "top", this.end - this.start;
		let c = n > 700 ? 300 : 900;
		for (let e = Math.ceil(this.start / 300) * 300; e <= this.end; e += 300) {
			let t = Math.round(this.x(e, n)) + .5;
			if (i.beginPath(), i.moveTo(t, 64), i.lineTo(t, 68), i.stroke(), e % c === 0) {
				let r = Qe(e, this.tz), a = r.endsWith(":00") ? r : ":" + r.slice(3), o = i.measureText(a).width;
				i.fillText(a, Math.min(n - o, Math.max(0, t - o / 2)), 67);
			}
		}
		let l = this.dragTs ?? this.cursor;
		if (!this.disabled && l >= this.start && l <= this.end) {
			let e = Math.round(this.x(l, n));
			i.fillStyle = o("--cc-select"), i.fillRect(e - 1, 0, 2, 64), i.beginPath(), i.moveTo(e - 6, 0), i.lineTo(e + 6, 0), i.lineTo(e, 8), i.closePath(), i.fill();
		}
	}
	down(e) {
		this.disabled || (e.preventDefault(), e.stopPropagation(), this.dragging = !0, e.currentTarget.setPointerCapture(e.pointerId), this.dragTs = this.ts(e.clientX), this.emit("scrub", this.dragTs), this.draw());
	}
	move(e) {
		this.dragging && (e.preventDefault(), e.stopPropagation(), this.dragTs = this.ts(e.clientX), this.emit("scrub", this.dragTs), this.draw());
	}
	up() {
		if (!this.dragging) return;
		this.dragging = !1;
		let e = this.dragTs;
		this.dragTs = null, e !== null && this.emit("seek", e);
	}
	emit(e, t) {
		this.dispatchEvent(new CustomEvent(e, {
			detail: Math.round(t),
			bubbles: !0,
			composed: !0
		}));
	}
	key(e) {
		let t = e.key === "ArrowLeft" ? -1 : +(e.key === "ArrowRight");
		t && (e.preventDefault(), e.stopPropagation(), this.emit("seek", this.cursor + t * (e.shiftKey ? 10 : 1)));
	}
	render() {
		let e = this.ranges.some((e) => this.cursor >= e.start && this.cursor < e.end);
		return P`<div class="wrap" role="slider" tabindex=${this.disabled ? -1 : 0}
        aria-label="Časová osa" aria-disabled=${this.disabled ? "true" : "false"}
        aria-valuemin=${this.start} aria-valuemax=${this.end} aria-valuenow=${Math.round(this.cursor)}
        aria-valuetext=${`${Ze(this.cursor, this.tz)}, ${e ? "záznam" : "bez záznamu"}`}
        @pointerdown=${this.down} @pointermove=${this.move} @pointerup=${this.up} @pointercancel=${this.up}
        @keydown=${this.key}>
      <canvas></canvas>
      ${this.detectionOff ? P`<span class="note">Detekce osob a aut je vypnutá</span>` : ""}
    </div>`;
	}
};
z([L({ type: Number })], kt.prototype, "start", void 0), z([L({ type: Number })], kt.prototype, "end", void 0), z([L({ attribute: !1 })], kt.prototype, "segments", void 0), z([L({ attribute: !1 })], kt.prototype, "ranges", void 0), z([L({ attribute: !1 })], kt.prototype, "reviews", void 0), z([L({ type: Number })], kt.prototype, "cursor", void 0), z([L({ type: Boolean })], kt.prototype, "disabled", void 0), z([L({ type: Boolean })], kt.prototype, "detectionOff", void 0), z([L()], kt.prototype, "tz", void 0), z([Ne("canvas")], kt.prototype, "canvas", void 0), kt = z([ke("cc-timeline")], kt);
// node_modules/hls.js/dist/hls.light.mjs
var B = Number.isFinite || function(e) {
	return typeof e == "number" && isFinite(e);
}, At = Number.isSafeInteger || function(e) {
	return typeof e == "number" && Math.abs(e) <= jt;
}, jt = 2 ** 53 - 1 || 0x1fffffffffffff, V = /*#__PURE__*/ function(e) {
	return e.NETWORK_ERROR = "networkError", e.MEDIA_ERROR = "mediaError", e.KEY_SYSTEM_ERROR = "keySystemError", e.MUX_ERROR = "muxError", e.OTHER_ERROR = "otherError", e;
}({}), H = /*#__PURE__*/ function(e) {
	return e.KEY_SYSTEM_NO_KEYS = "keySystemNoKeys", e.KEY_SYSTEM_NO_ACCESS = "keySystemNoAccess", e.KEY_SYSTEM_NO_SESSION = "keySystemNoSession", e.KEY_SYSTEM_NO_CONFIGURED_LICENSE = "keySystemNoConfiguredLicense", e.KEY_SYSTEM_LICENSE_REQUEST_FAILED = "keySystemLicenseRequestFailed", e.KEY_SYSTEM_SERVER_CERTIFICATE_REQUEST_FAILED = "keySystemServerCertificateRequestFailed", e.KEY_SYSTEM_SERVER_CERTIFICATE_UPDATE_FAILED = "keySystemServerCertificateUpdateFailed", e.KEY_SYSTEM_SESSION_UPDATE_FAILED = "keySystemSessionUpdateFailed", e.KEY_SYSTEM_STATUS_OUTPUT_RESTRICTED = "keySystemStatusOutputRestricted", e.KEY_SYSTEM_STATUS_INTERNAL_ERROR = "keySystemStatusInternalError", e.KEY_SYSTEM_DESTROY_MEDIA_KEYS_ERROR = "keySystemDestroyMediaKeysError", e.KEY_SYSTEM_DESTROY_CLOSE_SESSION_ERROR = "keySystemDestroyCloseSessionError", e.KEY_SYSTEM_DESTROY_REMOVE_SESSION_ERROR = "keySystemDestroyRemoveSessionError", e.MANIFEST_LOAD_ERROR = "manifestLoadError", e.MANIFEST_LOAD_TIMEOUT = "manifestLoadTimeOut", e.MANIFEST_PARSING_ERROR = "manifestParsingError", e.MANIFEST_INCOMPATIBLE_CODECS_ERROR = "manifestIncompatibleCodecsError", e.LEVEL_EMPTY_ERROR = "levelEmptyError", e.PLAYLIST_UNCHANGED_ERROR = "playlistUnchangedError", e.LEVEL_LOAD_ERROR = "levelLoadError", e.LEVEL_LOAD_TIMEOUT = "levelLoadTimeOut", e.LEVEL_PARSING_ERROR = "levelParsingError", e.LEVEL_SWITCH_ERROR = "levelSwitchError", e.AUDIO_TRACK_LOAD_ERROR = "audioTrackLoadError", e.AUDIO_TRACK_LOAD_TIMEOUT = "audioTrackLoadTimeOut", e.SUBTITLE_LOAD_ERROR = "subtitleTrackLoadError", e.SUBTITLE_TRACK_LOAD_TIMEOUT = "subtitleTrackLoadTimeOut", e.FRAG_LOAD_ERROR = "fragLoadError", e.FRAG_LOAD_TIMEOUT = "fragLoadTimeOut", e.FRAG_DECRYPT_ERROR = "fragDecryptError", e.FRAG_PARSING_ERROR = "fragParsingError", e.FRAG_GAP = "fragGap", e.REMUX_ALLOC_ERROR = "remuxAllocError", e.KEY_LOAD_ERROR = "keyLoadError", e.KEY_LOAD_TIMEOUT = "keyLoadTimeOut", e.BUFFER_ADD_CODEC_ERROR = "bufferAddCodecError", e.BUFFER_INCOMPATIBLE_CODECS_ERROR = "bufferIncompatibleCodecsError", e.BUFFER_APPEND_ERROR = "bufferAppendError", e.BUFFER_APPENDING_ERROR = "bufferAppendingError", e.BUFFER_APPEND_NO_PROGRESS = "bufferAppendNoProgress", e.BUFFER_STALLED_ERROR = "bufferStalledError", e.BUFFER_FULL_ERROR = "bufferFullError", e.BUFFER_SEEK_OVER_HOLE = "bufferSeekOverHole", e.BUFFER_NUDGE_ON_STALL = "bufferNudgeOnStall", e.ASSET_LIST_LOAD_ERROR = "assetListLoadError", e.ASSET_LIST_LOAD_TIMEOUT = "assetListLoadTimeout", e.ASSET_LIST_PARSING_ERROR = "assetListParsingError", e.INTERSTITIAL_ASSET_ITEM_ERROR = "interstitialAssetItemError", e.INTERNAL_EXCEPTION = "internalException", e.INTERNAL_ABORTED = "aborted", e.ATTACH_MEDIA_ERROR = "attachMediaError", e.MEDIA_SOURCE_REQUIRES_RESET = "mediaSourceRequiresReset", e.UNKNOWN = "unknown", e;
}({}), U = /*#__PURE__*/ function(e) {
	return e.MEDIA_ATTACHING = "hlsMediaAttaching", e.MEDIA_ATTACHED = "hlsMediaAttached", e.MEDIA_DETACHING = "hlsMediaDetaching", e.MEDIA_DETACHED = "hlsMediaDetached", e.MEDIA_ENDED = "hlsMediaEnded", e.STALL_RESOLVED = "hlsStallResolved", e.BUFFER_RESET = "hlsBufferReset", e.BUFFER_CODECS = "hlsBufferCodecs", e.BUFFER_CREATED = "hlsBufferCreated", e.BUFFER_APPENDING = "hlsBufferAppending", e.BUFFER_APPENDED = "hlsBufferAppended", e.BUFFER_EOS = "hlsBufferEos", e.BUFFERED_TO_END = "hlsBufferedToEnd", e.BUFFER_FLUSHING = "hlsBufferFlushing", e.BUFFER_FLUSHED = "hlsBufferFlushed", e.MANIFEST_LOADING = "hlsManifestLoading", e.MANIFEST_LOADED = "hlsManifestLoaded", e.MANIFEST_PARSED = "hlsManifestParsed", e.LEVEL_SWITCHING = "hlsLevelSwitching", e.LEVEL_SWITCHED = "hlsLevelSwitched", e.LEVEL_LOADING = "hlsLevelLoading", e.LEVEL_LOADED = "hlsLevelLoaded", e.LEVEL_UPDATED = "hlsLevelUpdated", e.LEVEL_PTS_UPDATED = "hlsLevelPtsUpdated", e.LEVELS_UPDATED = "hlsLevelsUpdated", e.AUDIO_TRACKS_UPDATED = "hlsAudioTracksUpdated", e.AUDIO_TRACK_SWITCHING = "hlsAudioTrackSwitching", e.AUDIO_TRACK_SWITCHED = "hlsAudioTrackSwitched", e.AUDIO_TRACK_LOADING = "hlsAudioTrackLoading", e.AUDIO_TRACK_LOADED = "hlsAudioTrackLoaded", e.AUDIO_TRACK_UPDATED = "hlsAudioTrackUpdated", e.SUBTITLE_TRACKS_UPDATED = "hlsSubtitleTracksUpdated", e.SUBTITLE_TRACKS_CLEARED = "hlsSubtitleTracksCleared", e.SUBTITLE_TRACK_SWITCH = "hlsSubtitleTrackSwitch", e.SUBTITLE_TRACK_LOADING = "hlsSubtitleTrackLoading", e.SUBTITLE_TRACK_LOADED = "hlsSubtitleTrackLoaded", e.SUBTITLE_TRACK_UPDATED = "hlsSubtitleTrackUpdated", e.SUBTITLE_FRAG_PROCESSED = "hlsSubtitleFragProcessed", e.CUES_PARSED = "hlsCuesParsed", e.NON_NATIVE_TEXT_TRACKS_FOUND = "hlsNonNativeTextTracksFound", e.INIT_PTS_FOUND = "hlsInitPtsFound", e.FRAG_LOADING = "hlsFragLoading", e.FRAG_LOAD_EMERGENCY_ABORTED = "hlsFragLoadEmergencyAborted", e.FRAG_LOADED = "hlsFragLoaded", e.FRAG_DECRYPTED = "hlsFragDecrypted", e.FRAG_PARSING_INIT_SEGMENT = "hlsFragParsingInitSegment", e.FRAG_PARSING_USERDATA = "hlsFragParsingUserdata", e.FRAG_PARSING_METADATA = "hlsFragParsingMetadata", e.FRAG_PARSED = "hlsFragParsed", e.FRAG_BUFFERED = "hlsFragBuffered", e.FRAG_CHANGED = "hlsFragChanged", e.FPS_DROP = "hlsFpsDrop", e.FPS_DROP_LEVEL_CAPPING = "hlsFpsDropLevelCapping", e.MAX_AUTO_LEVEL_UPDATED = "hlsMaxAutoLevelUpdated", e.ERROR = "hlsError", e.DESTROYING = "hlsDestroying", e.KEY_LOADING = "hlsKeyLoading", e.KEY_LOADED = "hlsKeyLoaded", e.LIVE_BACK_BUFFER_REACHED = "hlsLiveBackBufferReached", e.BACK_BUFFER_REACHED = "hlsBackBufferReached", e.STEERING_MANIFEST_LOADED = "hlsSteeringManifestLoaded", e.ASSET_LIST_LOADING = "hlsAssetListLoading", e.ASSET_LIST_LOADED = "hlsAssetListLoaded", e.INTERSTITIALS_UPDATED = "hlsInterstitialsUpdated", e.INTERSTITIALS_BUFFERED_TO_BOUNDARY = "hlsInterstitialsBufferedToBoundary", e.INTERSTITIAL_ASSET_PLAYER_CREATED = "hlsInterstitialAssetPlayerCreated", e.INTERSTITIAL_STARTED = "hlsInterstitialStarted", e.INTERSTITIAL_ASSET_STARTED = "hlsInterstitialAssetStarted", e.INTERSTITIAL_ASSET_ENDED = "hlsInterstitialAssetEnded", e.INTERSTITIAL_ASSET_ERROR = "hlsInterstitialAssetError", e.INTERSTITIAL_ENDED = "hlsInterstitialEnded", e.INTERSTITIALS_PRIMARY_RESUMED = "hlsInterstitialsPrimaryResumed", e.PLAYOUT_LIMIT_REACHED = "hlsPlayoutLimitReached", e.EVENT_CUE_ENTER = "hlsEventCueEnter", e;
}({});
function Mt(e) {
	return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Nt = { exports: {} }, Pt;
function Ft() {
	return Pt || (Pt = 1, (function(e, t) {
		(function(t) {
			var n = /^(?=((?:[a-zA-Z0-9+\-.]+:)?))\1(?=((?:\/\/[^\/?#]*)?))\2(?=((?:(?:[^?#\/]*\/)*[^;?#\/]*)?))\3((?:;[^?#]*)?)(\?[^#]*)?(#[^]*)?$/, r = /^(?=([^\/?#]*))\1([^]*)$/, i = /(?:\/|^)\.(?=\/)/g, a = /(?:\/|^)\.\.\/(?!\.\.\/)[^\/]*(?=\/)/g, o = {
				buildAbsoluteURL: function(e, t, n) {
					if (n ||= {}, e = e.trim(), t = t.trim(), !t) {
						if (!n.alwaysNormalize) return e;
						var i = o.parseURL(e);
						if (!i) throw Error("Error trying to parse base URL.");
						return i.path = o.normalizePath(i.path), o.buildURLFromParts(i);
					}
					var a = o.parseURL(t);
					if (!a) throw Error("Error trying to parse relative URL.");
					if (a.scheme) return n.alwaysNormalize ? (a.path = o.normalizePath(a.path), o.buildURLFromParts(a)) : t;
					var s = o.parseURL(e);
					if (!s) throw Error("Error trying to parse base URL.");
					if (!s.netLoc && s.path && s.path[0] !== "/") {
						var c = r.exec(s.path);
						s.netLoc = c[1], s.path = c[2];
					}
					s.netLoc && !s.path && (s.path = "/");
					var l = {
						scheme: s.scheme,
						netLoc: a.netLoc,
						path: null,
						params: a.params,
						query: a.query,
						fragment: a.fragment
					};
					if (!a.netLoc && (l.netLoc = s.netLoc, a.path[0] !== "/")) {
						if (!a.path) l.path = s.path, a.params || (l.params = s.params, a.query || (l.query = s.query));
						else {
							var u = s.path, d = u.substring(0, u.lastIndexOf("/") + 1) + a.path;
							l.path = o.normalizePath(d);
						}
					}
					return l.path === null && (l.path = n.alwaysNormalize ? o.normalizePath(a.path) : a.path), o.buildURLFromParts(l);
				},
				parseURL: function(e) {
					var t = n.exec(e);
					return t ? {
						scheme: t[1] || "",
						netLoc: t[2] || "",
						path: t[3] || "",
						params: t[4] || "",
						query: t[5] || "",
						fragment: t[6] || ""
					} : null;
				},
				normalizePath: function(e) {
					for (e = e.split("").reverse().join("").replace(i, ""); e.length !== (e = e.replace(a, "")).length;);
					return e.split("").reverse().join("");
				},
				buildURLFromParts: function(e) {
					return e.scheme + e.netLoc + e.path + e.params + e.query + e.fragment;
				}
			};
			e.exports = o;
		})();
	})(Nt)), Nt.exports;
}
var It = Ft(), Lt = class {
	constructor() {
		this.aborted = !1, this.loaded = 0, this.retry = 0, this.total = 0, this.chunkCount = 0, this.bwEstimate = 0, this.loading = {
			start: 0,
			first: 0,
			end: 0
		}, this.parsing = {
			start: 0,
			end: 0
		}, this.buffering = {
			start: 0,
			first: 0,
			end: 0
		};
	}
}, W = /*#__PURE__*/ function(e) {
	return e.MANIFEST = "manifest", e.LEVEL = "level", e.AUDIO_TRACK = "audioTrack", e.SUBTITLE_TRACK = "subtitleTrack", e.MEDIA_FRAGMENT = "media-fragment", e.KEY = "key", e.STEERING_MANIFEST = "steering-manifest", e.SERVER_CERTIFICATE = "server-certificate", e.INTERSTITIAL_ASSET_LIST = "interstitial-asset-list", e;
}({}), G = /*#__PURE__*/ function(e) {
	return e.MAIN = "main", e.AUDIO = "audio", e.SUBTITLE = "subtitle", e;
}({}), K = {
	AUDIO: "audio",
	VIDEO: "video",
	AUDIOVIDEO: "audiovideo"
}, Rt = class {
	constructor(e) {
		this._byteRange = null, this._url = null, this._stats = null, this._streams = null, this.base = void 0, this.relurl = void 0, typeof e == "string" && (e = { url: e }), this.base = e, Gt(this, "stats");
	}
	setByteRange(e, t) {
		let n = e.split("@", 2), r;
		r = n.length === 1 ? t?.byteRangeEndOffset || 0 : parseInt(n[1]), this._byteRange = [r, parseInt(n[0]) + r];
	}
	get baseurl() {
		return this.base.url;
	}
	get byteRange() {
		return this._byteRange === null ? [] : this._byteRange;
	}
	get byteRangeStartOffset() {
		return this.byteRange[0];
	}
	get byteRangeEndOffset() {
		return this.byteRange[1];
	}
	get elementaryStreams() {
		return this._streams === null && (this._streams = {
			[K.AUDIO]: null,
			[K.VIDEO]: null,
			[K.AUDIOVIDEO]: null
		}), this._streams;
	}
	set elementaryStreams(e) {
		this._streams = e;
	}
	get hasStats() {
		return this._stats !== null;
	}
	get hasStreams() {
		return this._streams !== null;
	}
	get stats() {
		return this._stats === null && (this._stats = new Lt()), this._stats;
	}
	set stats(e) {
		this._stats = e;
	}
	get url() {
		return !this._url && this.relurl && (this._url = It.buildAbsoluteURL(this.baseurl, this.relurl, { alwaysNormalize: !0 })), this._url || "";
	}
	set url(e) {
		this._url = e;
	}
	clearElementaryStreamInfo() {
		let { elementaryStreams: e } = this;
		e[K.AUDIO] = null, e[K.VIDEO] = null, e[K.AUDIOVIDEO] = null, this.url = null;
	}
};
function zt(e) {
	return e.sn !== "initSegment";
}
function Bt(e, t) {
	return e.sn === t?.sn && e.level === t.level;
}
function Vt(e, t) {
	return e.sn === t?.sn && e.level === t.level && e.cc === t.cc;
}
var Ht = class extends Rt {
	constructor(e, t) {
		super(t), this._decryptdata = null, this._programDateTime = null, this._ref = null, this._bitrate = void 0, this.rawProgramDateTime = null, this.tagList = [], this.duration = 0, this.sn = 0, this.levelkeys = void 0, this.type = void 0, this.loader = null, this.keyLoader = null, this.level = -1, this.cc = 0, this.startPTS = void 0, this.endPTS = void 0, this.startDTS = void 0, this.endDTS = void 0, this.start = 0, this.playlistOffset = 0, this.deltaPTS = void 0, this.maxStartPTS = void 0, this.minEndPTS = void 0, this.data = void 0, this.bitrateTest = !1, this.title = null, this.initSegment = null, this.endList = void 0, this.gap = void 0, this.urlId = 0, this.type = e;
	}
	get byteLength() {
		if (this.hasStats) {
			let e = this.stats.total;
			if (e) return e;
		}
		if (this.byteRange.length) {
			let e = this.byteRange[0], t = this.byteRange[1];
			if (B(e) && B(t)) return t - e;
		}
		return null;
	}
	get bitrate() {
		return this.byteLength ? this.byteLength * 8 / this.duration : this._bitrate ? this._bitrate : null;
	}
	set bitrate(e) {
		this._bitrate = e;
	}
	get decryptdata() {
		var e;
		let { levelkeys: t } = this;
		if (!t || t.NONE) return null;
		if (t.identity) this._decryptdata ||= t.identity.getDecryptData(this.sn);
		else if (!((e = this._decryptdata) != null && e.keyId)) {
			let e = Object.keys(t);
			if (e.length === 1) {
				let n = this._decryptdata = t[e[0]] || null;
				n && (this._decryptdata = n.getDecryptData(this.sn, t));
			}
		}
		return this._decryptdata;
	}
	get end() {
		return this.start + this.duration;
	}
	get endProgramDateTime() {
		if (this.programDateTime === null) return null;
		let e = B(this.duration) ? this.duration : 0;
		return this.programDateTime + e * 1e3;
	}
	get encrypted() {
		var e;
		if ((e = this._decryptdata) != null && e.encrypted) return !0;
		if (this.levelkeys) {
			var t;
			let e = Object.keys(this.levelkeys), n = e.length;
			if (n > 1 || n === 1 && (t = this.levelkeys[e[0]]) != null && t.encrypted) return !0;
		}
		return !1;
	}
	get programDateTime() {
		return this._programDateTime === null && this.rawProgramDateTime && (this.programDateTime = Date.parse(this.rawProgramDateTime)), this._programDateTime;
	}
	set programDateTime(e) {
		this._programDateTime = B(e) ? e : this.rawProgramDateTime = null;
	}
	get ref() {
		return zt(this) ? (this._ref ||= {
			base: this.base,
			start: this.start,
			duration: this.duration,
			sn: this.sn,
			programDateTime: this.programDateTime
		}, this._ref) : null;
	}
	addStart(e) {
		this.setStart(this.start + e);
	}
	setStart(e) {
		this.start = e, this._ref && (this._ref.start = e);
	}
	setDuration(e) {
		this.duration = e, this._ref && (this._ref.duration = e);
	}
	setKeyFormat(e) {
		let t = this.levelkeys;
		if (t) {
			var n;
			let r = t[e];
			r && !((n = this._decryptdata) != null && n.keyId) && (this._decryptdata = r.getDecryptData(this.sn, t));
		}
	}
	abortRequests() {
		var e, t;
		(e = this.loader) == null || e.abort(), (t = this.keyLoader) == null || t.abort();
	}
	setElementaryStreamInfo(e, t, n, r, i, a = !1) {
		let { elementaryStreams: o } = this, s = o[e];
		s ? (s.startPTS = Math.min(s.startPTS, t), s.endPTS = Math.max(s.endPTS, n), s.startDTS = Math.min(s.startDTS, r), s.endDTS = Math.max(s.endDTS, i)) : o[e] = {
			startPTS: t,
			endPTS: n,
			startDTS: r,
			endDTS: i,
			partial: a
		};
	}
}, Ut = class extends Rt {
	constructor(e, t, n, r, i) {
		super(n), this.fragOffset = 0, this.duration = 0, this.independent = !1, this.relurl = void 0, this.fragment = void 0, this.index = void 0, this.gap = !1, this.duration = e.decimalFloatingPoint("DURATION"), this.gap = e.bool("GAP"), this.independent = e.bool("INDEPENDENT"), this.relurl = e.enumeratedString("URI"), this.fragment = t, this.index = r;
		let a = e.enumeratedString("BYTERANGE");
		a && this.setByteRange(a, i), i && (this.fragOffset = i.fragOffset + i.duration);
	}
	get start() {
		return this.fragment.start + this.fragOffset;
	}
	get end() {
		return this.start + this.duration;
	}
	get loaded() {
		let { elementaryStreams: e } = this;
		return !!(e.audio || e.video || e.audiovideo || this.fragment.type === G.SUBTITLE && this.stats.loading.end > 0);
	}
};
function Wt(e, t) {
	let n = Object.getPrototypeOf(e);
	if (n) return Object.getOwnPropertyDescriptor(n, t) || Wt(n, t);
}
function Gt(e, t) {
	let n = Wt(e, t);
	n && (n.enumerable = !0, Object.defineProperty(e, t, n));
}
function Kt(e, t, n) {
	return (t = Zt(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function qt() {
	return qt = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, qt.apply(null, arguments);
}
function Jt(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Yt(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Jt(Object(n), !0).forEach(function(t) {
			Kt(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Jt(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Xt(e, t) {
	if (typeof e != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t);
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Zt(e) {
	var t = Xt(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Qt(e) {
	switch (e.details) {
		case H.FRAG_LOAD_TIMEOUT:
		case H.KEY_LOAD_TIMEOUT:
		case H.LEVEL_LOAD_TIMEOUT:
		case H.MANIFEST_LOAD_TIMEOUT:
		case H.AUDIO_TRACK_LOAD_TIMEOUT:
		case H.SUBTITLE_TRACK_LOAD_TIMEOUT:
		case H.ASSET_LIST_LOAD_TIMEOUT: return !0;
	}
	return !1;
}
function $t(e) {
	return e.details.startsWith("key");
}
function en(e) {
	return $t(e) && !!e.frag && !e.frag.decryptdata;
}
function tn(e, t) {
	let n = Qt(t);
	return e.default[`${n ? "timeout" : "error"}Retry`];
}
function nn(e, t) {
	let n = e.backoff === "linear" ? 1 : 2 ** t;
	return Math.min(n * e.retryDelayMs, e.maxRetryDelayMs);
}
function rn(e) {
	return Yt(Yt({}, e), {
		errorRetry: null,
		timeoutRetry: null
	});
}
function an(e, t, n, r) {
	if (!e) return !1;
	let i = r?.code, a = t < e.maxNumRetry && (on(i) || !!n);
	return e.shouldRetry ? e.shouldRetry(e, t, n, r, a) : a;
}
function on(e) {
	return sn(e) || !!e && (e < 400 || e > 499);
}
function sn(e) {
	return e === 0 && navigator.onLine === !1;
}
function cn(e, t) {
	return t > 0 && e.loadError > 0 && e.loadErrorTime !== 0 && self.performance.now() - e.loadErrorTime > t;
}
var ln = class {
	constructor(e, t = 0, n = 0) {
		this.halfLife = void 0, this.alpha_ = void 0, this.estimate_ = void 0, this.totalWeight_ = void 0, this.halfLife = e, this.alpha_ = e ? Math.exp(Math.log(.5) / e) : 0, this.estimate_ = t, this.totalWeight_ = n;
	}
	sample(e, t) {
		let n = this.alpha_ ** +e;
		this.estimate_ = t * (1 - n) + n * this.estimate_, this.totalWeight_ += e;
	}
	getTotalWeight() {
		return this.totalWeight_;
	}
	getEstimate() {
		if (this.alpha_) {
			let e = 1 - this.alpha_ ** +this.totalWeight_;
			if (e) return this.estimate_ / e;
		}
		return this.estimate_;
	}
}, un = class {
	constructor(e, t, n, r = 100) {
		this.defaultEstimate_ = void 0, this.minWeight_ = void 0, this.minDelayMs_ = void 0, this.slow_ = void 0, this.fast_ = void 0, this.defaultTTFB_ = void 0, this.ttfb_ = void 0, this.defaultEstimate_ = n, this.minWeight_ = .001, this.minDelayMs_ = 50, this.slow_ = new ln(e), this.fast_ = new ln(t), this.defaultTTFB_ = r, this.ttfb_ = new ln(e);
	}
	update(e, t) {
		let { slow_: n, fast_: r, ttfb_: i } = this;
		n.halfLife !== e && (this.slow_ = new ln(e, n.getEstimate(), n.getTotalWeight())), r.halfLife !== t && (this.fast_ = new ln(t, r.getEstimate(), r.getTotalWeight())), i.halfLife !== e && (this.ttfb_ = new ln(e, i.getEstimate(), i.getTotalWeight()));
	}
	sample(e, t) {
		if (t <= 0) return;
		let n = Math.min(this.minDelayMs_, t / 1e5), r = 8 * t, i = Math.max(e, n) / 1e3, a = r / i;
		this.fast_.sample(i, a), this.slow_.sample(i, a);
	}
	sampleTTFB(e) {
		let t = e / 1e3, n = Math.sqrt(2) * Math.exp(-(t ** 2) / 2);
		this.ttfb_.sample(n, Math.max(e, 5));
	}
	canEstimate() {
		return this.fast_.getTotalWeight() >= this.minWeight_;
	}
	getEstimate() {
		return this.canEstimate() ? Math.min(this.fast_.getEstimate(), this.slow_.getEstimate()) : this.defaultEstimate_;
	}
	getEstimateTTFB() {
		return this.ttfb_.getTotalWeight() >= this.minWeight_ ? this.ttfb_.getEstimate() : this.defaultTTFB_;
	}
	get defaultEstimate() {
		return this.defaultEstimate_;
	}
	destroy() {}
}, dn = class {
	constructor(e, t) {
		this.trace = void 0, this.debug = void 0, this.log = void 0, this.warn = void 0, this.info = void 0, this.error = void 0;
		let n = `[${e}]:`;
		this.trace = fn, this.debug = t.debug.bind(null, n), this.log = t.log.bind(null, n), this.warn = t.warn.bind(null, n), this.info = t.info.bind(null, n), this.error = t.error.bind(null, n);
	}
}, fn = function() {}, pn = {
	trace: fn,
	debug: fn,
	log: fn,
	warn: fn,
	info: fn,
	error: fn
};
function mn() {
	return qt({}, pn);
}
function hn(e, t) {
	let n = self.console[e];
	return n ? n.bind(self.console, `${t ? "[" + t + "] " : ""}[${e}] >`) : fn;
}
function gn(e, t, n) {
	return t[e] ? t[e].bind(t) : hn(e, n);
}
var _n = mn();
function vn(e, t, n) {
	let r = mn();
	if (typeof console == "object" && e === !0 || typeof e == "object") {
		let i = [
			"debug",
			"log",
			"info",
			"warn",
			"error"
		];
		i.forEach((t) => {
			r[t] = gn(t, e, n);
		});
		try {
			r.log(`Debug logs enabled for "${t}" in hls.js version 1.7.5`);
		} catch {
			return mn();
		}
		i.forEach((t) => {
			_n[t] = gn(t, e);
		});
	} else qt(_n, r);
	return r;
}
var q = _n, yn, bn;
function xn() {
	return bn ? yn : (bn = 1, yn = {});
}
var Sn = xn(), Cn = /*@__PURE__*/ Mt(Sn);
function wn(e = !0) {
	if (typeof self < "u") return (e || !self.MediaSource) && self.ManagedMediaSource || self.MediaSource || self.WebKitMediaSource;
}
function Tn(e) {
	return typeof self < "u" && e === self.ManagedMediaSource;
}
function En(e, t) {
	let n = Object.keys(e), r = Object.keys(t), i = n.length, a = r.length;
	return !i || !a || i === a && !n.some((e) => r.indexOf(e) === -1);
}
function Dn(e) {
	return e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer;
}
var On = "utf-16", kn = "utf-16be", An = "utf-16le", jn = "utf-8";
function Mn(e, t = {}) {
	let n;
	n = Dn(e) ? new DataView(e) : new DataView(e.buffer, e.byteOffset, e.byteLength);
	let r = 0, { encoding: i } = t;
	if (!i) {
		let e = n.getUint8(0), t = n.getUint8(1);
		e == 239 && t == 187 && n.getUint8(2) == 191 ? (i = jn, r = 3) : e == 254 && t == 255 ? (i = kn, r = 2) : e == 255 && t == 254 ? (i = An, r = 2) : i = jn;
	}
	if (typeof TextDecoder < "u") return new TextDecoder(i).decode(n);
	let { byteLength: a } = n, o = i !== kn, s = "", c;
	for (; r < a;) {
		switch (i) {
			case jn:
				if (c = n.getUint8(r), c < 128) r++;
				else if (c >= 194 && c <= 223) {
					if (r + 1 < a) {
						let e = n.getUint8(r + 1);
						e >= 128 && e <= 191 ? (c = (c & 31) << 6 | e & 63, r += 2) : r++;
					} else r++;
				} else if (c >= 224 && c <= 239) {
					if (r + 2 <= a - 1) {
						let e = n.getUint8(r + 1), t = n.getUint8(r + 2);
						e >= 128 && e <= 191 && t >= 128 && t <= 191 ? (c = (c & 15) << 12 | (e & 63) << 6 | t & 63, r += 3) : r++;
					} else r++;
				} else if (c >= 240 && c <= 244) {
					if (r + 3 <= a - 1) {
						let e = n.getUint8(r + 1), t = n.getUint8(r + 2), i = n.getUint8(r + 3);
						e >= 128 && e <= 191 && t >= 128 && t <= 191 && i >= 128 && i <= 191 ? (c = (c & 7) << 18 | (e & 63) << 12 | (t & 63) << 6 | i & 63, r += 4) : r++;
					} else r++;
				} else r++;
				break;
			case kn:
			case On:
			case An: c = n.getUint16(r, o), r += 2;
		}
		s += String.fromCodePoint(c);
	}
	return s;
}
function Nn() {
	try {
		return crypto.randomUUID();
	} catch {
		try {
			let e = URL.createObjectURL(new Blob()), t = e.toString();
			return URL.revokeObjectURL(e), t.slice(t.lastIndexOf("/") + 1);
		} catch {
			let e = (/* @__PURE__ */ new Date()).getTime();
			return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (t) => {
				let n = (e + Math.random() * 16) % 16 | 0;
				return e = Math.floor(e / 16), (t == "x" ? n : n & 3 | 8).toString(16);
			});
		}
	}
}
function Pn(e, t) {
	return t + 10 <= e.length && e[t] === 73 && e[t + 1] === 68 && e[t + 2] === 51 && e[t + 3] < 255 && e[t + 4] < 255 && e[t + 6] < 128 && e[t + 7] < 128 && e[t + 8] < 128 && e[t + 9] < 128;
}
function Fn(e, t) {
	let n = 0;
	return n = (e[t] & 127) << 21, n |= (e[t + 1] & 127) << 14, n |= (e[t + 2] & 127) << 7, n |= e[t + 3] & 127;
}
function In(e, t) {
	return Pn(e, t) && Fn(e, t + 6) + 10 <= e.length - t;
}
function Ln(e, t) {
	return t + 10 <= e.length && e[t] === 51 && e[t + 1] === 68 && e[t + 2] === 73 && e[t + 3] < 255 && e[t + 4] < 255 && e[t + 6] < 128 && e[t + 7] < 128 && e[t + 8] < 128 && e[t + 9] < 128;
}
function Rn(e, t) {
	let n = t, r = 0;
	for (; Pn(e, t);) {
		r += 10;
		let n = Fn(e, t + 6);
		r += n, Ln(e, t + 10) && (r += 10), t += r;
	}
	if (r > 0) return e.subarray(n, n + r);
}
function zn(e) {
	return Dn(e) ? e : e.byteOffset == 0 && e.byteLength == e.buffer.byteLength ? e.buffer : new Uint8Array(e).buffer;
}
function Bn(e, t = 0, n = 1e400) {
	return Vn(e, t, n, Uint8Array);
}
function Vn(e, t, n, r) {
	let i = Hn(e), a = 1;
	"BYTES_PER_ELEMENT" in r && (a = r.BYTES_PER_ELEMENT);
	let o = Un(e) ? e.byteOffset : 0, s = (o + e.byteLength) / a, c = (o + t) / a, l = Math.floor(Math.max(0, Math.min(c, s)));
	return new r(i, l, Math.floor(Math.min(l + Math.max(n, 0), s)) - l);
}
function Hn(e) {
	return Dn(e) ? e : e.buffer;
}
function Un(e) {
	return e && Dn(e.buffer) && e.byteLength !== void 0 && e.byteOffset !== void 0;
}
function Wn(e, t = !1) {
	let n = t ? e.indexOf(0) : e.length, r = Mn(new DataView(e.buffer, e.byteOffset, n), { encoding: jn });
	return t ? r : r.replace(/\0/g, "");
}
function Gn(e) {
	let t = {
		key: e.type,
		description: "",
		data: "",
		mimeType: null,
		pictureType: null
	};
	if (e.size < 2) return;
	if (e.data[0] !== 3) {
		console.log("Ignore frame with unrecognized character encoding");
		return;
	}
	let n = e.data.subarray(1).indexOf(0);
	if (n === -1) return;
	let r = Wn(Bn(e.data, 1, n)), i = e.data[2 + n], a = e.data.subarray(3 + n).indexOf(0);
	if (a === -1) return;
	let o = Wn(Bn(e.data, 3 + n, a)), s;
	return s = r === "-->" ? Wn(Bn(e.data, 4 + n + a)) : zn(e.data.subarray(4 + n + a)), t.mimeType = r, t.pictureType = i, t.description = o, t.data = s, t;
}
function Kn(e) {
	if (e.size < 2) return;
	let t = Wn(e.data, !0), n = new Uint8Array(e.data.subarray(t.length + 1));
	return {
		key: e.type,
		info: t,
		data: n.buffer
	};
}
function qn(e) {
	if (e.size < 2) return;
	if (e.type === "TXXX") {
		let t = 1, { data: n } = e, r = Wn(n.subarray(t), !0);
		t += r.length + 1;
		let i = Wn(n.subarray(t));
		return {
			key: e.type,
			info: r,
			data: i
		};
	}
	let t = Wn(e.data.subarray(1));
	return {
		key: e.type,
		info: "",
		data: t
	};
}
function Jn(e) {
	if (e.type === "WXXX") {
		if (e.size < 2) return;
		let t = 1, n = Wn(e.data.subarray(t), !0);
		t += n.length + 1;
		let r = Wn(e.data.subarray(t));
		return {
			key: e.type,
			info: n,
			data: r
		};
	}
	let t = Wn(e.data);
	return {
		key: e.type,
		info: "",
		data: t
	};
}
function Yn(e) {
	return e.type === "PRIV" ? Kn(e) : e.type[0] === "W" ? Jn(e) : e.type === "APIC" ? Gn(e) : qn(e);
}
function Xn(e) {
	let t = String.fromCharCode(e[0], e[1], e[2], e[3]), n = Fn(e, 4);
	return {
		type: t,
		size: n,
		data: e.subarray(10, 10 + n)
	};
}
var Zn = 10, Qn = 10;
function $n(e) {
	let t = 0, n = [];
	for (; Pn(e, t);) {
		let r = Fn(e, t + 6);
		e[t + 5] >> 6 & 1 && (t += Zn), t += Zn;
		let i = t + r;
		for (; t + Qn < i;) {
			let r = Xn(e.subarray(t)), i = Yn(r);
			i && n.push(i), t += r.size + Zn;
		}
		Ln(e, t) && (t += Zn);
	}
	return n;
}
function er(e) {
	return e && e.key === "PRIV" && e.info === "com.apple.streaming.transportStreamTimestamp";
}
function tr(e) {
	if (e.data.byteLength === 8) {
		let t = new Uint8Array(e.data), n = t[3] & 1, r = (t[4] << 23) + (t[5] << 15) + (t[6] << 7) + t[7];
		return r /= 45, n && (r += 47721858.84), Math.round(r);
	}
}
function nr(e) {
	let t = $n(e);
	for (let e of t) if (er(e)) return tr(e);
}
function rr(e) {
	let t = "";
	for (let n = 0; n < e.length; n++) {
		let r = e[n].toString(16);
		r.length < 2 && (r = "0" + r), t += r;
	}
	return t;
}
function ir(e) {
	return Uint8Array.from(e.replace(/^0x/, "").replace(/([\da-fA-F]{2}) ?/g, "0x$1 ").replace(/ +$/, "").split(" ")).buffer;
}
function ar(e) {
	return String.fromCharCode.apply(null, e);
}
var or = 2 ** 32 - 1, J = {
	avc1: 0x61766331,
	avcC: 0x61766343,
	hvc1: 0x68766331,
	hvcC: 0x68766343,
	btrt: 0x62747274,
	dinf: 0x64696e66,
	dref: 0x64726566,
	esds: 0x65736473,
	free: 0x66726565,
	ftyp: 0x66747970,
	hdlr: 0x68646c72,
	mdat: 0x6d646174,
	mdhd: 0x6d646864,
	mdia: 0x6d646961,
	mfhd: 0x6d666864,
	minf: 0x6d696e66,
	moof: 0x6d6f6f66,
	moov: 0x6d6f6f76,
	mp4a: 0x6d703461,
	".mp3": 778924083,
	dac3: 0x64616333,
	"ac-3": 0x61632d33,
	mvex: 0x6d766578,
	mvhd: 0x6d766864,
	pasp: 0x70617370,
	sdtp: 0x73647470,
	stbl: 0x7374626c,
	stco: 0x7374636f,
	stsc: 0x73747363,
	stsd: 0x73747364,
	stsz: 0x7374737a,
	stts: 0x73747473,
	tfdt: 0x74666474,
	tfhd: 0x74666864,
	traf: 0x74726166,
	trak: 0x7472616b,
	trun: 0x7472756e,
	trex: 0x74726578,
	tkhd: 0x746b6864,
	vmhd: 0x766d6864,
	smhd: 0x736d6864
}, sr = {
	video: 1,
	audio: 2,
	id3: 3,
	text: 4
};
function cr(e, t) {
	let n = e[t] << 8 | e[t + 1];
	return n < 0 ? 65536 + n : n;
}
function Y(e, t) {
	let n = e[t] << 24 | e[t + 1] << 16 | e[t + 2] << 8 | e[t + 3];
	return n < 0 ? 4294967296 + n : n;
}
function lr(e, t) {
	let n = Y(e, t);
	return n *= 2 ** 32, n += Y(e, t + 4);
}
function ur(e, t) {
	let n = "";
	for (let r = t; r < e.length; r++) if (n += String.fromCharCode(e[r]), e[r] === 0) return n;
	return null;
}
function dr(e, t) {
	return e[t] << 24 | e[t + 1] << 16 | e[t + 2] << 8 | e[t + 3];
}
function fr(e, t, n) {
	e[t] = n >> 24, e[t + 1] = n >> 16 & 255, e[t + 2] = n >> 8 & 255, e[t + 3] = n & 255;
}
function pr(e, t) {
	let n = e.byteLength;
	for (let r = 0; r < n;) {
		let i = Y(e, r);
		if (i > 8 && Y(e, r + 4) === J[t]) return !0;
		r = i > 1 ? r + i : n;
	}
	return !1;
}
function X(e, t) {
	let n = [];
	return t.length && mr(e, t, 0, 0, e.byteLength, n), n;
}
function mr(e, t, n, r, i, a) {
	let o = t[n];
	if (o?.length !== 4) return;
	let s = o.charCodeAt(0), c = o.charCodeAt(1), l = o.charCodeAt(2), u = o.charCodeAt(3), d = t.length - 1;
	for (let o = r; o < i;) {
		let r = o + 8 <= i, f = o + 4 <= i ? e[o] * 16777216 + (e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) : Y(e, o), p = f > 1 ? o + f : i;
		if (r && e[o + 4] === s && e[o + 5] === c && e[o + 6] === l && e[o + 7] === u) {
			let r = Math.min(p, i);
			n === d ? a.push(e.subarray(o + 8, r)) : mr(e, t, n + 1, o + 8, r, a);
		}
		o = p;
	}
}
function hr(e) {
	let t = [], n = e[0], r = 8, i = Y(e, r);
	r += 4;
	let a = 0, o = 0;
	n === 0 ? (a = Y(e, r), o = Y(e, r + 4), r += 8) : (a = lr(e, r), o = lr(e, r + 8), r += 16), r += 2;
	let s = e.length + o, c = cr(e, r);
	r += 2;
	for (let n = 0; n < c; n++) {
		let n = r, a = Y(e, n);
		n += 4;
		let o = a & 0x7fffffff;
		if ((a & 0x80000000) >>> 31 == 1) return q.warn("SIDX has hierarchical references (not supported)"), null;
		let c = Y(e, n);
		n += 4, t.push({
			referenceSize: o,
			subsegmentDuration: c,
			info: {
				duration: c / i,
				start: s,
				end: s + o - 1
			}
		}), s += o, n += 4, r = n;
	}
	return {
		earliestPresentationTime: a,
		timescale: i,
		version: n,
		referencesCount: c,
		references: t
	};
}
function gr(e) {
	let t = [], n = X(e, ["moov", "trak"]);
	for (let e = 0; e < n.length; e++) {
		let r = n[e], i = X(r, ["tkhd"])[0];
		if (i) {
			let e = i[0], n = Y(i, e === 0 ? 12 : 20), a = X(r, ["mdia", "mdhd"])[0];
			if (a) {
				e = a[0];
				let i = Y(a, e === 0 ? 12 : 20), o = X(r, ["mdia", "hdlr"])[0];
				if (o) {
					let e = ar(o.subarray(8, 12)), a = {
						soun: K.AUDIO,
						vide: K.VIDEO
					}[e], s = _r(X(r, [
						"mdia",
						"minf",
						"stbl",
						"stsd"
					])[0]);
					a ? (t[n] = {
						timescale: i,
						type: a,
						stsd: s
					}, t[a] = Yt({
						timescale: i,
						id: n
					}, s)) : t[n] = {
						timescale: i,
						type: e,
						stsd: s
					};
				}
			}
		}
	}
	return X(e, [
		"moov",
		"mvex",
		"trex"
	]).forEach((e) => {
		let n = Y(e, 4), r = t[n];
		r && (r.default = {
			duration: Y(e, 12),
			sampleSize: Y(e, 16),
			flags: Y(e, 20)
		});
	}), t;
}
function _r(e) {
	let t = e.subarray(8), n = t.subarray(86), r = ar(t.subarray(4, 8)), i = r, a, o = r === "enca" || r === "encv";
	o && X(X(t, [r])[0].subarray(r === "enca" ? 28 : 78), ["sinf"]).forEach((e) => {
		let t = X(e, ["schm"])[0];
		if (t) {
			let n = ar(t.subarray(4, 8));
			if (n === "cbcs" || n === "cenc") {
				let t = X(e, ["frma"])[0];
				t && (i = ar(t));
			}
		}
	});
	let s = i;
	switch (i) {
		case "avc1":
		case "avc2":
		case "avc3":
		case "avc4": {
			let e = X(n, ["avcC"])[0];
			e && e.length > 3 && (i += "." + xr(e[1]) + xr(e[2]) + xr(e[3]), a = vr(s === "avc1" ? "dva1" : "dvav", n));
			break;
		}
		case "mp4a": {
			let e = X(X(t, [r])[0].subarray(28), ["esds"])[0];
			if (e && e.length > 7) {
				let t = 4;
				if (e[t++] !== 3) break;
				t = br(e, t), t += 2;
				let n = e[t++];
				if (n & 128 && (t += 2), n & 64 && (t += e[t++]), e[t++] !== 4) break;
				t = br(e, t);
				let r = e[t++];
				if (r === 64) i += "." + xr(r);
				else break;
				if (t += 12, e[t++] !== 5) break;
				t = br(e, t);
				let a = e[t++], o = (a & 248) >> 3;
				o === 31 && (o += 1 + ((a & 7) << 3) + ((e[t] & 224) >> 5)), i += "." + o;
			}
			break;
		}
		case "hvc1":
		case "hev1": {
			let e = X(n, ["hvcC"])[0];
			if (e && e.length > 12) {
				let t = e[1], n = [
					"",
					"A",
					"B",
					"C"
				][t >> 6], r = t & 31, a = Y(e, 2), o = (t & 32) >> 5 ? "H" : "L", s = e[12], c = e.subarray(6, 12);
				i += "." + n + r, i += "." + yr(a).toString(16).toUpperCase(), i += "." + o + s;
				let l = "";
				for (let e = c.length; e--;) {
					let t = c[e];
					(t || l) && (l = "." + t.toString(16).toUpperCase() + l);
				}
				i += l;
			}
			a = vr(s == "hev1" ? "dvhe" : "dvh1", n);
			break;
		}
		case "dvh1":
		case "dvhe":
		case "dvav":
		case "dva1":
		case "dav1":
			i = vr(i, n) || i;
			break;
		case "vp09": {
			let e = X(n, ["vpcC"])[0];
			if (e && e.length > 6) {
				let t = e[4], n = e[5], r = e[6] >> 4 & 15;
				i += "." + Sr(t) + "." + Sr(n) + "." + Sr(r);
			}
			break;
		}
		case "av01": {
			let e = X(n, ["av1C"])[0];
			if (e && e.length > 2) {
				let t = e[1] >>> 5, r = e[1] & 31, o = e[2] >>> 7 ? "H" : "M", s = (e[2] & 64) >> 6, c = (e[2] & 32) >> 5, l = t === 2 && s ? c ? 12 : 10 : s ? 10 : 8, u = (e[2] & 16) >> 4, d = (e[2] & 8) >> 3, f = (e[2] & 4) >> 2, p = e[2] & 3;
				i += "." + t + "." + Sr(r) + o + "." + Sr(l) + "." + u + "." + d + f + p + "." + Sr(1) + "." + Sr(1) + "." + Sr(1) + ".0", a = vr("dav1", n);
			}
			break;
		}
	}
	return {
		codec: i,
		encrypted: o,
		supplemental: a
	};
}
function vr(e, t) {
	let n = X(t, ["dvvC"]), r = n.length ? n[0] : X(t, ["dvcC"])[0];
	if (r) {
		let t = r[2] >> 1 & 127, n = r[2] << 5 & 32 | r[3] >> 3 & 31;
		return e + "." + Sr(t) + "." + Sr(n);
	}
}
function yr(e) {
	let t = 0;
	for (let n = 0; n < 32; n++) t |= (e >> n & 1) << 31 - n;
	return t >>> 0;
}
function br(e, t) {
	let n = t + 5;
	for (; e[t++] & 128 && t < n;);
	return t;
}
function xr(e) {
	return ("0" + e.toString(16).toUpperCase()).slice(-2);
}
function Sr(e) {
	return (e < 10 ? "0" : "") + e;
}
function Cr(e, t) {
	if (!e || !t) return;
	let n = t.keyId;
	n?.byteLength === 16 && t.isCommonEncryption && Tr(e, (e, t) => {
		let r = e.subarray(8, 24);
		r.some((e) => e !== 0) || (q.log(`[eme] Patching keyId in 'enc${t ? "a" : "v"}>sinf>>tenc' box: ${rr(r)} -> ${rr(n)}`), e.set(n, 8));
	});
}
function wr(e) {
	let t = [];
	return Tr(e, (e) => t.push(e.subarray(8, 24))), t;
}
function Tr(e, t) {
	X(e, ["moov", "trak"]).forEach((e) => {
		let n = X(e, [
			"mdia",
			"minf",
			"stbl",
			"stsd"
		])[0];
		if (!n) return;
		let r = n.subarray(8), i = X(r, ["enca"]), a = i.length > 0;
		a || (i = X(r, ["encv"])), i.forEach((e) => {
			X(a ? e.subarray(28) : e.subarray(78), ["sinf"]).forEach((e) => {
				let n = Er(e);
				n && t(n, a);
			});
		});
	});
}
function Er(e) {
	let t = X(e, ["schm"])[0];
	if (t) {
		let n = ar(t.subarray(4, 8));
		if (n === "cbcs" || n === "cenc") {
			let t = X(e, ["schi", "tenc"])[0];
			if (t) return t;
		}
	}
}
var Dr;
function Or(e) {
	return typeof TextDecoder > "u" ? Wn(e) : (Dr ||= new TextDecoder("utf-8")).decode(e).replace(/\0/g, "");
}
function kr(e) {
	let t = e.byteLength, n = [];
	for (let r = 0; r < t;) {
		let i = r + 8 <= t, a = r + 4 <= t ? e[r] * 16777216 + (e[r + 1] << 16 | e[r + 2] << 8 | e[r + 3]) : Y(e, r), o = a > 1 ? r + a : t;
		if (i && e[r + 4] === 109 && e[r + 5] === 111 && e[r + 6] === 111 && e[r + 7] === 102) {
			let i = Math.min(o, t);
			for (let t = r + 8; t < i;) {
				let a = t + 8 <= i, o = t + 4 <= i ? e[t] * 16777216 + (e[t + 1] << 16 | e[t + 2] << 8 | e[t + 3]) : Y(e, t), s = o > 1 ? t + o : i;
				if (a && e[t + 4] === 116 && e[t + 5] === 114 && e[t + 6] === 97 && e[t + 7] === 102) {
					let a = Math.min(s, i), o, c, l = [];
					for (let n = t + 8; n < a;) {
						let t = n + 8 <= a, r = n + 4 <= a ? e[n] * 16777216 + (e[n + 1] << 16 | e[n + 2] << 8 | e[n + 3]) : Y(e, n), i = r > 1 ? n + r : a;
						if (t && e[n + 4] === 116) {
							let t = Math.min(i, a);
							e[n + 5] === 102 && e[n + 6] === 104 && e[n + 7] === 100 ? c ||= e.subarray(n + 8, t) : e[n + 5] === 102 && e[n + 6] === 100 && e[n + 7] === 116 ? o ||= e.subarray(n + 8, t) : e[n + 5] === 114 && e[n + 6] === 117 && e[n + 7] === 110 && l.push(e.subarray(n + 8, t));
						}
						n = i;
					}
					n.push({
						moofOffset: e.byteOffset + r,
						tfdt: o,
						tfhd: c,
						truns: l
					});
				}
				t = s;
			}
		}
		r = o;
	}
	return n;
}
function Ar(e, t, n, r, i = !0) {
	return Mr(e, t, r, i);
}
function jr(e, t, n, r, i = !1) {
	let a = [];
	return {
		samples: a,
		sampleData: {
			includeSampleDetails: i,
			tracks: Mr(t.samples, n, r, i, {
				isHEVCFlavor: Ir(t.codec),
				samples: a,
				timeOffset: e,
				timescale: t.timescale,
				trackId: t.id
			})
		}
	};
}
function Mr(e, t, n, r, i) {
	let a = {}, o = !1, s = kr(e), c = e.byteLength;
	for (let l = 0; l < s.length; l++) {
		let { moofOffset: u, tfdt: d, tfhd: f, truns: p } = s[l], m = Y(f, 4), h = t[m];
		if (!h) continue;
		let g = a[m] || (a[m] = {
			start: NaN,
			duration: 0,
			sampleCount: 0,
			trun: [],
			timescale: h.timescale,
			type: h.type
		}), _;
		if (d) {
			let e = d[0];
			_ = Y(d, 4), e === 1 && (_ === or ? n.warn("[mp4-demuxer]: Ignoring assumed invalid signed 64-bit track fragment decode time") : (_ *= or + 1, _ += Y(d, 8))), B(_) && (!B(g.start) || _ < g.start) && (g.start = _), i && B(_) && (i.timeOffset = _ / i.timescale);
		}
		let v = i?.trackId === m && h.type === K.VIDEO, y = h.default, b = Y(f, 0) & 0xffffff, x = y?.duration || 0, S, C = y?.sampleSize || 0, w = 8;
		b & 1 && (w += 8), b & 2 && (w += 4), b & 8 && (x = Y(f, w), S = f.byteOffset - e.byteOffset + w, w += 4), b & 16 && (C = Y(f, w));
		let T = 0, E = !!(b & 1), D = !E && !!(b & 131072);
		E ? (T = Y(f, 8), T *= 2 ** 32, T += Y(f, 12)) : D && (T = u);
		let O = _ || 0, k = 0, A = x;
		for (let t = 0; t < p.length; t++) {
			let n = p[t], a = Y(n, 4), o = g.sampleCount;
			g.sampleCount += a;
			let s = n[3] & 1, l = 0, u = n[3] & 4, d = n[2] & 1, f = n[2] & 2, m = n[2] & 4, h = n[2] & 8, _ = 8;
			s && (l = dr(n, _), _ += 4), u && (!(n[_ + 1] & 1) && g.keyFrameIndex === void 0 && (g.keyFrameIndex = o), _ += 4);
			let y = T + l;
			if (!r && n[1] === 0 && n[2] === 6 && n[3] === 1) {
				let t = O, r = y, o = _, s = -1, l = 0, u = 0, d = i?.timeOffset ?? 0, f = x / (i?.timescale ?? 1), p = i?.isHEVCFlavor === !0, m = p ? 2 : 1;
				for (let t = 0; t < a; t++) {
					let r = n[_] === 0 ? n[_ + 1] << 16 | n[_ + 2] << 8 | n[_ + 3] : Y(n, _), a = s === -1 && g.keyFrameIndex === void 0 && !(n[_ + 5] & 1);
					_ += 8;
					let o = y + r;
					if (v) {
						if (r > 0) {
							let t = y;
							do {
								let n = e[t] === 0 ? e[t + 1] << 16 | e[t + 2] << 8 | e[t + 3] : Y(e, t);
								t += 4;
								let r = e[t], a = p ? r >> 1 & 63 : r & 31;
								(p ? a === 39 || a === 40 : a === 6) && Rr(e.subarray(t, t + n), m, d, i.samples), t += n;
							} while (t < o);
						}
						d += f;
					}
					y = o, a && (s = t, l = y);
				}
				if (y <= c) u = a;
				else {
					let e = r, t = o;
					for (let r = 0; r < a; r++) {
						let i = n[t] === 0 ? n[t + 1] << 16 | n[t + 2] << 8 | n[t + 3] : Y(n, t);
						if (e += i, e > c) break;
						u = r + 1, t += 8;
					}
				}
				if (v && (i.timeOffset = d), s !== -1 && l <= c && g.keyFrameIndex === void 0 && (g.keyFrameIndex = s, g.keyFrameStart = t + s * x), u) {
					(!B(g.ptsMin) || t < g.ptsMin) && (g.ptsMin = t);
					let e = t + u * x;
					(!B(g.ptsMax) || e > g.ptsMax) && (g.ptsMax = e);
				}
				let h = x * a;
				O = t + h, k += h;
				continue;
			}
			let b, w;
			r && (b = [], w = {
				sampleOffset: y,
				samples: b,
				defaultSampleDurationOffset: S
			}, y <= c && g.trun.push(w));
			let E;
			for (let t = 0; t < a; t++) {
				let a;
				d ? (r && (a = n.byteOffset - e.byteOffset + _), A = Y(n, _), _ += 4) : A = x, f ? (E = Y(n, _), _ += 4) : E = C;
				let o, s;
				m && (s = n[_ + 1] & 1 ? 1 : 0, r && (o = {
					isNonSync: s,
					dependsOn: (n[_] & 3) == 1 ? 1 : 2
				}), _ += 4);
				let l = 0;
				if (h && (l = n[0] === 0 ? Y(n, _) : dr(n, _), _ += 4), v) {
					let t = y, n = 0;
					for (; n < E;) {
						let r = Y(e, t);
						t += 4, Lr(i.isHEVCFlavor, e[t]) && Rr(e.subarray(t, t + r), i.isHEVCFlavor ? 2 : 1, i.timeOffset + l / i.timescale, i.samples), t += r, n += r + 4;
					}
					i.timeOffset += A / i.timescale;
				}
				if (y += E, y <= c) {
					w && a !== void 0 && (w.lastSampleDurationOffset = a), s === 0 && g.keyFrameIndex === void 0 && (g.keyFrameIndex = t, g.keyFrameStart = O);
					let e = O + l;
					(!B(g.ptsMin) || e < g.ptsMin) && (g.ptsMin = e), (!B(g.ptsMax) || e + A > g.ptsMax) && (g.ptsMax = e + A), b && (b[t] = {
						cts: l,
						duration: A,
						flags: o,
						size: E
					});
				}
				O += A, k += A;
			}
			!k && x && (k += x * a);
		}
		g.duration += k, g.duration && (o = !0);
	}
	if (!o) {
		let t = 1e400, n = 0, r = X(e, ["sidx"]);
		for (let e = 0; e < r.length; e++) {
			let i = hr(r[e]);
			if (i != null && i.references) {
				t = Math.min(t, i.earliestPresentationTime / i.timescale);
				let e = i.references.reduce((e, t) => e + t.info.duration || 0, 0);
				n = Math.max(n, e + i.earliestPresentationTime / i.timescale);
			}
		}
		n && B(n) && Object.keys(a).forEach((e) => {
			a[e].duration || (a[e].duration = n * a[e].timescale - a[e].start);
		});
	}
	return a;
}
function Nr(e) {
	let t = {
		valid: null,
		remainder: null
	}, n = X(e, ["moof"]);
	if (n.length < 2) return t.remainder = e, t;
	let r = n[n.length - 1];
	return t.valid = e.slice(0, r.byteOffset - 8), t.remainder = e.slice(r.byteOffset - 8), t;
}
function Pr(e, t) {
	let n = new Uint8Array(e.length + t.length);
	return n.set(e), n.set(t, e.length), n;
}
function Fr(e, t) {
	let n = [], r = t.samples, i = t.timescale, a = t.id, o = !1;
	return X(r, ["moof"]).map((s) => {
		let c = s.byteOffset - 8;
		X(s, ["traf"]).map((s) => {
			let l = X(s, ["tfdt"]).map((e) => {
				let t = e[0], n = Y(e, 4);
				return t === 1 && (n *= 2 ** 32, n += Y(e, 8)), n / i;
			})[0];
			return l !== void 0 && (e = l), X(s, ["tfhd"]).map((l) => {
				let u = Y(l, 4), d = Y(l, 0) & 0xffffff, f = !!(d & 1), p = 0, m = !!(d & 2), h = !!(d & 8), g = 0, _ = !!(d & 16), v = 0, y = !!(d & 32), b = !f && !!(d & 131072), x = 8;
				u === a && (f ? (p = Y(l, x), x += 4, p *= 2 ** 32, p += Y(l, x), x += 4) : b && (p = c), m && (x += 4), h && (g = Y(l, x), x += 4), _ && (v = Y(l, x), x += 4), y && (x += 4), t.type === "video" && (o = Ir(t.codec)), X(s, ["trun"]).map((a) => {
					let s = a[0], c = Y(a, 0) & 0xffffff, l = !!(c & 1), u = 0, d = !!(c & 4), f = !!(c & 256), m = 0, h = !!(c & 512), _ = 0, y = !!(c & 1024), b = !!(c & 2048), x = 0, S = Y(a, 4), C = 8;
					l && (u = Y(a, C), C += 4), d && (C += 4);
					let w = p + u;
					for (let c = 0; c < S; c++) {
						if (f ? (m = Y(a, C), C += 4) : m = g, h ? (_ = Y(a, C), C += 4) : _ = v, y && (C += 4), b && (x = s === 0 ? Y(a, C) : dr(a, C), C += 4), t.type === K.VIDEO) {
							let t = 0;
							for (; t < _;) {
								let a = Y(r, w);
								w += 4, Lr(o, r[w]) && Rr(r.subarray(w, w + a), o ? 2 : 1, e + x / i, n), w += a, t += a + 4;
							}
						}
						e += m / i;
					}
				}));
			});
		});
	}), n;
}
function Ir(e) {
	if (!e) return !1;
	let t = e.substring(0, 4);
	return t === "hvc1" || t === "hev1" || t === "dvh1" || t === "dvhe";
}
function Lr(e, t) {
	if (e) {
		let e = t >> 1 & 63;
		return e === 39 || e === 40;
	}
	return (t & 31) == 6;
}
function Rr(e, t, n, r) {
	let i = zr(e), a = 0;
	a += t;
	let o = 0, s = 0, c = 0;
	for (; a < i.length;) {
		o = 0;
		do {
			if (a >= i.length) break;
			c = i[a++], o += c;
		} while (c === 255);
		s = 0;
		do {
			if (a >= i.length) break;
			c = i[a++], s += c;
		} while (c === 255);
		let e = i.length - a, t = a;
		if (s < e) a += s;
		else if (s > e) {
			q.error(`Malformed SEI payload. ${s} is too small, only ${e} bytes left to parse.`);
			break;
		}
		if (o === 4) {
			if (i[t++] === 181) {
				let e = cr(i, t);
				if (t += 2, e === 49) {
					let e = Y(i, t);
					if (t += 4, e === 0x47413934) {
						let e = i[t++];
						if (e === 3) {
							let a = i[t++], s = 31 & a, c = 64 & a, l = c ? 2 + s * 3 : 0, u = new Uint8Array(l);
							if (c) {
								u[0] = a;
								for (let e = 1; e < l; e++) u[e] = i[t++];
							}
							r.push({
								type: e,
								payloadType: o,
								pts: n,
								bytes: u
							});
						}
					}
				}
			}
		} else if (o === 5 && s > 16) {
			let e = [];
			for (let n = 0; n < 16; n++) {
				let r = i[t++].toString(16);
				e.push(r.length == 1 ? "0" + r : r), (n === 3 || n === 5 || n === 7 || n === 9) && e.push("-");
			}
			let a = s - 16, c = new Uint8Array(a);
			for (let e = 0; e < a; e++) c[e] = i[t++];
			r.push({
				payloadType: o,
				pts: n,
				uuid: e.join(""),
				userData: Or(c),
				userDataBytes: c
			});
		}
	}
}
function zr(e) {
	let t = e.byteLength, n, r = e.indexOf(3, 3);
	for (; r !== -1;) e[r - 1] === 0 && e[r - 2] === 0 && (n ||= []).push(r), r = e.indexOf(3, r + 1);
	if (!n) return e;
	let i = t - n.length, a = new Uint8Array(i), o = 0, s = 0;
	for (let t = 0; t < i; s++, t++) s === n[o] && (s++, o++), a[t] = e[s];
	return a;
}
function Br(e) {
	let t = e[0], n = "", r = "", i = 0, a = 0, o, s = 0, c = 0, l = 4;
	if (t === 0) {
		let t = ur(e, l), o = t === null ? null : ur(e, l + t.length);
		t !== null && o !== null ? (n = t, r = o, l += t.length + o.length, i = Y(e, l), l += 4, a = Y(e, l), l += 4, s = Y(e, l), l += 4, c = Y(e, l), l += 4) : (q.warn(`Unterminated ${t === null ? "scheme_id_uri" : "value"} in parsing emsg box: version 0 box ends inside a string, dropping all of its fields`), l = e.length);
	} else if (t === 1) {
		i = Y(e, l), l += 4;
		let t = Y(e, l);
		l += 4;
		let a = Y(e, l);
		l += 4, o = 2 ** 32 * t + a, At(o) || (o = 2 ** 53 - 1, q.warn("Presentation time exceeds safe integer limit and wrapped to max safe integer in parsing emsg box")), s = Y(e, l), l += 4, c = Y(e, l), l += 4;
		let u = ur(e, l), d = u === null ? null : ur(e, l + u.length);
		u !== null && (n = u, l += u.length), d === null ? (q.warn(`Unterminated ${u === null ? "scheme_id_uri" : "value"} in parsing emsg box: version 1 box ends inside a string, dropping its ${u === null ? "strings and payload" : "value and payload"}`), l = e.length) : (r = d, l += d.length);
	}
	let u = e.subarray(l, e.byteLength);
	return {
		schemeIdUri: n,
		value: r,
		timeScale: i,
		presentationTime: o,
		presentationTimeDelta: a,
		eventDuration: s,
		id: c,
		payload: u
	};
}
var Vr = Gr("userAgent");
Gr("vendor");
var Hr, Ur, Wr;
function Gr(e) {
	try {
		return navigator[e] || "";
	} catch {}
	return "";
}
function Kr() {
	if (Wr === void 0) {
		let e = Vr.match(/Safari\/(\d+)/i);
		Wr = e ? parseInt(e[1]) : 0;
	}
	return Wr;
}
function qr() {
	if (Hr === void 0) {
		let e = Vr.match(/Chrome\/(\d+)/i);
		Hr = e ? parseInt(e[1]) : 0;
	}
	return Hr;
}
function Jr() {
	if (Ur === void 0) {
		let e = Vr.match(/Firefox\/(\d+)/i);
		Ur = e ? parseInt(e[1]) : 0;
	}
	return Ur;
}
function Yr() {
	return /\(Windows.+Firefox\//i.test(Vr);
}
function Xr() {
	return /Android/.test(Vr);
}
var Zr = {
	audio: {
		a3ds: 1,
		"ac-3": .95,
		"ac-4": 1,
		alac: .9,
		alaw: 1,
		dra1: 1,
		"dts+": 1,
		"dts-": 1,
		dtsc: 1,
		dtse: 1,
		dtsh: 1,
		"ec-3": .9,
		enca: 1,
		fLaC: .9,
		flac: .9,
		FLAC: .9,
		g719: 1,
		g726: 1,
		m4ae: 1,
		mha1: 1,
		mha2: 1,
		mhm1: 1,
		mhm2: 1,
		mlpa: 1,
		mp4a: 1,
		"raw ": 1,
		Opus: 1,
		opus: 1,
		samr: 1,
		sawb: 1,
		sawp: 1,
		sevc: 1,
		sqcp: 1,
		ssmv: 1,
		twos: 1,
		ulaw: 1
	},
	video: {
		avc1: 1,
		avc2: 1,
		avc3: 1,
		avc4: 1,
		avcp: 1,
		av01: .8,
		dav1: .8,
		drac: 1,
		dva1: 1,
		dvav: 1,
		dvh1: .7,
		dvhe: .7,
		encv: 1,
		hev1: .75,
		hvc1: .75,
		mjp2: 1,
		mp4v: 1,
		mvc1: 1,
		mvc2: 1,
		mvc3: 1,
		mvc4: 1,
		resv: 1,
		rv60: 1,
		s263: 1,
		svc1: 1,
		svc2: 1,
		"vc-1": 1,
		vp08: 1,
		vp09: .9
	},
	text: {
		stpp: 1,
		wvtt: 1
	},
	image: { mjpg: 1 }
};
function Qr(e, t) {
	let n = Zr[t];
	return !!n && !!n[e.slice(0, 4)];
}
function $r(e, t, n = !0) {
	return !e.split(",").some((e) => !ei(e, t, n));
}
function ei(e, t, n = !0) {
	return wn(n)?.isTypeSupported(ti(e, t)) ?? !1;
}
function ti(e, t) {
	return `${t}/mp4;codecs=${e}`;
}
function ni(e) {
	if (e) {
		let t = e.substring(0, 4);
		return Zr.video[t];
	}
	return 2;
}
function ri(e) {
	let t = Yr();
	return e.split(",").reduce((e, n) => {
		let r = t && Ir(n) ? 9 : Zr.video[n];
		return r ? (r * 2 + e) / (e ? 3 : 2) : (Zr.audio[n] + e) / (e ? 2 : 1);
	}, 0);
}
var ii = {};
function ai(e, t = !0) {
	if (ii[e]) return ii[e];
	let n = {
		flac: [
			"flac",
			"fLaC",
			"FLAC"
		],
		opus: ["opus", "Opus"],
		"mp4a.40.34": ["mp3"]
	}[e];
	for (let i = 0; i < n.length; i++) {
		var r;
		if (ei(n[i], "audio", t)) return ii[e] = n[i], n[i];
		if (n[i] === "mp3" && (r = wn(t)) != null && r.isTypeSupported("audio/mpeg")) return "";
	}
	return e;
}
var oi = /flac|opus|mp4a\.40\.34/i;
function si(e, t = !0) {
	return e.replace(oi, (e) => ai(e.toLowerCase(), t));
}
function ci(e, t) {
	let n = [];
	if (e) {
		let t = e.split(",");
		for (let e = 0; e < t.length; e++) Qr(t[e], "video") || n.push(t[e]);
	}
	return t && n.push(t), n.join(",");
}
function li(e, t) {
	if (e && (e.length > 4 || [
		"ac-3",
		"ec-3",
		"alac",
		"fLaC",
		"Opus"
	].indexOf(e) !== -1) && (ui(e, "audio") || ui(e, "video"))) return e;
	if (t) {
		let n = t.split(",");
		if (n.length > 1) {
			if (e) {
				for (let t = n.length; t--;) if (n[t].substring(0, 4) === e.substring(0, 4)) return n[t];
			}
			return n[0];
		}
	}
	return t || e;
}
function ui(e, t) {
	return Qr(e, t) && ei(e, t);
}
function di(e) {
	let t = e.split(",");
	for (let e = 0; e < t.length; e++) {
		let n = t[e].split(".");
		n.length > 2 && n[0] === "avc1" && (t[e] = `avc1.${parseInt(n[1]).toString(16)}${("000" + parseInt(n[2]).toString(16)).slice(-4)}`);
	}
	return t.join(",");
}
function fi(e) {
	let t = wn(e) || { isTypeSupported: () => !1 };
	return {
		mpeg: t.isTypeSupported("audio/mpeg"),
		mp3: t.isTypeSupported("audio/mp4; codecs=\"mp3\""),
		ac3: !1
	};
}
function pi(e) {
	return e.replace(/^.+codecs=["']?([^"']+).*$/, "$1");
}
function mi(e, t, n) {
	let r = encodeURIComponent(t), i = `${r}=${encodeURIComponent(n)}`, a = !1, o = [];
	e.search.substring(1).split("&").forEach((e) => {
		e === r || e.startsWith(r + "=") ? a ||= (o.push(i), !0) : e && o.push(e);
	}), a || o.push(i), e.search = o.join("&");
}
var hi = [
	"NONE",
	"TYPE-0",
	"TYPE-1",
	null
];
function gi(e) {
	return hi.indexOf(e) > -1;
}
var _i = [
	"SDR",
	"PQ",
	"HLG"
];
function vi(e) {
	return !!e && _i.indexOf(e) > -1;
}
var yi = {
	No: "",
	Yes: "YES",
	v2: "v2"
};
function bi(e) {
	let { canSkipUntil: t, canSkipDateRanges: n, age: r } = e, i = r < t / 2;
	return t && i ? n ? yi.v2 : yi.Yes : yi.No;
}
var xi = class {
	constructor(e, t, n) {
		this.msn = void 0, this.part = void 0, this.skip = void 0, this.msn = e, this.part = t, this.skip = n;
	}
	addDirectives(e) {
		let t = new self.URL(e);
		return this.msn !== void 0 && mi(t, "_HLS_msn", this.msn.toString()), this.part !== void 0 && mi(t, "_HLS_part", this.part.toString()), this.skip && mi(t, "_HLS_skip", this.skip), t.href;
	}
}, Si = class {
	constructor(e) {
		if (this._attrs = void 0, this.audioCodec = void 0, this.bitrate = void 0, this.codecSet = void 0, this.url = void 0, this.frameRate = void 0, this.height = void 0, this.id = void 0, this.name = void 0, this.supplemental = void 0, this.videoCodec = void 0, this.width = void 0, this.imageCodec = void 0, this.iframes = void 0, this.details = void 0, this.fragmentError = 0, this.loadError = 0, this.loadErrorTime = 0, this.loaded = void 0, this.realBitrate = 0, this.supportedPromise = void 0, this.supportedResult = void 0, this._avgBitrate = 0, this._audioGroups = void 0, this._subtitleGroups = void 0, this._urlId = 0, this.url = [e.url], this._attrs = [e.attrs], this.bitrate = e.bitrate, e.details && (this.details = e.details), this.id = e.id || 0, this.name = e.name, this.width = e.width || 0, this.height = e.height || 0, this.frameRate = e.attrs.optionalFloat("FRAME-RATE", 0), this._avgBitrate = e.attrs.decimalInteger("AVERAGE-BANDWIDTH"), this.audioCodec = e.audioCodec, this.videoCodec = e.videoCodec, "imageCodec" in e && (this.imageCodec = e.imageCodec), this.codecSet = [e.videoCodec, e.audioCodec].filter((e) => !!e).map((e) => e.substring(0, 4)).join(","), "supplemental" in e) {
			this.supplemental = e.supplemental;
			let t = e.supplemental?.videoCodec;
			t && t !== e.videoCodec && (this.codecSet += `,${t.substring(0, 4)}`);
		}
		"iframes" in e && e.iframes ? this.iframes = !0 : (this.addGroupId("audio", e.attrs.AUDIO), this.addGroupId("text", e.attrs.SUBTITLES));
	}
	get maxBitrate() {
		return Math.max(this.realBitrate, this.bitrate);
	}
	get averageBitrate() {
		return this._avgBitrate || this.realBitrate || this.bitrate;
	}
	get attrs() {
		return this._attrs[0];
	}
	get codecs() {
		return this.attrs.CODECS || "";
	}
	get pathwayId() {
		return this.attrs["PATHWAY-ID"] || ".";
	}
	get videoRange() {
		return this.attrs["VIDEO-RANGE"] || "SDR";
	}
	get score() {
		return this.attrs.optionalFloat("SCORE", 0);
	}
	get uri() {
		return this.url[0] || "";
	}
	hasAudioGroup(e) {
		return Ci(this._audioGroups, e);
	}
	hasSubtitleGroup(e) {
		return Ci(this._subtitleGroups, e);
	}
	get audioGroups() {
		return this._audioGroups;
	}
	get subtitleGroups() {
		return this._subtitleGroups;
	}
	addGroupId(e, t) {
		if (t) {
			if (e === "audio") {
				let e = this._audioGroups;
				e ||= this._audioGroups = [], e.indexOf(t) === -1 && e.push(t);
			} else if (e === "text") {
				let e = this._subtitleGroups;
				e ||= this._subtitleGroups = [], e.indexOf(t) === -1 && e.push(t);
			}
		}
	}
	get urlId() {
		return 0;
	}
	set urlId(e) {}
	get audioGroupIds() {
		return this.audioGroups ? [this.audioGroupId] : void 0;
	}
	get textGroupIds() {
		return this.subtitleGroups ? [this.textGroupId] : void 0;
	}
	get audioGroupId() {
		return this.audioGroups?.[0];
	}
	get textGroupId() {
		return this.subtitleGroups?.[0];
	}
	addFallback() {}
};
function Ci(e, t) {
	return !t || !e ? !1 : e.indexOf(t) !== -1;
}
function wi() {
	if (typeof matchMedia == "function") {
		let e = matchMedia("(dynamic-range: high)"), t = matchMedia("bad query");
		if (e.media !== t.media) return e.matches === !0;
	}
	return !1;
}
function Ti(e, t) {
	let n = !1, r = [];
	if (e && (n = e !== "SDR", r = [e]), t) {
		r = t.allowedVideoRanges || _i.slice(0);
		let e = r.join("") !== "SDR" && !t.videoCodec;
		n = t.preferHDR === void 0 ? e && wi() : t.preferHDR, n || (r = ["SDR"]);
	}
	return {
		preferHDR: n,
		allowedVideoRanges: r
	};
}
var Ei = (e) => {
	let t = /* @__PURE__ */ new WeakSet();
	return (n, r) => {
		if (e && (r = e(n, r)), typeof r == "object" && r) {
			if (t.has(r)) return;
			t.add(r);
		}
		return r;
	};
}, Di = (e, t) => JSON.stringify(e, Ei(t));
function Oi(e, t, n, r, i) {
	let a = Object.keys(e), o = r?.channels, s = r?.audioCodec, c = i?.videoCodec, l = o && parseInt(o) === 2, u = !1, d = !1, f = 1e400, p = 1e400, m = 1e400, h = 1e400, g = 0, _ = [], { preferHDR: v, allowedVideoRanges: y } = Ti(t, i);
	for (let t = a.length; t--;) {
		let n = e[a[t]];
		u ||= n.channels[2] > 0, f = Math.min(f, n.minHeight), p = Math.min(p, n.minFramerate), m = Math.min(m, n.minBitrate), y.filter((e) => n.videoRanges[e] > 0).length > 0 && (d = !0);
	}
	f = B(f) ? f : 0, p = B(p) ? p : 0;
	let b = Math.max(1080, f), x = Math.max(30, p);
	m = B(m) ? m : n, n = Math.max(m, n), d || (t = void 0);
	let S = a.length > 1;
	return {
		codecSet: a.reduce((t, r) => {
			let i = e[r];
			if (r === t) return t;
			if (_ = d ? y.filter((e) => i.videoRanges[e] > 0) : [], S) {
				if (i.minBitrate > n) return ki(r, `min bitrate of ${i.minBitrate} > current estimate of ${n}`), t;
				if (!i.hasDefaultAudio) return ki(r, "no renditions with default or auto-select sound found"), t;
				if (s && r.indexOf(s.substring(0, 4)) % 5 != 0) return ki(r, `audio codec preference "${s}" not found`), t;
				if (o && !l) {
					if (!i.channels[o]) return ki(r, `no renditions with ${o} channel sound found (channels options: ${Object.keys(i.channels)})`), t;
				} else if ((!s || l) && u && i.channels[2] === 0) return ki(r, "no renditions with stereo sound found"), t;
				if (i.minHeight > b) return ki(r, `min resolution of ${i.minHeight} > maximum of ${b}`), t;
				if (i.minFramerate > x) return ki(r, `min framerate of ${i.minFramerate} > maximum of ${x}`), t;
				if (!_.some((e) => i.videoRanges[e] > 0)) return ki(r, `no variants with VIDEO-RANGE of ${Di(_)} found`), t;
				if (c && r.indexOf(c.substring(0, 4)) % 5 != 0) return ki(r, `video codec preference "${c}" not found`), t;
				if (i.maxScore < g) return ki(r, `max score of ${i.maxScore} < selected max of ${g}`), t;
			}
			return t && (ri(r) >= ri(t) || i.fragmentError > e[t].fragmentError) ? t : (h = i.minIndex, g = i.maxScore, r);
		}, void 0),
		videoRanges: _,
		preferHDR: v,
		minFramerate: p,
		minBitrate: m,
		minIndex: h
	};
}
function ki(e, t) {
	q.log(`[abr] start candidates with "${e}" ignored because ${t}`);
}
function Ai(e) {
	return e.reduce((e, t) => {
		let n = e.groups[t.groupId];
		n ||= e.groups[t.groupId] = {
			tracks: [],
			channels: { 2: 0 },
			hasDefault: !1,
			hasAutoSelect: !1
		}, n.tracks.push(t);
		let r = t.channels || "2";
		return n.channels[r] = (n.channels[r] || 0) + 1, n.hasDefault = n.hasDefault || t.default, n.hasAutoSelect = n.hasAutoSelect || t.autoselect, n.hasDefault && (e.hasDefaultAudio = !0), n.hasAutoSelect && (e.hasAutoSelectAudio = !0), e;
	}, {
		hasDefaultAudio: !1,
		hasAutoSelectAudio: !1,
		groups: {}
	});
}
function ji(e, t, n, r) {
	return e.slice(n, r + 1).reduce((e, t, n) => {
		if (!t.codecSet) return e;
		let r = t.audioGroups, i = e[t.codecSet];
		i || (e[t.codecSet] = i = {
			minBitrate: 1e400,
			minHeight: 1e400,
			minFramerate: 1e400,
			minIndex: n,
			maxScore: 0,
			videoRanges: { SDR: 0 },
			channels: { 2: 0 },
			hasDefaultAudio: !r,
			fragmentError: 0
		}), i.minBitrate = Math.min(i.minBitrate, t.bitrate);
		let a = Math.min(t.height, t.width);
		return i.minHeight = Math.min(i.minHeight, a), i.minFramerate = Math.min(i.minFramerate, t.frameRate), i.minIndex = Math.min(i.minIndex, n), i.maxScore = Math.max(i.maxScore, t.score), i.fragmentError += t.fragmentError, i.videoRanges[t.videoRange] = (i.videoRanges[t.videoRange] || 0) + 1, e;
	}, {});
}
function Mi(e, t) {
	return !!e && e !== t.loadLevelObj?.uri;
}
var Ni = class extends dn {
	constructor(e) {
		super("abr", e.logger), this.hls = void 0, this.lastLevelLoadSec = 0, this.lastLoadedFragLevel = -1, this.firstSelection = -1, this.firstAutoFloor = -1, this._nextAutoLevel = -1, this.nextAutoLevelKey = "", this.audioTracksByGroup = null, this.codecTiers = null, this.timer = -1, this.fragCurrent = null, this.partCurrent = null, this.bitrateTestDelay = 0, this.rebufferNotice = -1, this.supportedCache = {}, this.bwEstimator = void 0, this._abandonRulesCheck = (e) => {
			let { fragCurrent: t, partCurrent: n, hls: r } = this;
			if (!r) return;
			let { autoLevelEnabled: i, media: a } = r;
			if (!t || !a) return;
			let o = performance.now(), s = n ? n.stats : t.stats, c = n ? n.duration : t.duration, l = o - s.loading.start, u = r.minAutoLevel, d = t.level, f = this._nextAutoLevel;
			if (s.aborted || s.loaded && s.loaded === s.total || d <= u) {
				this.clearTimer(), this._nextAutoLevel = -1;
				return;
			}
			if (!i) return;
			let p = f > -1 && f !== d, m = !!e || p;
			if (!m && (a.paused || !a.playbackRate || !a.readyState)) return;
			let h = r.mainForwardBufferInfo;
			if (!m && h === null) return;
			let g = this.bwEstimator.getEstimateTTFB(), _ = Math.abs(a.playbackRate);
			if (l <= Math.max(g, 1e3 * (c / (_ * 2)))) return;
			let v = h ? h.len / _ : 0, y = s.loading.first ? s.loading.first - s.loading.start : -1, b = s.loaded && y > -1, x = this.getBwEstimate(), S = r.levels, C = S[d], w = Math.max(s.loaded, Math.round(c * (t.bitrate || C.averageBitrate) / 8)), T = b ? l - y : l;
			T < 1 && b && (T = Math.min(l, s.loaded * 8 / x));
			let E = b ? s.loaded * 1e3 / T : 0, D = g / 1e3, O = E ? (w - s.loaded) / E : w * 8 / x + D;
			if (O <= v) return;
			let k = E ? E * 8 : x, A = (e?.details || r.latestLevelDetails)?.live === !0, j = r.config.abrBandWidthUpFactor, M = 1e400, N;
			for (N = d - 1; N > u; N--) {
				let e = S[N].maxBitrate, t = !S[N].details || A;
				if (M = this.getTimeToLoadFrag(D, k, c * e, t), M < Math.min(v, c + D)) break;
			}
			if (M >= O || M > c * 10) return;
			b ? this.bwEstimator.sample(l - Math.min(g, y), s.loaded) : this.bwEstimator.sampleTTFB(l);
			let ee = S[N].maxBitrate;
			this.getBwEstimate() * j > ee && (this.firstAutoFloor = Math.min(N, r.firstLevel), this.resetEstimator(ee));
			let te = this.findBestLevel(ee, u, N, 0, v, 1, 1);
			te > -1 && (N = te), this.warn(`Fragment ${t.sn}${n ? " part " + n.index : ""} of level ${d} is loading too slowly;
      Fragment duration: ${t.duration.toFixed(3)}
      Time to underbuffer: ${v.toFixed(3)} s
      Estimated load time for current fragment: ${O.toFixed(3)} s
      Estimated load time for down switch fragment: ${M.toFixed(3)} s
      TTFB estimate: ${y | 0} ms
      Current BW estimate: ${B(x) ? x | 0 : "Unknown"} bps
      New BW estimate: ${this.getBwEstimate() | 0} bps
      Switching to level ${N} @ ${ee | 0} bps`), r.nextLoadLevel = r.nextAutoLevel = N, this.clearTimer();
			let ne = () => {
				this.clearTimer();
				let e = this.hls;
				if (this.fragCurrent === t && e.loadLevel === N && N > 0) {
					let n = this.getStarvationDelay();
					if (this.warn(`Aborting inflight request ${N > 0 ? "and switching down" : ""}
      Fragment duration: ${t.duration.toFixed(3)} s
      Time to underbuffer: ${n.toFixed(3)} s`), t.abortRequests(), this.fragCurrent = this.partCurrent = null, N > u) {
						let t = this.findBestLevel(e.levels[u].bitrate, u, N, 0, n, 1, 1);
						t === -1 && (t = u), e.nextLoadLevel = e.nextAutoLevel = t, this.firstAutoFloor = Math.min(t, e.firstLevel), this.resetEstimator(e.levels[t].bitrate);
					}
				}
			};
			p || O > M * 2 ? ne() : this.timer = self.setInterval(ne, M * 1e3), r.trigger(U.FRAG_LOAD_EMERGENCY_ABORTED, {
				frag: t,
				part: n,
				stats: s
			});
		}, this.hls = e, this.bwEstimator = this.initEstimator(), this.registerListeners();
	}
	resetEstimator(e) {
		this.hls && (e && (this.log(`setting initial bwe to ${e}`), this.hls.config.abrEwmaDefaultEstimate = e), this.firstSelection = -1, this.bwEstimator = this.initEstimator());
	}
	initEstimator() {
		let e = this.hls.config;
		return new un(e.abrEwmaSlowVoD, e.abrEwmaFastVoD, e.abrEwmaDefaultEstimate);
	}
	registerListeners() {
		let e = this.hls;
		e.on(U.MANIFEST_LOADING, this.onManifestLoading, this), e.on(U.FRAG_LOADING, this.onFragLoading, this), e.on(U.FRAG_LOADED, this.onFragLoaded, this), e.on(U.FRAG_BUFFERED, this.onFragBuffered, this), e.on(U.LEVEL_SWITCHING, this.onLevelSwitching, this), e.on(U.LEVEL_LOADED, this.onLevelLoaded, this), e.on(U.LEVELS_UPDATED, this.onLevelsUpdated, this), e.on(U.MAX_AUTO_LEVEL_UPDATED, this.onMaxAutoLevelUpdated, this), e.on(U.ERROR, this.onError, this);
	}
	unregisterListeners() {
		let { hls: e } = this;
		e && (e.off(U.MANIFEST_LOADING, this.onManifestLoading, this), e.off(U.FRAG_LOADING, this.onFragLoading, this), e.off(U.FRAG_LOADED, this.onFragLoaded, this), e.off(U.FRAG_BUFFERED, this.onFragBuffered, this), e.off(U.LEVEL_SWITCHING, this.onLevelSwitching, this), e.off(U.LEVEL_LOADED, this.onLevelLoaded, this), e.off(U.LEVELS_UPDATED, this.onLevelsUpdated, this), e.off(U.MAX_AUTO_LEVEL_UPDATED, this.onMaxAutoLevelUpdated, this), e.off(U.ERROR, this.onError, this));
	}
	destroy() {
		this.unregisterListeners(), this.clearTimer(), this.hls = this._abandonRulesCheck = this.supportedCache = null, this.audioTracksByGroup = this.codecTiers = this.fragCurrent = this.partCurrent = null;
	}
	onManifestLoading(e, t) {
		this.lastLoadedFragLevel = -1, this.firstSelection = -1, this.firstAutoFloor = -1, this.lastLevelLoadSec = 0, this.supportedCache = {}, this.fragCurrent = this.partCurrent = null, this.onLevelsUpdated(), this.clearTimer();
	}
	onLevelsUpdated() {
		this.lastLoadedFragLevel > -1 && this.fragCurrent && (this.lastLoadedFragLevel = this.fragCurrent.level), this._nextAutoLevel = -1, this.onMaxAutoLevelUpdated(), this.codecTiers = null, this.audioTracksByGroup = null;
	}
	onMaxAutoLevelUpdated() {
		this.firstSelection = -1, this.nextAutoLevelKey = "";
	}
	onFragLoading(e, t) {
		let n = t.frag;
		this.ignoreFragment(n) || (n.bitrateTest || (this.fragCurrent = n, this.partCurrent = t.part ?? null), this.clearTimer(), this.timer = self.setInterval(this._abandonRulesCheck, 100));
	}
	onLevelSwitching(e, t) {
		this.clearTimer();
	}
	onError(e, t) {
		if (!t.fatal) switch (t.details) {
			case H.BUFFER_ADD_CODEC_ERROR:
			case H.BUFFER_APPEND_ERROR:
				this.lastLoadedFragLevel = -1, this.firstSelection = -1;
				break;
			case H.FRAG_LOAD_TIMEOUT: {
				let e = t.frag, { fragCurrent: n, partCurrent: r } = this;
				if (e && Vt(e, n)) {
					let t = performance.now(), n = r ? r.stats : e.stats, i = t - n.loading.start, a = n.loading.first ? n.loading.first - n.loading.start : -1;
					if (n.loaded && a > -1) {
						let e = this.bwEstimator.getEstimateTTFB();
						this.bwEstimator.sample(i - Math.min(e, a), n.loaded);
					} else this.bwEstimator.sampleTTFB(i);
				}
				break;
			}
		}
	}
	getTimeToLoadFrag(e, t, n, r) {
		return e + n / t + (r ? e + this.lastLevelLoadSec : 0);
	}
	onLevelLoaded(e, t) {
		let n = this.hls.config, { loading: r } = t.stats, i = r.end - r.first;
		B(i) && (this.lastLevelLoadSec = i / 1e3), t.details.live ? this.bwEstimator.update(n.abrEwmaSlowLive, n.abrEwmaFastLive) : this.bwEstimator.update(n.abrEwmaSlowVoD, n.abrEwmaFastVoD), this.timer > -1 && this._abandonRulesCheck(t.levelInfo);
	}
	onFragLoaded(e, t) {
		var n;
		let { frag: r, part: i } = t, a = i ? i.stats : r.stats;
		if (r.type === G.MAIN && this.bwEstimator.sampleTTFB(a.loading.first - a.loading.start), !this.ignoreFragment(r)) {
			if (this.clearTimer(), r.level === this._nextAutoLevel && (this._nextAutoLevel = -1), this.firstSelection = -1, (n = this.hls) != null && n.config.abrMaxWithRealBitrate) {
				let e = i ? i.duration : r.duration, t = this.hls.levels[r.level], n = (t.loaded ? t.loaded.bytes : 0) + a.loaded, o = (t.loaded ? t.loaded.duration : 0) + e;
				t.loaded = {
					bytes: n,
					duration: o
				}, t.realBitrate = Math.round(8 * n / o);
			}
			if (r.bitrateTest) {
				let e = {
					stats: a,
					frag: r,
					part: i,
					id: r.type
				};
				this.onFragBuffered(U.FRAG_BUFFERED, e), r.bitrateTest = !1;
			} else this.lastLoadedFragLevel = r.level;
		}
	}
	onFragBuffered(e, t) {
		let { frag: n, part: r } = t, i = r != null && r.stats.loaded ? r.stats : n.stats;
		if (i.aborted || this.ignoreFragment(n)) return;
		let a = ((n.bitrate || 0) >= 1e5 ? i.parsing.end : i.loading.end) - i.loading.start - Math.min(i.loading.first - i.loading.start, this.bwEstimator.getEstimateTTFB());
		this.bwEstimator.sample(a, i.loaded), i.bwEstimate = this.getBwEstimate(), n.bitrateTest ? this.bitrateTestDelay = a / 1e3 : (this.bitrateTestDelay = 0, this.firstAutoFloor > -1 && this.bwEstimator.canEstimate() && (this.firstAutoFloor = -1));
	}
	ignoreFragment(e) {
		return e.type !== G.MAIN || e.sn === "initSegment";
	}
	clearTimer() {
		this.timer > -1 && (self.clearInterval(this.timer), this.timer = -1);
	}
	get firstAutoLevel() {
		let { hls: e } = this;
		if (!e) return 0;
		let { maxAutoLevel: t, minAutoLevel: n } = e, r = this.getBwEstimate(), i = this.getStarvationDelay(), a = e.config.maxStarvationDelay, o = this.findBestLevel(r, n, t, i / 2, a, 1, 1);
		if (o > -1) return o;
		let s = e.firstLevel, c = this.firstAutoFloor === -1 ? 1e400 : this.firstAutoFloor, l = Math.min(Math.max(s, n), t, c);
		return this.warn(`Could not find best starting auto level. Defaulting to first in playlist ${s} clamped to ${l}`), l;
	}
	get forcedAutoLevel() {
		return this.nextAutoLevelKey ? -1 : this._nextAutoLevel;
	}
	get nextAutoLevel() {
		if (!this.hls) return -1;
		let e = this.forcedAutoLevel, t = this.bwEstimator.canEstimate(), n = this.lastLoadedFragLevel > -1;
		if (e !== -1 && (!t || !n || this.nextAutoLevelKey === this.getAutoLevelKey())) return e;
		let r = t && n ? this.getNextABRAutoLevel() : this.firstAutoLevel;
		if (e !== -1) {
			let t = this.hls.levels;
			if (t.length > Math.max(e, r) && t[e].loadError <= t[r].loadError) return e;
		}
		return this._nextAutoLevel = r, this.nextAutoLevelKey = this.getAutoLevelKey(), r;
	}
	getAutoLevelKey() {
		return `${this.getBwEstimate()}_${this.getStarvationDelay().toFixed(2)}`;
	}
	getNextABRAutoLevel() {
		let { fragCurrent: e, partCurrent: t, hls: n } = this;
		if (!n) return -1;
		if (n.levels.length <= 1) return n.loadLevel;
		let { maxAutoLevel: r, config: i, minAutoLevel: a } = n, o = t ? t.duration : e ? e.duration : 0, s = this.getBwEstimate(), c = this.getStarvationDelay(), l = i.abrBandWidthFactor, u = i.abrBandWidthUpFactor;
		if (c) {
			let e = this.findBestLevel(s, a, r, c, 0, l, u);
			if (e >= 0) return this.rebufferNotice = -1, e;
		}
		let d = o ? Math.min(o, i.maxStarvationDelay) : i.maxStarvationDelay;
		if (!c) {
			let e = this.bitrateTestDelay;
			e && (d = (o ? Math.min(o, i.maxLoadingDelay) : i.maxLoadingDelay) - e, this.info(`bitrate test took ${Math.round(1e3 * e)}ms, set first fragment max fetchDuration to ${Math.round(1e3 * d)} ms`), l = u = 1);
		}
		let f = this.findBestLevel(s, a, r, c, d, l, u);
		if (this.rebufferNotice !== f && (this.rebufferNotice = f, this.info(`${c ? "rebuffering expected" : "buffer is empty"}, optimal quality level ${f}`)), f > -1) return f;
		let p = n.levels[a], m = n.loadLevelObj;
		return m && p?.bitrate < m.bitrate ? a : n.loadLevel;
	}
	getStarvationDelay() {
		let e = this.hls, t = e?.media;
		if (!t) return 1e400;
		let n = t && t.playbackRate !== 0 ? Math.abs(t.playbackRate) : 1, r = e.mainForwardBufferInfo;
		return (r ? r.len : 0) / n;
	}
	getBwEstimate() {
		return this.bwEstimator.getEstimate();
	}
	findBestLevel(e, t, n, r, i, a, o) {
		let { hls: s, lastLoadedFragLevel: c, fragCurrent: l, partCurrent: u } = this;
		if (!s) return -1;
		let d = r + i, f = c === -1 ? s.firstLevel : c, { levels: p, allAudioTracks: m, loadLevel: h, latestLevelDetails: g, config: _ } = s;
		if (p.length === 1) return 0;
		let v = p[f], y = !!(g != null && g.live), b = h === -1 || c === -1, x, S = "SDR", C = v?.frameRate || 0, { audioPreference: w, videoPreference: T } = _, E = this.audioTracksByGroup ||= Ai(m), D = -1;
		if (b) {
			if (this.firstSelection !== -1) return this.firstSelection;
			let r = Oi(this.codecTiers ||= ji(p, E, t, n), S, e, w, T), { codecSet: i, videoRanges: a, minFramerate: o, minBitrate: s, minIndex: c, preferHDR: l } = r;
			D = c, x = i, S = l ? a[a.length - 1] : a[0], C = o, e = Math.max(e, s), this.log(`picked start tier ${Di(r)}`);
		} else x = v?.codecSet, S = v?.videoRange;
		let O = u ? u.duration : l ? l.duration : 0, k = this.bwEstimator.getEstimateTTFB() / 1e3, A = [];
		for (let s = n; s >= t; s--) {
			var j;
			let t = p[s], l = s > f;
			if (!t) continue;
			if ((x && t.codecSet !== x || S && t.videoRange !== S || l && C > t.frameRate || !l && C > 0 && C < t.frameRate || (j = t.supportedResult) != null && (j = j.decodingInfoResults) != null && j.some((e) => e.smooth === !1)) && (!b || s !== D)) {
				A.push(s);
				continue;
			}
			let m = t.details, g = (u ? m?.partTarget : m?.averagetargetduration) || O || 1, v;
			v = l ? o * e : a * e;
			let w = O && r >= O * 2 && i === 0 ? t.averageBitrate : t.maxBitrate, T = this.getTimeToLoadFrag(k, v, w * g, !m || m.live);
			if (v >= w && (s === c || t.loadError === 0 && t.fragmentError === 0 || cn(t, _.errorPenaltyExpireMs)) && (T <= k || !B(T) || y && !this.bitrateTestDelay || T < d)) {
				let e = this.forcedAutoLevel;
				return s !== h && (e === -1 || e !== h) && (A.length && this.trace(`Skipped level(s) ${A.join(",")} of ${n} max with CODECS and VIDEO-RANGE:"${p[A[0]].codecs}" ${p[A[0]].videoRange}; not compatible with "${x}" ${S}`), this.info(`switch candidate:${f}->${s} adjustedbw(${Math.round(v)})-bitrate=${Math.round(v - w)} ttfb:${k.toFixed(1)} avgDuration:${g.toFixed(1)} maxFetchDuration:${d.toFixed(1)} fetchDuration:${T.toFixed(1)} firstSelection:${b} codecSet:${t.codecSet} videoRange:${t.videoRange} hls.loadLevel:${h}`)), b && (this.firstSelection = s), s;
			}
		}
		return -1;
	}
	set nextAutoLevel(e) {
		let t = this.deriveNextAutoLevel(e);
		this._nextAutoLevel !== t && (this.nextAutoLevelKey = "", this._nextAutoLevel = t);
	}
	deriveNextAutoLevel(e) {
		if (!this.hls) return -1;
		let { maxAutoLevel: t, minAutoLevel: n } = this.hls;
		return Math.min(Math.max(e, n), t);
	}
}, Pi = { search: function(e, t) {
	let n = 0, r = e.length - 1, i = null, a = null;
	for (; n <= r;) {
		i = (n + r) / 2 | 0, a = e[i];
		let o = t(a);
		if (o > 0) n = i + 1;
		else if (o < 0) r = i - 1;
		else return a;
	}
	return null;
} };
function Fi(e, t, n) {
	if (t === null || !Array.isArray(e) || !e.length || !B(t) || t < (e[0].programDateTime || 0) || t >= (e[e.length - 1].endProgramDateTime || 0)) return null;
	for (let r = 0; r < e.length; ++r) {
		let i = e[r];
		if (zi(t, n, i)) return i;
	}
	return null;
}
function Ii(e, t, n = 0, r = 0, i = .005) {
	let a = null;
	if (e) {
		a = t[1 + e.sn - t[0].sn] || null;
		let r = e.endDTS - n;
		r > 0 && r < 15e-7 && (n += 15e-7), a && e.level !== a.level && a.end <= e.end && (a = t[2 + e.sn - t[0].sn] || null);
	} else n === 0 && t[0].start === 0 && (a = t[0]);
	if (a && ((!e || e.level === a.level) && Ri(n, r, a) === 0 || Li(a, e, Math.min(i, r)))) return a;
	let o = Pi.search(t, Ri.bind(null, n, r));
	return o && (o !== e || !a) ? o : a;
}
function Li(e, t, n) {
	if (t?.start === 0 && t.level < e.level && (t.endPTS || 0) > 0) {
		let r = t.tagList.reduce((e, t) => (t[0] === "INF" && (e += parseFloat(t[1])), e), n);
		return e.start <= r;
	}
	return !1;
}
function Ri(e = 0, t = 0, n) {
	if (n.start <= e && n.start + n.duration > e) return 0;
	let r = Math.min(t, n.duration + (n.deltaPTS ? n.deltaPTS : 0));
	return n.start + n.duration - r <= e ? 1 : n.start - r > e && n.start ? -1 : 0;
}
function zi(e, t, n) {
	let r = Math.min(t, n.duration + (n.deltaPTS ? n.deltaPTS : 0)) * 1e3;
	return (n.endProgramDateTime || 0) - r > e;
}
function Bi(e, t, n) {
	if (e && e.startCC <= t && e.endCC >= t) {
		let r = e.fragments, { fragmentHint: i } = e;
		i && (r = r.concat(i));
		let a;
		return Pi.search(r, (e) => e.cc < t ? 1 : e.cc > t ? -1 : (a = e, e.end <= n ? 1 : e.start > n ? -1 : 0)), a || null;
	}
	return null;
}
function Vi(e, t) {
	return t === e.endSN && e.fragmentHint ? e.fragmentHint : e.fragments[1 + t - e.startSN] || null;
}
var Hi = {
	DoNothing: 0,
	SendEndCallback: 1,
	SendAlternateToPenaltyBox: 2,
	RemoveAlternatePermanently: 3,
	InsertDiscontinuity: 4,
	RetryRequest: 5
}, Ui = {
	None: 0,
	MoveAllAlternatesMatchingHost: 1,
	MoveAllAlternatesMatchingHDCP: 2,
	MoveAllAlternatesMatchingKey: 4,
	SwitchToSDR: 8,
	ResetMediaSource: 16
}, Wi = class extends dn {
	constructor(e) {
		super("error-controller", e.logger), this.hls = void 0, this.playlistError = 0, this.hls = e, this.registerListeners();
	}
	registerListeners() {
		let e = this.hls;
		e.on(U.ERROR, this.onError, this), e.on(U.MANIFEST_LOADING, this.onManifestLoading, this), e.on(U.LEVEL_UPDATED, this.onLevelUpdated, this);
	}
	unregisterListeners() {
		let e = this.hls;
		e && (e.off(U.ERROR, this.onError, this), e.off(U.ERROR, this.onErrorOut, this), e.off(U.MANIFEST_LOADING, this.onManifestLoading, this), e.off(U.LEVEL_UPDATED, this.onLevelUpdated, this));
	}
	destroy() {
		this.unregisterListeners(), this.hls = null;
	}
	startLoad(e) {}
	stopLoad() {
		this.playlistError = 0;
	}
	getVariantLevelIndex(e) {
		return e?.type === G.MAIN ? e.level : this.getVariantIndex();
	}
	getVariantIndex() {
		var e;
		let t = this.hls, n = t.currentLevel;
		return (e = t.loadLevelObj) != null && e.details || n === -1 ? t.loadLevel : n;
	}
	variantHasKey(e, t) {
		if (e) {
			var n;
			if ((n = e.details) != null && n.hasKey(t)) return !0;
			let r = e.audioGroups;
			if (r) return this.hls.allAudioTracks.filter((e) => r.indexOf(e.groupId) >= 0).some((e) => e.details?.hasKey(t));
		}
		return !1;
	}
	onManifestLoading() {
		this.playlistError = 0;
	}
	onLevelUpdated() {
		this.playlistError = 0;
	}
	onError(e, t) {
		var n;
		if (t.fatal) return;
		let r = this.hls, i = t.context;
		switch (t.details) {
			case H.FRAG_LOAD_ERROR:
			case H.FRAG_LOAD_TIMEOUT:
			case H.KEY_LOAD_ERROR:
			case H.KEY_LOAD_TIMEOUT:
				t.errorAction = this.getFragRetryOrSwitchAction(t);
				return;
			case H.FRAG_PARSING_ERROR: if ((n = t.frag) != null && n.gap) {
				t.errorAction = qi();
				return;
			}
			case H.FRAG_GAP:
			case H.FRAG_DECRYPT_ERROR:
				t.errorAction = this.getFragRetryOrSwitchAction(t), t.errorAction.action = Hi.SendAlternateToPenaltyBox;
				return;
			case H.PLAYLIST_UNCHANGED_ERROR:
			case H.LEVEL_EMPTY_ERROR:
			case H.LEVEL_PARSING_ERROR:
				{
					var a;
					let e = t.parent === G.MAIN ? t.level : r.loadLevel;
					t.details === H.LEVEL_EMPTY_ERROR && (a = t.context) != null && (a = a.levelDetails) != null && a.live ? t.errorAction = this.getPlaylistRetryOrSwitchAction(t, e) : (t.levelRetry = !1, t.errorAction = this.getLevelSwitchAction(t, e));
				}
				return;
			case H.LEVEL_LOAD_ERROR:
			case H.LEVEL_LOAD_TIMEOUT:
				typeof i?.level == "number" && (t.errorAction = this.getPlaylistRetryOrSwitchAction(t, i.level));
				return;
			case H.AUDIO_TRACK_LOAD_ERROR:
			case H.AUDIO_TRACK_LOAD_TIMEOUT:
			case H.SUBTITLE_LOAD_ERROR:
			case H.SUBTITLE_TRACK_LOAD_TIMEOUT:
				if (i) {
					let e = r.loadLevelObj;
					if (e && (i.type === W.AUDIO_TRACK && e.hasAudioGroup(i.groupId) || i.type === W.SUBTITLE_TRACK && e.hasSubtitleGroup(i.groupId))) {
						t.errorAction = this.getPlaylistRetryOrSwitchAction(t, r.loadLevel), t.errorAction.action = Hi.SendAlternateToPenaltyBox, t.errorAction.flags = Ui.MoveAllAlternatesMatchingHost;
						return;
					}
				}
				return;
			case H.KEY_SYSTEM_STATUS_OUTPUT_RESTRICTED:
				t.errorAction = {
					action: Hi.SendAlternateToPenaltyBox,
					flags: Ui.MoveAllAlternatesMatchingHDCP
				};
				return;
			case H.KEY_SYSTEM_SESSION_UPDATE_FAILED:
			case H.KEY_SYSTEM_STATUS_INTERNAL_ERROR:
			case H.KEY_SYSTEM_NO_SESSION:
				t.errorAction = {
					action: Hi.SendAlternateToPenaltyBox,
					flags: Ui.MoveAllAlternatesMatchingKey
				};
				return;
			case H.BUFFER_ADD_CODEC_ERROR:
			case H.REMUX_ALLOC_ERROR:
			case H.BUFFER_APPEND_ERROR:
				t.errorAction ||= this.getLevelSwitchAction(t, t.level);
				return;
			case H.MEDIA_SOURCE_REQUIRES_RESET:
				t.errorAction ||= this.getLevelSwitchAction(t, t.level), t.errorAction.flags |= Ui.ResetMediaSource | Ui.SwitchToSDR;
				return;
			case H.INTERNAL_EXCEPTION:
			case H.BUFFER_APPENDING_ERROR:
			case H.BUFFER_APPEND_NO_PROGRESS:
			case H.BUFFER_FULL_ERROR:
			case H.LEVEL_SWITCH_ERROR:
			case H.BUFFER_STALLED_ERROR:
			case H.BUFFER_SEEK_OVER_HOLE:
			case H.BUFFER_NUDGE_ON_STALL:
				t.errorAction = qi();
				return;
		}
		t.type === V.KEY_SYSTEM_ERROR && (t.levelRetry = !1, t.errorAction = qi());
	}
	getPlaylistRetryOrSwitchAction(e, t) {
		let n = tn(this.hls.config.playlistLoadPolicy, e), r = this.playlistError++;
		if (an(n, r, Qt(e), e.response)) return {
			action: Hi.RetryRequest,
			flags: Ui.None,
			retryConfig: n,
			retryCount: r
		};
		let i = this.getLevelSwitchAction(e, t);
		return n && (i.retryConfig = n, i.retryCount = r), i;
	}
	getFragRetryOrSwitchAction(e) {
		let t = this.hls, n = this.getVariantLevelIndex(e.frag), r = t.levels[n], { fragLoadPolicy: i, keyLoadPolicy: a } = t.config, o = tn($t(e) ? a : i, e), s = t.levels.reduce((e, t) => e + t.fragmentError, 0);
		if (r && (e.details !== H.FRAG_GAP && r.fragmentError++, !en(e) && an(o, s, Qt(e), e.response))) return {
			action: Hi.RetryRequest,
			flags: Ui.None,
			retryConfig: o,
			retryCount: s
		};
		let c = this.getLevelSwitchAction(e, n);
		return o && (c.retryConfig = o, c.retryCount = s), c;
	}
	getLevelSwitchAction(e, t) {
		let n = this.hls;
		t ??= n.loadLevel;
		let r = this.hls.levels[t];
		if (r) {
			let t = e.details;
			r.loadError++, r.loadErrorTime = self.performance.now(), t === H.BUFFER_APPEND_ERROR && r.fragmentError++;
			let o = -1, { levels: s, loadLevel: c, minAutoLevel: l, maxAutoLevel: u } = n;
			!n.autoLevelEnabled && !n.config.preserveManualLevelOnError && (n.loadLevel = -1);
			let d = e.frag?.type, f = (d === G.AUDIO && t === H.FRAG_PARSING_ERROR || e.sourceBufferName === "audio" && Gi(e)) && s.some(({ audioCodec: e }) => r.audioCodec !== e), p = e.sourceBufferName === "video" && Gi(e) && s.some(({ codecSet: e, audioCodec: t }) => r.codecSet !== e && r.audioCodec === t), { type: m, groupId: h } = e.context ?? {};
			for (let g = s.length; g--;) {
				let _ = (g + c) % s.length;
				if (_ !== c && _ >= l && _ <= u && (s[_].loadError === 0 || cn(s[_], n.config.errorPenaltyExpireMs))) {
					var i, a;
					let n = s[_];
					if (t === H.FRAG_GAP && d === G.MAIN && e.frag) {
						let t = s[_].details;
						if (t) {
							let n = Ii(e.frag, t.fragments, e.frag.start);
							if (n != null && n.gap) continue;
						}
					} else if (m === W.AUDIO_TRACK && n.hasAudioGroup(h) || m === W.SUBTITLE_TRACK && n.hasSubtitleGroup(h)) continue;
					else if (d === G.AUDIO && (i = r.audioGroups) != null && i.some((e) => n.hasAudioGroup(e)) || d === G.SUBTITLE && (a = r.subtitleGroups) != null && a.some((e) => n.hasSubtitleGroup(e)) || f && r.audioCodec === n.audioCodec || p && r.codecSet === n.codecSet || !f && r.audioCodec !== n.audioCodec) continue;
					o = _;
					break;
				}
			}
			if (o > -1 && n.loadLevel !== o) return e.levelRetry = !0, this.playlistError = 0, {
				action: Hi.SendAlternateToPenaltyBox,
				flags: Ui.None,
				nextAutoLevel: o
			};
		}
		return {
			action: Hi.SendAlternateToPenaltyBox,
			flags: Ui.MoveAllAlternatesMatchingHost
		};
	}
	onErrorOut(e, t) {
		switch (t.errorAction?.action) {
			case Hi.DoNothing: break;
			case Hi.SendAlternateToPenaltyBox:
				this.sendAlternateToPenaltyBox(t), !t.errorAction.resolved && t.details !== H.FRAG_GAP && t.details !== H.PLAYLIST_UNCHANGED_ERROR && !Ki(t) && (t.fatal = !0);
				break;
			case Hi.RetryRequest:
		}
		(t.errorAction?.flags || 0) & Ui.ResetMediaSource && this.hls.recoverMediaError(), t.fatal && this.hls.stopLoad();
	}
	sendAlternateToPenaltyBox(e) {
		let t = this.hls, n = e.errorAction;
		if (!n) return;
		let r = n.nextAutoLevel;
		if (n.flags === Ui.None) this.switchLevel(e, r);
		else if (n.flags & Ui.SwitchToSDR) {
			let e = this.hls.levels, t = e.length;
			for (let n = t; n--;) e[n].videoRange === "SDR" ? r === void 0 && (r = n) : (e[n].fragmentError++, e[n].loadError++);
		} else if (n.flags & Ui.MoveAllAlternatesMatchingHDCP) {
			let r = this.getVariantLevelIndex(e.frag), i = t.levels[r]?.attrs["HDCP-LEVEL"];
			n.hdcpLevel = i;
			let a = i === "NONE";
			i && !a ? (t.maxHdcpLevel = hi[hi.indexOf(i) - 1], n.resolved = !0, this.warn(`Restricting playback to HDCP-LEVEL of "${t.maxHdcpLevel}" or lower`)) : (a && this.warn("HDCP policy resticted output with HDCP-LEVEL=NONE"), n.flags |= Ui.MoveAllAlternatesMatchingKey);
		}
		if (n.flags & Ui.MoveAllAlternatesMatchingKey) {
			let t = e.decryptdata;
			if (t) {
				let r = this.hls.levels, i = r.length;
				for (let n = i; n--;) this.variantHasKey(r[n], t) && (this.log(`Banned key found in level ${n} (${r[n].bitrate}bps) or audio group "${r[n].audioGroups?.join(",")}" (${e.frag?.type} fragment) ${rr(t.keyId || [])}`), r[n].fragmentError++, r[n].loadError++, this.log(`Removing level ${n} with key error (${e.error})`), this.hls.removeLevel(n));
				let a = e.frag;
				if (this.hls.levels.length < i) n.resolved = !0;
				else if (a && a.type !== G.MAIN) {
					let e = a.decryptdata;
					e && !t.matches(e) && (n.resolved = !0);
				}
			}
		}
		n.resolved || this.switchLevel(e, r);
	}
	switchLevel(e, t) {
		if (t !== void 0 && e.errorAction && (this.warn(`switching to level ${t} after ${e.details}`), this.hls.nextAutoLevel = t, e.errorAction.resolved = !0, this.hls.nextLoadLevel = this.hls.nextAutoLevel, e.details === H.BUFFER_ADD_CODEC_ERROR && e.mimeType && e.sourceBufferName !== "audiovideo")) {
			let t = pi(e.mimeType), n = this.hls.levels;
			for (let r = n.length; r--;) n[r][`${e.sourceBufferName}Codec`] === t && (this.log(`Removing level ${r} for ${e.details} ("${t}" not supported)`), this.hls.removeLevel(r));
		}
	}
};
function Gi(e) {
	let t = e.details;
	return t === H.BUFFER_ADD_CODEC_ERROR || t === H.MEDIA_SOURCE_REQUIRES_RESET || t === H.BUFFER_APPEND_ERROR && !Ki(e);
}
function Ki(e) {
	return e.details === H.BUFFER_APPEND_ERROR && (e.error.name === "QuotaExceededError" || e.error.name === "InvalidStateError");
}
function qi(e) {
	let t = {
		action: Hi.DoNothing,
		flags: Ui.None
	};
	return e && (t.resolved = !0), t;
}
var Ji = /^(\d+)x(\d+)$/, Yi = /(.+?)=(".*?"|.*?)(?:,|$)/g, Xi = class e {
	constructor(t, n) {
		typeof t == "string" && (t = e.parseAttrList(t, n)), qt(this, t);
	}
	get clientAttrs() {
		return Object.keys(this).filter((e) => e.substring(0, 2) === "X-");
	}
	decimalInteger(e) {
		let t = parseInt(this[e], 10);
		return t > 2 ** 53 - 1 ? 1e400 : t;
	}
	hexadecimalInteger(e) {
		if (this[e]) {
			let t = (this[e] || "0x").slice(2);
			t = (t.length & 1 ? "0" : "") + t;
			let n = new Uint8Array(t.length / 2);
			for (let e = 0; e < t.length / 2; e++) n[e] = parseInt(t.slice(e * 2, e * 2 + 2), 16);
			return n;
		}
		return null;
	}
	hexadecimalIntegerAsNumber(e) {
		let t = parseInt(this[e], 16);
		return t > 2 ** 53 - 1 ? 1e400 : t;
	}
	decimalFloatingPoint(e) {
		return parseFloat(this[e]);
	}
	optionalFloat(e, t) {
		let n = this[e];
		return n ? parseFloat(n) : t;
	}
	enumeratedString(e) {
		return this[e];
	}
	enumeratedStringList(e, t) {
		let n = this[e];
		return (n ? n.split(/[ ,]+/) : []).reduce((e, t) => (e[t.toLowerCase()] = !0, e), t);
	}
	bool(e) {
		return this[e] === "YES";
	}
	decimalResolution(e) {
		let t = Ji.exec(this[e]);
		if (t !== null) return {
			width: parseInt(t[1], 10),
			height: parseInt(t[2], 10)
		};
	}
	static parseAttrList(e, t) {
		let n, r = {};
		for (Yi.lastIndex = 0; (n = Yi.exec(e)) !== null;) {
			let i = n[1].trim(), a = n[2], o = a.indexOf("\"") === 0 && a.lastIndexOf("\"") === a.length - 1, s = !1;
			if (o) a = a.slice(1, -1);
			else switch (i) {
				case "IV":
				case "SCTE35-CMD":
				case "SCTE35-IN":
				case "SCTE35-OUT": s = !0;
			}
			if (!(t && (o || s)) && !s && !o) switch (i) {
				case "CLOSED-CAPTIONS": if (a === "NONE") break;
				case "ALLOWED-CPC":
				case "CLASS":
				case "ASSOC-LANGUAGE":
				case "AUDIO":
				case "BYTERANGE":
				case "CHANNELS":
				case "CHARACTERISTICS":
				case "CODECS":
				case "DATA-ID":
				case "END-DATE":
				case "GROUP-ID":
				case "ID":
				case "IMPORT":
				case "INSTREAM-ID":
				case "KEYFORMAT":
				case "KEYFORMATVERSIONS":
				case "LANGUAGE":
				case "NAME":
				case "PATHWAY-ID":
				case "QUERYPARAM":
				case "RECENTLY-REMOVED-DATERANGES":
				case "SERVER-URI":
				case "STABLE-RENDITION-ID":
				case "STABLE-VARIANT-ID":
				case "START-DATE":
				case "SUBTITLES":
				case "SUPPLEMENTAL-CODECS":
				case "URI":
				case "VALUE":
				case "VIDEO":
				case "X-ASSET-LIST":
				case "X-ASSET-URI": q.warn(`${e}: attribute ${i} is missing quotes`);
			}
			r[i] = a;
		}
		return r;
	}
}, Zi = "com.apple.hls.interstitial";
function Qi(e) {
	return e !== "ID" && e !== "CLASS" && e !== "CUE" && e !== "START-DATE" && e !== "DURATION" && e !== "END-DATE" && e !== "END-ON-NEXT";
}
function $i(e) {
	return e === "SCTE35-OUT" || e === "SCTE35-IN" || e === "SCTE35-CMD";
}
var ea = class {
	constructor(e, t, n = 0) {
		if (this.attr = void 0, this.tagAnchor = void 0, this.tagOrder = void 0, this._startDate = void 0, this._endDate = void 0, this._dateAtEnd = void 0, this._cue = void 0, this._badValueForSameId = void 0, this.tagAnchor = t?.tagAnchor || null, this.tagOrder = t?.tagOrder ?? n, t) {
			let n = t.attr;
			for (let t in n) if (Object.prototype.hasOwnProperty.call(e, t) && e[t] !== n[t]) {
				q.warn(`DATERANGE tag attribute: "${t}" does not match for tags with ID: "${e.ID}"`), this._badValueForSameId = t;
				break;
			}
			e = qt(new Xi({}), n, e);
		}
		if (this.attr = e, t ? (this._startDate = t._startDate, this._cue = t._cue, this._endDate = t._endDate, this._dateAtEnd = t._dateAtEnd) : this._startDate = new Date(e["START-DATE"]), "END-DATE" in e) {
			let n = t?.endDate || new Date(e["END-DATE"]);
			B(n.getTime()) && (this._endDate = n);
		}
	}
	get id() {
		return this.attr.ID;
	}
	get class() {
		return this.attr.CLASS;
	}
	get cue() {
		let e = this._cue;
		return e === void 0 ? this._cue = this.attr.enumeratedStringList(this.attr.CUE ? "CUE" : "X-CUE", {
			pre: !1,
			post: !1,
			once: !1
		}) : e;
	}
	get startTime() {
		let { tagAnchor: e } = this;
		return e === null || e.programDateTime === null ? (q.warn(`Expected tagAnchor Fragment with PDT set for DateRange "${this.id}": ${e}`), NaN) : e.start + (this.startDate.getTime() - e.programDateTime) / 1e3;
	}
	get startDate() {
		return this._startDate;
	}
	get endDate() {
		let e = this._endDate || this._dateAtEnd;
		if (e) return e;
		let t = this.duration;
		return t === null ? null : this._dateAtEnd = new Date(this._startDate.getTime() + t * 1e3);
	}
	get duration() {
		if ("DURATION" in this.attr) {
			let e = this.attr.decimalFloatingPoint("DURATION");
			if (B(e)) return e;
		} else if (this._endDate) return (this._endDate.getTime() - this._startDate.getTime()) / 1e3;
		return null;
	}
	get plannedDuration() {
		return "PLANNED-DURATION" in this.attr ? this.attr.decimalFloatingPoint("PLANNED-DURATION") : null;
	}
	get endOnNext() {
		return this.attr.bool("END-ON-NEXT");
	}
	get isInterstitial() {
		return this.class === Zi;
	}
	get isValid() {
		return !!this.id && !this._badValueForSameId && B(this.startDate.getTime()) && (this.duration === null || this.duration >= 0) && (!this.endOnNext || !!this.class) && (!this.attr.CUE || !this.cue.pre && !this.cue.post || this.cue.pre !== this.cue.post) && (!this.isInterstitial || "X-ASSET-URI" in this.attr || "X-ASSET-LIST" in this.attr);
	}
	get invalidReason() {
		return this.id ? this._badValueForSameId ? `Date range ${this._badValueForSameId} mismatch` : B(this.startDate.getTime()) ? this.isInterstitial && !("X-ASSET-URI" in this.attr || "X-ASSET-LIST" in this.attr) ? "Interstitial Date range missing X-ASSET-(LIST|URI)" : this.isValid ? null : "Unknown (check DURATION(|END|NEXT), CLASS, and CUE)" : "Date range invalid start date" : "Missing ID";
	}
}, ta = 10, na = class {
	constructor(e) {
		this.PTSKnown = !1, this.alignedSliding = !1, this.averagetargetduration = void 0, this.endCC = 0, this.endSN = 0, this.fragments = void 0, this.fragmentHint = void 0, this.partList = null, this.dateRanges = void 0, this.dateRangeTagCount = 0, this.live = !0, this.iframesOnly = !1, this.requestScheduled = -1, this.ageHeader = 0, this.advancedDateTime = void 0, this.updated = !0, this.advanced = !0, this.misses = 0, this.startCC = 0, this.startSN = 0, this.startTimeOffset = null, this.targetduration = 0, this.totalduration = 0, this.type = null, this.url = void 0, this.m3u8 = "", this.version = null, this.canBlockReload = !1, this.canSkipUntil = 0, this.canSkipDateRanges = !1, this.skippedSegments = 0, this.recentlyRemovedDateranges = void 0, this.partHoldBack = 0, this.holdBack = 0, this.partTarget = 0, this.preloadHint = void 0, this.renditionReports = void 0, this.tuneInGoal = 0, this.deltaUpdateFailed = void 0, this.driftStartTime = 0, this.driftEndTime = 0, this.driftStart = 0, this.driftEnd = 0, this.encryptedFragments = void 0, this.playlistParsingError = null, this.variableList = null, this.hasVariableRefs = !1, this.appliedTimelineOffset = void 0, this.fragments = [], this.encryptedFragments = [], this.dateRanges = {}, this.url = e;
	}
	reloaded(e) {
		if (!e) {
			this.advanced = !0, this.updated = !0;
			return;
		}
		let t = this.lastPartSn - e.lastPartSn, n = this.lastPartIndex - e.lastPartIndex;
		this.updated = this.endSN !== e.endSN || !!n || !!t || !this.live, this.advanced = this.endSN > e.endSN || t > 0 || t === 0 && n > 0, this.misses = this.updated || this.advanced ? 0 : e.misses + 1;
	}
	hasKey(e) {
		return this.encryptedFragments.some((t) => {
			let n = t.decryptdata;
			return n ||= (t.setKeyFormat(e.keyFormat), t.decryptdata), !!n && e.matches(n);
		});
	}
	get hasProgramDateTime() {
		return this.fragments.length ? B(this.fragments[this.fragments.length - 1].programDateTime) : !1;
	}
	get levelTargetDuration() {
		return this.averagetargetduration || this.targetduration || ta;
	}
	get drift() {
		let e = this.driftEndTime - this.driftStartTime;
		return e > 0 ? (this.driftEnd - this.driftStart) * 1e3 / e : 1;
	}
	get edge() {
		return this.partEnd || this.fragmentEnd;
	}
	get partEnd() {
		var e;
		return (e = this.partList) != null && e.length ? this.partList[this.partList.length - 1].end : this.fragmentEnd;
	}
	get fragmentEnd() {
		return this.fragments.length ? this.fragments[this.fragments.length - 1].end : 0;
	}
	get fragmentStart() {
		return this.fragments.length ? this.fragments[0].start : 0;
	}
	get age() {
		return this.advancedDateTime ? Math.max(Date.now() - this.advancedDateTime, 0) / 1e3 : 0;
	}
	get lastPartIndex() {
		var e;
		return (e = this.partList) != null && e.length ? this.partList[this.partList.length - 1].index : -1;
	}
	get maxPartIndex() {
		let e = this.partList;
		if (e) {
			let t = this.lastPartIndex;
			if (t !== -1) {
				for (let n = e.length; n--;) if (e[n].index > t) return e[n].index;
				return t;
			}
		}
		return 0;
	}
	get lastPartSn() {
		var e;
		return (e = this.partList) != null && e.length ? this.partList[this.partList.length - 1].fragment.sn : this.endSN;
	}
	get expired() {
		if (this.live && this.advancedDateTime !== void 0 && this.misses < 3) {
			let e = this.partEnd - this.fragmentStart;
			return this.age > Math.max(e, this.totalduration) + this.levelTargetDuration;
		}
		return !1;
	}
	get partsExpired() {
		return this.live && this.partTarget && this.advancedDateTime !== void 0 && this.misses < 3 ? this.age > (this.partHoldBack || this.partTarget * 3) * 1.5 : !1;
	}
};
function ra(e, t) {
	return e.length === t.length && !e.some((e, n) => e !== t[n]);
}
function ia(e, t) {
	return !e && !t ? !0 : !e || !t ? !1 : ra(e, t);
}
var aa = {
	cbc: 0,
	ctr: 1
};
function oa(e) {
	return e === "AES-128" || e === "AES-256" || e === "AES-256-CTR";
}
function sa(e) {
	switch (e) {
		case "AES-128":
		case "AES-256": return aa.cbc;
		case "AES-256-CTR": return aa.ctr;
		default: throw Error(`invalid full segment method ${e}`);
	}
}
var ca = {}, la = class e {
	static clearKeyUriToKeyIdMap() {
		ca = {};
	}
	static setKeyIdForUri(e, t) {
		ca[e] = t;
	}
	static addKeyIdForUri(e) {
		let t = Object.keys(ca).length % (2 ** 53 - 1), n = /* @__PURE__ */ new Uint8Array(16);
		return new DataView(n.buffer, 12, 4).setUint32(0, t), ca[e] = n, n;
	}
	constructor(e, t, n, r = [1], i = null, a) {
		this.uri = void 0, this.method = void 0, this.keyFormat = void 0, this.keyFormatVersions = void 0, this.encrypted = void 0, this.isCommonEncryption = void 0, this.iv = null, this.key = null, this.keyId = null, this.pssh = null, this.scheme = void 0, this.method = e, this.uri = t, this.keyFormat = n, this.keyFormatVersions = r, this.iv = i, this.encrypted = e ? e !== "NONE" : !1, this.isCommonEncryption = this.encrypted && !oa(e), a != null && a.startsWith("0x") && (this.keyId = new Uint8Array(ir(a)));
	}
	matches(e) {
		return e.uri === this.uri && e.method === this.method && e.encrypted === this.encrypted && e.keyFormat === this.keyFormat && ra(e.keyFormatVersions, this.keyFormatVersions) && ia(e.iv, this.iv) && ia(e.keyId, this.keyId);
	}
	isSupported() {
		if (this.method) {
			if (oa(this.method) || this.method === "NONE") return !0;
			if (this.keyFormat === "identity") return this.method === "SAMPLE-AES";
		}
		return !1;
	}
	getDecryptData(t, n) {
		if (!this.encrypted || !this.uri) return null;
		if (oa(this.method)) {
			let n = this.iv;
			return n ||= (typeof t != "number" && (q.warn(`missing IV for initialization segment with method="${this.method}" - compliance issue`), t = 0), ua(t)), new e(this.method, this.uri, "identity", this.keyFormatVersions, n);
		}
		return this;
	}
};
function ua(e) {
	let t = /* @__PURE__ */ new Uint8Array(16);
	for (let n = 12; n < 16; n++) t[n] = e >> 8 * (15 - n) & 255;
	return t;
}
var da = /#EXT-X-STREAM-INF:([^\r\n]*)(?:[\r\n](?:#[^\r\n]*)?)*([^\r\n]+)|#EXT-X-(I-FRAME-STREAM-INF|SESSION-DATA|SESSION-KEY|DEFINE|CONTENT-STEERING|START):([^\r\n]*)(?:[\r\n]+|$)/g, fa = /#EXT-X-MEDIA:(.*)/g, pa = /^#EXT(?:INF|-X-TARGETDURATION):/m, ma = /* @__PURE__ */ RegExp("#EXTINF:\\s*(\\d+(?:\\.\\d*)?|\\.\\d+)?(?:,(.*)\\s+)?|(?!#) *(\\S[^\\r\\n]*)|#.*", "g"), ha = /* @__PURE__ */ RegExp("#EXT-X-(PROGRAM-DATE-TIME|BYTERANGE|DATERANGE|DEFINE|KEY|MAP|PART|PART-INF|PLAYLIST-TYPE|PRELOAD-HINT|RENDITION-REPORT|SERVER-CONTROL|SKIP|START):(.+)|#EXT-X-(BITRATE|DISCONTINUITY-SEQUENCE|MEDIA-SEQUENCE|TARGETDURATION|VERSION): *(\\d+)|#EXT-X-(DISCONTINUITY|ENDLIST|GAP|INDEPENDENT-SEGMENTS|I-FRAMES-ONLY)|(#)([^:]*):(.*)|(#)(.*)(?:.*)\\r?\\n?"), ga = class e {
	static findGroup(e, t) {
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (r.id === t) return r;
		}
	}
	static resolve(e, t) {
		return It.buildAbsoluteURL(t, e, { alwaysNormalize: !0 });
	}
	static isMediaPlaylist(e) {
		return pa.test(e);
	}
	static parseMasterPlaylist(t, n) {
		let r = {
			contentSteering: null,
			levels: [],
			iframeVariants: [],
			playlistParsingError: null,
			sessionData: null,
			sessionKeys: null,
			startTimeOffset: null,
			variableList: null,
			hasVariableRefs: !1
		}, i = [];
		if (da.lastIndex = 0, !t.startsWith("#EXTM3U")) return r.playlistParsingError = /* @__PURE__ */ Error("no EXTM3U delimiter"), r;
		let a;
		for (; (a = da.exec(t)) != null;) if (a[1]) {
			let e = _a(new Xi(a[1], r), a[2], n, r, i);
			e && r.levels.push(e);
		} else if (a[3]) {
			let t = a[3], o = a[4];
			switch (t) {
				case "I-FRAME-STREAM-INF":
					{
						let e = new Xi(o, r), t = _a(e, e.URI, n, r, i, !0);
						t && r.iframeVariants.push(t);
					}
					break;
				case "SESSION-DATA": {
					let e = new Xi(o, r), t = e["DATA-ID"];
					t && (r.sessionData === null && (r.sessionData = {}), r.sessionData[t] = e);
					break;
				}
				case "SESSION-KEY": {
					let e = ba(o, n, r);
					e.encrypted && e.isSupported() ? (r.sessionKeys === null && (r.sessionKeys = []), r.sessionKeys.push(e)) : q.warn(`[Keys] Ignoring invalid EXT-X-SESSION-KEY tag: "${o}"`);
					break;
				}
				case "DEFINE": break;
				case "CONTENT-STEERING": {
					let t = new Xi(o, r);
					r.contentSteering = {
						uri: e.resolve(t["SERVER-URI"], n),
						pathwayId: t["PATHWAY-ID"] || "."
					};
					break;
				}
				case "START": r.startTimeOffset = xa(o);
			}
		}
		return r.levels = i.length > 0 && i.length < r.levels.length ? i : r.levels, r.levels.length === 0 && (r.playlistParsingError = /* @__PURE__ */ Error("no levels found in manifest")), r;
	}
	static parseMasterPlaylistMedia(t, n, r) {
		let i, a = {}, o = r.levels, s = {
			AUDIO: o.map((e) => ({
				id: e.attrs.AUDIO,
				audioCodec: e.audioCodec
			})),
			SUBTITLES: o.map((e) => ({
				id: e.attrs.SUBTITLES,
				textCodec: e.textCodec
			})),
			"CLOSED-CAPTIONS": []
		}, c = 0;
		for (fa.lastIndex = 0; (i = fa.exec(t)) !== null;) {
			let t = new Xi(i[1], r), o = t.TYPE;
			if (o) {
				let r = s[o], i = a[o] || [];
				a[o] = i;
				let l = t.LANGUAGE, u = t["ASSOC-LANGUAGE"], d = t.CHANNELS, f = t.CHARACTERISTICS, p = t["INSTREAM-ID"], m = {
					attrs: t,
					bitrate: 0,
					id: c++,
					groupId: t["GROUP-ID"] || "",
					name: t.NAME || l || "",
					type: o,
					default: t.bool("DEFAULT"),
					autoselect: t.bool("AUTOSELECT"),
					forced: t.bool("FORCED"),
					lang: l,
					url: t.URI ? e.resolve(t.URI, n) : ""
				};
				if (u && (m.assocLang = u), d && (m.channels = d), f && (m.characteristics = f), p && (m.instreamId = p), r != null && r.length) {
					let t = e.findGroup(r, m.groupId) || r[0];
					Ca(m, t, "audioCodec"), Ca(m, t, "textCodec");
				}
				i.push(m);
			}
		}
		return a;
	}
	static parseLevelPlaylist(e, t, n, r, i, a) {
		let o = { url: t }, s = new na(t), c = s.fragments, l = [], u = null, d = 0, f = 0, p = 0, m = 0, h = 0, g = null, _ = new Ht(r, o), v, y, b, x = -1, S = !1, C = null, w;
		if (ma.lastIndex = 0, s.m3u8 = e, s.hasVariableRefs = !1, ma.exec(e)?.[0] !== "#EXTM3U") return s.playlistParsingError = /* @__PURE__ */ Error("Missing format identifier #EXTM3U"), s;
		for (; (v = ma.exec(e)) !== null;) {
			S && (S = !1, _ = new Ht(r, o), _.playlistOffset = p, _.setStart(p), _.sn = d, _.cc = m, h && (_.bitrate = h), _.level = n, u && (_.initSegment = u, u.rawProgramDateTime && (_.rawProgramDateTime = u.rawProgramDateTime, u.rawProgramDateTime = null), C &&= (_.setByteRange(C), null)));
			let e = v[1];
			if (e) {
				_.duration = parseFloat(e);
				let t = (" " + v[2]).slice(1);
				_.title = t || null, _.tagList.push(t ? [
					"INF",
					e,
					t
				] : ["INF", e]);
			} else if (v[3]) {
				if (B(_.duration)) {
					_.playlistOffset = p, _.setStart(p), b && Da(_, b, s), _.sn = d, _.level = n, _.cc = m;
					let e = (" " + v[3]).slice(1);
					_.relurl = e, Ta(_, g, l), g = _, p += _.duration, d++, f = 0;
					let t = _.byteRange;
					if (t.length === 2 && (_.bitrate = (t[1] - t[0]) * 8 / _.duration | 0), s.iframesOnly && t[0] && u?.cc !== m) {
						let e = new Ht(r, o);
						e.relurl = _.relurl, e.setByteRange(`${Math.min(t[0], 1316)}@0`), e.level = n, e.sn = "initSegment", b && (e.levelkeys = b, b.identity && (e._decryptdata = b.identity.getDecryptData(0))), u = e, _.initSegment = u;
					}
					c.push(_), S = !0;
				}
			} else {
				if (v = v[0].match(ha), !v) {
					q.warn("No matches on slow regex match for level playlist!");
					continue;
				}
				for (y = 1; y < v.length && v[y] === void 0; y++);
				let e = (" " + v[y]).slice(1), i = (" " + v[y + 1]).slice(1), a = v[y + 2] ? (" " + v[y + 2]).slice(1) : null;
				switch (e) {
					case "BYTERANGE":
						g ? _.setByteRange(i, g) : _.setByteRange(i);
						break;
					case "PROGRAM-DATE-TIME":
						_.rawProgramDateTime = i, _.tagList.push(["PROGRAM-DATE-TIME", i]), x === -1 && (x = c.length);
						break;
					case "PLAYLIST-TYPE":
						s.type && Oa(s, e, v), s.type = i.toUpperCase();
						break;
					case "MEDIA-SEQUENCE":
						s.startSN === 0 ? g !== null && ka(s, e, v) : Oa(s, e, v), s.startSN = parseInt(i), d = s.startSN + s.skippedSegments;
						break;
					case "SKIP": {
						s.skippedSegments && Oa(s, e, v);
						let t = new Xi(i, s), n = t.decimalInteger("SKIPPED-SEGMENTS");
						if (B(n)) {
							s.skippedSegments += n;
							for (let e = n; e--;) c.push(null);
							d += n;
						}
						let r = t.enumeratedString("RECENTLY-REMOVED-DATERANGES");
						r && (s.recentlyRemovedDateranges = (s.recentlyRemovedDateranges || []).concat(r.split("	")));
						break;
					}
					case "TARGETDURATION":
						s.targetduration !== 0 && Oa(s, e, v), s.targetduration = Math.max(parseInt(i), 1);
						break;
					case "VERSION":
						s.version !== null && Oa(s, e, v), s.version = parseInt(i);
						break;
					case "INDEPENDENT-SEGMENTS": break;
					case "I-FRAMES-ONLY":
						s.iframesOnly = !0;
						break;
					case "ENDLIST":
						s.live || Oa(s, e, v), s.live = !1;
						break;
					case "#":
						(i || a) && _.tagList.push(a ? [i, a] : [i]);
						break;
					case "DISCONTINUITY":
						m++, _.tagList.push(["DIS"]);
						break;
					case "GAP":
						_.gap = !0, _.tagList.push([e]);
						break;
					case "BITRATE":
						_.tagList.push([e, i]), h = parseInt(i) * 1e3, B(h) ? _.bitrate = h : h = 0;
						break;
					case "DATERANGE": {
						let e = new Xi(i, s), t = new ea(e, s.dateRanges[e.ID], s.dateRangeTagCount);
						s.dateRangeTagCount++, t.isValid || s.skippedSegments ? s.dateRanges[t.id] = t : q.log(`Ignoring invalid DATERANGE tag: ${t.invalidReason}: ${i}`), _.tagList.push(["EXT-X-DATERANGE", i]);
						break;
					}
					case "DEFINE": break;
					case "DISCONTINUITY-SEQUENCE":
						s.startCC !== 0 && Oa(s, e, v), s.startCC = m = parseInt(i), c.forEach((e) => e && (e.cc = m));
						break;
					case "KEY": {
						let e = ba(i, t, s);
						if (e.isSupported()) {
							if (e.method === "NONE") {
								b = void 0;
								break;
							}
							b ||= {};
							let t = b[e.keyFormat];
							t != null && t.matches(e) || (t && (b = qt({}, b)), b[e.keyFormat] = e);
						} else q.warn(`[Keys] Ignoring unsupported EXT-X-KEY tag: "${i}" (light build)`);
						break;
					}
					case "START":
						s.startTimeOffset = xa(i);
						break;
					case "MAP": {
						let e = new Xi(i, s);
						if (_.duration) {
							let t = new Ht(r, o);
							Ea(t, e, n, b), u = t, _.initSegment = u, u.rawProgramDateTime && !_.rawProgramDateTime && (_.rawProgramDateTime = u.rawProgramDateTime);
						} else {
							let t = _.byteRangeEndOffset;
							if (t) {
								let e = _.byteRangeStartOffset;
								C = `${t - e}@${e}`;
							} else C = null;
							Ea(_, e, n, b), u = _, S = !0;
						}
						u.cc = m;
						break;
					}
					case "SERVER-CONTROL":
						w && Oa(s, e, v), w = new Xi(i), s.canBlockReload = w.bool("CAN-BLOCK-RELOAD"), s.canSkipUntil = w.optionalFloat("CAN-SKIP-UNTIL", 0), s.canSkipDateRanges = s.canSkipUntil > 0 && w.bool("CAN-SKIP-DATERANGES"), s.partHoldBack = w.optionalFloat("PART-HOLD-BACK", 0), s.holdBack = w.optionalFloat("HOLD-BACK", 0);
						break;
					case "PART-INF":
						s.partTarget && Oa(s, e, v), s.partTarget = new Xi(i).decimalFloatingPoint("PART-TARGET");
						break;
					case "PART": {
						let e = s.partList;
						e ||= s.partList = [];
						let t = f > 0 ? e[e.length - 1] : void 0, n = f++, r = new Ut(new Xi(i, s), _, o, n, t);
						e.push(r), _.duration += r.duration;
						break;
					}
					case "PRELOAD-HINT":
						s.preloadHint = new Xi(i, s);
						break;
					case "RENDITION-REPORT": {
						let e = new Xi(i, s);
						s.renditionReports = s.renditionReports || [], s.renditionReports.push(e);
						break;
					}
					default: q.warn(`line parsed but not handled: ${v}`);
				}
			}
		}
		g && !g.relurl ? (c.pop(), p -= g.duration, s.partList && (s.fragmentHint = g)) : s.partList && (Ta(_, g, l), _.cc = m, s.fragmentHint = _, b && Da(_, b, s)), s.targetduration || (s.playlistParsingError = /* @__PURE__ */ Error("Missing Target Duration"));
		let T = c.length, E = c[0], D = c[T - 1];
		if (p += s.skippedSegments * s.targetduration, p > 0 && T && D) {
			s.averagetargetduration = p / T;
			let e = D.sn;
			s.endSN = e === "initSegment" ? 0 : e, s.live || (D.endList = !0), x > 0 && (wa(c, x, x > T - 1 ? _ : null), E && l.unshift(E));
		}
		return s.fragmentHint && (p += s.fragmentHint.duration), s.totalduration = p, l.length && s.dateRangeTagCount && E && va(l, s), s.endCC = m, s;
	}
};
function _a(e, t, n, r, i, a) {
	var o;
	if (t === void 0) return null;
	let s = t, c = {
		attrs: e,
		bitrate: e.decimalInteger("BANDWIDTH") || e.decimalInteger("AVERAGE-BANDWIDTH"),
		name: e.NAME,
		url: ga.resolve(s, n)
	}, l = e.decimalResolution("RESOLUTION");
	l && (c.width = l.width, c.height = l.height), Sa(e.CODECS, c);
	let u = e["SUPPLEMENTAL-CODECS"];
	return u && (c.supplemental = {}, Sa(u, c.supplemental)), (o = c.unknownCodecs) != null && o.length || i.push(c), a && (c.iframes = !0), c;
}
function va(e, t) {
	let n = e.length;
	if (!n) {
		if (t.hasProgramDateTime) {
			let r = t.fragments[t.fragments.length - 1];
			e.push(r), n++;
		} else return;
	}
	let r = e[n - 1], i = t.live ? 1e400 : t.totalduration, a = Object.keys(t.dateRanges);
	for (let o = a.length; o--;) {
		let s = t.dateRanges[a[o]], c = s.startDate.getTime();
		s.tagAnchor = r.ref;
		for (let r = n; r-- && !(e[r]?.sn < t.startSN);) {
			let n = ya(t, c, e, r, i);
			if (n) {
				s.tagAnchor = n.ref;
				break;
			}
		}
	}
}
function ya(e, t, n, r, i) {
	let a = n[r];
	if (a) {
		let o = a.programDateTime;
		if ((t >= o || r === 0) && t <= o + ((n[r + 1]?.start || i) - a.start) * 1e3) {
			let i = a.sn - e.startSN, o = e.fragments;
			if (i >= 0 && i < o.length) {
				if (o.length > n.length) {
					let a = n[r + 1] || o[o.length - 1], s = Math.min(a.sn - e.startSN, o.length - 1);
					for (let e = s; e > i; e--) {
						let n = o[e].programDateTime;
						if (t >= n && t < n + o[e].duration * 1e3) return o[e];
					}
				}
				return o[i];
			}
		}
	}
	return null;
}
function ba(e, t, n) {
	let r = new Xi(e, n), i = r.METHOD ?? "", a = r.URI, o = r.hexadecimalInteger("IV"), s = r.KEYFORMATVERSIONS, c = r.KEYFORMAT ?? "identity";
	return a && r.IV && !o && q.error(`Invalid IV: ${r.IV}`), new la(i, a ? ga.resolve(a, t) : "", c, (s || "1").split("/").map(Number).filter(Number.isFinite), o, r.KEYID);
}
function xa(e) {
	let t = new Xi(e).decimalFloatingPoint("TIME-OFFSET");
	return B(t) ? t : null;
}
function Sa(e, t) {
	let n = (e || "").split(/[ ,]+/).filter((e) => e);
	[
		"video",
		"audio",
		"text",
		"image"
	].forEach((e) => {
		let r = n.filter((t) => Qr(t, e));
		r.length && (t[`${e}Codec`] = r.map((e) => e.split("/")[0]).join(","), n = n.filter((e) => r.indexOf(e) === -1));
	}), t.unknownCodecs = n;
}
function Ca(e, t, n) {
	let r = t[n];
	r && (e[n] = r);
}
function wa(e, t, n) {
	if (n ||= e[t], n) for (let r = t; r--;) {
		let t = e[r];
		if (!t) return;
		t.programDateTime = n.programDateTime - t.duration * 1e3, n = t;
	}
}
function Ta(e, t, n) {
	e.rawProgramDateTime ? n.push(e) : t != null && t.programDateTime && (e.programDateTime = t.endProgramDateTime);
}
function Ea(e, t, n, r) {
	e.relurl = t.URI, t.BYTERANGE && e.setByteRange(t.BYTERANGE), e.level = n, e.sn = "initSegment", r && (e.levelkeys = r), e.initSegment = null;
}
function Da(e, t, n) {
	e.levelkeys = t;
	let { encryptedFragments: r } = n;
	(!r.length || r[r.length - 1].levelkeys !== t) && Object.keys(t).some((e) => t[e].isCommonEncryption) && r.push(e);
}
function Oa(e, t, n) {
	e.playlistParsingError = /* @__PURE__ */ Error(`#EXT-X-${t} must not appear more than once (${n[0]})`);
}
function ka(e, t, n) {
	e.playlistParsingError = /* @__PURE__ */ Error(`#EXT-X-${t} must appear before the first Media Segment (${n[0]})`);
}
function Aa(e, t) {
	let n = t.startPTS;
	if (B(n)) {
		let r = 0, i;
		t.sn > e.sn ? (r = n - e.start, i = e) : (r = e.start - n, i = t), i.duration !== r && i.setDuration(r);
	} else t.sn > e.sn ? e.cc === t.cc && e.minEndPTS ? t.setStart(e.start + (e.minEndPTS - e.start)) : t.setStart(e.start + e.duration) : t.setStart(Math.max(e.start - t.duration, 0));
}
function ja(e, t, n, r, i, a, o, s) {
	r - n <= 0 && (s.warn("Fragment should have a positive duration", t), r = n + t.duration, a = i + t.duration);
	let c = n, l = r, u = t.startPTS, d = t.endPTS;
	if (B(u)) {
		let o = Math.abs(u - n);
		e && o > e.totalduration ? s.warn(`media timestamps and playlist times differ by ${o}s for level ${t.level} ${e.url}`) : t.deltaPTS = B(t.deltaPTS) ? Math.max(o, t.deltaPTS) : o, c = Math.max(n, u), n = Math.min(n, u), i = t.startDTS === void 0 ? i : Math.min(i, t.startDTS), l = Math.min(r, d), r = Math.max(r, d), a = t.endDTS === void 0 ? a : Math.max(a, t.endDTS);
	}
	let f = n - t.start;
	return t.start !== 0 && t.setStart(n), t.setDuration(r - t.start), t.startPTS = n, t.maxStartPTS = c, t.startDTS = i, t.endPTS = r, t.minEndPTS = l, t.endDTS = a, Ma(e, t, f);
}
function Ma(e, t, n) {
	let r = t.sn;
	if (!e || r < e.startSN || r > (e.fragmentHint?.sn || e.endSN)) return 0;
	let i, a = r - e.startSN, o = e.fragments;
	for (o[a] = t, i = a; i > 0; i--) Aa(o[i], o[i - 1]);
	for (i = a; i < o.length - 1; i++) Aa(o[i], o[i + 1]);
	return e.fragmentHint && Aa(o[o.length - 1], e.fragmentHint), e.PTSKnown = e.alignedSliding = !0, n;
}
function Na(e, t, n) {
	if (e === t) return;
	let r = null, i = e.fragments;
	for (let e = i.length - 1; e >= 0; e--) {
		let t = i[e].initSegment;
		if (t) {
			r = t;
			break;
		}
	}
	e.fragmentHint && delete e.fragmentHint.endPTS;
	let a;
	Ia(e, t, (e, n, i, o) => {
		if (n.cc !== e.cc && (e.cc > n.cc || t.skippedSegments)) {
			let r = e.cc - n.cc;
			for (let e = i; e < o.length; e++) o[e].cc += r;
			t.endCC = o[o.length - 1].cc;
		}
		B(e.startPTS) && B(e.endPTS) && (n.setStart(n.startPTS = e.startPTS), n.startDTS = e.startDTS, n.maxStartPTS = e.maxStartPTS, n.endPTS = e.endPTS, n.endDTS = e.endDTS, n.minEndPTS = e.minEndPTS, n.setDuration(e.endPTS - e.startPTS), n.duration && (a = n), t.PTSKnown = t.alignedSliding = !0), e.hasStreams && (n.elementaryStreams = e.elementaryStreams), n.loader = e.loader, n.gap = e.gap || n.gap, e.hasStats && (n.stats = e.stats), e.initSegment && (n.initSegment = e.initSegment, r = e.initSegment);
	});
	let o = t.fragments, s = t.fragmentHint ? o.concat(t.fragmentHint) : o;
	if (r && s.forEach((e) => {
		e && (!e.initSegment || e.initSegment.relurl === r?.relurl) && (e.initSegment = r);
	}), t.skippedSegments) {
		if (t.deltaUpdateFailed = o.some((e) => !e), t.deltaUpdateFailed) {
			n.warn("[level-helper] Previous playlist missing segments skipped in delta playlist");
			for (let e = t.skippedSegments; e--;) o.shift();
			t.startSN = o[0].sn;
		} else {
			t.canSkipDateRanges && (t.dateRanges = Pa(e.dateRanges, t, n));
			let r = e.fragments.filter((e) => e.rawProgramDateTime);
			if (e.hasProgramDateTime && !t.hasProgramDateTime) for (let e = 1; e < s.length; e++) s[e].programDateTime === null && Ta(s[e], s[e - 1], r);
			va(r, t);
		}
		t.endCC = o[o.length - 1].cc;
	} else if (t.startSN > e.endSN && o[0].cc < e.endCC) {
		let n = e.endCC - o[0].cc;
		s.forEach((e) => {
			e.cc += n;
		}), t.endCC += n;
	}
	if (t.startCC ||= Va(e, t.startSN - 1)?.cc ?? o[0].cc, Fa(e.partList, t.partList, (e, t) => {
		t.elementaryStreams = e.elementaryStreams, t.stats = e.stats, t.gap = e.gap || t.gap;
	}), a) {
		let e = t.iframesOnly && a.type === G.MAIN;
		ja(t, a, a.startPTS, a.endPTS, a.startDTS, a.endDTS, e, n);
	} else Ra(e, t);
	o.length && (t.totalduration = t.edge - o[0].start), t.driftStartTime = e.driftStartTime, t.driftStart = e.driftStart;
	let c = t.advancedDateTime;
	if (t.advanced && c) {
		let e = t.edge;
		t.driftStart ||= (t.driftStartTime = c, e), t.driftEndTime = c, t.driftEnd = e;
	} else t.driftEndTime = e.driftEndTime, t.driftEnd = e.driftEnd, t.advancedDateTime = e.advancedDateTime;
	t.requestScheduled === -1 && (t.requestScheduled = e.requestScheduled);
}
function Pa(e, t, n) {
	let { dateRanges: r, recentlyRemovedDateranges: i } = t, a = qt({}, e);
	i && i.forEach((e) => {
		delete a[e];
	});
	let o = Object.keys(a).length;
	return o ? (Object.keys(r).forEach((e) => {
		let t = a[e], i = new ea(r[e].attr, t);
		i.isValid ? (a[e] = i, t || (i.tagOrder += o)) : n.warn(`Ignoring invalid Playlist Delta Update DATERANGE tag: "${Di(r[e].attr)}"`);
	}), a) : r;
}
function Fa(e, t, n) {
	if (e && t) {
		let r = 0;
		for (let i = 0, a = e.length; i < a; i++) {
			let a = e[i], o = t[i + r];
			a && o && a.index === o.index && a.fragment.sn === o.fragment.sn ? n(a, o) : r--;
		}
	}
}
function Ia(e, t, n) {
	var r;
	let i = t.skippedSegments, a = Math.max(e.startSN, t.startSN) - t.startSN, o = +!!e.fragmentHint + (i ? t.endSN : Math.min(e.endSN, t.endSN)) - t.startSN, s = t.startSN - e.startSN, c = t.fragmentHint ? t.fragments.concat(t.fragmentHint) : t.fragments, l = (r = e.fragmentHint) != null && r.duration ? e.fragments.concat(e.fragmentHint) : e.fragments;
	for (let r = a; r <= o; r++) {
		let a = l[s + r], o = c[r];
		if (i && !o && a && (o = t.fragments[r] = a), a && o) {
			n(a, o, r, c);
			let i = a.relurl, s = o.relurl;
			if (i && Ga(i, s)) {
				t.playlistParsingError = La(`media sequence mismatch ${o.sn}:`, e, t, a, o);
				return;
			}
			if (a.cc !== o.cc) {
				t.playlistParsingError = La(`discontinuity sequence mismatch (${a.cc}!=${o.cc})`, e, t, a, o);
				return;
			}
		}
	}
}
function La(e, t, n, r, i) {
	return /* @__PURE__ */ Error(`${e} ${i.url}
Playlist starting @${t.startSN}
${t.m3u8}

Playlist starting @${n.startSN}
${n.m3u8}`);
}
function Ra(e, t, n = !0, r) {
	let i = t.startSN + t.skippedSegments - e.startSN, a = e.fragments, o = i >= 0, s = 0;
	if (o && i < a.length) s = a[i].start, r?.log(`Aligning playlists based on SN ${t.startSN} (diff: ${s})`);
	else if (o && t.startSN === e.endSN + 1) s = e.fragmentEnd, r?.log(`Aligning playlists based on first/last SN ${t.startSN} (diff: ${s})`);
	else if (o && n) s = e.fragmentStart + i * t.levelTargetDuration;
	else if (!t.skippedSegments && t.fragmentStart === 0) s = e.fragmentStart, r?.log(`Aligning playlists based on first SN ${t.startSN} (diff: ${s})`);
	else return s;
	return za(t, s), s;
}
function za(e, t) {
	if (t) {
		let n = e.fragments;
		for (let r = e.skippedSegments; r < n.length; r++) n[r].addStart(t);
		e.fragmentHint && e.fragmentHint.addStart(t);
	}
}
function Ba(e, t = 1e400) {
	let n = 1e3 * e.targetduration;
	if (e.updated) {
		let r = e.fragments;
		if (r.length && n * 4 > t) {
			let e = r[r.length - 1].duration * 1e3;
			e > 0 && e < n && (n = e);
		}
	} else n /= 2;
	return Math.round(n);
}
function Va(e, t, n) {
	if (!e) return null;
	let r = e.fragments[t - e.startSN];
	return r || (r = e.fragmentHint, r?.sn === t) ? r : n && t < e.startSN && n.sn === t ? n : null;
}
function Ha(e, t, n) {
	return e ? Ua(e.partList, t, n) : null;
}
function Ua(e, t, n) {
	if (e) for (let r = e.length; r--;) {
		let i = e[r];
		if (i.index === n && i.fragment.sn === t) return i;
	}
	return null;
}
function Wa(e) {
	e.forEach((e, t) => {
		var n;
		(n = e.details) == null || n.fragments.forEach((e) => {
			e.level = t, e.initSegment && (e.initSegment.level = t);
		});
	});
}
function Ga(e, t) {
	return e !== t && t ? Ka(e) !== Ka(t) : !1;
}
function Ka(e) {
	return e.replace(/\?[^?]*$/, "");
}
var qa = class extends dn {
	constructor(e, t) {
		super(t, e.logger), this.hls = void 0, this.canLoad = !1, this.timer = -1, this.loadingSync = !1, this.hls = e;
	}
	destroy() {
		this.clearTimer(), this.hls = null;
	}
	clearTimer() {
		this.timer !== -1 && (self.clearTimeout(this.timer), this.timer = -1);
	}
	startLoad() {
		this.canLoad = !0, this.loadPlaylist();
	}
	stopLoad() {
		this.canLoad = !1, this.clearTimer();
	}
	switchParams(e, t, n) {
		let r = t?.renditionReports;
		if (r) {
			let i = -1;
			for (let n = 0; n < r.length; n++) {
				let a = r[n], o;
				try {
					o = new self.URL(a.URI, t.url).href;
				} catch (e) {
					this.warn(`Could not construct new URL for Rendition Report: ${e}`), o = a.URI || "";
				}
				if (o === e) {
					i = n;
					break;
				}
				o === e.substring(0, o.length) && (i = n);
			}
			if (i !== -1) {
				let e = r[i], a = parseInt(e["LAST-MSN"]) || t.lastPartSn, o = parseInt(e["LAST-PART"]) || t.lastPartIndex;
				if (this.hls.config.lowLatencyMode) {
					let e = Math.min(t.age - t.partTarget, t.targetduration);
					o >= 0 && e > t.partTarget && (o += 1);
				}
				let s = n && bi(n);
				return new xi(a, o >= 0 ? o : void 0, s);
			}
		}
	}
	loadPlaylist(e) {
		this.clearTimer();
	}
	loadingPlaylist(e, t) {
		this.clearTimer();
	}
	shouldLoadPlaylist(e) {
		return this.canLoad && !!e && !!e.url && (!e.details || e.details.live);
	}
	getUrlWithDirectives(e, t) {
		if (t) try {
			return t.addDirectives(e);
		} catch (e) {
			this.warn(`Could not construct new URL with HLS Delivery Directives: ${e}`);
		}
		return e;
	}
	playlistLoaded(e, t, n) {
		let { details: r, stats: i } = t, a = r.fragments, o = self.performance.now(), s = i.loading.first ? Math.max(0, Math.floor(o - i.loading.first)) : 0;
		r.advancedDateTime = Date.now() - s;
		let c = this.hls.config.timelineOffset;
		if (c !== r.appliedTimelineOffset) {
			let e = Math.max(c || 0, 0);
			r.appliedTimelineOffset = e, a.forEach((t) => {
				t?.setStart(t.playlistOffset + e);
			});
		}
		if (r.live || n != null && n.live) {
			let c = "levelInfo" in t ? t.levelInfo : t.track;
			r.reloaded(n);
			let l = a[a.length - 1]?.type;
			if (r.misses >= this.hls.config.liveMaxUnchangedPlaylistRefresh) {
				let e = /* @__PURE__ */ Error(`${l} playlist ${c.id} hit max allowed unchanged reloads.`);
				this.warn(e);
				let { networkDetails: n, context: a } = t;
				this.hls.trigger(U.ERROR, {
					type: V.NETWORK_ERROR,
					details: H.PLAYLIST_UNCHANGED_ERROR,
					fatal: !1,
					url: r.url,
					error: e,
					reason: e.message,
					level: t.level,
					parent: l,
					context: a,
					networkDetails: n,
					stats: i
				});
				return;
			}
			if (n) {
				Na(n, r, this);
				let e = r.playlistParsingError;
				if (e) {
					this.warn(e);
					let n = this.hls;
					if (!n.config.ignorePlaylistParsingErrors) {
						let { networkDetails: a } = t;
						n.trigger(U.ERROR, {
							type: V.NETWORK_ERROR,
							details: H.LEVEL_PARSING_ERROR,
							fatal: !1,
							url: r.url,
							error: e,
							reason: e.message,
							level: t.level,
							parent: l,
							networkDetails: a,
							stats: i
						});
						return;
					}
					r.playlistParsingError = null;
				}
			}
			r.requestScheduled === -1 && (r.requestScheduled = i.loading.start);
			let u = this.hls.mainForwardBufferInfo, d = u ? u.end - u.len : 0, f = Ba(r, (r.edge - d) * 1e3);
			r.requestScheduled + f < o ? r.requestScheduled = o : r.requestScheduled <= o && (r.requestScheduled += f);
			let p = t.deliveryDirectives;
			if (this.log(`live playlist ${e} ${r.advanced ? `REFRESHED ${r.lastPartSn} - ${r.lastPartIndex}` : r.updated ? "UPDATED" : `MISSED (received ${r.lastPartSn} - ${r.lastPartIndex}${p ? ` | requested ${p.msn} - ${p.part}` : ""})`}`), !this.canLoad || !r.live) return;
			let m, h, g;
			if (r.canBlockReload && r.advanced) {
				let e = this.hls.config.lowLatencyMode, i = r.lastPartSn, a = r.endSN, s = r.lastPartIndex, l = s !== -1, u = i === a;
				l ? u ? (h = a + 1, g = e ? 0 : s) : (h = i, g = e ? s + 1 : r.maxPartIndex) : h = a + 1;
				let d = r.age, f = d + r.ageHeader, p = Math.min(f - r.partTarget, r.targetduration * 1.5);
				if (p > 0) {
					if (f > r.targetduration * 3) this.log(`Playlist last advanced ${d.toFixed(2)}s ago. Omitting segment and part directives.`), h = void 0, g = void 0;
					else if (n != null && n.tuneInGoal && f - r.partTarget > n.tuneInGoal) this.warn(`CDN Tune-in goal increased from: ${n.tuneInGoal} to: ${p} with playlist age: ${r.age}`), p = 0;
					else {
						let e = Math.floor(p / r.targetduration);
						if (h += e, g !== void 0) {
							let e = Math.round(p % r.targetduration / r.partTarget);
							g += e;
						}
						this.log(`CDN Tune-in age: ${r.ageHeader}s last advanced ${d.toFixed(2)}s goal: ${p} skip sn ${e} to part ${g}`);
					}
					r.tuneInGoal = p;
				}
				if (m = this.getDeliveryDirectives(r, t.deliveryDirectives, h, g), e || !u) {
					r.requestScheduled = o, this.loadingPlaylist(c, m);
					return;
				}
			} else (r.canBlockReload || r.canSkipUntil) && (m = this.getDeliveryDirectives(r, t.deliveryDirectives, h, g));
			m && h !== void 0 && r.canBlockReload && (r.requestScheduled = i.loading.first + Math.max(f - s * 2, f / 2)), this.scheduleLoading(c, m, r);
		} else this.clearTimer();
	}
	scheduleLoading(e, t, n) {
		let r = n || e.details;
		if (!r) {
			this.loadingPlaylist(e, t);
			return;
		}
		let i = self.performance.now(), a = r.requestScheduled;
		if (i >= a && !this.loadingSync) {
			this.loadingSync = !0, this.loadingPlaylist(e, t), this.loadingSync = !1;
			return;
		}
		let o = Math.max(a - i, 0);
		this.log(`reload live playlist ${e.name || e.bitrate + "bps"} in ${Math.round(o)} ms`), this.clearTimer(), this.timer = self.setTimeout(() => this.loadingPlaylist(e, t), o);
	}
	getDeliveryDirectives(e, t, n, r) {
		let i = bi(e);
		return t != null && t.skip && e.deltaUpdateFailed && (n = t.msn, r = t.part, i = yi.No), new xi(n, r, i);
	}
	checkRetry(e) {
		let t = e.details, n = Qt(e), r = e.errorAction, { action: i, retryCount: a = 0, retryConfig: o } = r || {}, s = !!r && !!o && (i === Hi.RetryRequest || !r.resolved && i === Hi.SendAlternateToPenaltyBox);
		if (s) {
			var c;
			if (a >= o.maxNumRetry) return !1;
			if (n && (c = e.context) != null && c.deliveryDirectives) this.warn(`Retrying playlist loading ${a + 1}/${o.maxNumRetry} after "${t}" without delivery-directives`), this.loadPlaylist();
			else {
				let n = sn(e.response?.code);
				if (this.clearTimer(), n) this.log("Waiting for connection (offline)"), e.reason = "offline", this.timer = self.setTimeout(() => this.checkOfflineStatus(), 1e3);
				else {
					let e = nn(o, a);
					this.warn(`Retrying playlist loading ${a + 1}/${o.maxNumRetry} after "${t}" in ${e}ms`), this.timer = self.setTimeout(() => this.loadPlaylist(), e);
				}
			}
			e.levelRetry = !0, r.resolved = !0;
		}
		return s;
	}
	checkOfflineStatus() {
		this.clearTimer(), sn(0) ? this.timer = self.setTimeout(() => this.checkOfflineStatus(), 1e3) : (this.log("Connection restored (online)"), this.loadPlaylist());
	}
}, Ja = class {
	constructor(e) {
		this.tracks = void 0, this.queues = {
			video: [],
			audio: [],
			audiovideo: []
		}, this.tracks = e;
	}
	destroy() {
		this.tracks = this.queues = null;
	}
	append(e, t, n) {
		if (this.queues === null || this.tracks === null) return;
		let r = this.queues[t];
		r.push(e), r.length === 1 && !n && this.executeNext(t);
	}
	appendBlocker(e) {
		return new Promise((t) => {
			let n = {
				label: "async-blocker",
				execute: t,
				onStart: () => {},
				onComplete: () => {},
				onError: () => {}
			};
			this.append(n, e);
		});
	}
	prependBlocker(e) {
		return new Promise((t) => {
			if (this.queues) {
				let n = {
					label: "async-blocker-prepend",
					execute: t,
					onStart: () => {},
					onComplete: () => {},
					onError: () => {}
				};
				this.queues[e].unshift(n);
			}
		});
	}
	removeBlockers() {
		this.queues !== null && [
			this.queues.video,
			this.queues.audio,
			this.queues.audiovideo
		].forEach((e) => {
			let t = e[0]?.label;
			t === "async-blocker" || t === "async-blocker-prepend" ? (e[0].execute(), e.splice(0, 1)) : t === "block-audio" && e.splice(0, 1);
		});
	}
	insertNext(e, t) {
		this.queues !== null && this.queues[t].splice(1, 0, ...e);
	}
	unblockAudio() {
		this.queues !== null && this.current("audio")?.label === "block-audio" && this.shiftAndExecuteNext("audio");
	}
	audioBlocking() {
		return this.queues !== null && this.queues.audio.some((e) => e.label === "block-audio");
	}
	executeNext(e) {
		if (this.queues === null || this.tracks === null) return;
		let t = this.queues[e];
		if (t.length) {
			let n = t[0];
			try {
				n.execute();
			} catch (t) {
				if (n.onError(t), this.queues === null || this.tracks === null) return;
				let r = this.tracks[e]?.buffer;
				r != null && r.updating || this.shiftAndExecuteNext(e);
			}
		}
	}
	shiftAndExecuteNext(e) {
		this.queues !== null && (this.queues[e].shift(), this.executeNext(e));
	}
	current(e) {
		return this.queues?.[e][0] || null;
	}
	toString() {
		let { queues: e, tracks: t } = this;
		return e === null || t === null ? "<destroyed>" : `
${this.list("video")}
${this.list("audio")}
${this.list("audiovideo")}}`;
	}
	list(e) {
		var t, n;
		return (t = this.queues) != null && t[e] || (n = this.tracks) != null && n[e] ? `${e}: (${this.listSbInfo(e)}) ${this.listOps(e)}` : "";
	}
	listSbInfo(e) {
		let t = this.tracks?.[e], n = t?.buffer;
		return n ? `SourceBuffer${n.updating ? " updating" : ""}${t.ended ? " ended" : ""}${t.ending ? " ending" : ""}` : "none";
	}
	listOps(e) {
		return this.queues?.[e].map((e) => e.label).join(", ") || "";
	}
}, Ya = {
	length: 0,
	start: () => 0,
	end: () => 0
}, Z = class e {
	static isBuffered(t, n) {
		if (t) {
			let r = e.getBuffered(t);
			for (let e = r.length; e--;) if (n >= r.start(e) && n <= r.end(e)) return !0;
		}
		return !1;
	}
	static bufferedRanges(t) {
		if (t) {
			let n = e.getBuffered(t);
			return e.timeRangesToArray(n);
		}
		return [];
	}
	static timeRangesToArray(e) {
		let t = [];
		for (let n = 0; n < e.length; n++) t.push({
			start: e.start(n),
			end: e.end(n)
		});
		return t;
	}
	static bufferInfo(t, n, r) {
		if (t) {
			let i = e.bufferedRanges(t);
			if (i.length) return e.bufferedInfo(i, n, r);
		}
		return {
			len: 0,
			start: n,
			end: n,
			bufferedIndex: -1
		};
	}
	static bufferedInfo(e, t, n) {
		t = Math.max(0, t), e.length > 1 && e.sort((e, t) => e.start - t.start || t.end - e.end);
		let r = -1, i = [];
		if (n) for (let a = 0; a < e.length; a++) {
			t >= e[a].start && t <= e[a].end && (r = a);
			let o = i.length;
			if (o) {
				let t = i[o - 1].end;
				e[a].start - t < n ? e[a].end > t && (i[o - 1].end = e[a].end) : i.push(e[a]);
			} else i.push(e[a]);
		}
		else i = e;
		let a = 0, o, s = t, c = t;
		for (let e = 0; e < i.length; e++) {
			let l = i[e].start, u = i[e].end;
			if (r === -1 && t >= l && t <= u && (r = e), t + n >= l && t < u) s = l, c = u, a = c - t;
			else if (t + n < l) {
				o = l;
				break;
			}
		}
		return {
			len: a,
			start: s || 0,
			end: c || 0,
			nextStart: o,
			buffered: e,
			bufferedIndex: r
		};
	}
	static getBuffered(e) {
		try {
			return e.buffered || Ya;
		} catch (e) {
			return q.log("failed to get media.buffered", e), Ya;
		}
	}
};
function Xa(e, t, n) {
	Za(e, t, n), e.addEventListener(t, n);
}
function Za(e, t, n) {
	e.removeEventListener(t, n);
}
function Qa(e) {
	let t = "", n = e.length;
	for (let r = 0; r < n; r++) t += `[${e.start(r).toFixed(3)}-${e.end(r).toFixed(3)}]`;
	return t;
}
var $a = /(avc[1234]|hvc1|hev1|dvh[1e]|vp09|av01)(?:\.[^.,]+)+/, eo = "HlsJsTrackRemovedError", to = "HlsJsSourceBufferError", no = .25, ro = .001, io = class extends Error {
	constructor(e) {
		super(e), this.name = eo;
	}
}, ao = class extends dn {
	constructor(e, t) {
		super("buffer-controller", e.logger), this.hls = void 0, this.fragmentTracker = void 0, this.fragmentAppendProgress = Object.create(null), this.appendsWithoutProgress = Object.create(null), this.details = null, this._objectUrl = null, this.operationQueue = null, this.bufferCodecEventsTotal = 0, this.media = null, this.mediaSource = null, this.lastMpegAudioChunk = null, this.lastVideoAppendEnd = 0, this.appendSource = void 0, this.transferData = void 0, this.overrides = void 0, this.appendErrors = {
			audio: 0,
			video: 0,
			audiovideo: 0
		}, this.appendError = void 0, this._quotaEvictionPending = {}, this.tracks = {}, this.sourceBuffers = [[null, null], [null, null]], this._onEndStreaming = (e) => {
			this.hls && this.mediaSource?.readyState === "open" && this.media && !this.media.seeking && this.hls.pauseBuffering();
		}, this._onStartStreaming = (e) => {
			this.hls && this.hls.resumeBuffering();
		}, this.updateDurationSync = () => {
			let e = this.getDurationAndRange();
			e && this.updateMediaSource(e);
		}, this._onMediaSourceOpen = (e) => {
			let { media: t, mediaSource: n } = this;
			e && this.log("Media source opened"), t && n && (Za(n, "sourceopen", this._onMediaSourceOpen), Za(t, "emptied", this._onMediaEmptied), this.updateDuration(), this.hls.trigger(U.MEDIA_ATTACHED, {
				media: t,
				mediaSource: n
			}), this.mediaSource !== null && this.checkPendingTracks());
		}, this._onMediaSourceClose = () => {
			if (this.log("Media source closed"), this.media) {
				if (this.isMediaSourceReplaced()) {
					let { currentSrc: e } = this.media, t = e && e !== this._objectUrl ? e : this.mediaSrc;
					this.warn(`MediaSource closed after media element switched to another source (${this._objectUrl} > ${t}) - detaching media`), this.hls.detachMedia();
					return;
				}
				let e = this.media.error, { appendError: t, appendErrors: n } = this, r = !1;
				!t && e && (r = Math.max(++n.audio, ++n.video, ++n.audiovideo) >= this.hls.config.appendErrorMaxRetry);
				let i = /* @__PURE__ */ Error(`MediaSource closed while media attached${lo(r, e)}`);
				this.warn(i), this.hls.trigger(U.ERROR, qt({ fatal: r }, t, {
					type: V.MEDIA_ERROR,
					details: H.MEDIA_SOURCE_REQUIRES_RESET,
					error: i
				}));
			}
		}, this._onMediaSourceEnded = () => {
			this.log("Media source ended");
		}, this._onMediaEmptied = () => {
			let { mediaSrc: e, _objectUrl: t } = this;
			e !== t && this.error(`Media element src was set while attaching MediaSource (${t} > ${e})`);
		}, this._onMediaError = () => {
			let { media: e } = this;
			e && this.log(`Media error (code: ${e.error?.code}): ${e.error?.message}`);
		}, this.hls = e, this.fragmentTracker = t, this.appendSource = Tn(wn(e.config.preferManagedMediaSource)), this.initTracks(), this.registerListeners();
	}
	hasSourceTypes() {
		return Object.keys(this.tracks).length > 0;
	}
	destroy() {
		this.unregisterListeners(), this.details = null, this.lastMpegAudioChunk = null, this.transferData = this.overrides = void 0, this.operationQueue &&= (this.operationQueue.destroy(), null), this.hls = this.fragmentTracker = null, this._onMediaSourceOpen = this._onMediaSourceClose = null, this._onMediaSourceEnded = null, this._onStartStreaming = this._onEndStreaming = null, this._onMediaEmptied = this._onMediaError = null, this.updateDurationSync = null;
	}
	registerListeners() {
		let { hls: e } = this;
		e.on(U.MEDIA_ATTACHING, this.onMediaAttaching, this), e.on(U.MEDIA_DETACHING, this.onMediaDetaching, this), e.on(U.MANIFEST_LOADING, this.onManifestLoading, this), e.on(U.MANIFEST_PARSED, this.onManifestParsed, this), e.on(U.BUFFER_RESET, this.onBufferReset, this), e.on(U.BUFFER_APPENDING, this.onBufferAppending, this), e.on(U.BUFFER_CODECS, this.onBufferCodecs, this), e.on(U.BUFFER_EOS, this.onBufferEos, this), e.on(U.BUFFER_FLUSHING, this.onBufferFlushing, this), e.on(U.LEVEL_UPDATED, this.onLevelUpdated, this), e.on(U.FRAG_PARSED, this.onFragParsed, this), e.on(U.FRAG_CHANGED, this.onFragChanged, this), e.on(U.ERROR, this.onError, this);
	}
	unregisterListeners() {
		let { hls: e } = this;
		e.off(U.MEDIA_ATTACHING, this.onMediaAttaching, this), e.off(U.MEDIA_DETACHING, this.onMediaDetaching, this), e.off(U.MANIFEST_LOADING, this.onManifestLoading, this), e.off(U.MANIFEST_PARSED, this.onManifestParsed, this), e.off(U.BUFFER_RESET, this.onBufferReset, this), e.off(U.BUFFER_APPENDING, this.onBufferAppending, this), e.off(U.BUFFER_CODECS, this.onBufferCodecs, this), e.off(U.BUFFER_EOS, this.onBufferEos, this), e.off(U.BUFFER_FLUSHING, this.onBufferFlushing, this), e.off(U.LEVEL_UPDATED, this.onLevelUpdated, this), e.off(U.FRAG_PARSED, this.onFragParsed, this), e.off(U.FRAG_CHANGED, this.onFragChanged, this), e.off(U.ERROR, this.onError, this);
	}
	transferMedia() {
		let { media: e, mediaSource: t } = this;
		if (!e) return null;
		let n = {};
		if (this.operationQueue) {
			let e = this.isUpdating();
			e || this.operationQueue.removeBlockers();
			let t = this.isQueued();
			(e || t) && this.warn(`Transfering MediaSource with${t ? " operations in queue" : ""}${e ? " updating SourceBuffer(s)" : ""} ${this.operationQueue}`), this.operationQueue.destroy();
		}
		let r = this.transferData;
		return r && !this.sourceBufferCount && r.mediaSource === t ? qt(n, r.tracks) : this.sourceBuffers.forEach((e) => {
			let [t] = e;
			t && (n[t] = qt({}, this.tracks[t]), this.removeBuffer(t)), e[0] = e[1] = null;
		}), {
			media: e,
			mediaSource: t,
			tracks: n
		};
	}
	initTracks() {
		let e = {};
		this.resetAppendProgress(), this.sourceBuffers = [[null, null], [null, null]], this.tracks = e, this.resetQueue(), this.lastMpegAudioChunk = null, this.lastVideoAppendEnd = 0;
	}
	onManifestLoading() {
		this.bufferCodecEventsTotal = 0, this.details = null, this.resetAppendErrors(), this.resetAppendProgress();
	}
	onManifestParsed(e, t) {
		var n;
		let r = 2;
		(t.audio && !t.video || !t.altAudio) && (r = 1), this.bufferCodecEventsTotal = r, this.log(`${r} bufferCodec event(s) expected.`), (n = this.transferData) != null && n.mediaSource && this.sourceBufferCount && r && this.bufferCreated();
	}
	onMediaAttaching(e, t) {
		let n = this.media = t.media;
		this.transferData = this.overrides = void 0;
		let r = wn(this.appendSource);
		if (r) {
			let e = !!t.mediaSource;
			(e || t.overrides) && (this.transferData = t, this.overrides = t.overrides);
			let i = this.mediaSource = t.mediaSource || new r();
			if (this.assignMediaSource(i), e) this._objectUrl = n.src, this.attachTransferred();
			else {
				let e = this._objectUrl = self.URL.createObjectURL(i), t = this.hls.config, r = t.emeEnabled && n.mediaKeys ? t.emeController?.CDMCleanupPromise : null;
				r ? r.then(() => {
					this.hls && this.setSource(n, i, e);
				}).catch(() => {}) : this.setSource(n, i, e);
			}
			Xa(n, "emptied", this._onMediaEmptied), Xa(n, "error", this._onMediaError), this.appendSource && Xa(n, "seeking", this._onStartStreaming);
		}
	}
	setSource(e, t, n) {
		if (this.appendSource) try {
			e.removeAttribute("src");
			let r = self.ManagedMediaSource;
			e.disableRemotePlayback = e.disableRemotePlayback || r && t instanceof r, oo(e), so(e, n), e.load();
		} catch {
			e.src = n;
		}
		else e.src = n;
	}
	assignMediaSource(e) {
		this.log(`${this.transferData?.mediaSource === e ? "transferred" : "created"} media source: ${e.constructor?.name}`), Xa(e, "sourceopen", this._onMediaSourceOpen), Xa(e, "sourceended", this._onMediaSourceEnded), Xa(e, "sourceclose", this._onMediaSourceClose), this.appendSource && (Xa(e, "startstreaming", this._onStartStreaming), Xa(e, "endstreaming", this._onEndStreaming));
	}
	attachTransferred() {
		let e = this.media, t = this.transferData;
		if (!t || !e) return;
		let n = this.tracks, r = t.tracks, i = r ? Object.keys(r) : null, a = i ? i.length : 0, o = () => {
			Promise.resolve().then(() => {
				this.media && this.mediaSourceOpenOrEnded && this._onMediaSourceOpen();
			});
		};
		if (r && i && a) {
			if (!this.tracksReady) {
				this.hls.config.startFragPrefetch = !0, this.log("attachTransferred: waiting for SourceBuffer track info");
				return;
			}
			if (this.log(`attachTransferred: (bufferCodecEventsTotal ${this.bufferCodecEventsTotal})
required tracks: ${Di(n, (e, t) => e === "initSegment" ? void 0 : t)};
transfer tracks: ${Di(r, (e, t) => e === "initSegment" ? void 0 : t)}}`), !En(r, n)) {
				t.mediaSource = null, t.tracks = void 0;
				let i = e.currentTime, a = this.details, o = Math.max(i, a?.fragments[0].start || 0);
				if (o - i > 1) {
					this.log(`attachTransferred: waiting for playback to reach new tracks start time ${i} -> ${o}`);
					return;
				}
				this.warn(`attachTransferred: resetting MediaSource for incompatible tracks ("${Object.keys(r)}"->"${Object.keys(n)}") start time: ${o} currentTime: ${i}`), this.onMediaDetaching(U.MEDIA_DETACHING, {}), this.onMediaAttaching(U.MEDIA_ATTACHING, t), e.currentTime = o;
				return;
			}
			this.transferData = void 0, i.forEach((e) => {
				let t = e, n = r[t];
				if (n) {
					let e = n.buffer;
					if (e) {
						let r = this.fragmentTracker, i = n.id;
						if (r.hasFragments(i) || r.hasParts(i)) {
							let n = Z.getBuffered(e);
							r.detectEvictedFragments(t, n, i, null, null, !0);
						}
						let a = co(t), o = [t, e];
						this.sourceBuffers[a] = o, e.updating && this.operationQueue && this.operationQueue.prependBlocker(t), this.trackSourceBuffer(t, n);
					}
				}
			}), o(), this.bufferCreated();
		} else this.log("attachTransferred: MediaSource w/o SourceBuffers"), o();
	}
	get mediaSourceOpenOrEnded() {
		let e = this.mediaSource?.readyState;
		return e === "open" || e === "ended";
	}
	onMediaDetaching(e, t) {
		let n = !!t.transferMedia;
		this.transferData = this.overrides = void 0;
		let { media: r, mediaSource: i, _objectUrl: a } = this;
		if (i) {
			if (this.log(`media source ${n ? "transferring" : "detaching"}`), n) this.sourceBuffers.forEach(([e]) => {
				e && this.removeBuffer(e);
			}), this.resetQueue();
			else {
				if (this.mediaSourceOpenOrEnded) {
					let e = i.readyState === "open";
					try {
						let t = i.sourceBuffers;
						for (let n = t.length; n--;) e && t[n].abort(), i.removeSourceBuffer(t[n]);
						e && i.endOfStream();
					} catch (e) {
						this.warn(`onMediaDetaching: ${e.message} while calling endOfStream`);
					}
				}
				this.sourceBufferCount && this.onBufferReset();
			}
			Za(i, "sourceopen", this._onMediaSourceOpen), Za(i, "sourceended", this._onMediaSourceEnded), Za(i, "sourceclose", this._onMediaSourceClose), this.appendSource && (Za(i, "startstreaming", this._onStartStreaming), Za(i, "endstreaming", this._onEndStreaming)), this.mediaSource = null, this._objectUrl = null;
		}
		r && (Za(r, "emptied", this._onMediaEmptied), Za(r, "error", this._onMediaError), Za(r, "seeking", this._onStartStreaming), n || (a && self.URL.revokeObjectURL(a), this.mediaSrc === a && !this.isMediaSourceReplaced(a) ? (r.removeAttribute("src"), this.appendSource && oo(r), r.load()) : this.warn("media|source.src was changed by a third party - skip cleanup")), this.media = null);
	}
	onBufferReset() {
		this.sourceBuffers.forEach(([e]) => {
			e && this.resetBuffer(e);
		}), this.initTracks();
	}
	resetBuffer(e) {
		let t = this.tracks[e]?.buffer;
		if (this.removeBuffer(e), t) try {
			var n;
			(n = this.mediaSource) != null && n.sourceBuffers.length && this.mediaSource.removeSourceBuffer(t);
		} catch (t) {
			this.warn(`onBufferReset ${e}`, t);
		}
		delete this.tracks[e];
	}
	removeBuffer(e) {
		this.removeBufferListeners(e), this.sourceBuffers[co(e)] = [null, null];
		let t = this.tracks[e];
		t && (this.clearBufferAppendTimeoutId(t), t.buffer = void 0);
	}
	resetQueue() {
		this.operationQueue && this.operationQueue.destroy(), this.operationQueue = new Ja(this.tracks);
	}
	onBufferCodecs(e, t) {
		let n = this.tracks, r = Object.keys(t);
		this.log(`BUFFER_CODECS: "${r}" (current SB count ${this.sourceBufferCount})`);
		let i = "audiovideo" in t && (n.audio || n.video) || n.audiovideo && ("audio" in t || "video" in t), a = !i && this.sourceBufferCount && this.media && r.some((e) => !n[e]);
		i || a ? this.warn(`Unsupported transition between "${Object.keys(n)}" and "${r}" SourceBuffers`) : (r.forEach((e) => {
			var r;
			let { id: i, codec: a, levelCodec: o, container: s, metadata: c, supplemental: l } = t[e], u = n[e], d = (r = this.transferData) == null || (r = r.tracks) == null ? void 0 : r[e], f = d != null && d.buffer ? d : u, p = f?.pendingCodec || f?.codec, m = f?.levelCodec;
			u ||= n[e] = {
				buffer: void 0,
				listeners: [],
				codec: a,
				supplemental: l,
				container: s,
				levelCodec: o,
				metadata: c,
				id: i
			};
			let h = li(p, m), g = h?.replace($a, "$1"), _ = li(a, o), v = _?.replace($a, "$1");
			_ && h && g !== v && (e.slice(0, 5) === "audio" && (_ = si(_, this.appendSource)), this.log(`switching codec ${p} to ${_}`), _ !== (u.pendingCodec || u.codec) && (u.pendingCodec = _), u.container = s, this.appendChangeType(e, s, _));
		}), (this.tracksReady || this.sourceBufferCount) && (t.tracks = this.sourceBufferTracks), this.sourceBufferCount || (this.bufferCodecEventsTotal > 1 && !this.tracks.video && !t.video && t.audio?.id === "main" && (this.log("Main audio-only"), this.bufferCodecEventsTotal = 1), this.mediaSourceOpenOrEnded && this.checkPendingTracks()));
	}
	get sourceBufferTracks() {
		return Object.keys(this.tracks).reduce((e, t) => {
			let n = this.tracks[t];
			return e[t] = {
				id: n.id,
				container: n.container,
				codec: n.codec,
				levelCodec: n.levelCodec
			}, e;
		}, {});
	}
	appendChangeType(e, t, n) {
		let r = `${t};codecs=${n}`, i = {
			label: `change-type=${r}`,
			execute: () => {
				let i = this.tracks[e];
				if (i) {
					let a = i.buffer;
					a != null && a.changeType && (this.log(`changing ${e} sourceBuffer type to ${r}`), a.changeType(r), i.codec = n, i.container = t);
				}
				this.shiftAndExecuteNext(e);
			},
			onStart: () => {},
			onComplete: () => {},
			onError: (t) => {
				this.warn(`Failed to change ${e} SourceBuffer type`, t);
			}
		};
		this.append(i, e, this.isPending(this.tracks[e]));
	}
	blockAudio(e) {
		let t = e.start, n = t + e.duration * .05;
		this.fragmentTracker.getAppendedFrag(t, G.MAIN)?.gap !== !0 && this.append({
			label: "block-audio",
			execute: () => {
				(this.lastVideoAppendEnd > n || Z.isBuffered(this.tracks.video?.buffer, n) || this.fragmentTracker.getAppendedFrag(n, G.MAIN)?.gap === !0) && this.unblockAudio();
			},
			onStart: () => {},
			onComplete: () => {},
			onError: (e) => {
				this.warn("Error executing block-audio operation", e);
			}
		}, "audio", !0);
	}
	unblockAudio() {
		this.operationQueue && this.operationQueue.unblockAudio();
	}
	onBufferAppending(e, t) {
		let { tracks: n } = this, { data: r, type: i, parent: a, frag: o, part: s, chunkMeta: c, offset: l } = t, u = c.buffering[i], d = zt(o) && !s && !o.gap && !c.partial && !c.iframe, f = null, p = !1, { sn: m, cc: h } = o, g = self.performance.now();
		u.start = g;
		let _ = o.stats.buffering, v = s ? s.stats.buffering : null;
		_.start === 0 && (_.start = g), v?.start === 0 && (v.start = g);
		let y = n.audio, b = !1;
		i === "audio" && y?.container === "audio/mpeg" && (b = !this.lastMpegAudioChunk || c.id === 1 || this.lastMpegAudioChunk.sn !== c.sn, this.lastMpegAudioChunk = c);
		let x = n.video, S = x?.buffer;
		if (S && m !== "initSegment" && l !== void 0) {
			let e = y?.buffer, t = s || o;
			if (i === "audio" && a !== "main" && !(x.ending || x.ended) && e && Z.getBuffered(e).length) {
				let e = t.start + t.duration * .05, n = Z.getBuffered(S), r = this.currentOp("video");
				(!n.length && !r || !Z.isBuffered(S, e) && this.lastVideoAppendEnd < e) && this.blockAudio(t);
			} else if (i === "video") {
				let e = t.end, n = this.lastVideoAppendEnd - e;
				this.lastVideoAppendEnd = e, n < 0 || n > t.duration ? this.unblockAudio() : this.isAudioBlocked() && this.executeNext("audio");
			}
		}
		let C = (s || o).start, w = {
			label: `append-${i}`,
			execute: () => {
				u.executeStart = self.performance.now();
				let e = this.tracks[i]?.buffer;
				e && (d && (f = Z.timeRangesToArray(Z.getBuffered(e)), p = po(fo(f, o), o)), b ? this.updateTimestampOffset(e, C, .1, i, m, h) : l !== void 0 && B(l) && this.updateTimestampOffset(e, l, 1e-6, i, m, h)), this.appendExecutor(r, i);
			},
			onStart: () => {},
			onComplete: () => {
				this.clearBufferAppendTimeoutId(this.tracks[i]);
				let e = self.performance.now();
				u.executeEnd = u.end = e, _.first === 0 && (_.first = e), v?.first === 0 && (v.first = e);
				let t = {};
				if (this.sourceBuffers.forEach(([e, n]) => {
					e && (t[e] = Z.getBuffered(n));
				}), d) {
					let e = this.getFragmentAppendProgress(o), n = t[i];
					if (n && f) {
						let t = fo(Z.timeRangesToArray(n), o);
						e.progressed ||= t - fo(f, o) > ro;
						let r = p && po(t, o);
						e.fullyBuffered[i] = (e.fullyBuffered[i] === void 0 || e.fullyBuffered[i]) && r;
					}
				}
				this.hls.trigger(U.BUFFER_APPENDED, {
					type: i,
					frag: o,
					part: s,
					chunkMeta: c,
					parent: a,
					timeRanges: t
				});
			},
			onError: (e) => {
				this.clearBufferAppendTimeoutId(this.tracks[i]);
				let t = e.code === DOMException.QUOTA_EXCEEDED_ERR || e.name == "QuotaExceededError" || "quota" in e;
				if (t && !this._quotaEvictionPending[i]) {
					let e = this.getBackBufferEvictionTarget(i, r.byteLength, o.type);
					if (e > 0) {
						this._quotaEvictionPending[i] = !0, this.log(`QuotaExceededError on "${i}" append sn: ${m} - evicting back buffer to ${e.toFixed(3)}s and retrying`);
						let t = this.getFlushOp(i, 0, e), n = this.getClearEvictionPendingOp(i);
						this.insertNext([
							t,
							w,
							n
						], i);
						return;
					}
					this.warn(`QuotaExceededError on "${i}" sn: ${m} - no back buffer available to evict`);
				}
				d && (this.getFragmentAppendProgress(o).errored = !0);
				let n = {
					type: V.MEDIA_ERROR,
					parent: a,
					details: H.BUFFER_APPEND_ERROR,
					sourceBufferName: i,
					frag: o,
					part: s,
					chunkMeta: c,
					error: e,
					err: e,
					fatal: !1
				}, l = this.media?.error;
				if (e.name === eo && this.sourceBufferCount === 0 && (!this.media || this.pendingTrackCount === 0)) n.errorAction = qi(!0);
				else {
					t && (n.details = H.BUFFER_FULL_ERROR);
					let r = ++this.appendErrors[i], a = this.hls.config.appendErrorMaxRetry;
					this.warn(`Failed ${r}/${a + 1} times to append segment in "${i}" sourceBuffer with error: ${e.message}`), r >= a && (n.fatal = !t);
					let o = this.mediaSource?.readyState;
					(o === "ended" || o === "closed" || l) && !this.isMediaSourceReplaced() && (this.warn(`MediaSource readyState "${o}" during SourceBuffer${lo(n.fatal, l)}`), n.details = H.MEDIA_SOURCE_REQUIRES_RESET);
				}
				this.appendError = n, this.hls.trigger(U.ERROR, n), t && this.hls && this.trimBuffers(o.start, 1);
			}
		};
		this.log(`queuing "${i}" append sn: ${m}${s ? " p: " + s.index : ""} of ${a} playlist ${o.level} cc: ${h} offset: ${l} bytes: ${r.byteLength}`), this.append(w, i, this.isPending(this.tracks[i]));
	}
	getClearEvictionPendingOp(e) {
		return {
			label: "clear",
			execute: () => {
				this._quotaEvictionPending[e] = !1, this.shiftAndExecuteNext(e);
			},
			onStart: () => {},
			onComplete: () => {},
			onError: () => {}
		};
	}
	getFlushOp(e, t, n) {
		return this.log(`queuing "${e}" remove ${t}-${n}`), {
			label: "remove",
			execute: () => {
				this.removeExecutor(e, t, n);
			},
			onStart: () => {},
			onComplete: () => {
				let r = this.tracks[e]?.buffer;
				this.log(`Remove request ${t}-${n} from ${e} Source Buffer complete > buffer: ${r ? Qa(Z.getBuffered(r)) : "(detached)"}`), this.hls.trigger(U.BUFFER_FLUSHED, {
					type: e,
					start: t,
					end: n
				});
			},
			onError: (r) => {
				this.warn(`Failed to remove ${t}-${n} from "${e}" SourceBuffer`, r), this.hls.trigger(U.BUFFER_FLUSHED, {
					type: e,
					start: 0,
					end: 0,
					error: r
				});
			}
		};
	}
	onBufferFlushing(e, t) {
		let { type: n, startOffset: r, endOffset: i } = t;
		n && n !== "audio" || this.unblockAudio(), n ? this.append(this.getFlushOp(n, r, i), n) : this.sourceBuffers.forEach(([e]) => {
			e && this.append(this.getFlushOp(e, r, i), e);
		});
	}
	onFragParsed(e, t) {
		let { frag: n, part: r, chunkMeta: i } = t, a = [], o = r ? r.elementaryStreams : n.elementaryStreams;
		o[K.AUDIOVIDEO] ? a.push("audiovideo") : (o[K.AUDIO] && a.push("audio"), o[K.VIDEO] && a.push("video")), a.length === 0 && this.log(`Fragments must have at least one ElementaryStreamType set. ${n.type} ${n.level} ${r ? `part: ${r.index} of ` : ""}sn: ${n.sn}`), this.blockBuffers(() => {
			let e = self.performance.now();
			n.stats.buffering.end = e, r && (r.stats.buffering.end = e);
			let t = r ? r.stats : n.stats;
			this.checkAppendProgress(n, r, i, a), this.hls && (this.hls.trigger(U.FRAG_BUFFERED, {
				frag: n,
				part: r,
				stats: t,
				id: n.type,
				chunkMeta: i
			}), !r && n.gap && t.retry && this.log(`Nothing buffered for ${n.type} level: ${n.level} sn: ${n.sn} retries ${t.retry}`));
		}, a).catch((e) => {
			this.warn(`Fragment buffered callback ${e.message}`);
		});
	}
	onFragChanged(e, t) {
		let n = this.hls?.config;
		if (!n) return;
		let { backBufferLength: r, frontBufferFlushThreshold: i } = n;
		this.trimBuffers(i, r, t.frag, t.previousFrag);
		let a = t.frag.elementaryStreams, { appendErrors: o } = this, s = this.appendError?.sourceBufferName;
		Object.keys(a).forEach((e) => {
			a[e] && (o[e] = 0, e === s && (this.appendError = void 0), e === "audio" || e === "video" ? (o.audiovideo = 0, s === "audiovideo" && (this.appendError = void 0)) : (o.audio = 0, o.video = 0, s !== "audiovideo" && (this.appendError = void 0)));
		});
	}
	get bufferedToEnd() {
		return this.sourceBufferCount > 0 && !this.sourceBuffers.some(([e]) => {
			if (e) {
				let t = this.tracks[e];
				if (t) return !t.ended || t.ending;
			}
			return !1;
		});
	}
	onBufferEos(e, t) {
		this.sourceBuffers.forEach(([e]) => {
			if (e) {
				let n = this.tracks[e];
				t.type && t.type !== e || (n.ending = !0, n.ended || (n.ended = !0, this.log(`${e} buffer reached EOS`)));
			}
		});
		let n = this.overrides?.endOfStream !== !1;
		this.allTracksEnding ? (this.unblockAudio(), n ? (this.log("Queueing EOS"), this.blockUntilOpen(() => {
			if (this.tracksEnded(), !this.allTracksEnding) {
				this.log("EOS cancelled");
				return;
			}
			let { mediaSource: e } = this;
			e?.readyState === "open" ? (this.log("Calling mediaSource.endOfStream()"), e.endOfStream(), this.hls.trigger(U.BUFFERED_TO_END, void 0)) : e && this.log(`Could not call mediaSource.endOfStream(). mediaSource.readyState: ${e.readyState}`);
		})) : (this.tracksEnded(), this.hls.trigger(U.BUFFERED_TO_END, void 0))) : t.type === "video" && this.unblockAudio();
	}
	get allTracksEnding() {
		return this.sourceBufferCount > 0 && !this.sourceBuffers.some(([e]) => {
			var t;
			return e && !((t = this.tracks[e]) != null && t.ended);
		});
	}
	tracksEnded() {
		this.sourceBuffers.forEach(([e]) => {
			if (e !== null) {
				let t = this.tracks[e];
				t && (t.ending = !1);
			}
		});
	}
	onLevelUpdated(e, { details: t }) {
		t.fragments.length && (this.details = t, this.updateDuration());
	}
	updateDuration() {
		this.blockUntilOpen(this.updateDurationSync);
	}
	onError(e, t) {
		if (t.details === H.BUFFER_APPEND_ERROR && t.frag) {
			let e = t.errorAction?.nextAutoLevel;
			B(e) && e !== t.frag.level && this.resetAppendErrors();
		}
	}
	getBackBufferEvictionTarget(e, t, n) {
		let { media: r } = this;
		return r ? this.fragmentTracker.getBackBufferEvictionEnd(r.currentTime, n, t) : 0;
	}
	getFragmentAppendProgress(e) {
		let t = uo(e), n = this.fragmentAppendProgress[t];
		return n?.stats !== e.stats && (n = {
			stats: e.stats,
			progressed: !1,
			errored: !1,
			fullyBuffered: Object.create(null)
		}, this.fragmentAppendProgress[t] = n), n;
	}
	checkAppendProgress(e, t, n, r) {
		if (t || !zt(e) || e.gap || n.iframe || n.partial) return;
		let i = uo(e), a = this.fragmentAppendProgress[i];
		delete this.fragmentAppendProgress[i];
		let o = e.stats.buffering;
		if (o.start && !o.first) return;
		let s = a?.stats === e.stats ? a : void 0;
		if (s != null && s.errored) return;
		let c = r.length > 0 && r.every((e) => s?.fullyBuffered[e] === !0);
		if (s != null && s.progressed || c) {
			delete this.appendsWithoutProgress[i];
			return;
		}
		if (!s && r.length === 0) return;
		let l = (this.appendsWithoutProgress[i] || 0) + 1, u = this.hls;
		l >= u.config.appendErrorMaxRetry ? delete this.appendsWithoutProgress[i] : this.appendsWithoutProgress[i] = l, this.warn(`Fragment ${e.sn} of ${e.type} playlist ${e.level} appended ${l} time${l > 1 ? "s" : ""} without buffered range growth`), u.trigger(U.ERROR, {
			type: V.MEDIA_ERROR,
			details: H.BUFFER_APPEND_NO_PROGRESS,
			fatal: !1,
			frag: e,
			chunkMeta: n,
			parent: e.type,
			appendsWithoutProgress: l,
			error: /* @__PURE__ */ Error(`Fragment append did not increase buffered coverage (${l})`)
		});
	}
	resetAppendProgress() {
		this.fragmentAppendProgress = Object.create(null), this.appendsWithoutProgress = Object.create(null);
	}
	resetAppendErrors() {
		this.appendErrors = {
			audio: 0,
			video: 0,
			audiovideo: 0
		}, this.appendError = void 0;
	}
	trimBuffers(e, t, n, r) {
		let { hls: i, details: a, media: o } = this;
		if (!o || a === null || !this.sourceBufferCount) return;
		let s = i.config, c = o.currentTime, l = a.levelTargetDuration;
		t = a.live && s.liveBackBufferLength !== null ? s.liveBackBufferLength : t;
		let u = -1e400;
		if (B(t) && t >= 0) {
			let e = Math.max(t, l);
			u = Math.floor(c / l) * l - e;
		}
		if (n) {
			let e = this.getLoopBackBufferFlushEnd(n, r ?? null);
			e > 0 && (u = Math.max(u, e));
		}
		if (u > 0 && this.flushBackBuffer(c, l, u), B(e) && e > 0) {
			let t = Math.max(s.maxBufferLength, e), n = Math.max(t, l), r = Math.floor(c / l) * l + n;
			this.flushFrontBuffer(c, l, r);
		}
	}
	getLoopBackBufferFlushEnd(e, t) {
		let { media: n } = this;
		if (this.hls?.config.loopBackBufferFlush === !1 || !(n != null && n.loop) || !t || e.level <= t.level) return 0;
		let { video: r, audiovideo: i } = e.elementaryStreams;
		if (r != null && r.partial || i != null && i.partial) return 0;
		let a = this.getEarliestElementaryStreamStart(e) - no;
		return a <= 0 ? 0 : (this.log(`Flushing lower quality back buffer for loop: level ${e.level}, range [0-${a.toFixed(3)}]`), a);
	}
	getEarliestElementaryStreamStart(e) {
		let { audio: t, video: n, audiovideo: r } = e.elementaryStreams, i = e.start;
		return r ? i = Math.min(i, r.startDTS) : (t && (i = Math.min(i, t.startDTS)), n && (i = Math.min(i, n.startDTS))), i;
	}
	flushBackBuffer(e, t, n) {
		this.sourceBuffers.forEach(([e, t]) => {
			if (t) {
				let a = Z.getBuffered(t);
				if (a.length > 0 && n > a.start(0)) {
					var r, i;
					this.hls.trigger(U.BACK_BUFFER_REACHED, { bufferEnd: n });
					let t = this.tracks[e];
					if ((r = this.details) != null && r.live) this.hls.trigger(U.LIVE_BACK_BUFFER_REACHED, { bufferEnd: n });
					else if (t != null && t.ended && !((i = this.media) != null && i.loop && this.hls?.config.loopBackBufferFlush !== !1)) {
						this.log(`Cannot flush ${e} back buffer while SourceBuffer is in ended state`);
						return;
					}
					this.hls.trigger(U.BUFFER_FLUSHING, {
						startOffset: 0,
						endOffset: n,
						type: e
					});
				}
			}
		});
	}
	flushFrontBuffer(e, t, n) {
		this.sourceBuffers.forEach(([t, r]) => {
			if (r) {
				let i = Z.getBuffered(r), a = i.length;
				if (a < 2) return;
				let o = i.start(a - 1), s = i.end(a - 1);
				if (n > o || e >= o && e <= s) return;
				this.hls.trigger(U.BUFFER_FLUSHING, {
					startOffset: o,
					endOffset: 1e400,
					type: t
				});
			}
		});
	}
	getDurationAndRange() {
		let { details: e, mediaSource: t } = this;
		if (!e || !this.media || t?.readyState !== "open") return null;
		let n = e.edge;
		if (e.live && this.hls.config.liveDurationInfinity) {
			if (e.fragments.length && t.setLiveSeekableRange) {
				let t = Math.max(0, e.fragmentStart);
				return {
					duration: 1e400,
					start: t,
					end: Math.max(t, n)
				};
			}
			return { duration: 1e400 };
		}
		let r = this.overrides?.duration;
		if (r) return B(r) ? { duration: r } : null;
		let i = this.media.duration;
		return n > (B(t.duration) ? t.duration : 0) && n > i || !B(i) ? { duration: n } : null;
	}
	updateMediaSource({ duration: e, start: t, end: n }) {
		let r = this.mediaSource;
		r && this.media && r.readyState === "open" && (r.duration !== e && (B(e) && this.log(`Updating MediaSource duration to ${e.toFixed(3)}`), r.duration = e), t !== void 0 && n !== void 0 && (this.log(`MediaSource duration is set to ${r.duration}. Setting seekable range to ${t}-${n}.`), r.setLiveSeekableRange(t, n)));
	}
	get tracksReady() {
		let e = this.pendingTrackCount;
		return e > 0 && (e >= this.bufferCodecEventsTotal || this.isPending(this.tracks.audiovideo));
	}
	checkPendingTracks() {
		let { bufferCodecEventsTotal: e, pendingTrackCount: t, tracks: n } = this;
		if (this.log(`checkPendingTracks (pending: ${t} codec events expected: ${e}) ${Di(n)}`), this.tracksReady) {
			let e = this.transferData?.tracks;
			e && Object.keys(e).length ? this.attachTransferred() : this.createSourceBuffers();
		}
	}
	bufferCreated() {
		if (this.sourceBufferCount) {
			let e = {};
			this.sourceBuffers.forEach(([t, n]) => {
				if (t) {
					let r = this.tracks[t];
					e[t] = {
						buffer: n,
						container: r.container,
						codec: r.codec,
						supplemental: r.supplemental,
						levelCodec: r.levelCodec,
						id: r.id,
						metadata: r.metadata
					};
				}
			}), this.hls.trigger(U.BUFFER_CREATED, { tracks: e }), this.log(`SourceBuffers created. Running queue: ${this.operationQueue}`), this.sourceBuffers.forEach(([e]) => {
				this.executeNext(e);
			});
		} else {
			let e = /* @__PURE__ */ Error("could not create source buffer for media codec(s)");
			this.hls.trigger(U.ERROR, {
				type: V.MEDIA_ERROR,
				details: H.BUFFER_INCOMPATIBLE_CODECS_ERROR,
				fatal: !0,
				error: e,
				reason: e.message
			});
		}
	}
	createSourceBuffers() {
		let { tracks: e, sourceBuffers: t, mediaSource: n } = this;
		if (!n) throw Error("createSourceBuffers called when mediaSource was null");
		for (let i in e) {
			let a = i, o = e[a];
			if (this.isPending(o)) {
				let e = this.getTrackCodec(o, a), i = `${o.container};codecs=${e}`;
				o.codec = e, this.log(`creating sourceBuffer(${i})${this.currentOp(a) ? " Queued" : ""} ${Di(o)}`);
				try {
					let e = n.addSourceBuffer(i), r = co(a);
					t[r] = [a, e], o.buffer = e;
				} catch (e) {
					var r;
					this.error(`error while trying to add sourceBuffer: ${e.message}`), this.shiftAndExecuteNext(a), (r = this.operationQueue) == null || r.removeBlockers(), delete this.tracks[a], this.hls.trigger(U.ERROR, {
						type: V.MEDIA_ERROR,
						details: H.BUFFER_ADD_CODEC_ERROR,
						fatal: !1,
						error: e,
						sourceBufferName: a,
						mimeType: i,
						parent: o.id
					});
					return;
				}
				this.trackSourceBuffer(a, o);
			}
		}
		try {
			this.updateDurationSync();
		} catch (e) {
			this.warn("Update duration sync", e);
		}
		this.bufferCreated();
	}
	clearBufferAppendTimeoutId(e) {
		e && (self.clearTimeout(e.bufferAppendTimeoutId), e.bufferAppendTimeoutId = void 0);
	}
	getTrackCodec(e, t) {
		let n = e.supplemental, r = e.codec;
		n && (t === "video" || t === "audiovideo") && $r(n, "video") && (r = ci(r, n));
		let i = li(r, e.levelCodec);
		return i ? t.slice(0, 5) === "audio" ? si(i, this.appendSource) : i : "";
	}
	trackSourceBuffer(e, t) {
		let n = t.buffer;
		if (!n) return;
		let r = this.getTrackCodec(t, e);
		this.tracks[e] = {
			buffer: n,
			codec: r,
			container: t.container,
			levelCodec: t.levelCodec,
			supplemental: t.supplemental,
			metadata: t.metadata,
			id: t.id,
			listeners: []
		}, this.removeBufferListeners(e), this.addBufferListener(e, "updatestart", this.onSBUpdateStart), this.addBufferListener(e, "updateend", this.onSBUpdateEnd), this.addBufferListener(e, "error", this.onSBUpdateError), this.appendSource && this.addBufferListener(e, "bufferedchange", (e, t) => {
			let n = t.removedRanges;
			n != null && n.length && (this.log(`${e} buffer removed ${Qa(n)}`), this.hls.trigger(U.BUFFER_FLUSHED, {
				type: e,
				start: n.start(0),
				end: n.end(n.length - 1)
			}));
		});
	}
	get mediaSrc() {
		let e = this.media;
		if (e) return (e.src ? e : e.querySelector?.call(e, "source") || e).src;
	}
	isMediaSourceReplaced(e = this._objectUrl) {
		if (!e) return !1;
		let t = this.media?.currentSrc, n = this.mediaSrc;
		return !!t && t !== e || !!n && n !== e;
	}
	onSBUpdateStart(e) {
		let t = this.currentOp(e);
		t && t.onStart();
	}
	onSBUpdateEnd(e) {
		var t;
		if (this.mediaSource?.readyState === "closed") {
			this.resetBuffer(e);
			return;
		}
		let n = this.currentOp(e);
		n && (n.onComplete(), (t = this.tracks[e]) != null && (t = t.buffer) != null && t.updating ? (this.log(`${e} SourceBuffer updating on "updateend"`), this.blockUntilOpen(() => {
			this.shiftAndExecuteNext(e);
		})) : this.shiftAndExecuteNext(e));
	}
	onSBUpdateError(e, t) {
		let n = this.mediaSource?.readyState, r = /* @__PURE__ */ Error(`${e} SourceBuffer error. MediaSource readyState: ${n}`);
		r.name = to, this.error(`${r.message}`, t), this.hls.trigger(U.ERROR, {
			type: V.MEDIA_ERROR,
			details: H.BUFFER_APPENDING_ERROR,
			sourceBufferName: e,
			error: r,
			fatal: !1
		});
		let i = this.currentOp(e);
		i && i.onError(r);
	}
	updateTimestampOffset(e, t, n, r, i, a) {
		let o = t - e.timestampOffset;
		Math.abs(o) >= n && (this.log(`Updating ${r} SourceBuffer timestampOffset to ${t} (sn: ${i} cc: ${a})`), e.timestampOffset = t);
	}
	removeExecutor(e, t, n) {
		let { media: r, mediaSource: i } = this, a = this.tracks[e], o = a?.buffer;
		if (!r || !i || !o) throw Error(`Attempting to remove from the ${e} SourceBuffer, but it does not exist`);
		let s = B(r.duration) ? r.duration : 1e400, c = B(i.duration) ? i.duration : 1e400, l = Math.max(0, t);
		if (l >= c) {
			var u;
			(u = this.currentOp(e)) == null || u.onComplete(), this.shiftAndExecuteNext(e);
			return;
		}
		let d = Math.min(n, s, c);
		if (d > l && (!a.ending || a.ended)) a.ended = !1, this.log(`Removing [${l},${d}] from the ${e} SourceBuffer`), o.remove(l, d);
		else throw Error(`Cannot remove ${d <= l ? `invalid range (${l} >= ${d}) ` : ""}from the ${e} SourceBuffer${a.ending ? " while track ending" : ""}`);
	}
	appendExecutor(e, t) {
		let n = this.tracks[t], r = n?.buffer;
		if (!r) throw new io(`Attempting to append to the ${t} SourceBuffer, but it does not exist`);
		if (n.ending = !1, n.ended = !1, this.hls.config.appendTimeout !== 1e400) {
			let e = this.calculateAppendTimeoutTime(r);
			n.bufferAppendTimeoutId = self.setTimeout(() => this.appendTimeoutHandler(t, r, e), e);
		}
		r.appendBuffer(e);
	}
	appendTimeoutHandler(e, t, n) {
		this.log(`Received timeout after ${n}ms for append on ${e} source buffer. Aborting and triggering error.`);
		try {
			t.abort();
		} catch {
			this.log(`Failed to abort append on ${e} source buffer after timeout.`);
		}
		let r = this.currentOp(e);
		r && r.onError(/* @__PURE__ */ Error(`${e}-append-timeout`));
	}
	calculateAppendTimeoutTime(e) {
		let t = ta;
		this.details && (t = this.details.levelTargetDuration);
		let n = 2 * t * 1e3;
		if (this.media === null) return n;
		let r = Z.bufferInfo(e, this.media.currentTime, 0);
		return r.len ? (n = Math.max(r.len * 1e3, n), Math.max(this.hls.config.appendTimeout, n)) : n;
	}
	blockUntilOpen(e) {
		if (this.isUpdating() || this.isQueued()) this.blockBuffers(e).catch((e) => {
			this.warn(`SourceBuffer blocked callback ${e}`);
		});
		else try {
			e();
		} catch (e) {
			this.warn(`Callback run without blocking ${this.operationQueue} ${e}`);
		}
	}
	isUpdating() {
		return this.sourceBuffers.some(([e, t]) => e && t.updating);
	}
	isQueued() {
		return this.sourceBuffers.some(([e]) => e && !!this.currentOp(e));
	}
	isPending(e) {
		return !!e && !e.buffer;
	}
	isAudioBlocked() {
		return this.currentOp("audio")?.label === "block-audio";
	}
	isAudioBlocking() {
		return this.operationQueue ? this.operationQueue.audioBlocking() : !1;
	}
	blockBuffers(e, t = this.sourceBufferTypes) {
		if (!t.length) return this.log("Blocking operation requested, but no SourceBuffers exist"), Promise.resolve().then(e);
		let { operationQueue: n } = this, r = t.length === 2 && this.isAudioBlocking() ? ["video"] : t, i = r.map((e) => this.appendBlocker(e));
		return Promise.all(i).then((t) => {
			if (n === this.operationQueue) try {
				e();
			} finally {
				this.stepOperationQueue(r);
			}
		});
	}
	stepOperationQueue(e) {
		e.forEach((e) => {
			let t = this.tracks[e]?.buffer;
			!t || t.updating || e === "audio" && this.isAudioBlocked() || this.shiftAndExecuteNext(e);
		});
	}
	append(e, t, n) {
		this.operationQueue && this.operationQueue.append(e, t, n);
	}
	insertNext(e, t) {
		this.operationQueue && this.operationQueue.insertNext(e, t);
	}
	appendBlocker(e) {
		if (this.operationQueue) return this.operationQueue.appendBlocker(e);
	}
	currentOp(e) {
		return this.operationQueue ? this.operationQueue.current(e) : null;
	}
	executeNext(e) {
		e && this.operationQueue && this.operationQueue.executeNext(e);
	}
	shiftAndExecuteNext(e) {
		this.operationQueue && this.operationQueue.shiftAndExecuteNext(e);
	}
	get pendingTrackCount() {
		return Object.keys(this.tracks).reduce((e, t) => e + +!!this.isPending(this.tracks[t]), 0);
	}
	get sourceBufferCount() {
		return this.sourceBuffers.reduce((e, [t]) => e + +!!t, 0);
	}
	get sourceBufferTypes() {
		return this.sourceBuffers.map(([e]) => e).filter((e) => !!e);
	}
	addBufferListener(e, t, n) {
		let r = this.tracks[e];
		if (!r) return;
		let i = r.buffer;
		if (!i) return;
		let a = n.bind(this, e);
		r.listeners.push({
			event: t,
			listener: a
		}), Xa(i, t, a);
	}
	removeBufferListeners(e) {
		let t = this.tracks[e];
		if (!t) return;
		let n = t.buffer;
		n && (t.listeners.forEach((e) => {
			Za(n, e.event, e.listener);
		}), t.listeners.length = 0);
	}
};
function oo(e) {
	let t = e.querySelectorAll("source");
	[].slice.call(t).forEach((t) => {
		e.removeChild(t);
	});
}
function so(e, t) {
	let n = self.document.createElement("source");
	n.type = "video/mp4", n.src = t, e.appendChild(n);
}
function co(e) {
	return +(e === "audio");
}
function lo(e, t) {
	return `${e ? "" : " - triggering recovery"}${t ? " with HTMLMediaElement Error: " + t.message : ""}`;
}
function uo(e) {
	return `${e.type}_${e.sn}_${e.level}`;
}
function fo(e, t) {
	let { start: n, end: r } = t, i = 0;
	for (let t = 0; t < e.length; t++) {
		let a = e[t];
		if (a.start >= r) break;
		let o = Math.max(n, a.start), s = Math.min(r, a.end);
		s > o && (i += s - o);
	}
	return i;
}
function po(e, t) {
	return t.duration - e <= .05;
}
var mo = {
	NOT_LOADED: "NOT_LOADED",
	APPENDING: "APPENDING",
	PARTIAL: "PARTIAL",
	OK: "OK"
}, ho = class {
	constructor(e) {
		this.activePartLists = Object.create(null), this.endListFragments = Object.create(null), this.fragments = Object.create(null), this.timeRanges = Object.create(null), this.bufferPadding = .2, this.hls = void 0, this.hasGaps = !1, this.hls = e, this._registerListeners();
	}
	_registerListeners() {
		let { hls: e } = this;
		e && (e.on(U.MANIFEST_LOADING, this.onManifestLoading, this), e.on(U.BUFFER_APPENDED, this.onBufferAppended, this), e.on(U.FRAG_BUFFERED, this.onFragBuffered, this), e.on(U.FRAG_LOADED, this.onFragLoaded, this));
	}
	_unregisterListeners() {
		let { hls: e } = this;
		e && (e.off(U.MANIFEST_LOADING, this.onManifestLoading, this), e.off(U.BUFFER_APPENDED, this.onBufferAppended, this), e.off(U.FRAG_BUFFERED, this.onFragBuffered, this), e.off(U.FRAG_LOADED, this.onFragLoaded, this));
	}
	destroy() {
		this._unregisterListeners(), this.hls = this.fragments = this.activePartLists = this.endListFragments = this.timeRanges = null;
	}
	getAppendedFrag(e, t) {
		let n = this.activePartLists[t];
		if (n) for (let t = n.length; t--;) {
			let r = n[t];
			if (!r) break;
			if (r.start <= e && e <= r.end && r.loaded) return r;
		}
		return this.getBufferedFrag(e, t);
	}
	getBufferedFrag(e, t) {
		return this.getFragAtPos(e, t, !0);
	}
	getFragAtPos(e, t, n) {
		let { fragments: r } = this, i = Object.keys(r);
		for (let a = i.length; a--;) {
			let o = r[i[a]];
			if (o?.body.type === t && (!n || o.buffered)) {
				let t = o.body;
				if (t.start <= e && e <= t.end) return t;
			}
		}
		return null;
	}
	detectEvictedFragments(e, t, n, r, i, a) {
		this.timeRanges && (this.timeRanges[e] = t);
		let o = i?.fragment.sn || -1;
		Object.keys(this.fragments).forEach((i) => {
			let s = this.fragments[i];
			if (!s || !this.hls) return;
			let c = s.body;
			if (o >= c.sn) return;
			if (!s.buffered && (!s.loaded || a)) {
				c.type === n && this.removeFragment(c);
				return;
			}
			let l = s.range[e];
			if (l) {
				if (l.time.length === 0) this.removeFragment(c);
				else if (l.time.some((e) => {
					let n = !this.isTimeBuffered(e.startPTS, e.endPTS, t);
					return n && this.removeFragment(c), n;
				}), r && r !== c && qr()) {
					let e = r.elementaryStreams.video?.endPTS, t = c.elementaryStreams.video?.startPTS;
					if (e && t && s.range.video) {
						let n = t - e;
						n < 0 && n > -.1 && (this.removeFragment(c), this.hls.trigger(U.BUFFER_FLUSHING, {
							startOffset: e + .004,
							endOffset: 1e400,
							type: "video"
						}));
					}
				}
			}
		});
	}
	detectPartialFragments(e) {
		let t = this.timeRanges, { frag: n, part: r, id: i } = e;
		if (!t || !zt(n)) return;
		let a = _o(n), o = this.fragments[a];
		if (!o || o.buffered && n.gap) return;
		let s = !n.relurl;
		Object.keys(t).forEach((e) => {
			let a = n.elementaryStreams[e];
			if (!a) return;
			let c = t[e], l = s || a.partial === !0;
			o.range[e] = this.getBufferedTimes(n, r, l, c), this.detectEvictedFragments(e, c, i, n, r);
		}), o.loaded = null;
		let c = Object.keys(o.range);
		if (c.length) {
			if (this.bufferedEnd(o, n), go(o) || this.removeParts(n.sn - 1, n.type), !r) {
				let e = Math.min(.004, n.duration);
				c.some((t) => {
					let r = o.range[t]?.time, i = r.length === 0 || r.length === 1 && r[0].endPTS - r[0].startPTS < e;
					return i && this.addAsGap(n), i;
				});
			}
		} else this.removeFragment(n);
	}
	addAsGap(e) {
		e.gap = !0, this.removeFragment(e), this.fragBuffered(e, !0);
	}
	bufferedEnd(e, t) {
		e.buffered = !0, (e.body.endList = t.endList || e.body.endList) && !t.gap && (this.endListFragments[e.body.type] = e);
	}
	removeParts(e, t) {
		let n = this.activePartLists[t];
		n && (this.activePartLists[t] = vo(n, (t) => t.fragment.sn >= e));
	}
	fragBuffered(e, t) {
		let n = _o(e), r = this.fragments[n];
		return !r && t && (r = this.fragments[n] = {
			body: e,
			appendedPTS: null,
			loaded: null,
			buffered: !1,
			range: Object.create(null)
		}, e.gap && (this.hasGaps = !0)), r && (r.loaded = null, this.bufferedEnd(r, e)), r;
	}
	getBufferedTimes(e, t, n, r) {
		let i = {
			time: [],
			partial: n
		}, a = e.start, o = e.end, s = e.minEndPTS || o, c = e.maxStartPTS || a;
		for (let e = 0; e < r.length; e++) {
			let t = r.start(e) - this.bufferPadding, n = r.end(e) + this.bufferPadding;
			if (c >= t && s <= n) {
				i.time.push({
					startPTS: Math.max(a, r.start(e)),
					endPTS: Math.min(o, r.end(e))
				});
				break;
			}
			if (a < n && o > t) {
				let t = Math.max(a, r.start(e)), n = Math.min(o, r.end(e));
				n > t && (i.partial = !0, i.time.push({
					startPTS: t,
					endPTS: n
				}));
			} else if (o <= t) break;
		}
		return i;
	}
	getPartialFragment(e) {
		let t = null, n, r, i, a = 0, { bufferPadding: o, fragments: s } = this;
		return Object.keys(s).forEach((c) => {
			let l = s[c];
			l && go(l) && (r = l.body.start - o, i = l.body.end + o, e >= r && e <= i && (n = Math.min(e - r, i - e), a <= n && (t = l.body, a = n)));
		}), t;
	}
	isEndListAppended(e) {
		let t = this.endListFragments[e];
		return t !== void 0 && (t.buffered || go(t));
	}
	getState(e) {
		let t = _o(e), n = this.fragments[t];
		return n ? n.buffered ? go(n) ? mo.PARTIAL : mo.OK : mo.APPENDING : mo.NOT_LOADED;
	}
	isTimeBuffered(e, t, n) {
		let r, i;
		for (let a = 0; a < n.length; a++) {
			if (r = n.start(a) - this.bufferPadding, i = n.end(a) + this.bufferPadding, e >= r && t <= i) return !0;
			if (t <= r) return !1;
		}
		return !1;
	}
	onManifestLoading() {
		this.removeAllFragments();
	}
	onFragLoaded(e, t) {
		if (!zt(t.frag) || t.frag.bitrateTest) return;
		let n = t.frag, r = t.part ? null : t, i = _o(n);
		this.fragments[i] = {
			body: n,
			appendedPTS: null,
			loaded: r,
			buffered: !1,
			range: Object.create(null)
		};
	}
	onBufferAppended(e, t) {
		let { frag: n, part: r, timeRanges: i } = t;
		if (!zt(n)) return;
		let a = n.type;
		if (r) {
			let e = this.activePartLists[a];
			e || (this.activePartLists[a] = e = []), e.push(r);
		}
		this.timeRanges = i;
	}
	onFragBuffered(e, t) {
		this.detectPartialFragments(t);
	}
	hasFragment(e) {
		let t = _o(e);
		return !!this.fragments[t];
	}
	hasFragments(e) {
		let { fragments: t } = this, n = Object.keys(t);
		if (!e) return n.length > 0;
		for (let r = n.length; r--;) if (t[n[r]]?.body.type === e) return !0;
		return !1;
	}
	hasParts(e) {
		var t;
		return !!((t = this.activePartLists[e]) != null && t.length);
	}
	getBackBufferEvictionEnd(e, t, n) {
		let { fragments: r } = this, i = 0, a = 0, o = Object.keys(r);
		for (let s = 0; s < o.length; s++) {
			let c = r[o[s]];
			if (!c || !c.buffered || c.body.type !== t) continue;
			let l = c.body;
			if (l.gap) return 0;
			let u = l.hasStats && l.stats.loaded || l.byteLength || l.bitrate && l.bitrate * 8 * l.duration;
			if (l.end <= e && u && (i += u, a = Math.max(a, l.end), i >= n)) return a;
		}
		return a > 0 ? a : 0;
	}
	removeFragmentsInRange(e, t, n, r, i) {
		(!r || this.hasGaps) && Object.keys(this.fragments).forEach((a) => {
			let o = this.fragments[a];
			if (!o) return;
			let s = o.body;
			s.type !== n || r && !s.gap || s.start < t && s.end > e && (o.buffered || i) && this.removeFragment(s);
		});
	}
	removeFragment(e) {
		let t = _o(e);
		e.clearElementaryStreamInfo();
		let n = this.activePartLists[e.type];
		if (n) {
			let t = e.sn;
			this.activePartLists[e.type] = vo(n, (e) => e.fragment.sn !== t);
		}
		delete this.fragments[t], e.endList && delete this.endListFragments[e.type];
	}
	gapFragments() {
		return this.hasGaps ? Object.keys(this.fragments).map((e) => this.fragments[e]?.body).filter((e) => !!(e != null && e.gap)) : [];
	}
	removeAllFragments() {
		var e;
		this.fragments = Object.create(null), this.endListFragments = Object.create(null), this.activePartLists = Object.create(null), this.hasGaps = !1;
		let t = (e = this.hls) == null || (e = e.latestLevelDetails) == null ? void 0 : e.partList;
		t && t.forEach((e) => e.clearElementaryStreamInfo());
	}
};
function go(e) {
	var t, n, r, i;
	return e.buffered && !!(e.body.gap || (t = e.range.video) != null && t.partial || (n = e.range.audio) != null && n.partial || (r = e.range.audiovideo) != null && r.partial || (i = e.range.subs) != null && i.partial);
}
function _o(e) {
	return `${e.type}_${e.level}_${e.sn}`;
}
function vo(e, t) {
	return e.filter((e) => {
		let n = t(e);
		return n || e.clearElementaryStreamInfo(), n;
	});
}
var yo = class {
	constructor(e, t, n) {
		this.subtle = void 0, this.aesIV = void 0, this.aesMode = void 0, this.subtle = e, this.aesIV = t, this.aesMode = n;
	}
	decrypt(e, t) {
		switch (this.aesMode) {
			case aa.cbc: return this.subtle.decrypt({
				name: "AES-CBC",
				iv: this.aesIV
			}, t, e);
			case aa.ctr: return this.subtle.decrypt({
				name: "AES-CTR",
				counter: this.aesIV,
				length: 64
			}, t, e);
			default: throw Error(`[AESCrypto] invalid aes mode ${this.aesMode}`);
		}
	}
};
function bo(e) {
	let t = e.byteLength, n = t && new DataView(e.buffer).getUint8(t - 1);
	return n ? e.slice(0, t - n) : e;
}
var xo = class {
	constructor() {
		this.rcon = [
			0,
			1,
			2,
			4,
			8,
			16,
			32,
			64,
			128,
			27,
			54
		], this.subMix = [
			/* @__PURE__ */ new Uint32Array(256),
			/* @__PURE__ */ new Uint32Array(256),
			/* @__PURE__ */ new Uint32Array(256),
			/* @__PURE__ */ new Uint32Array(256)
		], this.invSubMix = [
			/* @__PURE__ */ new Uint32Array(256),
			/* @__PURE__ */ new Uint32Array(256),
			/* @__PURE__ */ new Uint32Array(256),
			/* @__PURE__ */ new Uint32Array(256)
		], this.sBox = /* @__PURE__ */ new Uint32Array(256), this.invSBox = /* @__PURE__ */ new Uint32Array(256), this.key = /* @__PURE__ */ new Uint32Array(), this.ksRows = 0, this.keySize = 0, this.keySchedule = void 0, this.invKeySchedule = void 0, this.initTable();
	}
	uint8ArrayToUint32Array_(e) {
		let t = new DataView(e), n = /* @__PURE__ */ new Uint32Array(4);
		for (let e = 0; e < 4; e++) n[e] = t.getUint32(e * 4);
		return n;
	}
	initTable() {
		let e = this.sBox, t = this.invSBox, n = this.subMix, r = n[0], i = n[1], a = n[2], o = n[3], s = this.invSubMix, c = s[0], l = s[1], u = s[2], d = s[3], f = /* @__PURE__ */ new Uint32Array(256), p = 0, m = 0, h = 0;
		for (h = 0; h < 256; h++) h < 128 ? f[h] = h << 1 : f[h] = h << 1 ^ 283;
		for (h = 0; h < 256; h++) {
			let n = m ^ m << 1 ^ m << 2 ^ m << 3 ^ m << 4;
			n = n >>> 8 ^ n & 255 ^ 99, e[p] = n, t[n] = p;
			let s = f[p], h = f[s], g = f[h], _ = f[n] * 257 ^ n * 16843008;
			r[p] = _ << 24 | _ >>> 8, i[p] = _ << 16 | _ >>> 16, a[p] = _ << 8 | _ >>> 24, o[p] = _, _ = g * 16843009 ^ h * 65537 ^ s * 257 ^ p * 16843008, c[n] = _ << 24 | _ >>> 8, l[n] = _ << 16 | _ >>> 16, u[n] = _ << 8 | _ >>> 24, d[n] = _, p ? (p = s ^ f[f[f[g ^ s]]], m ^= f[f[m]]) : p = m = 1;
		}
	}
	expandKey(e) {
		let t = this.uint8ArrayToUint32Array_(e), n = !0, r = 0;
		for (; r < t.length && n;) n = t[r] === this.key[r], r++;
		if (n) return;
		this.key = t;
		let i = this.keySize = t.length;
		if (i !== 4 && i !== 6 && i !== 8) throw Error("Invalid aes key size=" + i);
		let a = this.ksRows = (i + 6 + 1) * 4, o, s, c = this.keySchedule = new Uint32Array(a), l = this.invKeySchedule = new Uint32Array(a), u = this.sBox, d = this.rcon, f = this.invSubMix, p = f[0], m = f[1], h = f[2], g = f[3], _, v;
		for (o = 0; o < a; o++) o < i ? _ = c[o] = t[o] : (v = _, o % i === 0 ? (v = v << 8 | v >>> 24, v = u[v >>> 24] << 24 | u[v >>> 16 & 255] << 16 | u[v >>> 8 & 255] << 8 | u[v & 255], v ^= d[o / i | 0] << 24) : i > 6 && o % i === 4 && (v = u[v >>> 24] << 24 | u[v >>> 16 & 255] << 16 | u[v >>> 8 & 255] << 8 | u[v & 255]), c[o] = _ = (c[o - i] ^ v) >>> 0);
		for (s = 0; s < a; s++) o = a - s, v = s & 3 ? c[o] : c[o - 4], s < 4 || o <= 4 ? l[s] = v : l[s] = p[u[v >>> 24]] ^ m[u[v >>> 16 & 255]] ^ h[u[v >>> 8 & 255]] ^ g[u[v & 255]], l[s] = l[s] >>> 0;
	}
	networkToHostOrderSwap(e) {
		return e << 24 | (e & 65280) << 8 | (e & 0xff0000) >> 8 | e >>> 24;
	}
	decrypt(e, t, n) {
		let r = this.keySize + 6, i = this.invKeySchedule, a = this.invSBox, o = this.invSubMix, s = o[0], c = o[1], l = o[2], u = o[3], d = this.uint8ArrayToUint32Array_(n), f = d[0], p = d[1], m = d[2], h = d[3], g = new Int32Array(e), _ = new Int32Array(g.length), v, y, b, x, S, C, w, T, E, D, O, k, A, j, M = this.networkToHostOrderSwap;
		for (; t < g.length;) {
			for (E = M(g[t]), D = M(g[t + 1]), O = M(g[t + 2]), k = M(g[t + 3]), S = E ^ i[0], C = k ^ i[1], w = O ^ i[2], T = D ^ i[3], A = 4, j = 1; j < r; j++) v = s[S >>> 24] ^ c[C >> 16 & 255] ^ l[w >> 8 & 255] ^ u[T & 255] ^ i[A], y = s[C >>> 24] ^ c[w >> 16 & 255] ^ l[T >> 8 & 255] ^ u[S & 255] ^ i[A + 1], b = s[w >>> 24] ^ c[T >> 16 & 255] ^ l[S >> 8 & 255] ^ u[C & 255] ^ i[A + 2], x = s[T >>> 24] ^ c[S >> 16 & 255] ^ l[C >> 8 & 255] ^ u[w & 255] ^ i[A + 3], S = v, C = y, w = b, T = x, A += 4;
			v = a[S >>> 24] << 24 ^ a[C >> 16 & 255] << 16 ^ a[w >> 8 & 255] << 8 ^ a[T & 255] ^ i[A], y = a[C >>> 24] << 24 ^ a[w >> 16 & 255] << 16 ^ a[T >> 8 & 255] << 8 ^ a[S & 255] ^ i[A + 1], b = a[w >>> 24] << 24 ^ a[T >> 16 & 255] << 16 ^ a[S >> 8 & 255] << 8 ^ a[C & 255] ^ i[A + 2], x = a[T >>> 24] << 24 ^ a[S >> 16 & 255] << 16 ^ a[C >> 8 & 255] << 8 ^ a[w & 255] ^ i[A + 3], _[t] = M(v ^ f), _[t + 1] = M(x ^ p), _[t + 2] = M(b ^ m), _[t + 3] = M(y ^ h), f = E, p = D, m = O, h = k, t += 4;
		}
		return _.buffer;
	}
}, So = class {
	constructor(e, t, n) {
		this.subtle = void 0, this.key = void 0, this.aesMode = void 0, this.subtle = e, this.key = t, this.aesMode = n;
	}
	expandKey() {
		let e = Co(this.aesMode);
		return this.subtle.importKey("raw", this.key, { name: e }, !1, ["encrypt", "decrypt"]);
	}
};
function Co(e) {
	switch (e) {
		case aa.cbc: return "AES-CBC";
		case aa.ctr: return "AES-CTR";
		default: throw Error(`[FastAESKey] invalid aes mode ${e}`);
	}
}
var wo = 16, To = class {
	constructor(e, t) {
		if (this.logEnabled = !0, this.decryptRange = void 0, this.subtle = null, this.softwareDecrypter = null, this.key = null, this.fastAesKey = null, this.remainderData = null, this.currentIV = null, this.currentResult = null, this.useSoftware = void 0, this.enableSoftwareAES = void 0, this.enableSoftwareAES = e.enableSoftwareAES, t !== !0) try {
			let e = self.crypto;
			e && (this.subtle = e.subtle || e.webkitSubtle);
		} catch {}
		this.useSoftware = !this.subtle;
	}
	destroy() {
		this.subtle = null, this.softwareDecrypter = null, this.key = null, this.fastAesKey = null, this.remainderData = null, this.currentIV = null, this.currentResult = null;
	}
	isSync() {
		return this.useSoftware;
	}
	flush() {
		let { currentResult: e, remainderData: t } = this;
		if (!e || t) return this.reset(), null;
		let n = new Uint8Array(e);
		this.reset();
		let r = this.decryptRange;
		return r ? r.start === 0 && r.end >= n.length ? n : n.slice(r.start, r.end) : bo(n);
	}
	reset() {
		this.currentResult = null, this.currentIV = null, this.remainderData = null, this.softwareDecrypter &&= null;
	}
	decrypt(e, t, n, r, i) {
		return this.decryptRange = i, this.useSoftware || i ? new Promise((i, a) => {
			let o = ArrayBuffer.isView(e) ? e : new Uint8Array(e);
			this.softwareDecrypt(o, t, n, r);
			let s = this.flush();
			s ? i(s.buffer) : a(/* @__PURE__ */ Error("[softwareDecrypt] Failed to decrypt data"));
		}) : this.webCryptoDecrypt(new Uint8Array(e), t, n, r);
	}
	softwareDecrypt(e, t, n, r) {
		let { currentIV: i, currentResult: a, remainderData: o } = this;
		if (r !== aa.cbc || t.byteLength !== 16) return q.warn("SoftwareDecrypt: can only handle AES-128-CBC"), null;
		this.logOnce("JS AES decrypt"), o && (e = Pr(o, e), this.remainderData = null);
		let s = this.getValidChunk(e);
		if (!s.length) return null;
		i && (n = i);
		let c = this.softwareDecrypter;
		c ||= this.softwareDecrypter = new xo(), c.expandKey(t);
		let l = a;
		return this.currentResult = c.decrypt(s.buffer, 0, n), this.currentIV = s.slice(-16).buffer, l || null;
	}
	webCryptoDecrypt(e, t, n, r) {
		if (this.key !== t || !this.fastAesKey) {
			if (!this.subtle) return Promise.resolve(this.onWebCryptoError(e, t, n, r));
			this.key = t, this.fastAesKey = new So(this.subtle, t, r);
		}
		return this.fastAesKey.expandKey().then((t) => this.subtle ? (this.logOnce("WebCrypto AES decrypt"), new yo(this.subtle, new Uint8Array(n), r).decrypt(e.buffer, t)) : Promise.reject(/* @__PURE__ */ Error("web crypto not initialized"))).catch((i) => (q.warn(`[decrypter]: WebCrypto Error, disable WebCrypto API, ${i.name}: ${i.message}`), this.onWebCryptoError(e, t, n, r)));
	}
	onWebCryptoError(e, t, n, r) {
		let i = this.enableSoftwareAES;
		if (i) {
			this.useSoftware = !0, this.logEnabled = !0, this.softwareDecrypt(e, t, n, r);
			let i = this.flush();
			if (i) return i.buffer;
		}
		throw Error("WebCrypto" + (i ? " and softwareDecrypt" : "") + ": failed to decrypt data");
	}
	getValidChunk(e) {
		let t = e, n = e.length - e.length % wo;
		return n !== e.length && (t = e.slice(0, n), this.remainderData = e.slice(n)), t;
	}
	logOnce(e) {
		this.logEnabled &&= (q.log(`[decrypter]: ${e}`), !1);
	}
}, Eo = 2 ** 17, Do = class {
	constructor(e) {
		this.config = void 0, this.loader = null, this.partLoadTimeout = -1, this.config = e;
	}
	destroy() {
		this.loader &&= (this.loader.destroy(), null);
	}
	abort() {
		this.loader && this.loader.abort();
	}
	load(e, t, n, r) {
		let i = e.url;
		if (!i) return Promise.reject(new Mo({
			type: V.NETWORK_ERROR,
			details: H.FRAG_LOAD_ERROR,
			fatal: !1,
			frag: e,
			error: /* @__PURE__ */ Error(`Fragment does not have a ${i ? "part list" : "url"}`),
			networkDetails: null
		}));
		this.abort();
		let a = this.config, o = a.fLoader, s = a.loader;
		return new Promise((c, l) => {
			if (this.loader && this.loader.destroy(), e.gap) {
				if (e.tagList.some((e) => e[0] === "GAP")) {
					l(Ao(e));
					return;
				}
				e.gap = !1;
			}
			let u = this.loader = o ? new o(a) : new s(a), d = Oo(e, null, t);
			e.loader = u;
			let f = rn(a.fragLoadPolicy.default), p = {
				loadPolicy: f,
				timeout: f.maxLoadTimeMs,
				maxRetry: 0,
				retryDelay: 0,
				maxRetryDelay: 0,
				highWaterMark: e.sn === "initSegment" ? 1e400 : Eo
			};
			u.stats.retry = e.stats.retry, e.stats = u.stats;
			let m = {
				onSuccess: (t, n, r, i) => {
					this.resetLoader(e, u);
					let a = t.data;
					r.resetIV && e.decryptdata && (e.decryptdata.iv = new Uint8Array(a.slice(0, 16)), a = a.slice(16)), c({
						frag: e,
						part: null,
						payload: a,
						networkDetails: i
					});
				},
				onError: (t, n, r, a) => {
					this.resetLoader(e, u), l(new Mo({
						type: V.NETWORK_ERROR,
						details: H.FRAG_LOAD_ERROR,
						fatal: !1,
						frag: e,
						response: Yt({
							url: i,
							data: void 0
						}, t),
						error: /* @__PURE__ */ Error(`HTTP Error ${t.code} ${t.text}`),
						networkDetails: r,
						stats: a
					}));
				},
				onAbort: (t, n, r) => {
					this.resetLoader(e, u), l(new Mo({
						type: V.NETWORK_ERROR,
						details: H.INTERNAL_ABORTED,
						fatal: !1,
						frag: e,
						error: /* @__PURE__ */ Error("Aborted"),
						networkDetails: r,
						stats: t
					}));
				},
				onTimeout: (t, n, r) => {
					this.resetLoader(e, u), l(new Mo({
						type: V.NETWORK_ERROR,
						details: H.FRAG_LOAD_TIMEOUT,
						fatal: !1,
						frag: e,
						error: /* @__PURE__ */ Error(`Timeout after ${p.timeout}ms`),
						networkDetails: r,
						stats: t
					}));
				}
			};
			if (n) {
				let t = this.gateProgress(n, r);
				m.onProgress = (n, r, i, a) => t({
					frag: e,
					part: null,
					payload: i,
					networkDetails: a
				});
			}
			u.load(d, p, m);
		});
	}
	gateProgress(e, t) {
		let n = e;
		if (t) {
			let r = [], i = !1;
			t.then(() => {
				i = !0, r.forEach((t) => e(t)), r.length = 0;
			}).catch(() => {}), n = (t) => {
				i ? e(t) : r.push(t);
			};
		}
		return n;
	}
	loadPart(e, t, n) {
		this.abort();
		let r = this.config, i = r.fLoader, a = r.loader;
		return new Promise((o, s) => {
			if (this.loader && this.loader.destroy(), e.gap || t.gap) {
				s(Ao(e, t));
				return;
			}
			let c = this.loader = i ? new i(r) : new a(r), l = Oo(e, t);
			e.loader = c;
			let u = rn(r.fragLoadPolicy.default), d = {
				loadPolicy: u,
				timeout: u.maxLoadTimeMs,
				maxRetry: 0,
				retryDelay: 0,
				maxRetryDelay: 0,
				highWaterMark: Eo
			};
			t.stats = c.stats, c.load(l, d, {
				onSuccess: (r, i, a, s) => {
					this.resetLoader(e, c), this.updateStatsFromPart(e, t);
					let l = {
						frag: e,
						part: t,
						payload: r.data,
						networkDetails: s
					};
					n(l), o(l);
				},
				onError: (n, r, i, a) => {
					this.resetLoader(e, c), s(new Mo({
						type: V.NETWORK_ERROR,
						details: H.FRAG_LOAD_ERROR,
						fatal: !1,
						frag: e,
						part: t,
						response: Yt({
							url: l.url,
							data: void 0
						}, n),
						error: /* @__PURE__ */ Error(`HTTP Error ${n.code} ${n.text}`),
						networkDetails: i,
						stats: a
					}));
				},
				onAbort: (n, r, i) => {
					e.stats.aborted = t.stats.aborted, this.resetLoader(e, c), s(new Mo({
						type: V.NETWORK_ERROR,
						details: H.INTERNAL_ABORTED,
						fatal: !1,
						frag: e,
						part: t,
						error: /* @__PURE__ */ Error("Aborted"),
						networkDetails: i,
						stats: n
					}));
				},
				onTimeout: (n, r, i) => {
					this.resetLoader(e, c), s(new Mo({
						type: V.NETWORK_ERROR,
						details: H.FRAG_LOAD_TIMEOUT,
						fatal: !1,
						frag: e,
						part: t,
						error: /* @__PURE__ */ Error(`Timeout after ${d.timeout}ms`),
						networkDetails: i,
						stats: n
					}));
				}
			});
		});
	}
	updateStatsFromPart(e, t) {
		let n = e.stats, r = t.stats, i = r.total;
		if (n.loaded += r.loaded, i) {
			let r = Math.round(e.duration / t.duration), a = Math.min(Math.round(n.loaded / i), r), o = (r - a) * Math.round(n.loaded / a);
			n.total = n.loaded + o;
		} else n.total = Math.max(n.loaded, n.total);
		let a = n.loading, o = r.loading;
		a.start ? a.first += o.first - o.start : (a.start = o.start, a.first = o.first), a.end = o.end;
	}
	resetLoader(e, t) {
		e.loader = null, e.url = null, this.loader === t && (self.clearTimeout(this.partLoadTimeout), this.loader = null), t.destroy();
	}
};
function Oo(e, t = null, n) {
	let r = t || e, i = {
		type: W.MEDIA_FRAGMENT,
		frag: e,
		part: t,
		responseType: "arraybuffer",
		url: r.url,
		headers: {},
		rangeStart: 0,
		rangeEnd: 0
	}, a = ko(e, t, n);
	return a.resetIV && (i.resetIV = !0), a.byteRange && (i.rangeStart = a.byteRange.start, i.rangeEnd = a.byteRange.end), i;
}
function ko(e, t = null, n) {
	let r = {}, i = t || e, a = i.byteRangeStartOffset, o = i.byteRangeEndOffset;
	if (B(a) && B(o)) {
		if ((e.sn === "initSegment" || n) && jo(e.decryptdata?.method)) {
			let e = Math.floor(a / 16) * 16, t = Math.ceil(o / 16) * 16;
			r.decryptRange = {
				start: a - e,
				end: o - e
			}, e >= 16 && (r.resetIV = !0, e -= 16), r.byteRange = {
				start: e,
				end: t
			};
		} else r.byteRange = {
			start: a,
			end: o
		};
	}
	return r;
}
function Ao(e, t) {
	let n = /* @__PURE__ */ Error(`GAP ${e.gap ? "tag" : "attribute"} found`), r = {
		type: V.MEDIA_ERROR,
		details: H.FRAG_GAP,
		fatal: !1,
		frag: e,
		error: n,
		networkDetails: null
	};
	return t && (r.part = t), (t || e).stats.aborted = !0, new Mo(r);
}
function jo(e) {
	return e === "AES-128" || e === "AES-256";
}
var Mo = class extends Error {
	constructor(e) {
		super(e.error.message), this.data = void 0, this.data = e;
	}
}, No = class extends dn {
	constructor(e, t) {
		super(e, t), this._boundTick = void 0, this._tickTimer = null, this._tickInterval = null, this._tickCallCount = 0, this._boundTick = this.tick.bind(this);
	}
	destroy() {
		this.onHandlerDestroying(), this.onHandlerDestroyed();
	}
	onHandlerDestroying() {
		this.clearNextTick(), this.clearInterval();
	}
	onHandlerDestroyed() {}
	hasInterval() {
		return !!this._tickInterval;
	}
	hasNextTick() {
		return !!this._tickTimer;
	}
	setInterval(e) {
		return !this._tickInterval && (this._tickCallCount = 0, this._tickInterval = self.setInterval(this._boundTick, e), !0);
	}
	clearInterval() {
		return this._tickInterval ? (self.clearInterval(this._tickInterval), this._tickInterval = null, !0) : !1;
	}
	clearNextTick() {
		return this._tickTimer ? (self.clearTimeout(this._tickTimer), this._tickTimer = null, !0) : !1;
	}
	tick() {
		this._tickCallCount++, this._tickCallCount === 1 ? (this.doTick(), this._tickCallCount > 1 && this.tickImmediate(), this._tickCallCount = 0) : (this.log(`possible exception thrown in task-loop (${this.constructor.name}.doTick)`), this._tickCallCount = 0);
	}
	tickImmediate() {
		this.clearNextTick(), this._tickTimer = self.setTimeout(this._boundTick, 0);
	}
	doTick() {}
}, Po = class {
	constructor(e, t, n, r = 0, i = -1, a = !1, o, s, c) {
		this.level = void 0, this.sn = void 0, this.part = void 0, this.id = void 0, this.size = void 0, this.partial = void 0, this.iframe = void 0, this.duration = void 0, this.decryptRange = void 0, this.transmuxing = Fo(), this.buffering = {
			audio: Fo(),
			video: Fo(),
			audiovideo: Fo()
		}, this.level = e, this.sn = t, this.id = n, this.size = r, this.part = i, this.partial = a, this.duration = o || 0, this.decryptRange = c, this.iframe = s || !1;
	}
};
function Fo() {
	return {
		start: 0,
		executeStart: 0,
		executeEnd: 0,
		end: 0
	};
}
function Io(e, t) {
	for (let n = 0, r = e.length; n < r; n++) if (e[n]?.cc === t) return e[n];
	return null;
}
function Lo(e, t) {
	return !!(e && t.startCC < e.endCC && t.endCC > e.startCC);
}
function Ro(e, t) {
	let n = e.start + t;
	e.setStart(n);
}
function zo(e, t) {
	let n = t.fragments;
	for (let t = 0, r = n.length; t < r; t++) Ro(n[t], e);
	t.fragmentHint && Ro(t.fragmentHint, e), t.alignedSliding = !0;
}
function Bo(e, t, n) {
	e && (Vo(t, e, n), t.alignedSliding || Ho(t, e, n), !t.alignedSliding && !t.skippedSegments && Ra(e, t, !1, n));
}
function Vo(e, t, n) {
	if (!Lo(t, e)) return;
	let r = Math.min(t.endCC, e.endCC), i = Io(t.fragments, r), a = Io(e.fragments, r);
	if (!i || !a) return;
	let o = i.start - a.start;
	n.log(`Aligning playlists using dicontinuity sequence ${r} (diff: ${o})`), zo(o, e);
}
function Ho(e, t, n) {
	if (!e.hasProgramDateTime || !t.hasProgramDateTime) return;
	let r = e.fragments, i = t.fragments;
	if (!r.length || !i.length) return;
	let a, o, s = Math.min(t.endCC, e.endCC);
	t.startCC < s && e.startCC < s && (a = Io(i, s), o = Io(r, s)), a && o || (a = i[Math.floor(i.length / 2)] || i.filter((e) => !!e)[0], o = Io(r, a.cc) || r[Math.floor(r.length / 2)]);
	let c = a.programDateTime, l = o.programDateTime;
	if (!c || !l) return;
	let u = (l - c) / 1e3;
	if (Math.abs(u) > Math.max(60, e.totalduration)) {
		n.log(`Cannot align playlists using PDT without overlap (${Math.abs(u)} > ${e.totalduration})`);
		return;
	}
	let d = u - (o.start - a.start);
	n.log(`Aligning playlists using PDT (diff: ${d})`), zo(d, e);
}
var Q = {
	STOPPED: "STOPPED",
	IDLE: "IDLE",
	KEY_LOADING: "KEY_LOADING",
	FRAG_LOADING: "FRAG_LOADING",
	FRAG_LOADING_WAITING_RETRY: "FRAG_LOADING_WAITING_RETRY",
	PARSING: "PARSING",
	PARSED: "PARSED",
	ENDED: "ENDED",
	ERROR: "ERROR",
	WAITING_LEVEL: "WAITING_LEVEL"
}, Uo = class extends No {
	constructor(e, t, n, r, i) {
		super(r, e.logger), this.hls = void 0, this.fragPrevious = null, this.fragCurrent = null, this.fragPlaying = null, this.fragmentTracker = void 0, this.transmuxer = null, this._state = Q.STOPPED, this.playlistType = void 0, this.media = null, this.mediaBuffer = null, this.config = void 0, this.bitrateTest = !1, this.lastCurrentTime = 0, this.nextLoadPosition = 0, this.startPosition = -1, this.startTimeOffset = null, this.retryDate = 0, this.levels = null, this.fragmentLoader = void 0, this.initFragmentLoader = void 0, this.keyLoader = void 0, this.levelLastLoaded = null, this.startFragRequested = !1, this.decrypter = void 0, this.initPTS = [], this.buffering = !0, this.loadingParts = !1, this.loopSn = void 0, this.onMediaSeeking = () => {
			let { config: e, fragCurrent: t, media: n, mediaBuffer: r, state: i } = this, a = n ? n.currentTime : 0, o = Z.bufferInfo(r || n, a, e.maxBufferHole), s = o.len;
			if (this.log(`Media seeking to ${a}, state: ${i}, ${s ? "in" : "out of"} buffer`), this.state === Q.ENDED) this.resetLoadingState();
			else if (t) {
				let n = e.maxFragLookUpTolerance, r = t.start - n, i = t.start + t.duration + n;
				if (!s || i < o.start || r > o.end) {
					let e = a < r, n = a > i;
					(e || n) && ((t.loader || t.type === G.SUBTITLE) && (n || !this.isFragmentNearlyDownloaded(t)) ? (this.log(`Cancelling fragment load for seek (sn: ${t.sn}) - ${e ? "backward" : "forward"} seek`), t.abortRequests(), this.resetLoadingState()) : this.fragPrevious = null);
				}
			}
			if (n) {
				var c;
				if ((c = this.hls) != null && c.hasEnoughToStart && !s && a !== this.startPosition && this.fragmentTracker.removeFragmentsInRange(a, 1e400, this.playlistType, !0), a > this.lastCurrentTime && (this.lastCurrentTime = a), !this.loadingParts) {
					let e = Math.max(o.end, a), t = this.shouldLoadParts(this.getLevelDetails(), e);
					t && (this.log(`LL-Part loading ON after seeking to ${a} with buffer @${e}`), this.loadingParts = t);
				}
			}
			let l = !Z.isBuffered(n, a);
			(!this.hls.hasEnoughToStart || l) && (this.log(`Setting ${l ? "startPosition" : "nextLoadPosition"} to ${a} for seek without enough to start`), this.nextLoadPosition = a, l ? this.startPosition = a : this.lastCurrentTime = a), s < 1 && this.state === Q.IDLE && this.tickImmediate();
		}, this.onMediaEnded = () => {
			this.log("setting startPosition to 0 because media ended"), this.startPosition = this.nextLoadPosition = this.lastCurrentTime = 0;
		}, this.playlistType = i, this.hls = e, this.fragmentLoader = new Do(e.config), this.initFragmentLoader = new Do(e.config), this.keyLoader = n, this.fragmentTracker = t, this.config = e.config, this.decrypter = new To(e.config);
	}
	registerListeners() {
		let { hls: e } = this;
		e.on(U.MEDIA_ATTACHED, this.onMediaAttached, this), e.on(U.MEDIA_DETACHING, this.onMediaDetaching, this), e.on(U.MANIFEST_LOADING, this.onManifestLoading, this), e.on(U.MANIFEST_LOADED, this.onManifestLoaded, this), e.on(U.ERROR, this.onError, this);
	}
	unregisterListeners() {
		let { hls: e } = this;
		e.off(U.MEDIA_ATTACHED, this.onMediaAttached, this), e.off(U.MEDIA_DETACHING, this.onMediaDetaching, this), e.off(U.MANIFEST_LOADING, this.onManifestLoading, this), e.off(U.MANIFEST_LOADED, this.onManifestLoaded, this), e.off(U.ERROR, this.onError, this);
	}
	doTick() {}
	onTickEnd() {
		let { media: e } = this;
		e != null && e.readyState && e.seeking === !1 && (this.lastCurrentTime = e.currentTime);
	}
	startLoad(e) {}
	stopLoad() {
		if (this.state === Q.STOPPED) return;
		this.fragmentLoader.abort(), this.initFragmentLoader.abort(), this.keyLoader.abort(this.playlistType);
		let e = this.fragCurrent;
		e != null && e.loader && (e.abortRequests(), this.fragmentTracker.removeFragment(e)), this.resetTransmuxer(), this.fragCurrent = null, this.fragPrevious = null, this.clearInterval(), this.clearNextTick(), this.state = Q.STOPPED;
	}
	get startPositionValue() {
		let { nextLoadPosition: e, startPosition: t } = this;
		if (t === -1 && e) {
			let t = this.getLevelDetails();
			return t != null && t.live ? (this.hls.liveSyncPosition || t.fragmentStart) + this.timelineOffset : e;
		}
		return t;
	}
	get bufferingEnabled() {
		return this.buffering;
	}
	get backtrackFragment() {}
	set backtrackFragment(e) {}
	get couldBacktrack() {
		return !1;
	}
	set couldBacktrack(e) {}
	pauseBuffering() {
		this.buffering = !1;
	}
	resumeBuffering() {
		this.buffering = !0;
	}
	get inFlightFrag() {
		return {
			frag: this.fragCurrent,
			state: this.state
		};
	}
	_streamEnded(e, t) {
		if (t.live || !this.media) return !1;
		let n = e.end || 0, r = this.config.timelineOffset || 0;
		if (n <= r) return !1;
		let i = e.buffered;
		this.config.maxBufferHole && i && i.length > 1 && (e = Z.bufferedInfo(i, e.start, 0));
		let a = e.nextStart;
		if (a && a > r && a < t.edge || this.media.currentTime < e.start) return !1;
		let o = t.partList;
		if (o != null && o.length) {
			let e = o[o.length - 1];
			return Z.isBuffered(this.media, e.start + e.duration / 2);
		}
		let s = t.fragments[t.fragments.length - 1];
		return this.fragmentTracker.isEndListAppended(s.type);
	}
	getLevelDetails() {
		if (this.levels && this.levelLastLoaded !== null) return this.levelLastLoaded.details;
	}
	get timelineOffset() {
		let e = this.config.timelineOffset;
		return e ? this.getLevelDetails()?.appliedTimelineOffset || e : 0;
	}
	onMediaAttached(e, t) {
		let n = this.media = this.mediaBuffer = t.media;
		Xa(n, "seeking", this.onMediaSeeking), Xa(n, "ended", this.onMediaEnded);
		let r = this.config;
		this.levels && r.autoStartLoad && this.state === Q.STOPPED && this.startLoad(r.startPosition);
	}
	onMediaDetaching(e, t) {
		this.fragPlaying = null;
		let n = !!t.transferMedia, r = this.media;
		if (r === null) return;
		if (r.ended && (this.log("MSE detaching and video ended, reset startPosition"), this.startPosition = this.lastCurrentTime = 0), Za(r, "seeking", this.onMediaSeeking), Za(r, "ended", this.onMediaEnded), this.media = this.mediaBuffer = null, this.loopSn = void 0, n) {
			this.resetLoadingState(), this.resetTransmuxer();
			return;
		}
		this.loadingParts = !1;
		let { fragmentTracker: i } = this, a = i.gapFragments();
		i.removeAllFragments(), a.forEach((e) => i.addAsGap(e)), this.stopLoad();
	}
	onManifestLoading() {
		this.initPTS = [], this.fragPlaying = this.levels = this.levelLastLoaded = this.fragCurrent = null, this.lastCurrentTime = this.nextLoadPosition = 0, this.startPosition = -1, this.startFragRequested = !1;
	}
	onError(e, t) {}
	onManifestLoaded(e, t) {
		this.startTimeOffset = t.startTimeOffset;
	}
	onHandlerDestroying() {
		this.stopLoad(), this.transmuxer &&= (this.transmuxer.destroy(), null), super.onHandlerDestroying(), this.hls = this.onMediaSeeking = this.onMediaEnded = null;
	}
	onHandlerDestroyed() {
		this.state = Q.STOPPED, this.fragmentLoader && this.fragmentLoader.destroy(), this.initFragmentLoader && this.initFragmentLoader.destroy(), this.keyLoader && this.keyLoader.destroy(), this.decrypter && this.decrypter.destroy(), this.hls = this.decrypter = this.keyLoader = null, this.fragmentLoader = this.initFragmentLoader = this.fragmentTracker = null, super.onHandlerDestroyed();
	}
	loadFragment(e, t, n) {
		this.startFragRequested = !0, this._loadFragForPlayback(e, t, n);
	}
	_loadFragForPlayback(e, t, n) {
		this._doFragLoad(e, t, n, (e) => {
			let t = e.frag;
			if (this.fragContextChanged(t)) {
				this.warn(`${t.type} sn: ${t.sn}${e.part ? " part: " + e.part.index : ""} of ${this.fragInfo(t, !1, e.part)} was dropped during download.`), this.fragmentTracker.removeFragment(t);
				return;
			}
			let n = ++t.stats.chunkCount;
			this.log(`load progress ${t.type} sn: ${t.sn}${e.part ? " part: " + e.part.index : ""} of ${this.fragInfo(t, !1, e.part)} chunk: ${n}`), this._handleFragmentLoadProgress(e);
		}).then((e) => {
			if (!e) return;
			let t = this.state, n = e.frag;
			this.fragContextChanged(n) ? (t === Q.FRAG_LOADING || !this.fragCurrent && t === Q.PARSING) && (this.fragmentTracker.removeFragment(n), this.state = Q.IDLE) : ("payload" in e && (this.log(`Loaded ${n.type} sn: ${n.sn} of ${this.playlistLabel()} ${n.level} (bytes ${n.stats.loaded})`), this.hls.trigger(U.FRAG_LOADED, e)), this._handleFragmentLoadComplete(e));
		}).catch((t) => {
			this.state !== Q.STOPPED && this.state !== Q.ERROR && (this.log(`Frag error ${e.type} sn:${e.sn} cc:${e.cc}: ${t?.message || t}`), this.resetFragmentLoading(e));
		});
	}
	clearTrackerIfNeeded(e) {
		let { fragmentTracker: t } = this;
		if (t.getState(e) === mo.APPENDING) {
			let n = e.type, r = this.getFwdBufferInfo(this.mediaBuffer, n), i = Math.max(e.duration, r ? r.len : this.config.maxBufferLength), a = this.backtrackFragment;
			((a ? e.sn - a.sn : 0) === 1 || this.reduceMaxBufferLength(i, e.duration)) && t.removeFragment(e);
		} else this.mediaBuffer?.buffered.length === 0 ? t.removeAllFragments() : t.hasParts(e.type) && (t.detectPartialFragments({
			frag: e,
			part: null,
			stats: e.stats,
			id: e.type
		}), t.getState(e) === mo.PARTIAL && t.removeFragment(e));
	}
	checkLiveUpdate(e) {
		if (e.updated && !e.live) {
			let t = this.fragmentTracker, n = e.fragments[e.fragments.length - 1];
			if (n.endList && !t.isEndListAppended(this.playlistType)) {
				let e = t.getPartialFragment(n.end);
				e && (t.removeFragment(e), t.fragBuffered(n, !0));
			}
			t.detectPartialFragments({
				frag: n,
				part: null,
				stats: n.stats,
				id: n.type
			});
		}
		e.fragments[0] || (e.deltaUpdateFailed = !0);
	}
	waitForLive(e) {
		let t = e.details;
		return t?.live && t.type !== "EVENT" && t.advancedDateTime !== void 0 && (t.expired || this.loadingParts && t.partsExpired || t.misses < 3 && t.partEnd <= this.getLoadPosition());
	}
	flushMainBuffer(e, t, n = null) {
		if (!(e - t)) return;
		let r = {
			startOffset: e,
			endOffset: t,
			type: n
		};
		this.hls.trigger(U.BUFFER_FLUSHING, r);
	}
	_loadInitSegment(e) {
		let { hls: t } = this;
		return this.initFragmentLoader.abort(), t.trigger(U.FRAG_LOADING, {
			frag: e,
			targetBufferTime: 0
		}), this.initFragmentLoader.load(e).then((e) => {
			let t = e.frag;
			if (!this.levels || !Vt(t, this.fragCurrent?.initSegment)) throw new Mo({
				type: V.NETWORK_ERROR,
				details: H.INTERNAL_ABORTED,
				error: /* @__PURE__ */ Error("init load aborted"),
				fatal: !1,
				frag: t,
				networkDetails: null
			});
			return e;
		}).then((e) => {
			let { frag: n, payload: r } = e, i = n.decryptdata;
			if (r && r.byteLength > 0 && i != null && i.key && i.iv && oa(i.method)) {
				let a = self.performance.now(), { decryptRange: o } = ko(n, null, this.iframesOnly);
				return this.decrypter.decrypt(new Uint8Array(r), i.key.buffer, i.iv.buffer, sa(i.method), o).catch((e) => {
					throw t.trigger(U.ERROR, {
						type: V.MEDIA_ERROR,
						details: H.FRAG_DECRYPT_ERROR,
						fatal: !1,
						error: e,
						reason: e.message,
						frag: n
					}), this.fragmentLoader.abort(), e;
				}).then((r) => {
					let i = self.performance.now();
					return t.trigger(U.FRAG_DECRYPTED, {
						frag: n,
						part: null,
						payload: r,
						stats: {
							tstart: a,
							tdecrypt: i
						}
					}), e.payload = r, this.completeInitSegmentLoad(e);
				});
			}
			return this.completeInitSegmentLoad(e);
		});
	}
	completeInitSegmentLoad(e) {
		let t = e.frag.stats;
		e.frag.data = new Uint8Array(e.payload), t.parsing.start = t.buffering.start = self.performance.now(), t.parsing.end = t.buffering.end = self.performance.now();
	}
	loadInitSegmentIfNeeded(e) {
		let { initSegment: t } = e;
		if (!this.bitrateTest && zt(e) && t && !t.data) {
			var n;
			return (t.encrypted && !((n = t.decryptdata) != null && n.key) ? this.keyLoader.load(t).then(() => this._loadInitSegment(t)) : this._loadInitSegment(t)).catch((t) => {
				throw this.state === Q.STOPPED || this.state === Q.ERROR || ("data" in t && (this.fragmentLoader.abort(), this.handleFragLoadError(t, e)), this.resetFragmentLoading(e)), t;
			});
		}
	}
	unhandledEncryptionError(e, t) {
		var n, r;
		let i = e.tracks;
		if (i && !t.encrypted && ((n = i.audio) != null && n.encrypted || (r = i.video) != null && r.encrypted) && (!this.config.emeEnabled || !this.keyLoader.emeController)) {
			let e = this.media, n = /* @__PURE__ */ Error("EME not supported (light build)");
			return this.warn(n.message), !e || e.mediaKeys ? !1 : (this.hls.trigger(U.ERROR, {
				type: V.KEY_SYSTEM_ERROR,
				details: H.KEY_SYSTEM_NO_KEYS,
				fatal: !0,
				error: n,
				frag: t
			}), this.resetTransmuxer(), !0);
		}
		return !1;
	}
	fragContextChanged(e) {
		let { fragCurrent: t } = this;
		return !e || !Vt(e, t);
	}
	fragBufferedComplete(e, t) {
		let n = this.mediaBuffer ? this.mediaBuffer : this.media;
		if (this.log(`Buffered ${e.type} sn: ${e.sn}${t ? " part: " + t.index : ""} of ${this.fragInfo(e, !1, t)} > buffer:${n ? Qa(Z.getBuffered(n)) : "(detached)"})`), zt(e)) {
			if (e.type !== G.SUBTITLE) {
				let t = e.elementaryStreams;
				if (!Object.keys(t).some((e) => !!t[e])) {
					this.state = Q.IDLE;
					return;
				}
			}
			let n = this.levels?.[e.level];
			n != null && n.fragmentError && (t || this.fragmentTracker.getState(e) !== mo.PARTIAL) && (this.log(`Resetting level fragment error count of ${n.fragmentError} on frag buffered`), n.fragmentError = 0, e.stats.retry = 0);
		}
		this.state = Q.IDLE;
	}
	_handleFragmentLoadComplete(e) {
		let { transmuxer: t } = this;
		if (!t) return;
		let n = e.frag, { part: r, partsLoaded: i } = e, a = !i || i.length === 0 || i.some((e) => !e), { decryptRange: o } = ko(n, r), s = new Po(n.level, n.sn, n.stats.chunkCount + 1, 0, r ? r.index : -1, !a, n.duration, this.iframesOnly, o);
		this.log(`load complete ${n.type} sn: ${n.sn}${r ? " part: " + r.index : ""} of ${this.fragInfo(n, !1, r)}`), t.flush(s);
	}
	_handleFragmentLoadProgress(e) {}
	loadKeyFor(e, t, n) {
		var r;
		let i = null;
		return e.encrypted && !((r = e.decryptdata) != null && r.key) ? (this.log(`Loading key for ${e.sn} of [${t.startSN}-${t.endSN}], ${this.playlistLabel()} ${e.level}`), this.state = Q.KEY_LOADING, i = this.keyLoader.load(e, n).then((e) => {
			if (!this.fragContextChanged(e.frag)) return this.hls.trigger(U.KEY_LOADED, e), this.state === Q.KEY_LOADING && (this.state = Q.IDLE), e;
		}), this.hls.trigger(U.KEY_LOADING, { frag: e })) : e.encrypted || (i = this.keyLoader.loadClear(e, t.encryptedFragments, this.startFragRequested), i && this.log(`[eme] blocking frag sn: ${e.sn} load until media-keys acquired`)), i;
	}
	_doFragLoad(e, t, n = null, r) {
		this.fragCurrent = e;
		let i = t.details;
		if (!this.levels || !i) throw Error(`frag load aborted, missing level${i ? "" : " detail"}s`);
		let a = this.fragPrevious;
		if (!Bt(e, a)) {
			let n = this.shouldLoadParts(t.details, e.end);
			n !== this.loadingParts && (this.log(`LL-Part loading ${n ? "ON" : "OFF"} loading sn ${a?.sn}->${e.sn}`), this.loadingParts = n);
		}
		if (n = Math.max(e.start, n || 0), this.loadingParts) {
			let o = i.partList;
			if (o && r) {
				n > i.fragmentEnd && i.fragmentHint && (e = i.fragmentHint);
				let s = this.getNextPart(o, e, n);
				if (s > -1) {
					let c = o[s];
					if (e = this.fragCurrent = c.fragment, !Bt(e, a) && !this.shouldLoadParts(t.details, e.end)) return this.log(`LL-Part loading OFF @${this.playhead} next part: ${this.fragInfo(e, !1, c)}`), this.loadingParts = !1, Promise.resolve(null);
					if (!this.filterReplacedPrimary(c, t.details)) return Promise.resolve(null);
					let l = this.loadKeyFor(e, i);
					if (this.fragContextChanged(e)) return Promise.resolve(null);
					this.log(`Loading ${e.type} sn: ${e.sn} part: ${c.index} (${s}/${o.length - 1}) of ${this.fragInfo(e, !1, c)} cc: ${e.cc} [${i.startSN}-${i.endSN}], target: ${n}${c.byteRange.length ? ` range:${c.byteRange.join("-")}` : ""}`), this.nextLoadPosition = c.start + c.duration, this.state = Q.FRAG_LOADING;
					let u, d = this.loadInitSegmentIfNeeded(e);
					if (l || d) {
						let n = !!l;
						u = Promise.all([l, d]).then(([i]) => n && (!i || this.fragContextChanged(i.frag)) ? null : this.doFragPartsLoad(e, c, t, r)).catch((t) => this.handleFragLoadError(t, e));
					} else u = this.doFragPartsLoad(e, c, t, r).catch((t) => this.handleFragLoadError(t, e));
					return this.hls.trigger(U.FRAG_LOADING, {
						frag: e,
						part: c,
						targetBufferTime: n
					}), this.fragCurrent === null ? Promise.reject(/* @__PURE__ */ Error("frag load aborted, context changed in FRAG_LOADING parts")) : u;
				}
				if (!e.url || this.loadedEndOfParts(o, n)) return Promise.resolve(null);
			}
		}
		if (this.loadingParts) this.log(`LL-Part loading OFF after next part miss @${n} Check buffer at sn: ${e.sn} loaded parts: ${i.partList?.filter((e) => e.loaded).map((e) => `[${e.start}-${e.end}]`)}`), this.loadingParts = !1;
		else if (!e.url) return Promise.resolve(null);
		if (!this.filterReplacedPrimary(e, t.details)) return Promise.resolve(null);
		let o = this.loadInitSegmentIfNeeded(e), s = this.loadKeyFor(e, i, o);
		if (this.fragContextChanged(e)) return this.log(`Context changed in KEY_LOADING sn: ${e.sn} ${e.relurl} > ${this.fragCurrent?.relurl}`), o?.catch(() => null), s?.catch(() => null), Promise.resolve(null);
		this.log(`Loading ${e.type} sn: ${e.sn} of ${this.fragInfo(e, !1)} cc: ${e.cc} ${"[" + i.startSN + "-" + i.endSN + "]"}, target: ${n}${e.byteRange.length ? ` range:${e.byteRange.join("-")}` : ""}`), B(e.sn) && !this.bitrateTest && (this.nextLoadPosition = e.start + e.duration), this.state = Q.FRAG_LOADING;
		let c = this.config.progressive && e.type !== G.SUBTITLE, l;
		return l = c && s ? s.then((t) => !t || this.fragContextChanged(t.frag) ? null : this.fragmentLoader.load(e, this.iframesOnly, r, o)).catch((t) => this.handleFragLoadError(t, e)) : Promise.all([
			this.fragmentLoader.load(e, this.iframesOnly, c ? r : void 0, c ? o : void 0),
			s,
			o
		]).then(([e]) => (!c && r && r(e), e)).catch((t) => this.handleFragLoadError(t, e)), this.hls.trigger(U.FRAG_LOADING, {
			frag: e,
			targetBufferTime: n
		}), this.fragCurrent === null ? Promise.reject(/* @__PURE__ */ Error("frag load aborted, context changed in FRAG_LOADING")) : Promise.all([l, o]).then(([e]) => e);
	}
	doFragPartsLoad(e, t, n, r) {
		return new Promise((i, a) => {
			let o = [], s = n.details?.partList, c = (t) => {
				this.fragmentLoader.loadPart(e, t, r).then((r) => {
					o[t.index] = r;
					let a = r.part;
					this.hls.trigger(U.FRAG_LOADED, r);
					let l = Ha(n.details, e.sn, t.index + 1) || Ua(s, e.sn, t.index + 1);
					if (l) c(l);
					else return i({
						frag: e,
						part: a,
						partsLoaded: o
					});
				}).catch(a);
			};
			c(t);
		});
	}
	handleFragLoadError(e, t) {
		if ("data" in e) {
			let n = e.data;
			n.details === H.INTERNAL_ABORTED ? this.handleFragLoadAborted(t, n.part) : n.type === V.KEY_SYSTEM_ERROR && !n.fatal && (t.abortRequests(), this.resetStartWhenNotLoaded(), this.resetFragmentLoading(t)), n.frag === t ? this.hls.trigger(U.ERROR, n) : (n.frag && this.warn(`${n.details} error cascading from ${this.fragInfo(n.frag, !1, n.part)} to ${this.fragInfo(t, !1)}`), this.hls.trigger(U.ERROR, Yt(Yt({}, n), {}, { frag: t })));
		} else this.hls.trigger(U.ERROR, {
			type: V.OTHER_ERROR,
			details: H.INTERNAL_EXCEPTION,
			err: e,
			error: e,
			fatal: !0
		});
		return null;
	}
	_handleTransmuxerFlush(e) {
		let t = this.getCurrentContext(e);
		if (!t || this.state !== Q.PARSING) {
			!this.fragCurrent && this.state !== Q.STOPPED && this.state !== Q.ERROR && (this.state = Q.IDLE);
			return;
		}
		let { frag: n, part: r, level: i } = t, a = self.performance.now();
		n.stats.parsing.end = a, r && (r.stats.parsing.end = a);
		let o = this.getLevelDetails(), s = o && n.sn > o.endSN || this.shouldLoadParts(o, n.end);
		s !== this.loadingParts && (this.log(`LL-Part loading ${s ? "ON" : "OFF"} after parsing segment ending @${n.end}`), this.loadingParts = s), this.updateLevelTiming(n, r, i, e);
	}
	shouldLoadParts(e, t) {
		if (this.config.lowLatencyMode) {
			if (!e) return this.loadingParts;
			if (e.partList && !this.iframesOnly) {
				let n = e.partList[0];
				if (t >= n.end + (e.fragmentHint?.duration || 0) && this.playhead > n.start - n.fragment.duration) return !0;
			}
		}
		return !1;
	}
	getCurrentContext(e) {
		let { levels: t, fragCurrent: n } = this, { level: r, sn: i, part: a } = e;
		if (!(t != null && t[r])) return this.warn(`Levels object was unset while buffering fragment ${i} of ${this.playlistLabel()} ${r}. The current chunk will not be buffered.`), null;
		let o = t[r], s = o.details, c = a > -1 ? Ha(s, i, a) : null, l = c ? c.fragment : Va(s, i, n);
		return l ? (n && n !== l && (l.stats = n.stats), {
			frag: l,
			part: c,
			level: o
		}) : null;
	}
	bufferFragmentData(e, t, n, r, i) {
		if (this.state !== Q.PARSING) return;
		zt(t) && !this.fragContextChanged(t) && (this.fragPrevious = t);
		let { data1: a, data2: o } = e, s = a;
		if (o && (s = Pr(a, o)), !s.length) return;
		let c = this.initPTS[t.cc], l = c ? -c.baseTime / c.timescale : void 0, u = {
			type: e.type,
			frag: t,
			part: n,
			chunkMeta: r,
			offset: l,
			parent: t.type,
			data: s
		};
		if (this.hls.trigger(U.BUFFER_APPENDING, u), e.dropped && e.independent && !n) {
			if (i) return;
			this.flushBufferGap(t);
		}
	}
	flushBufferGap(e) {
		let t = this.media;
		if (!t) return;
		if (!Z.isBuffered(t, t.currentTime)) {
			this.flushMainBuffer(0, e.start);
			return;
		}
		let n = t.currentTime, r = Z.bufferInfo(t, n, 0), i = e.duration, a = Math.min(this.config.maxFragLookUpTolerance * 2, i * .25), o = Math.max(Math.min(e.start - a, r.end - a), n + a);
		e.start - o > a && this.flushMainBuffer(o, e.start);
	}
	getFwdBufferInfo(e, t) {
		var n;
		let r = this.playhead, i = this.lastCurrentTime > r || (n = this.media) != null && n.paused ? 0 : this.config.maxBufferHole;
		return this.getFwdBufferInfoAtPos(e, r, t, i);
	}
	getFwdBufferInfoAtPos(e, t, n, r) {
		let i = Z.bufferInfo(e, t, r);
		if (i.len === 0 && i.nextStart !== void 0) {
			let a = this.fragmentTracker.getBufferedFrag(t, n);
			if (a && (a.gap || i.nextStart <= a.end && this.fragmentTracker.getState(a) !== mo.PARTIAL)) {
				let n = Math.max(Math.min(i.nextStart, a.end) - t, r);
				return Z.bufferInfo(e, t, n);
			}
		}
		return i;
	}
	getMaxBufferLength(e) {
		let { config: t } = this, n;
		return n = e ? Math.max(8 * t.maxBufferSize / e, t.maxBufferLength) : t.maxBufferLength, Math.min(n, t.maxMaxBufferLength);
	}
	exceedsMaxBuffer(e, t, n) {
		let r = e.nextStart;
		if (r && n.start > r) {
			let r = e.buffered;
			if (r) {
				let i = e.len, a = e.bufferedIndex;
				for (let e = r.length - 1; e > a; e--) r[e].start < n.start && (i += r[e].end - r[e].start);
				return i >= t;
			}
		}
		return !1;
	}
	reduceMaxBufferLength(e, t) {
		let n = this.config, r = Math.max(Math.min(e - t, n.maxBufferLength), t / 2), i = Math.max(e - t * 3, n.maxMaxBufferLength / 2, r);
		return i >= r && (n.maxMaxBufferLength = i, this.warn(`Reduce max buffer length to ${i}s`), !0);
	}
	getAppendedFrag(e) {
		let t = this.fragmentTracker ? this.fragmentTracker.getAppendedFrag(e, this.playlistType) : null;
		return t && "fragment" in t ? t.fragment : t;
	}
	getNextFragment(e, t) {
		let n = t.fragments, r = n.length;
		if (!r) return null;
		let { config: i } = this, a = t.fragmentStart, o = i.lowLatencyMode && !!t.partList, s = null;
		if (t.live) {
			let n = i.initialLiveManifestSize;
			if (r < n) return this.warn(`Not enough fragments to start playback (have: ${r}, need: ${n})`), null;
			if (!this.startFragRequested && o && !this.loadingParts && (this.log("LL-Part loading ON for initial live fragment"), this.loadingParts = !0), !t.PTSKnown && !this.startFragRequested && this.startPosition === -1 || e < a) {
				s = this.getInitialLiveFragment(t);
				let n = this.config.startPosition, r = this.hls.startPosition, i = this.hls.liveSyncPosition, o = s?.start || 0, c, l;
				if (r !== -1 && r >= a ? (c = r, l = r === n ? "config" : "next load start") : i ? (c = i, l = "live edge") : (c = e, l = "buffer pos"), c < o && (c = o, l = "live frag start"), c < a && (c = a, l = "playlist start"), this.startPosition != c || this.nextLoadPosition != c) {
					let u = t.live && !this.filterReplacedPrimary(s, t) ? -1 : c;
					this.log(`Setting startPosition to ${u} next load ${c} ${r === -1 ? "" : `(from ${n}) `}based on ${l}. live edge: ${i} live frag start: ${o} playlist start: ${a} buffer pos: ${e}`), this.startPosition = u, this.nextLoadPosition = c;
				}
			}
		} else e <= a && (s = n[0]);
		if (!s) {
			let n = this.loadingParts ? t.partEnd : t.fragmentEnd;
			s = this.getFragmentAtPosition(e, n, t);
		}
		let c = this.filterReplacedPrimary(s, t);
		return !c && s && (c = Vi(t, s.sn), c && (this.nextLoadPosition = c.start)), c;
	}
	isLoopLoading(e, t) {
		if (this.nextLoadPosition <= t) return !1;
		let n = this.fragmentTracker.getState(e);
		return !!(n === mo.OK || n === mo.PARTIAL && (e.gap || e.stats.retry > 1));
	}
	getNextFragmentLoopLoading(e, t, n, r, i) {
		let a = null;
		if (e.gap && (a = this.getNextFragment(this.nextLoadPosition, t), a && !a.gap && n.nextStart)) {
			let e = this.getFwdBufferInfoAtPos(this.mediaBuffer ? this.mediaBuffer : this.media, n.nextStart, r, 0);
			if (e !== null && n.len + e.len >= i) {
				let e = a.sn;
				return this.loopSn !== e && (this.log(`buffer full after gaps in "${r}" playlist starting at sn: ${e}`), this.loopSn = e), null;
			}
		}
		return this.loopSn = void 0, a;
	}
	get primaryPrefetch() {
		return this.config, !1;
	}
	filterReplacedPrimary(e, t) {
		return e && (this.config, e);
	}
	getNextPart(e, t, n) {
		let r = -1, i = !1, a = !0;
		for (let o = 0, s = e.length; o < s; o++) {
			let s = e[o];
			if (a &&= !s.independent, r > -1 && n < s.start) break;
			let c = s.loaded || s.gap;
			c ? r = -1 : (i || (s.independent || a) && s.fragment === t) && (r = o), i = c && !s.gap;
		}
		let o = e[r];
		return o && o.fragment !== t && this.log(`Need buffer at ${n} but next unloaded part starts at ${o.start} (sn: ${t.sn} -> ${o.fragment.sn})`), r;
	}
	loadedEndOfParts(e, t) {
		let n;
		for (let r = e.length; r--;) {
			if (n = e[r], !n.loaded) return !1;
			if (t > n.start) return !0;
		}
		return !1;
	}
	getInitialLiveFragment(e) {
		let t = e.fragments, n = this.fragPrevious, r = null;
		if (n && (e.hasProgramDateTime && (r = Fi(t, n.endProgramDateTime, this.config.maxFragLookUpTolerance), r && this.log(`Live playlist, switching playlist, load frag with same PDT: ${n.programDateTime}`)), !r)) {
			let i = n.sn + 1;
			if (i >= e.startSN && i <= e.endSN) {
				let a = t[i - e.startSN];
				n.cc === a.cc && (r = a, this.log(`Live playlist, switching playlist, load frag with next SN: ${r.sn}`));
			}
			r || (r = Bi(e, n.cc, n.end), r && this.log(`Live playlist, switching playlist, load frag with same CC: ${r.sn}`));
		}
		if (!r) {
			let t = this.hls.liveSyncPosition;
			t !== null && (r = this.getFragmentAtPosition(t, this.bitrateTest ? e.fragmentEnd : e.edge, e));
		}
		return r;
	}
	getFragmentAtPosition(e, t, n) {
		let { config: r } = this, { fragPrevious: i } = this, { fragments: a, endSN: o } = n, { fragmentHint: s } = n, { maxFragLookUpTolerance: c } = r, l = n.partList, u = !!(this.loadingParts && l != null && l.length && s);
		u && !this.bitrateTest && l[l.length - 1].fragment.sn === s.sn && (a = a.concat(s), o = s.sn), i && this.fragmentTracker.getState(i) === mo.NOT_LOADED && (i = null);
		let d;
		if (e < t) {
			var f;
			let n = e < this.lastCurrentTime || e > t - c || (f = this.media) != null && f.paused || this.loadingParts || !this.startFragRequested ? 0 : c;
			d = Ii(i, a, e, n);
		} else d = a[a.length - 1];
		if (d) {
			let e = d.sn, t = e - n.startSN, r = this.fragmentTracker.getState(d);
			if ((r === mo.OK || r === mo.PARTIAL && d.gap) && (i = d), Bt(d, i) && (!u || l[0].fragment.sn > e || !n.live || !l.some((t) => t.fragment.sn === e && !t.loaded && !t.gap))) {
				let e = a[t + 1];
				d = d.sn < o && this.fragmentTracker.getState(e) !== mo.OK ? e : null;
			}
		}
		return d;
	}
	alignPlaylists(e, t, n) {
		let r = e.fragments.length;
		if (!r) return this.warn("No fragments in live playlist"), 0;
		let i = e.fragmentStart, a = !t, o = e.alignedSliding && B(i);
		if (a || !o && !i) {
			Bo(n, e, this);
			let i = e.fragmentStart;
			return this.log(`Live playlist sliding: ${i} start-sn: ${t ? t.startSN : "na"}->${e.startSN} fragments: ${r}`), i;
		}
		return i;
	}
	waitForCdnTuneIn(e) {
		return e.live && e.canBlockReload && e.partTarget && e.tuneInGoal > Math.max(e.partHoldBack, e.partTarget * 3);
	}
	setStartPosition(e, t) {
		let n = this.startPosition;
		n < t && (n = -1);
		let r = this.timelineOffset;
		if (n === -1) {
			let i = this.startTimeOffset !== null, a = i ? this.startTimeOffset : e.startTimeOffset;
			if (a !== null && B(a)) n = t + a, a < 0 && (n += e.edge), n = Math.min(Math.max(t, n), t + e.totalduration), this.log(`Setting startPosition to ${n} for start time offset ${a} found in ${i ? "multivariant" : "media"} playlist`), this.startPosition = n;
			else if (e.live) {
				let e = this.hls.liveSyncPosition;
				n = e || t, this.log(`Setting startPosition to -1 to start at ${e ? "live edge" : "playlist start"} ${n}`), this.startPosition = -1;
			} else this.log("setting startPosition to 0 by default"), this.startPosition = n = 0;
			this.lastCurrentTime = n + r;
		}
		this.nextLoadPosition = n + r;
	}
	getLoadPosition() {
		var e;
		let { media: t } = this, n = 0;
		return (e = this.hls) != null && e.hasEnoughToStart && t && !this.iframesOnly ? n = t.currentTime : this.nextLoadPosition >= 0 && (n = this.nextLoadPosition), n;
	}
	get playhead() {
		var e;
		if ((e = this.hls) != null && e.hasEnoughToStart) {
			let e = this.media?.currentTime;
			return B(e) ? e : this.lastCurrentTime;
		}
		return this.getLoadPosition();
	}
	get iframesOnly() {
		if (this.playlistType !== G.MAIN) return !1;
		let e = this.getLevelDetails();
		return e ? e.iframesOnly : this.levelLastLoaded?.iframes;
	}
	handleFragLoadAborted(e, t) {
		this.transmuxer && e.type === this.playlistType && zt(e) && e.stats.aborted && (this.log(`Fragment ${e.sn}${t ? " part " + t.index : ""} of ${this.playlistLabel()} ${e.level} was aborted`), this.resetFragmentLoading(e));
	}
	resetFragmentLoading(e) {
		this.state !== Q.STOPPED && (!this.fragCurrent || !this.fragContextChanged(e) && this.state !== Q.FRAG_LOADING_WAITING_RETRY) && (this.state = Q.IDLE);
	}
	onFragmentOrKeyLoadError(e, t) {
		if (t.chunkMeta && !t.frag) {
			let e = this.getCurrentContext(t.chunkMeta);
			e && (t.frag = e.frag);
		}
		let { frag: n, part: r } = t;
		if (!n || !this.levels || n.type !== e) return;
		if (this.fragContextChanged(n)) {
			this.warn(`Frag load error must match current frag to retry ${n.relurl} > ${this.fragCurrent?.relurl}`);
			return;
		}
		let i = t.details === H.FRAG_GAP;
		i && this.fragmentTracker.addAsGap(n);
		let a = t.errorAction;
		if (!a) {
			this.state = Q.ERROR;
			return;
		}
		let { action: o, flags: s, retryCount: c = 0, retryConfig: l } = a, u = !!l, d = u && o === Hi.RetryRequest, f = u && !a.resolved && s & Ui.MoveAllAlternatesMatchingHost, p = this.hls.latestLevelDetails, m = p?.live;
		if (!d && f && zt(n) && m && n.sn < p.endSN && !en(t)) this.resetFragmentErrors(e), r ? r.gap = !0 : this.treatAsGap(n), a.resolved = !0;
		else if ((d || f) && c < l.maxNumRetry) {
			let r = sn(t.response?.code), i = nn(l, c);
			if (this.resetStartWhenNotLoaded(), this.retryDate = self.performance.now() + i, this.state = Q.FRAG_LOADING_WAITING_RETRY, a.resolved = !0, r) {
				this.log("Waiting for connection (offline)"), this.retryDate = 1e400, t.reason = "offline";
				return;
			}
			this.warn(`Fragment ${n.sn} of ${e} ${n.level} errored with ${t.details}, retrying loading ${c + 1}/${l.maxNumRetry} in ${i}ms`);
		} else if (l) {
			if (this.resetFragmentErrors(e), c < l.maxNumRetry) !i && o !== Hi.RemoveAlternatePermanently && (a.resolved = !0);
			else {
				this.warn(`${t.details} reached or exceeded max retry (${c})`);
				return;
			}
		} else this.state = o === Hi.SendAlternateToPenaltyBox ? Q.WAITING_LEVEL : Q.ERROR;
		this.tickImmediate();
	}
	onSourceBufferError(e, t) {
		var n;
		let { frag: r, part: i, sourceBufferName: a } = t, o = r && ((n = this.levels) == null || (n = n[r.level]) == null ? void 0 : n.details);
		if (t.error.name !== to || r?.type !== e || !zt(r) || !(o != null && o.live)) return;
		let s = i ? i.index === 0 ? i : null : r, c = s && a ? s.elementaryStreams[a]?.startPTS : void 0;
		if (this.markSourceBufferErrorGap(Va(o, r.sn) || r), c === void 0) return;
		let l = Va(o, r.sn - 1);
		l && this.fragmentTracker.getState(l) !== mo.NOT_LOADED && !Z.isBuffered(this.mediaBuffer || this.media, c - this.config.maxBufferHole) && this.markSourceBufferErrorGap(l);
	}
	markSourceBufferErrorGap(e) {
		this.warn(`Marking fragment ${e.sn} of ${this.playlistLabel()} ${e.level} as a gap after a SourceBuffer error`), this.fragmentTracker.addAsGap(e);
	}
	checkRetryDate() {
		let e = self.performance.now(), t = this.retryDate, n = t === 1e400;
		(!t || e >= t || n && !sn(0)) && (n && this.log("Connection restored (online)"), this.resetStartWhenNotLoaded(), this.state = Q.IDLE);
	}
	reduceLengthAndFlushBuffer(e) {
		if (this.state === Q.PARSING || this.state === Q.PARSED) {
			let t = e.frag, n = e.parent, r = this.getFwdBufferInfo(this.mediaBuffer, n), i = r && r.len > .5;
			i && this.reduceMaxBufferLength(r.len, t?.duration || 10);
			let a = !i;
			return a ? this.warn(`Buffer full error while media.currentTime (${this.playhead}) is not buffered, flush ${n} buffer`) : r.nextStart && t && r.nextStart > t.start && this.flushMainBuffer(r.nextStart, 1e400, n === G.AUDIO ? n : void 0), t && (this.fragmentTracker.removeFragment(t), this.nextLoadPosition = t.start), this.resetLoadingState(), a;
		}
		return !1;
	}
	resetFragmentErrors(e) {
		e === G.AUDIO && (this.fragCurrent = null), this.hls.hasEnoughToStart || (this.startFragRequested = !1), this.state !== Q.STOPPED && (this.state = Q.IDLE);
	}
	afterBufferFlushed(e, t) {
		if (!e) return;
		let n = Z.getBuffered(e);
		this.fragmentTracker.detectEvictedFragments(t, n, this.playlistType), this.state === Q.ENDED && this.resetLoadingState();
	}
	resetLoadingState() {
		this.log("Reset loading state"), this.fragCurrent = null, this.fragPrevious = null, this.state !== Q.STOPPED && (this.state = Q.IDLE);
	}
	resetStartWhenNotLoaded() {
		if (!this.hls.hasEnoughToStart) {
			this.startFragRequested = !1;
			let e = this.getLevelDetails();
			e != null && e.live ? (this.log("resetting startPosition for live start"), this.startPosition = -1, this.setStartPosition(e, e.fragmentStart), this.resetLoadingState()) : this.nextLoadPosition = this.startPosition;
		}
	}
	resetWhenMissingContext(e) {
		this.log(`Loading context changed while buffering sn ${e.sn} of ${this.playlistLabel()} ${e.level === -1 ? "<removed>" : e.level}. This chunk will not be buffered.`), this.removeUnbufferedFrags(), this.resetStartWhenNotLoaded(), this.resetLoadingState();
	}
	removeUnbufferedFrags(e = 0) {
		this.fragmentTracker.removeFragmentsInRange(e, 1e400, this.playlistType, !1, !0);
	}
	updateLevelTiming(e, t, n, r) {
		let i = n.details;
		if (!i) this.warn("level.details undefined");
		else {
			if (this.log(`update level timing ${e.type} sn: ${e.sn}${t ? " part: " + t.index : ""} of ${this.fragInfo(e, !1, t)}`), !Object.keys(e.elementaryStreams).reduce((a, o) => {
				let s = e.elementaryStreams[o];
				if (s) {
					let c = s.endPTS - s.startPTS;
					if (c <= 0) return this.warn(`Could not parse fragment ${e.sn} ${o} duration reliably (${c})`), a || !1;
					let l = 0;
					return r.partial ? t && r.part === 0 && (l = t.start - s.startPTS, e.startPTS = e.maxStartPTS = s.startPTS, e.startDTS = s.startDTS, e.start !== 0 && e.setStart(s.startPTS), Ma(i, e, l)) : l = ja(i, e, s.startPTS, s.endPTS, s.startDTS, s.endDTS, this.iframesOnly, this), this.hls.trigger(U.LEVEL_PTS_UPDATED, {
						details: i,
						level: n,
						drift: l,
						type: o,
						frag: e,
						part: t,
						start: s.startPTS,
						end: s.endPTS
					}), !0;
				}
				return a;
			}, !1)) {
				let r = this.transmuxer?.error === null, i = this.transmuxer?.error != null, a = (this.levels?.length ?? 0) > 1;
				if ((n.fragmentError === 0 || r && (n.fragmentError < 2 || e.endList) || i && a) && this.treatAsGap(e, n), r) {
					let r = /* @__PURE__ */ Error(`Found no media in ${this.playlistLabel()} ${e.level} ${t ? `part: ${t.index} of ` : ""}sn: ${e.sn} at playlist time: ${e.start}. Resetting transmuxer to fallback to playlist timing`);
					if (this.warn(r.message), this.hls.trigger(U.ERROR, {
						type: V.MEDIA_ERROR,
						details: H.FRAG_PARSING_ERROR,
						fatal: !1,
						error: r,
						frag: e,
						reason: `Found no media in msn ${e.sn} of ${this.playlistLabel()} "${n.url}"`
					}), !this.hls) return;
					this.resetTransmuxer();
				}
			}
			this.state = Q.PARSED, this.log(`Parsed ${e.type} sn: ${e.sn}${t ? " part: " + t.index : ""} of ${this.fragInfo(e, !1, t)}`), this.hls.trigger(U.FRAG_PARSED, {
				frag: e,
				part: t,
				chunkMeta: r
			});
		}
	}
	playlistLabel() {
		return `${this.playlistType} playlist`;
	}
	fragInfo(e, t = !0, n) {
		return `${e.type} playlist ${e.level} (${n ? "part" : "frag"}:[${(t && !n ? e.startPTS : (n || e).start) ?? NaN}-${(t && !n ? e.endPTS : (n || e).end) ?? NaN}]${n && e.type === "main" ? "INDEPENDENT=" + (n.independent ? "YES" : "NO") : ""})`;
	}
	treatAsGap(e, t) {
		t && t.fragmentError++, this.fragmentTracker.addAsGap(e);
	}
	resetTransmuxer() {
		var e;
		(e = this.transmuxer) == null || e.reset();
	}
	isFragmentNearlyDownloaded(e) {
		let t = e.loader?.stats;
		if (!t || t.total <= 0) return !1;
		let n = t.loading.first > 0, r = (t.total - t.loaded) * 8 / (this.hls.bandwidthEstimate || this.hls.config.abrEwmaDefaultEstimate);
		return n && r <= .15;
	}
	recoverWorkerError(e) {
		e.event === "demuxerWorker" && (this.fragmentTracker.removeAllFragments(), this.transmuxer &&= (this.transmuxer.destroy(), null), this.resetStartWhenNotLoaded(), this.resetLoadingState());
	}
	set state(e) {
		let t = this._state;
		t !== e && (this._state = e, this.log(`${t}->${e}`));
	}
	get state() {
		return this._state;
	}
	calculateOptimalSwitchPoint(e, t) {
		let n = 0, { hls: r, media: i, config: a, levels: o, playlistType: s } = this, c = this.getLevelDetails();
		if (i && !i.paused && o) {
			let t = s === G.AUDIO ? Sn.estimatedAudioBitrate(e.audioCodec, 128e3) : e.maxBitrate, i = 1 + r.ttfbEstimate / 1e3, o = r.bandwidthEstimate * a.abrBandWidthUpFactor;
			n = i + t * (c && (this.loadingParts ? c.partTarget : c.averagetargetduration) || this.fragCurrent?.duration || 6) / o, e.details || (n += i);
		}
		let l = this.playhead, u = !(c != null && c.live) || t.end - l > n * 1.5;
		return {
			fetchdelay: n,
			okToFlushForwardBuffer: u
		};
	}
	scheduleTrackSwitch(e, t, n) {
		let { media: r, playlistType: i } = this;
		if (!r || !e) return;
		let a = n ? this.getBufferedFrag(this.playhead + t) : null;
		if (a) {
			let e = this.followingBufferedFrag(a);
			if (e) {
				this.abortCurrentFrag();
				let t = e.maxStartPTS ? e.maxStartPTS : e.start, n = e.duration, r = Math.max(a.end, t + Math.min(Math.max(n - this.config.maxFragLookUpTolerance, n * (this.couldBacktrack ? .5 : .125)), n * (this.couldBacktrack ? .75 : .25)));
				if ((this.getLevelDetails()?.fragmentStart || 0) > r) return;
				let o = i === G.MAIN ? null : "audio";
				this.flushMainBuffer(r, 1e400, o), this.cleanupBackBuffer();
			}
		}
	}
	cleanupBackBuffer() {
		let { media: e, playlistType: t } = this;
		if (!e) return;
		let n = this.getAppendedFrag(this.playhead);
		if (n && n.start > 1) {
			let e = t === G.AUDIO;
			this.flushMainBuffer(0, n.start - +!e, e ? "audio" : null);
		}
	}
	getBufferedFrag(e) {
		return this.fragmentTracker.getBufferedFrag(e, this.playlistType);
	}
	followingBufferedFrag(e) {
		return e ? this.getBufferedFrag(e.end + .5) : null;
	}
	abortCurrentFrag() {
		var e;
		let t = this.fragCurrent;
		switch (this.fragCurrent = null, t && (t.abortRequests(), this.fragmentTracker.removeFragment(t)), this.state) {
			case Q.KEY_LOADING:
			case Q.FRAG_LOADING:
			case Q.FRAG_LOADING_WAITING_RETRY:
			case Q.PARSING:
			case Q.PARSED: this.state = Q.IDLE;
		}
		this.nextLoadPosition = (e = this.hls) != null && e.hasEnoughToStart ? this.playhead : this.lastCurrentTime;
	}
	checkFragPlaying() {
		let e = this.media, t = null;
		if (e && e.readyState > 1 && e.seeking === !1) {
			let n = e.currentTime;
			if (Z.isBuffered(e, n) ? t = this.getAppendedFrag(n) : Z.isBuffered(e, n + .1) && (t = this.getAppendedFrag(n + .1)), t && (this.backtrackFragment = void 0, !Bt(t, this.fragPlaying))) return this.fragPlaying = t, !0;
		}
		return !1;
	}
	getBufferOutput() {
		return null;
	}
	nextLevelSwitch() {
		let { levels: e, media: t, hls: n, config: r, playlistType: i } = this;
		if (t != null && t.readyState && e && n && r) {
			let t = this.getBufferOutput(), r = this.getFwdBufferInfo(t, i);
			if (!r) return;
			let a = e[i === G.AUDIO ? n.nextAudioTrack : n.nextLoadLevel], { fetchdelay: o, okToFlushForwardBuffer: s } = this.calculateOptimalSwitchPoint(a, r);
			this.scheduleTrackSwitch(r, o, s);
		}
		this.tickImmediate();
	}
}, Wo = class e {
	constructor(e) {
		this.hls = null, this.autoLevelCapping = void 0, this.media = void 0, this.restrictedLevels = void 0, this.timer = void 0, this.observer = void 0, this.clientRect = void 0, this.streamController = void 0, this.hls = e, this.autoLevelCapping = 1e400, this.media = null, this.restrictedLevels = [], this.clientRect = null, this.registerListeners();
	}
	setStreamController(e) {
		this.streamController = e;
	}
	destroy() {
		this.hls && this.unregisterListener(), (this.timer || this.observer) && this.stopCapping(), this.media = this.clientRect = this.hls = null, this.streamController = void 0;
	}
	registerListeners() {
		let { hls: e } = this;
		e && (e.on(U.FPS_DROP_LEVEL_CAPPING, this.onFpsDropLevelCapping, this), e.on(U.MEDIA_ATTACHING, this.onMediaAttaching, this), e.on(U.MANIFEST_PARSED, this.onManifestParsed, this), e.on(U.LEVELS_UPDATED, this.onLevelsUpdated, this), e.on(U.BUFFER_CODECS, this.onBufferCodecs, this), e.on(U.MEDIA_DETACHING, this.onMediaDetaching, this));
	}
	unregisterListener() {
		let { hls: e } = this;
		e && (e.off(U.FPS_DROP_LEVEL_CAPPING, this.onFpsDropLevelCapping, this), e.off(U.MEDIA_ATTACHING, this.onMediaAttaching, this), e.off(U.MANIFEST_PARSED, this.onManifestParsed, this), e.off(U.LEVELS_UPDATED, this.onLevelsUpdated, this), e.off(U.BUFFER_CODECS, this.onBufferCodecs, this), e.off(U.MEDIA_DETACHING, this.onMediaDetaching, this));
	}
	onFpsDropLevelCapping(e, t) {
		if (!this.hls) return;
		let n = this.hls.levels[t.droppedLevel];
		this.isLevelAllowed(n) && this.restrictedLevels.push({
			bitrate: n.bitrate,
			height: n.height,
			width: n.width
		});
	}
	onMediaAttaching(e, t) {
		let n = t.media;
		this.clientRect = null, this.hls && (n instanceof HTMLVideoElement ? (this.media = n, this.hls.config.capLevelToPlayerSize && this.observe()) : this.media = null, (this.timer || this.observer) && this.hls.levels.length > 1 && this.detectPlayerSize());
	}
	onManifestParsed(e, t) {
		this.restrictedLevels = [], t.video && this.startCapping(), this.onLevelsUpdated();
	}
	onLevelsUpdated() {
		if (this.hls) {
			if ((this.timer || this.observer) && (B(this.autoLevelCapping) || this.clientRect)) this.detectPlayerSize();
			else if (this.observer === void 0 && this.timer === void 0) {
				let e = this.hls.levels;
				e.length > 1 && e.some((e) => !!e.videoCodec) && this.startCapping();
			}
		}
	}
	onBufferCodecs(e, t) {
		t.video && this.startCapping();
	}
	onMediaDetaching() {
		this.stopCapping(), this.media = null;
	}
	detectPlayerSize() {
		if (this.media) {
			if (this.mediaHeight <= 0 || this.mediaWidth <= 0 || !this.hls) {
				this.clientRect = null;
				return;
			}
			let e = this.hls.levels;
			if (e.length > 1) {
				let t = this.hls, n = this.getMaxLevel(e.length - 1);
				n !== this.autoLevelCapping && t.logger.log(`Setting autoLevelCapping to ${n}: ${e[n].height}p@${e[n].bitrate} for media ${this.mediaWidth}x${this.mediaHeight}`), t.autoLevelCapping = n, t.autoLevelEnabled && t.autoLevelCapping > this.autoLevelCapping && this.streamController && this.streamController.nextLevelSwitch(), this.autoLevelCapping = t.autoLevelCapping;
			} else e.length === 1 && this.stopCapping();
		}
	}
	getMaxLevel(t) {
		if (!this.hls) return -1;
		let n = this.hls.levels;
		if (!n.length) return -1;
		let r = n.filter((e, n) => this.isLevelAllowed(e) && n <= t);
		return this.observer || (this.clientRect = null), e.getMaxLevelByMediaSize(r, this.mediaWidth, this.mediaHeight);
	}
	observe() {
		let e = self.ResizeObserver;
		e && (this.observer = new e((e) => {
			let t = e[0]?.contentRect;
			t && (this.clientRect = t, this.detectPlayerSize());
		})), this.observer && this.media && this.observer.observe(this.media);
	}
	startCapping() {
		var e;
		this.timer || this.observer || !((e = this.hls) != null && e.config.capLevelToPlayerSize) || (self.clearInterval(this.timer), this.timer = void 0, this.autoLevelCapping = 1e400, this.observe(), this.observer || (this.timer = self.setInterval(this.detectPlayerSize.bind(this), 1e3)), this.detectPlayerSize());
	}
	stopCapping() {
		this.restrictedLevels = [], this.autoLevelCapping = 1e400, this.timer &&= (self.clearInterval(this.timer), void 0), this.observer &&= (this.observer.disconnect(), void 0);
	}
	getDimensions() {
		if (this.clientRect) return this.clientRect;
		let e = this.media, t = {
			width: 0,
			height: 0
		};
		if (e) {
			let n = e.getBoundingClientRect();
			t.width = n.width, t.height = n.height, !t.width && !t.height && (t.width = n.right - n.left || e.width || 0, t.height = n.bottom - n.top || e.height || 0);
		}
		return this.clientRect = t, t;
	}
	get mediaWidth() {
		return this.getDimensions().width * this.contentScaleFactor;
	}
	get mediaHeight() {
		return this.getDimensions().height * this.contentScaleFactor;
	}
	get contentScaleFactor() {
		let e = 1;
		if (!this.hls) return e;
		let { ignoreDevicePixelRatio: t, maxDevicePixelRatio: n } = this.hls.config;
		if (!t) try {
			e = self.devicePixelRatio;
		} catch {}
		return Math.min(e, n);
	}
	isLevelAllowed(e) {
		return !this.restrictedLevels.some((t) => e.bitrate === t.bitrate && e.width === t.width && e.height === t.height);
	}
	static getMaxLevelByMediaSize(e, t, n) {
		if (!(e != null && e.length)) return -1;
		let r = (e, t) => !t || e.width !== t.width || e.height !== t.height, i = e.length - 1, a = Math.max(t, n);
		for (let t = 0; t < e.length; t += 1) {
			let n = e[t];
			if ((n.width >= a || n.height >= a) && r(n, e[t + 1])) {
				i = t;
				break;
			}
		}
		return i;
	}
}, Go = 3e5, Ko = class extends dn {
	constructor(e) {
		super("content-steering", e.logger), this.hls = void 0, this.loader = null, this.uri = null, this.pathwayId = ".", this._pathwayPriority = null, this.timeToLoad = 300, this.reloadTimer = -1, this.updated = 0, this.started = !1, this.enabled = !0, this.levels = null, this.audioTracks = null, this.subtitleTracks = null, this.penalizedPathways = {}, this.hls = e, this.registerListeners();
	}
	registerListeners() {
		let e = this.hls;
		e.on(U.MANIFEST_LOADING, this.onManifestLoading, this), e.on(U.MANIFEST_LOADED, this.onManifestLoaded, this), e.on(U.MANIFEST_PARSED, this.onManifestParsed, this), e.on(U.ERROR, this.onError, this);
	}
	unregisterListeners() {
		let e = this.hls;
		e && (e.off(U.MANIFEST_LOADING, this.onManifestLoading, this), e.off(U.MANIFEST_LOADED, this.onManifestLoaded, this), e.off(U.MANIFEST_PARSED, this.onManifestParsed, this), e.off(U.ERROR, this.onError, this));
	}
	pathways() {
		return (this.levels || []).reduce((e, t) => (e.indexOf(t.pathwayId) === -1 && e.push(t.pathwayId), e), []);
	}
	get pathwayPriority() {
		return this._pathwayPriority;
	}
	set pathwayPriority(e) {
		this.updatePathwayPriority(e);
	}
	startLoad() {
		if (this.started = !0, this.clearTimeout(), this.enabled && this.uri) {
			if (this.updated) {
				let e = this.timeToLoad * 1e3 - (performance.now() - this.updated);
				if (e > 0) {
					this.scheduleRefresh(this.uri, e);
					return;
				}
			}
			this.loadSteeringManifest(this.uri);
		}
	}
	stopLoad() {
		this.started = !1, this.loader &&= (this.loader.destroy(), null), this.clearTimeout();
	}
	clearTimeout() {
		this.reloadTimer !== -1 && (self.clearTimeout(this.reloadTimer), this.reloadTimer = -1);
	}
	destroy() {
		this.unregisterListeners(), this.stopLoad(), this.hls = null, this.levels = this.audioTracks = this.subtitleTracks = null;
	}
	removeLevel(e) {
		let t = this.levels;
		t && (this.levels = t.filter((t) => t !== e));
	}
	onManifestLoading() {
		this.stopLoad(), this.enabled = !0, this.timeToLoad = 300, this.updated = 0, this.uri = null, this.pathwayId = ".", this.levels = this.audioTracks = this.subtitleTracks = null;
	}
	onManifestLoaded(e, t) {
		let { contentSteering: n } = t;
		n !== null && (this.pathwayId = n.pathwayId, this.uri = n.uri, this.started && this.startLoad());
	}
	onManifestParsed(e, t) {
		this.audioTracks = t.audioTracks, this.subtitleTracks = t.subtitleTracks;
	}
	onError(e, t) {
		let { errorAction: n } = t;
		if (n?.action === Hi.SendAlternateToPenaltyBox && n.flags & Ui.MoveAllAlternatesMatchingHost) {
			let e = this.levels, r = this._pathwayPriority, i = this.pathwayId;
			if (t.context) {
				let { groupId: n, pathwayId: r, type: a } = t.context;
				n && e ? i = this.getPathwayForGroupId(n, a, i) : r && (i = r);
			}
			i in this.penalizedPathways || (this.penalizedPathways[i] = performance.now()), !r && e && (r = this.pathways()), r && r.length > 1 && (this.updatePathwayPriority(r), n.resolved = this.pathwayId !== i, !n.resolved && (t.details !== H.BUFFER_APPEND_ERROR || t.fatal) && this.warn(`Could not resolve ${t.details} ("${t.error.message}") with content-steering for Pathway: ${i} levels: ${e && e.length} priorities: ${Di(r)} penalized: ${Di(this.penalizedPathways)}`));
		}
	}
	filterParsedLevels(e) {
		this.levels = e;
		let t = this.getLevelsForPathway(this.pathwayId);
		if (t.length === 0) {
			let n = e[0].pathwayId;
			this.log(`No levels found in Pathway ${this.pathwayId}. Setting initial Pathway to "${n}"`), t = this.getLevelsForPathway(n), this.pathwayId = n;
		}
		return t.length !== e.length && this.log(`Found ${t.length}/${e.length} levels in Pathway "${this.pathwayId}"`), t;
	}
	getLevelsForPathway(e) {
		return this.levels === null ? [] : this.levels.filter((t) => e === t.pathwayId);
	}
	updatePathwayPriority(e) {
		this._pathwayPriority = e;
		let t, n = this.penalizedPathways, r = performance.now();
		Object.keys(n).forEach((e) => {
			r - n[e] > Go && delete n[e];
		});
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			if (i in n) continue;
			if (i === this.pathwayId) return;
			let a = this.hls.nextLoadLevel, o = this.hls.levels[a];
			if (t = this.getLevelsForPathway(i), t.length > 0) {
				this.log(`Setting Pathway to "${i}"`), this.pathwayId = i, Wa(t), this.hls.trigger(U.LEVELS_UPDATED, { levels: t });
				let e = this.hls.levels[a];
				o && e && this.levels && (e.attrs["STABLE-VARIANT-ID"] !== o.attrs["STABLE-VARIANT-ID"] && e.bitrate !== o.bitrate && this.log(`Unstable Pathways change from bitrate ${o.bitrate} to ${e.bitrate}`), this.hls.nextLoadLevel = a);
				break;
			}
		}
	}
	getPathwayForGroupId(e, t, n) {
		let r = this.getLevelsForPathway(n).concat(this.levels || []);
		for (let n = 0; n < r.length; n++) if (t === W.AUDIO_TRACK && r[n].hasAudioGroup(e) || t === W.SUBTITLE_TRACK && r[n].hasSubtitleGroup(e)) return r[n].pathwayId;
		return n;
	}
	clonePathways(e) {
		let t = this.levels;
		if (!t) return;
		let n = {}, r = {};
		e.forEach((e) => {
			let { ID: i, "BASE-ID": a, "URI-REPLACEMENT": o } = e;
			if (t.some((e) => e.pathwayId === i)) return;
			let s = this.getLevelsForPathway(a).map((e) => {
				let t = new Xi(e.attrs);
				t["PATHWAY-ID"] = i;
				let a = t.AUDIO && `${t.AUDIO}_clone_${i}`, s = t.SUBTITLES && `${t.SUBTITLES}_clone_${i}`;
				a && (n[t.AUDIO] = a, t.AUDIO = a), s && (r[t.SUBTITLES] = s, t.SUBTITLES = s);
				let c = Jo(e.uri, t["STABLE-VARIANT-ID"], "PER-VARIANT-URIS", o), l = new Si({
					attrs: t,
					audioCodec: e.audioCodec,
					bitrate: e.bitrate,
					height: e.height,
					name: e.name,
					url: c,
					videoCodec: e.videoCodec,
					width: e.width
				});
				if (e.audioGroups) for (let t = 1; t < e.audioGroups.length; t++) l.addGroupId("audio", `${e.audioGroups[t]}_clone_${i}`);
				if (e.subtitleGroups) for (let t = 1; t < e.subtitleGroups.length; t++) l.addGroupId("text", `${e.subtitleGroups[t]}_clone_${i}`);
				return l;
			});
			t.push(...s), qo(this.audioTracks, n, o, i), qo(this.subtitleTracks, r, o, i);
		});
	}
	loadSteeringManifest(e) {
		let t = this.hls.config, n = t.loader;
		this.loader && this.loader.destroy(), this.loader = new n(t);
		let r;
		try {
			r = new self.URL(e);
		} catch {
			this.enabled = !1, this.log(`Failed to parse Steering Manifest URI: ${e}`);
			return;
		}
		if (r.protocol !== "data:") {
			let e = (this.hls.bandwidthEstimate || t.abrEwmaDefaultEstimate) | 0;
			mi(r, "_HLS_pathway", this.pathwayId), mi(r, "_HLS_throughput", "" + e);
		}
		let i = {
			type: W.STEERING_MANIFEST,
			responseType: "json",
			url: r.href
		}, a = t.steeringManifestLoadPolicy.default, o = a.errorRetry || a.timeoutRetry || {}, s = {
			loadPolicy: a,
			timeout: a.maxLoadTimeMs,
			maxRetry: o.maxNumRetry || 0,
			retryDelay: o.retryDelayMs || 0,
			maxRetryDelay: o.maxRetryDelayMs || 0
		};
		this.log(`Requesting steering manifest: ${r}`), this.loader.load(i, s, {
			onSuccess: (e, t, n, i) => {
				this.log(`Loaded steering manifest: "${r}"`);
				let a = e.data;
				if (a?.VERSION !== 1) {
					this.log(`Steering VERSION ${a.VERSION} not supported!`);
					return;
				}
				this.updated = performance.now(), this.timeToLoad = a.TTL;
				let { "RELOAD-URI": o, "PATHWAY-CLONES": s, "PATHWAY-PRIORITY": c } = a;
				if (o) try {
					this.uri = new self.URL(o, r).href;
				} catch {
					this.enabled = !1, this.log(`Failed to parse Steering Manifest RELOAD-URI: ${o}`);
					return;
				}
				this.scheduleRefresh(this.uri || n.url), s && this.clonePathways(s);
				let l = {
					steeringManifest: a,
					url: r.toString()
				};
				this.hls.trigger(U.STEERING_MANIFEST_LOADED, l), c && this.updatePathwayPriority(c);
			},
			onError: (e, t, n, r) => {
				if (this.log(`Error loading steering manifest: ${e.code} ${e.text} (${t.url})`), this.stopLoad(), e.code === 410) {
					this.enabled = !1, this.log(`Steering manifest ${t.url} no longer available`);
					return;
				}
				let i = this.timeToLoad * 1e3;
				if (e.code === 429) {
					let e = this.loader;
					if (typeof e?.getResponseHeader == "function") {
						let t = e.getResponseHeader("Retry-After");
						t && (i = parseFloat(t) * 1e3);
					}
					this.log(`Steering manifest ${t.url} rate limited`);
				} else this.scheduleRefresh(this.uri || t.url, i);
			},
			onTimeout: (e, t, n) => {
				this.log(`Timeout loading steering manifest (${t.url})`), this.scheduleRefresh(this.uri || t.url);
			}
		});
	}
	scheduleRefresh(e, t = this.timeToLoad * 1e3) {
		this.clearTimeout(), this.reloadTimer = self.setTimeout(() => {
			let t = this.hls?.media;
			t && !t.ended ? this.loadSteeringManifest(e) : this.scheduleRefresh(e, this.timeToLoad * 1e3);
		}, t);
	}
};
function qo(e, t, n, r) {
	e && Object.keys(t).forEach((i) => {
		let a = e.filter((e) => e.groupId === i).map((e) => {
			let a = qt({}, e);
			return a.details = void 0, a.attrs = new Xi(a.attrs), a.url = a.attrs.URI = Jo(e.url, e.attrs["STABLE-RENDITION-ID"], "PER-RENDITION-URIS", n), a.groupId = a.attrs["GROUP-ID"] = t[i], a.attrs["PATHWAY-ID"] = r, a;
		});
		e.push(...a);
	});
}
function Jo(e, t, n, r) {
	if (t) {
		let { [n]: e } = r;
		if (e) {
			let n = e[t];
			if (n) return n;
		}
	}
	let { HOST: i, PARAMS: a } = r, o = new self.URL(e);
	return i && (o.hostname = i), a && Object.keys(a).sort().forEach((e) => {
		e && mi(o, e, a[e]);
	}), o.href;
}
var Yo = class {
	constructor(e) {
		this.hls = void 0, this.isVideoPlaybackQualityAvailable = !1, this.timer = void 0, this.media = null, this.lastTime = void 0, this.lastDroppedFrames = 0, this.lastDecodedFrames = 0, this.streamController = void 0, this.hls = e, this.registerListeners();
	}
	setStreamController(e) {
		this.streamController = e;
	}
	registerListeners() {
		this.hls.on(U.MEDIA_ATTACHING, this.onMediaAttaching, this), this.hls.on(U.MEDIA_DETACHING, this.onMediaDetaching, this);
	}
	unregisterListeners() {
		this.hls.off(U.MEDIA_ATTACHING, this.onMediaAttaching, this), this.hls.off(U.MEDIA_DETACHING, this.onMediaDetaching, this);
	}
	destroy() {
		this.timer && clearInterval(this.timer), this.unregisterListeners(), this.isVideoPlaybackQualityAvailable = !1, this.media = null;
	}
	onMediaAttaching(e, t) {
		let n = this.hls.config;
		if (n.capLevelOnFPSDrop) {
			let e = t.media instanceof self.HTMLVideoElement ? t.media : null;
			this.media = e, e && typeof e.getVideoPlaybackQuality == "function" && (this.isVideoPlaybackQualityAvailable = !0), self.clearInterval(this.timer), this.timer = self.setInterval(this.checkFPSInterval.bind(this), n.fpsDroppedMonitoringPeriod);
		}
	}
	onMediaDetaching() {
		this.media = null;
	}
	checkFPS(e, t, n) {
		let r = performance.now();
		if (t) {
			if (this.lastTime) {
				let e = r - this.lastTime, i = n - this.lastDroppedFrames, a = t - this.lastDecodedFrames, o = 1e3 * i / e, s = this.hls;
				if (s.trigger(U.FPS_DROP, {
					currentDropped: i,
					currentDecoded: a,
					totalDroppedFrames: n
				}), o > 0 && i > s.config.fpsDroppedMonitoringThreshold * a) {
					let e = s.currentLevel;
					s.logger.warn("drop FPS ratio greater than max allowed value for currentLevel: " + e), e > 0 && (s.autoLevelCapping === -1 || s.autoLevelCapping >= e) && (--e, s.trigger(U.FPS_DROP_LEVEL_CAPPING, {
						level: e,
						droppedLevel: s.currentLevel
					}), s.autoLevelCapping = e, this.streamController.nextLevelSwitch());
				}
			}
			this.lastTime = r, this.lastDroppedFrames = n, this.lastDecodedFrames = t;
		}
	}
	checkFPSInterval() {
		let e = this.media;
		if (e) {
			if (this.isVideoPlaybackQualityAvailable) {
				let t = e.getVideoPlaybackQuality();
				this.checkFPS(e, t.totalVideoFrames, t.droppedVideoFrames);
			} else this.checkFPS(e, e.webkitDecodedFrameCount, e.webkitDroppedFrameCount);
		}
	}
}, Xo = { exports: {} }, Zo;
function Qo() {
	return Zo || (Zo = 1, (function(e) {
		var t = Object.prototype.hasOwnProperty, n = "~";
		function r() {}
		Object.create && (r.prototype = Object.create(null), new r().__proto__ || (n = !1));
		function i(e, t, n) {
			this.fn = e, this.context = t, this.once = n || !1;
		}
		function a(e, t, r, a, o) {
			if (typeof r != "function") throw TypeError("The listener must be a function");
			var s = new i(r, a || e, o), c = n ? n + t : t;
			return e._events[c] ? e._events[c].fn ? e._events[c] = [e._events[c], s] : e._events[c].push(s) : (e._events[c] = s, e._eventsCount++), e;
		}
		function o(e, t) {
			--e._eventsCount === 0 ? e._events = new r() : delete e._events[t];
		}
		function s() {
			this._events = new r(), this._eventsCount = 0;
		}
		s.prototype.eventNames = function() {
			var e = [], r, i;
			if (this._eventsCount === 0) return e;
			for (i in r = this._events) t.call(r, i) && e.push(n ? i.slice(1) : i);
			return Object.getOwnPropertySymbols ? e.concat(Object.getOwnPropertySymbols(r)) : e;
		}, s.prototype.listeners = function(e) {
			var t = n ? n + e : e, r = this._events[t];
			if (!r) return [];
			if (r.fn) return [r.fn];
			for (var i = 0, a = r.length, o = Array(a); i < a; i++) o[i] = r[i].fn;
			return o;
		}, s.prototype.listenerCount = function(e) {
			var t = n ? n + e : e, r = this._events[t];
			return r ? r.fn ? 1 : r.length : 0;
		}, s.prototype.emit = function(e, t, r, i, a, o) {
			var s = n ? n + e : e;
			if (!this._events[s]) return !1;
			var c = this._events[s], l = arguments.length, u, d;
			if (c.fn) {
				switch (c.once && this.removeListener(e, c.fn, void 0, !0), l) {
					case 1: return c.fn.call(c.context), !0;
					case 2: return c.fn.call(c.context, t), !0;
					case 3: return c.fn.call(c.context, t, r), !0;
					case 4: return c.fn.call(c.context, t, r, i), !0;
					case 5: return c.fn.call(c.context, t, r, i, a), !0;
					case 6: return c.fn.call(c.context, t, r, i, a, o), !0;
				}
				for (d = 1, u = Array(l - 1); d < l; d++) u[d - 1] = arguments[d];
				c.fn.apply(c.context, u);
			} else {
				var f = c.length, p;
				for (d = 0; d < f; d++) switch (c[d].once && this.removeListener(e, c[d].fn, void 0, !0), l) {
					case 1:
						c[d].fn.call(c[d].context);
						break;
					case 2:
						c[d].fn.call(c[d].context, t);
						break;
					case 3:
						c[d].fn.call(c[d].context, t, r);
						break;
					case 4:
						c[d].fn.call(c[d].context, t, r, i);
						break;
					default:
						if (!u) for (p = 1, u = Array(l - 1); p < l; p++) u[p - 1] = arguments[p];
						c[d].fn.apply(c[d].context, u);
				}
			}
			return !0;
		}, s.prototype.on = function(e, t, n) {
			return a(this, e, t, n, !1);
		}, s.prototype.once = function(e, t, n) {
			return a(this, e, t, n, !0);
		}, s.prototype.removeListener = function(e, t, r, i) {
			var a = n ? n + e : e;
			if (!this._events[a]) return this;
			if (!t) return o(this, a), this;
			var s = this._events[a];
			if (s.fn) s.fn !== t || i && !s.once || r && s.context !== r || o(this, a);
			else {
				for (var c = 0, l = [], u = s.length; c < u; c++) (s[c].fn !== t || i && !s[c].once || r && s[c].context !== r) && l.push(s[c]);
				l.length ? this._events[a] = l.length === 1 ? l[0] : l : o(this, a);
			}
			return this;
		}, s.prototype.removeAllListeners = function(e) {
			var t;
			return e ? (t = n ? n + e : e, this._events[t] && o(this, t)) : (this._events = new r(), this._eventsCount = 0), this;
		}, s.prototype.off = s.prototype.removeListener, s.prototype.addListener = s.prototype.on, s.prefixed = n, s.EventEmitter = s, e.exports = s;
	})(Xo)), Xo.exports;
}
var $o = /*@__PURE__*/ Mt(Qo()), es = 2, ts = 100, ns = class extends No {
	constructor(e, t) {
		super("gap-controller", e.logger), this.hls = void 0, this.fragmentTracker = void 0, this.media = null, this.mediaSource = void 0, this.nudgeRetry = 0, this.skipRetry = 0, this.stallReported = !1, this.stalled = null, this.moved = !1, this.seeking = !1, this.buffered = {}, this.lastCurrentTime = void 0, this.ended = 0, this.waiting = 0, this.onMediaPlaying = () => {
			this.ended = 0, this.waiting = 0;
		}, this.onMediaWaiting = () => {
			var e;
			(e = this.media) != null && e.seeking || (this.waiting = self.performance.now(), this.tick());
		}, this.onMediaEnded = () => {
			this.hls && (this.ended = this.media?.currentTime || 1, this.hls.trigger(U.MEDIA_ENDED, { stalled: !1 }));
		}, this.hls = e, this.fragmentTracker = t, this.lastCurrentTime = this.getCurrentTime(), this.registerListeners();
	}
	registerListeners() {
		let { hls: e } = this;
		e && (e.on(U.MEDIA_ATTACHED, this.onMediaAttached, this), e.on(U.MEDIA_DETACHING, this.onMediaDetaching, this), e.on(U.BUFFER_APPENDED, this.onBufferAppended, this));
	}
	unregisterListeners() {
		let { hls: e } = this;
		e && (e.off(U.MEDIA_ATTACHED, this.onMediaAttached, this), e.off(U.MEDIA_DETACHING, this.onMediaDetaching, this), e.off(U.BUFFER_APPENDED, this.onBufferAppended, this));
	}
	destroy() {
		super.destroy(), this.unregisterListeners(), this.media = this.hls = this.fragmentTracker = null, this.mediaSource = void 0;
	}
	onMediaAttached(e, t) {
		this.setInterval(ts), this.skipRetry = this.nudgeRetry = 0, this.mediaSource = t.mediaSource;
		let n = this.media = t.media;
		Xa(n, "playing", this.onMediaPlaying), Xa(n, "waiting", this.onMediaWaiting), Xa(n, "ended", this.onMediaEnded);
	}
	onMediaDetaching(e, t) {
		this.clearInterval();
		let { media: n } = this;
		n && (Za(n, "playing", this.onMediaPlaying), Za(n, "waiting", this.onMediaWaiting), Za(n, "ended", this.onMediaEnded), this.media = null), this.mediaSource = void 0;
	}
	onBufferAppended(e, t) {
		this.buffered = t.timeRanges;
	}
	get hasBuffered() {
		return Object.keys(this.buffered).length > 0;
	}
	getCurrentTime() {
		let e = this.hls?.config.timelineOffset || 0;
		return this.media ? Math.max(this.media.currentTime, e) : e;
	}
	tick() {
		var e;
		if (!((e = this.media) != null && e.readyState) || !this.hasBuffered) return;
		let t = this.getCurrentTime();
		this.media.currentTime < t || (this.poll(t, this.lastCurrentTime), this.lastCurrentTime = t);
	}
	poll(e, t) {
		let n = this.hls?.config;
		if (!n) return;
		let r = this.media;
		if (!r) return;
		let { seeking: i } = r, a = this.seeking && !i, o = !this.seeking && i, s = r.paused && !i || r.ended || r.playbackRate === 0;
		if (this.seeking = i, e !== t) {
			t && (this.ended = 0), this.moved = !0, i || (this.skipRetry = this.nudgeRetry = 0, n.nudgeOnVideoHole && !s && e > t && this.nudgeOnVideoHole(e, t)), this.waiting === 0 && this.stallResolved(e);
			return;
		}
		if (o || a) {
			a && this.stallResolved(e);
			return;
		}
		if (s) {
			this.skipRetry = this.nudgeRetry = 0, this.stallResolved(e), !this.ended && r.ended && this.hls && (this.ended = e || 1, this.hls.trigger(U.MEDIA_ENDED, { stalled: !1 }));
			return;
		}
		if (!Z.getBuffered(r).length) {
			this.skipRetry = this.nudgeRetry = 0;
			return;
		}
		let c = Z.bufferInfo(r, e, 0), l = this.fragmentTracker;
		l && this.hls && os(c, e, l, this.hls);
		let u = c.nextStart || 0;
		if (i && l && this.hls) {
			let t = rs(this.hls.inFlightFragments, e), n = c.len > es, r = !u || t || u - e > es && !l.getPartialFragment(e);
			if (n || r) return;
			this.moved = !1;
		}
		let d = this.hls?.latestLevelDetails;
		if (!this.moved && this.stalled !== null && l) {
			if (!(c.len > 0) && !u) return;
			let t = Math.max(u, c.start || 0) - e, n = d != null && d.live ? d.targetduration * 2 : es, i = as(e, l);
			if (t > 0 && (t <= n || i)) {
				r.paused || this._trySkipBufferHole(i);
				return;
			}
		}
		let f = n.detectStallWithCurrentTimeMs, p = self.performance.now(), m = this.waiting, h = this.stalled;
		if (h === null) {
			if (m > 0 && p - m < f) h = this.stalled = m;
			else {
				this.stalled = p;
				return;
			}
		}
		let g = p - h;
		if (!i && (g >= f || m && this.moved) && this.hls) {
			if (this.mediaSource?.readyState === "ended" && !(d != null && d.live) && Math.abs(e - (d?.edge || 0)) < 1) {
				if (this.ended) return;
				this.ended = e || 1, this.hls.trigger(U.MEDIA_ENDED, { stalled: !0 });
				return;
			}
			if (this._reportStall(c), !this.media || !this.hls) return;
			if (r.currentTime !== e) {
				let t = e;
				e = r.currentTime, this.moved = !0, this.log(`currentTime changed ${t} > ${e}`);
				return;
			}
		}
		let _ = Z.bufferInfo(r, e, n.maxBufferHole);
		this._tryFixBufferStall(_, g, e);
	}
	stallResolved(e) {
		let t = this.stalled;
		if (t && this.hls && (this.stalled = null, this.stallReported)) {
			let n = self.performance.now() - t;
			this.log(`playback not stuck anymore @${e}, after ${Math.round(n)}ms`), this.stallReported = !1, this.waiting = 0, this.hls.trigger(U.STALL_RESOLVED, {});
		}
	}
	nudgeOnVideoHole(e, t) {
		var n;
		let r = this.buffered.video;
		if (this.hls && this.media && this.fragmentTracker && (n = this.buffered.audio) != null && n.length && r && r.length > 1 && e > r.end(0)) {
			let n = Z.bufferedInfo(Z.timeRangesToArray(this.buffered.audio), e, 0);
			if (n.len > 1 && t >= n.start) {
				let n = Z.timeRangesToArray(r), i = Z.bufferedInfo(n, t, 0).bufferedIndex;
				if (i > -1 && i < n.length - 1) {
					let t = Z.bufferedInfo(n, e, 0).bufferedIndex, r = n[i].end, a = n[i + 1].start;
					if ((t === -1 || t > i) && a - r < 1 && e - r < 2) {
						let n = /* @__PURE__ */ Error(`nudging playhead to flush pipeline after video hole. currentTime: ${e} hole: ${r} -> ${a} buffered index: ${t}`);
						this.warn(n.message), this.media.currentTime += 1e-6;
						let i = as(e, this.fragmentTracker);
						i && "fragment" in i ? i = i.fragment : i ||= void 0;
						let o = Z.bufferInfo(this.media, e, 0);
						this.hls.trigger(U.ERROR, {
							type: V.MEDIA_ERROR,
							details: H.BUFFER_SEEK_OVER_HOLE,
							fatal: !1,
							error: n,
							reason: n.message,
							frag: i,
							buffer: o.len,
							bufferInfo: o
						});
					}
				}
			}
		}
	}
	_tryFixBufferStall(e, t, n) {
		let { fragmentTracker: r, media: i } = this, a = this.hls?.config;
		if (!i || !r || !a) return;
		let o = this.hls?.latestLevelDetails, s = as(n, r);
		if ((s || o != null && o.live && n < o.fragmentStart) && (this._trySkipBufferHole(s) || !this.media)) return;
		let c = e.buffered, l = this.adjacentTraversal(e, n);
		(c && c.length > 1 && e.len > a.maxBufferHole || e.nextStart && (e.nextStart - n < a.maxBufferHole || l)) && (t > a.highBufferWatchdogPeriod * 1e3 || this.waiting) && (this.warn("Trying to nudge playhead over buffer-hole"), this._tryNudgeBuffer(e));
	}
	adjacentTraversal(e, t) {
		let n = this.fragmentTracker, r = e.nextStart;
		if (n && r) {
			let e = n.getFragAtPos(t, G.MAIN), i = n.getFragAtPos(r, G.MAIN);
			if (e && i) return i.sn - e.sn < 2;
		}
		return !1;
	}
	_reportStall(e) {
		let { hls: t, media: n, stallReported: r, stalled: i } = this;
		if (!r && i !== null && n && t) {
			this.stallReported = !0;
			let r = /* @__PURE__ */ Error(`Playback stalling at @${n.currentTime} due to low buffer (${Di(e)})`);
			this.warn(r.message), t.trigger(U.ERROR, {
				type: V.MEDIA_ERROR,
				details: H.BUFFER_STALLED_ERROR,
				fatal: !1,
				error: r,
				buffer: e.len,
				bufferInfo: e,
				stalled: { start: i }
			});
		}
	}
	_trySkipBufferHole(e) {
		let { fragmentTracker: t, media: n, hls: r } = this, i = r?.config;
		if (!n || !t || !i) return 0;
		let a = n.currentTime, o = Z.bufferInfo(n, a, 0);
		os(o, a, t, r);
		let s = a < o.start ? o.start : o.nextStart;
		if (s) {
			let l = o.len <= i.maxBufferHole, u = o.len > 0 && o.len < 1 && n.readyState < 3, d = s - a;
			if (d > 0 && (l || u)) {
				if (d > i.maxBufferHole) {
					let n = !1;
					if (a === 0) {
						let e = t.getAppendedFrag(0, G.MAIN);
						e && s < e.end && (n = !0);
					}
					if (!n && e) {
						var c;
						if (!((c = r.loadLevelObj) != null && c.details) || rs(r.inFlightFragments, s)) return 0;
						let n = !1, i = e.end;
						for (; i < s;) {
							let e = as(i, t), r = e ? e.duration : 0;
							if (r > 0) i += r;
							else {
								n = !0;
								break;
							}
						}
						if (n) return 0;
					}
				}
				let { nudgeMaxRetry: l, skipBufferHolePadding: u } = i, f = ++this.skipRetry > l, p = Math.max(s, a) + u;
				if (f && this.skipRetry > l + 1) return p;
				if (f || (this.warn(`skipping hole, adjusting currentTime from ${a} to ${p}`), this.moved = !0, n.currentTime = p), !(e != null && e.gap) || f) {
					let t = /* @__PURE__ */ Error(f ? `Playhead still not moving after seeking over buffer hole from ${a} to ${p} after ${i.nudgeMaxRetry} attempts.` : `fragment loaded with buffer holes, seeking from ${a} to ${p}`), n = {
						type: V.MEDIA_ERROR,
						details: H.BUFFER_SEEK_OVER_HOLE,
						fatal: f,
						error: t,
						reason: t.message,
						buffer: o.len,
						bufferInfo: o
					};
					e && ("fragment" in e ? n.part = e : n.frag = e), r.trigger(U.ERROR, n);
				}
				return p;
			}
		}
		return 0;
	}
	_tryNudgeBuffer(e) {
		let { hls: t, media: n, nudgeRetry: r } = this, i = t?.config;
		if (!n || !i) return 0;
		let a = n.currentTime;
		if (this.nudgeRetry++, r < i.nudgeMaxRetry) {
			let o = a + (r + 1) * i.nudgeOffset, s = /* @__PURE__ */ Error(`Nudging 'currentTime' from ${a} to ${o}`);
			this.warn(s.message), n.currentTime = o, t.trigger(U.ERROR, {
				type: V.MEDIA_ERROR,
				details: H.BUFFER_NUDGE_ON_STALL,
				error: s,
				fatal: !1,
				buffer: e.len,
				bufferInfo: e
			});
		} else if (r === i.nudgeMaxRetry) {
			let n = /* @__PURE__ */ Error(`Playhead still not moving while enough data buffered @${a} after ${i.nudgeMaxRetry} nudges`);
			this.error(n.message), t.trigger(U.ERROR, {
				type: V.MEDIA_ERROR,
				details: H.BUFFER_STALLED_ERROR,
				error: n,
				fatal: !0,
				buffer: e.len,
				bufferInfo: e
			});
		}
	}
};
function rs(e, t) {
	let n = is(e.main);
	if (n && n.start <= t) return n;
	let r = is(e.audio);
	return r && r.start <= t ? r : null;
}
function is(e) {
	if (!e) return null;
	switch (e.state) {
		case Q.IDLE:
		case Q.STOPPED:
		case Q.ENDED:
		case Q.ERROR: return null;
	}
	return e.frag;
}
function as(e, t) {
	return t.getAppendedFrag(e, G.MAIN) || t.getPartialFragment(e);
}
function os(e, t, n, r) {
	r.latestLevelDetails, as(t, n), r.config;
}
var ss = /*#__PURE__*/ function(e) {
	return e.audioId3 = "org.id3", e.dateRange = "com.apple.quicktime.HLS", e.emsg = "https://aomedia.org/emsg/ID3", e.misbklv = "urn:misb:KLV:bin:1910.1", e;
}({});
function cs(e, t, n, r = "", i = "disabled") {
	let a = e.ownerDocument.createElement("track");
	return a.kind = t, a.label = n, r && (a.srclang = r), a.src = "data:,WEBVTT", a.track.mode = i, e.appendChild(a), a;
}
function ls(e, t, n, r) {
	let i = e.mode;
	if (i === "disabled" && (e.mode = "hidden"), e.cues && e.cues.length > 0) {
		let i = ds(e.cues, t, n);
		for (let t = 0; t < i.length; t++) (!r || r(i[t])) && e.removeCue(i[t]);
	}
	i === "disabled" && (e.mode = i);
}
function us(e, t) {
	if (t <= e[0].startTime) return 0;
	let n = e.length - 1;
	if (t > e[n].endTime) return -1;
	let r = 0, i = n, a;
	for (; r <= i;) if (a = Math.floor((i + r) / 2), t < e[a].startTime) i = a - 1;
	else if (t > e[a].startTime && r < n) r = a + 1;
	else return a;
	return e[r].startTime - t < t - e[i].startTime ? r : i;
}
function ds(e, t, n) {
	let r = [], i = us(e, t);
	if (i > -1) for (let a = i, o = e.length; a < o; a++) {
		let i = e[a];
		if (i.startTime >= t && i.endTime <= n) r.push(i);
		else if (i.startTime > n) return r;
	}
	return r;
}
var fs = .25;
function ps() {
	if (typeof self < "u") return self.VTTCue || self.TextTrackCue;
}
function ms(e, t, n, r, i) {
	let a = new e(t, n, "");
	try {
		a.value = r, i && (a.type = i);
	} catch {
		a = new e(t, n, Di(i ? Yt({ type: i }, r) : r));
	}
	return a;
}
var hs = (() => {
	let e = ps();
	try {
		e && new e(0, 1e400, "");
	} catch {
		return Number.MAX_VALUE;
	}
	return 1e400;
})(), gs = class {
	constructor(e) {
		this.hls = void 0, this.id3Track = null, this.media = null, this.dateRangeCuesAppended = {}, this.removeCues = !0, this.assetCue = void 0, this.onEventCueEnter = () => {
			this.hls && this.hls.trigger(U.EVENT_CUE_ENTER, {});
		}, this.hls = e, this._registerListeners();
	}
	destroy() {
		this._unregisterListeners(), this.id3Track = null, this.media = null, this.dateRangeCuesAppended = {}, this.hls = this.onEventCueEnter = null;
	}
	_registerListeners() {
		let { hls: e } = this;
		e && (e.on(U.MEDIA_ATTACHING, this.onMediaAttaching, this), e.on(U.MEDIA_ATTACHED, this.onMediaAttached, this), e.on(U.MEDIA_DETACHING, this.onMediaDetaching, this), e.on(U.MANIFEST_LOADING, this.onManifestLoading, this), e.on(U.FRAG_PARSING_METADATA, this.onFragParsingMetadata, this), e.on(U.BUFFER_FLUSHING, this.onBufferFlushing, this), e.on(U.LEVEL_UPDATED, this.onLevelUpdated, this), e.on(U.LEVEL_PTS_UPDATED, this.onLevelPtsUpdated, this));
	}
	_unregisterListeners() {
		let { hls: e } = this;
		e && (e.off(U.MEDIA_ATTACHING, this.onMediaAttaching, this), e.off(U.MEDIA_ATTACHED, this.onMediaAttached, this), e.off(U.MEDIA_DETACHING, this.onMediaDetaching, this), e.off(U.MANIFEST_LOADING, this.onManifestLoading, this), e.off(U.FRAG_PARSING_METADATA, this.onFragParsingMetadata, this), e.off(U.BUFFER_FLUSHING, this.onBufferFlushing, this), e.off(U.LEVEL_UPDATED, this.onLevelUpdated, this), e.off(U.LEVEL_PTS_UPDATED, this.onLevelPtsUpdated, this));
	}
	onMediaAttaching(e, t) {
		this.media = t.media;
	}
	onMediaAttached() {
		let e = this.hls?.latestLevelDetails;
		e && this.updateDateRangeCues(e);
	}
	onMediaDetaching(e, t) {
		this.media = null, t.transferMedia || (this.id3Track &&= (this.id3Track.remove(), null), this.dateRangeCuesAppended = {});
	}
	onManifestLoading() {
		this.dateRangeCuesAppended = {};
	}
	createTrack(e) {
		return cs(e, "metadata", "id3", "", "hidden");
	}
	onFragParsingMetadata(e, t) {
		if (!this.media || !this.hls) return;
		let { enableEmsgMetadataCues: n, enableID3MetadataCues: r } = this.hls.config;
		if (!n && !r) return;
		let { samples: i } = t;
		this.id3Track ||= this.createTrack(this.media);
		let a = ps();
		if (a) for (let e = 0; e < i.length; e++) {
			let t = i[e].type;
			if (t === ss.emsg && !n || !r) continue;
			let o = $n(i[e].data), s = i[e].pts, c = s + i[e].duration;
			c > hs && (c = hs), c - s <= 0 && (c = s + fs);
			for (let e = 0; e < o.length; e++) {
				let n = o[e];
				if (!er(n)) {
					this.updateId3CueEnds(s, t);
					let e = ms(a, s, c, n, t);
					e && this.id3Track.track.addCue(e);
				}
			}
		}
	}
	updateId3CueEnds(e, t) {
		let n = this.id3Track?.track.cues;
		if (n) for (let r = n.length; r--;) {
			let i = n[r];
			i.type === t && i.startTime < e && i.endTime === hs && (i.endTime = e);
		}
	}
	onBufferFlushing(e, { startOffset: t, endOffset: n, type: r }) {
		let { id3Track: i, hls: a } = this;
		if (!a) return;
		let { config: { enableEmsgMetadataCues: o, enableID3MetadataCues: s } } = a;
		if (i && (o || s)) {
			let e;
			e = r === "audio" ? (e) => e.type === ss.audioId3 && s : r === "video" ? (e) => e.type === ss.emsg && o : (e) => e.type === ss.audioId3 && s || e.type === ss.emsg && o, ls(i.track, t, n, e);
		}
	}
	onLevelUpdated(e, { details: t }) {
		this.updateDateRangeCues(t, !0);
	}
	onLevelPtsUpdated(e, t) {
		Math.abs(t.drift) > .01 && this.updateDateRangeCues(t.details);
	}
	updateDateRangeCues(e, t) {
		if (!this.hls || !this.media) return;
		let { assetPlayerId: n, timelineOffset: r, enableDateRangeMetadataCues: i, interstitialsController: a } = this.hls.config;
		if (!i) return;
		let o = ps();
		if (!e.hasProgramDateTime) return;
		let { id3Track: s } = this, { dateRanges: c } = e, l = Object.keys(c), u = this.dateRangeCuesAppended;
		if (s && t) {
			var d;
			if ((d = s.track.cues) != null && d.length) {
				let e = Object.keys(u).filter((e) => l.indexOf(e) === -1);
				for (let t = e.length; t--;) {
					let n = e[t], r = u[n]?.cues;
					delete u[n], r && Object.keys(r).forEach((e) => {
						let t = r[e];
						if (t) {
							t.removeEventListener("enter", this.onEventCueEnter);
							try {
								s.track.removeCue(t);
							} catch {}
						}
					});
				}
			} else u = this.dateRangeCuesAppended = {};
		}
		let f = e.fragments[e.fragments.length - 1];
		if (l.length !== 0 && B(f?.programDateTime)) {
			this.id3Track ||= this.createTrack(this.media);
			for (let e = 0; e < l.length; e++) {
				let t = l[e], n = c[t], r = n.startTime, i = u[t], a = i?.cues || {}, s = i?.durationKnown || !1, d = hs, { duration: f, endDate: p } = n;
				if (p && f !== null) d = r + f, s = !0;
				else if (n.endOnNext && !s) {
					let e = l.reduce((e, t) => {
						if (t !== n.id) {
							let r = c[t];
							if (r.class === n.class && r.startDate > n.startDate && (!e || n.startDate < e.startDate)) return r;
						}
						return e;
					}, null);
					e && (d = e.startTime, s = !0);
				}
				let m = Object.keys(n.attr);
				for (let e = 0; e < m.length; e++) {
					let c = m[e];
					if (!Qi(c)) continue;
					let l = a[c];
					if (l) s && !(i != null && i.durationKnown) ? l.endTime = d : Math.abs(l.startTime - r) > .01 && (l.startTime = r, l.endTime = d);
					else if (o) {
						let e = n.attr[c];
						$i(c) && (e = ir(e));
						let i = ms(o, r, d, {
							key: c,
							data: e
						}, ss.dateRange);
						i && (i.id = t, this.id3Track.track.addCue(i), a[c] = i);
					}
				}
				u[t] = {
					cues: a,
					dateRange: n,
					durationKnown: s
				};
			}
		}
	}
}, _s = class {
	constructor(e) {
		this.hls = void 0, this.media = null, this.currentTime = 0, this.stallCount = 0, this._latency = null, this._targetLatencyUpdated = !1, this.onTimeupdate = () => {
			let { media: e } = this, t = this.levelDetails;
			if (!e || !t || !this.hls) return;
			this.currentTime = e.currentTime;
			let n = this.hls.config, r = this.computeLatency();
			if (r === null) return;
			this._latency = r;
			let { lowLatencyMode: i, maxLiveSyncPlaybackRate: a } = n;
			if (!i || a === 1 || !t.live) return;
			let o = this.targetLatency;
			if (o === null) return;
			let s = r - o;
			if (s < Math.min(this.maxLatency, o + t.targetduration) && s > .05 && this.forwardBufferLength > 1) {
				let t = Math.min(2, Math.max(1, a)), n = Math.round(2 / (1 + Math.exp(-.75 * s - this.edgeStalled)) * 20) / 20, r = Math.min(t, Math.max(1, n));
				this.changeMediaPlaybackRate(e, r);
			} else e.playbackRate !== 1 && e.playbackRate !== 0 && this.changeMediaPlaybackRate(e, 1);
		}, this.hls = e, this.registerListeners();
	}
	get levelDetails() {
		return this.hls?.latestLevelDetails || null;
	}
	get latency() {
		return this._latency || 0;
	}
	get maxLatency() {
		let e = this.hls?.config;
		if (!e) return 0;
		if (e.liveMaxLatencyDuration !== void 0) return e.liveMaxLatencyDuration;
		let t = this.levelDetails;
		return t ? e.liveMaxLatencyDurationCount * t.targetduration : 0;
	}
	get targetLatency() {
		let e = this.levelDetails;
		if (e === null || !this.hls) return null;
		let t = this.hls.config, { holdBack: n, partHoldBack: r, targetduration: i } = e, { liveSyncDuration: a, liveSyncDurationCount: o, lowLatencyMode: s } = t, c = this.hls.userConfig, l = s && r || n;
		(this._targetLatencyUpdated || c.liveSyncDuration || c.liveSyncDurationCount || l === 0) && (l = a === void 0 ? o * i : a);
		let u = i;
		return l + Math.min(this.stallCount * t.liveSyncOnStallIncrease, u);
	}
	set targetLatency(e) {
		this.hls && (this.stallCount = 0, this.hls.config.liveSyncDuration = e, this._targetLatencyUpdated = !0);
	}
	get liveSyncPosition() {
		let e = this.estimateLiveEdge(), t = this.targetLatency;
		if (e === null || t === null || !this.hls) return null;
		let n = this.levelDetails;
		if (n === null) return null;
		let r = n.edge, i = e - t - this.edgeStalled, a = r - n.totalduration, o = r - (this.hls.config.lowLatencyMode && n.partTarget || n.targetduration);
		return Math.min(Math.max(a, i), o);
	}
	get drift() {
		let e = this.levelDetails;
		return e === null ? 1 : e.drift;
	}
	get edgeStalled() {
		let e = this.levelDetails;
		if (e === null || !this.hls) return 0;
		let t = (this.hls.config.lowLatencyMode && e.partTarget || e.targetduration) * 3;
		return Math.max(e.age - t, 0);
	}
	get forwardBufferLength() {
		let { media: e } = this, t = this.levelDetails;
		if (!e || !t) return 0;
		let n = e.buffered.length;
		return (n ? e.buffered.end(n - 1) : t.edge) - this.currentTime;
	}
	destroy() {
		this.unregisterListeners(), this.onMediaDetaching(), this.hls = null;
	}
	registerListeners() {
		let { hls: e } = this;
		e && (e.on(U.MEDIA_ATTACHED, this.onMediaAttached, this), e.on(U.MEDIA_DETACHING, this.onMediaDetaching, this), e.on(U.MANIFEST_LOADING, this.onManifestLoading, this), e.on(U.LEVEL_UPDATED, this.onLevelUpdated, this), e.on(U.ERROR, this.onError, this), e.on(U.INTERSTITIAL_ASSET_STARTED, this.onAssetStarted, this));
	}
	unregisterListeners() {
		let { hls: e } = this;
		e && (e.off(U.MEDIA_ATTACHED, this.onMediaAttached, this), e.off(U.MEDIA_DETACHING, this.onMediaDetaching, this), e.off(U.MANIFEST_LOADING, this.onManifestLoading, this), e.off(U.LEVEL_UPDATED, this.onLevelUpdated, this), e.off(U.ERROR, this.onError, this), e.off(U.INTERSTITIAL_ASSET_STARTED, this.onAssetStarted, this));
	}
	onMediaAttached(e, t) {
		this.media = t.media, this.media.addEventListener("timeupdate", this.onTimeupdate);
	}
	onMediaDetaching() {
		this.media &&= (this.media.removeEventListener("timeupdate", this.onTimeupdate), null);
	}
	onManifestLoading() {
		this._latency = null, this.stallCount = 0;
	}
	onLevelUpdated(e, { details: t }) {
		t.advanced && this.onTimeupdate(), !t.live && this.media && this.media.removeEventListener("timeupdate", this.onTimeupdate);
	}
	onAssetStarted(e, t) {
		var n;
		let r = this.hls, i = this.media || t.event.appendInPlace && (r == null || (n = r.interstitialsManager) == null ? void 0 : n.playerQueue.reduce((e, t) => e || t.media, null));
		r && i && i.playbackRate > 1 && i.playbackRate <= r.config.maxLiveSyncPlaybackRate && this.changeMediaPlaybackRate(i, 1);
	}
	onError(e, t) {
		var n;
		t.details === H.BUFFER_STALLED_ERROR && (this.stallCount++, this.hls && (n = this.levelDetails) != null && n.live && this.hls.logger.warn("[latency-controller]: Stall detected, adjusting target latency"));
	}
	changeMediaPlaybackRate(e, t) {
		var n;
		e.playbackRate !== t && ((n = this.hls) == null || n.logger.debug(`[latency-controller]: latency=${this.latency.toFixed(3)}, targetLatency=${this.targetLatency?.toFixed(3)}, forwardBufferLength=${this.forwardBufferLength.toFixed(3)}: adjusting playback rate from ${e.playbackRate} to ${t}`), e.playbackRate = t);
	}
	estimateLiveEdge() {
		let e = this.levelDetails;
		return e === null ? null : e.edge + e.age;
	}
	computeLatency() {
		let e = this.estimateLiveEdge();
		return e === null ? null : e - this.currentTime;
	}
}, vs = "1.7.5", ys = {};
function bs() {
	return typeof __HLS_WORKER_BUNDLE__ == "function";
}
function xs() {
	let e = ys[vs];
	if (e) return e.clientCount++, e;
	let t = new self.Blob([`var exports={};var module={exports:exports};function define(f){f()};define.amd=true;(${__HLS_WORKER_BUNDLE__.toString()})(true);`], { type: "text/javascript" }), n = self.URL.createObjectURL(t), r = {
		worker: new self.Worker(n),
		objectURL: n,
		clientCount: 1
	};
	return ys[vs] = r, r;
}
function Ss(e) {
	let t = ys[e];
	if (t) return t.clientCount++, t;
	let n = new self.URL(e, self.location.href).href, r = {
		worker: new self.Worker(n),
		scriptURL: n,
		clientCount: 1
	};
	return ys[e] = r, r;
}
function Cs(e) {
	let t = ys[e || vs];
	if (t && t.clientCount-- === 1) {
		let { worker: n, objectURL: r } = t;
		delete ys[e || vs], r && self.URL.revokeObjectURL(r), n.terminate();
	}
}
function ws(e, t, n, r) {
	let i = [
		96e3,
		88200,
		64e3,
		48e3,
		44100,
		32e3,
		24e3,
		22050,
		16e3,
		12e3,
		11025,
		8e3,
		7350
	], a = t[n + 2], o = a >> 2 & 15;
	if (o > 12) {
		let t = /* @__PURE__ */ Error(`invalid ADTS sampling index:${o}`);
		e.emit(U.ERROR, U.ERROR, {
			type: V.MEDIA_ERROR,
			details: H.FRAG_PARSING_ERROR,
			fatal: !0,
			error: t,
			reason: t.message
		});
		return;
	}
	let s = (a >> 6 & 3) + 1, c = t[n + 3] >> 6 & 3 | (a & 1) << 2, l = i[o], u = o;
	(s === 5 || s === 29) && (u -= 3);
	let d, f = (u & 14) >> 1, p = (u & 1) << 7 | c << 3, m = 0;
	if (s === 1 && o >= 6) {
		m = 5;
		let e = o - 3;
		d = [
			m << 3 | f,
			p | (e & 14) >> 1,
			(e & 1) << 7 | 8,
			0
		];
	} else d = [s << 3 | f, p];
	let h = "mp4a.40." + (m || s);
	return q.log(`manifest codec:${r}, parsed codec:${h}, channels:${c}, rate:${l} (ADTS object type:${s} sampling index:${o} esds config:[${d.join(",")}])`), {
		config: d,
		samplerate: l,
		channelCount: c,
		codec: h,
		parsedCodec: h,
		manifestCodec: r
	};
}
function Ts(e, t) {
	return e[t] === 255 && (e[t + 1] & 246) == 240;
}
function Es(e, t) {
	return e[t + 1] & 1 ? 7 : 9;
}
function Ds(e, t) {
	return (e[t + 3] & 3) << 11 | e[t + 4] << 3 | (e[t + 5] & 224) >>> 5;
}
function Os(e, t) {
	return t + 5 < e.length;
}
function ks(e, t) {
	return t + 1 < e.length && Ts(e, t);
}
function As(e, t) {
	return Os(e, t) && Ts(e, t) && Ds(e, t) <= e.length - t;
}
function js(e, t) {
	if (ks(e, t)) {
		let n = Es(e, t);
		if (t + n >= e.length) return !1;
		let r = Ds(e, t);
		if (r <= n) return !1;
		let i = t + r;
		return i === e.length || ks(e, i);
	}
	return !1;
}
function Ms(e, t, n, r, i) {
	if (!e.samplerate) {
		let a = ws(t, n, r, i);
		if (!a) return;
		qt(e, a);
	}
}
function Ns(e) {
	return 9216e4 / e;
}
function Ps(e, t) {
	let n = Es(e, t);
	if (t + n <= e.length) {
		let r = Ds(e, t) - n;
		if (r > 0) return {
			headerLength: n,
			frameLength: r
		};
	}
}
function Fs(e, t, n, r, i) {
	let a = r + i * Ns(e.samplerate), o = Ps(t, n), s;
	if (o) {
		let { frameLength: r, headerLength: i } = o, c = i + r, l = Math.max(0, n + c - t.length);
		l ? (s = new Uint8Array(c - i), s.set(t.subarray(n + i, t.length), 0)) : s = t.subarray(n + i, n + c);
		let u = {
			unit: s,
			pts: a
		};
		return l || e.samples.push(u), {
			sample: u,
			length: c,
			missing: l
		};
	}
	let c = t.length - n;
	return s = new Uint8Array(c), s.set(t.subarray(n, t.length), 0), {
		sample: {
			unit: s,
			pts: a
		},
		length: c,
		missing: -1
	};
}
function Is(e = "", t = 9e4) {
	return {
		type: e,
		id: -1,
		pid: -1,
		inputTimeScale: t,
		sequenceNumber: -1,
		samples: [],
		dropped: 0
	};
}
var Ls = class {
	constructor() {
		this._audioTrack = void 0, this._id3Track = void 0, this.frameIndex = 0, this.cachedData = null, this.basePTS = null, this.initPTS = null, this.lastPTS = null;
	}
	resetInitSegment(e, t, n, r) {
		this._id3Track = {
			type: "id3",
			id: 3,
			pid: -1,
			inputTimeScale: 9e4,
			sequenceNumber: 0,
			samples: [],
			dropped: 0
		};
	}
	resetTimeStamp(e) {
		this.initPTS = e, this.resetContiguity();
	}
	resetContiguity() {
		this.basePTS = null, this.lastPTS = null, this.frameIndex = 0;
	}
	canParse(e, t) {
		return !1;
	}
	appendFrame(e, t, n) {}
	demux(e, t) {
		this.cachedData &&= (e = Pr(this.cachedData, e), null);
		let n = Rn(e, 0), r = n ? n.length : 0, i, a = this._audioTrack, o = this._id3Track, s = n ? nr(n) : void 0, c = e.length;
		for ((this.basePTS === null || this.frameIndex === 0 && B(s)) && (this.basePTS = Rs(s, t, this.initPTS), this.lastPTS = this.basePTS), this.lastPTS === null && (this.lastPTS = this.basePTS), n && n.length > 0 && o.samples.push({
			pts: this.lastPTS,
			dts: this.lastPTS,
			data: n,
			type: ss.audioId3,
			duration: 1e400
		}); r < c;) {
			if (this.canParse(e, r)) {
				let t = this.appendFrame(a, e, r);
				t ? (this.frameIndex++, this.lastPTS = t.sample.pts, r += t.length, i = r) : r = c;
			} else In(e, r) ? (n = Rn(e, r), o.samples.push({
				pts: this.lastPTS,
				dts: this.lastPTS,
				data: n,
				type: ss.audioId3,
				duration: 1e400
			}), r += n.length, i = r) : r++;
			if (r === c && i !== c) {
				let t = e.slice(i);
				this.cachedData = this.cachedData ? Pr(this.cachedData, t) : t;
			}
		}
		return {
			audioTrack: a,
			videoTrack: Is(),
			id3Track: o,
			textTrack: Is()
		};
	}
	demuxSampleAes(e, t, n) {
		return Promise.reject(/* @__PURE__ */ Error(`[${this}] This demuxer does not support Sample-AES decryption`));
	}
	flush(e) {
		let t = this.cachedData;
		return t && (this.cachedData = null, this.demux(t, 0)), {
			audioTrack: this._audioTrack,
			videoTrack: Is(),
			id3Track: this._id3Track,
			textTrack: Is()
		};
	}
	destroy() {
		this.cachedData = null, this._audioTrack = this._id3Track = void 0;
	}
}, Rs = (e, t, n) => {
	if (B(e)) return e * 90;
	let r = n ? n.baseTime * 9e4 / n.timescale : 0;
	return t * 9e4 + r;
}, zs = [
	32,
	64,
	96,
	128,
	160,
	192,
	224,
	256,
	288,
	320,
	352,
	384,
	416,
	448,
	32,
	48,
	56,
	64,
	80,
	96,
	112,
	128,
	160,
	192,
	224,
	256,
	320,
	384,
	32,
	40,
	48,
	56,
	64,
	80,
	96,
	112,
	128,
	160,
	192,
	224,
	256,
	320,
	32,
	48,
	56,
	64,
	80,
	96,
	112,
	128,
	144,
	160,
	176,
	192,
	224,
	256,
	8,
	16,
	24,
	32,
	40,
	48,
	56,
	64,
	80,
	96,
	112,
	128,
	144,
	160
], Bs = [
	44100,
	48e3,
	32e3,
	22050,
	24e3,
	16e3,
	11025,
	12e3,
	8e3
], Vs = [
	[
		0,
		72,
		144,
		12
	],
	[
		0,
		0,
		0,
		0
	],
	[
		0,
		72,
		144,
		12
	],
	[
		0,
		144,
		144,
		12
	]
], Hs = [
	0,
	1,
	1,
	4
];
function Us(e, t, n, r, i) {
	if (n + 24 > t.length) return;
	let a = Ws(t, n);
	if (a && n + a.frameLength <= t.length) {
		let o = r + i * (a.samplesPerFrame * 9e4 / a.sampleRate), s = {
			unit: t.subarray(n, n + a.frameLength),
			pts: o,
			dts: o
		};
		return e.config = [], e.channelCount = a.channelCount, e.samplerate = a.sampleRate, e.samples.push(s), {
			sample: s,
			length: a.frameLength,
			missing: 0
		};
	}
}
function Ws(e, t) {
	let n = e[t + 1] >> 3 & 3, r = e[t + 1] >> 1 & 3, i = e[t + 2] >> 4 & 15, a = e[t + 2] >> 2 & 3;
	if (n !== 1 && i !== 0 && i !== 15 && a !== 3) {
		let o = e[t + 2] >> 1 & 1, s = e[t + 3] >> 6, c = zs[(n === 3 ? 3 - r : r === 3 ? 3 : 4) * 14 + i - 1] * 1e3, l = Bs[(n === 3 ? 0 : n === 2 ? 1 : 2) * 3 + a], u = s === 3 ? 1 : 2, d = Vs[n][r], f = Hs[r], p = d * 8 * f, m = Math.floor(d * c / l + o) * f, h = qr();
		return h && h <= 87 && r === 2 && c >= 224e3 && s === 0 && (e[t + 3] = e[t + 3] | 128), {
			sampleRate: l,
			channelCount: u,
			frameLength: m,
			samplesPerFrame: p
		};
	}
}
function Gs(e, t) {
	return e[t] === 255 && (e[t + 1] & 224) == 224 && !!(e[t + 1] & 6);
}
function Ks(e, t) {
	return t + 1 < e.length && Gs(e, t);
}
function qs(e, t) {
	return Gs(e, t) && 4 <= e.length - t;
}
function Js(e, t) {
	if (t + 1 < e.length && Gs(e, t)) {
		let n = Ws(e, t), r = 4;
		n != null && n.frameLength && (r = n.frameLength);
		let i = t + r;
		return i === e.length || Ks(e, i);
	}
	return !1;
}
var Ys = class {
	constructor(e, t, n) {
		this.keyData = void 0, this.decrypter = void 0, this.keyData = n, this.decrypter = new To(t, !0);
	}
	decryptBuffer(e) {
		return this.decrypter.decrypt(e, this.keyData.key.buffer, this.keyData.iv.buffer, aa.cbc, {
			start: 0,
			end: e.byteLength
		});
	}
	decryptAacSample(e, t, n) {
		let r = e[t].unit;
		if (r.length <= 16) return;
		let i = r.subarray(16, r.length - r.length % 16), a = i.buffer.slice(i.byteOffset, i.byteOffset + i.length);
		this.decryptBuffer(a).then((i) => {
			let a = new Uint8Array(i);
			r.set(a, 16), this.decrypter.isSync() || this.decryptAacSamples(e, t + 1, n);
		}).catch(n);
	}
	decryptAacSamples(e, t, n) {
		for (;; t++) {
			if (t >= e.length) {
				n();
				return;
			}
			if (!(e[t].unit.length < 32) && (this.decryptAacSample(e, t, n), !this.decrypter.isSync())) return;
		}
	}
	getAvcEncryptedData(e) {
		let t = Math.floor((e.length - 48) / 160) * 16 + 16, n = new Int8Array(t), r = 0;
		for (let t = 32; t < e.length - 16; t += 160, r += 16) n.set(e.subarray(t, t + 16), r);
		return n;
	}
	getAvcDecryptedUnit(e, t) {
		let n = new Uint8Array(t), r = 0;
		for (let t = 32; t < e.length - 16; t += 160, r += 16) e.set(n.subarray(r, r + 16), t);
		return e;
	}
	decryptAvcSample(e, t, n, r, i) {
		let a = zr(i.data), o = this.getAvcEncryptedData(a);
		this.decryptBuffer(o.buffer).then((o) => {
			i.data = this.getAvcDecryptedUnit(a, o), this.decrypter.isSync() || this.decryptAvcSamples(e, t, n + 1, r);
		}).catch(r);
	}
	decryptAvcSamples(e, t, n, r) {
		if (e instanceof Uint8Array) throw Error("Cannot decrypt samples of type Uint8Array");
		for (;; t++, n = 0) {
			if (t >= e.length) {
				r();
				return;
			}
			let i = e[t].units;
			for (; !(n >= i.length); n++) {
				let a = i[n];
				if (!(a.data.length <= 48 || a.type !== 1 && a.type !== 5) && (this.decryptAvcSample(e, t, n, r, a), !this.decrypter.isSync())) return;
			}
		}
	}
}, Xs = class extends Ls {
	constructor(e, t) {
		super(), this.observer = void 0, this.config = void 0, this.sampleAes = null, this.observer = e, this.config = t;
	}
	resetInitSegment(e, t, n, r) {
		super.resetInitSegment(e, t, n, r), this._audioTrack = {
			container: "audio/adts",
			type: "audio",
			id: 2,
			pid: -1,
			sequenceNumber: 0,
			segmentCodec: "aac",
			samples: [],
			manifestCodec: t,
			duration: r,
			inputTimeScale: 9e4,
			dropped: 0
		};
	}
	static probe(e, t) {
		if (!e) return !1;
		let n = Rn(e, 0)?.length || 0;
		if (Js(e, n)) return !1;
		for (let r = e.length; n < r; n++) if (js(e, n)) return t.log("ADTS sync word found !"), !0;
		return !1;
	}
	canParse(e, t) {
		return As(e, t);
	}
	appendFrame(e, t, n) {
		Ms(e, this.observer, t, n, e.manifestCodec);
		let r = Fs(e, t, n, this.basePTS, this.frameIndex);
		if (r?.missing === 0) return r;
	}
	demuxSampleAes(e, t, n) {
		let r = this.demux(e, n), i = this.sampleAes = new Ys(this.observer, this.config, t);
		return new Promise((e) => {
			i.decryptAacSamples(r.audioTrack.samples, 0, () => {
				e(r);
			});
		});
	}
}, Zs = (e, t) => {
	let n = 0, r = 5;
	t += r;
	let i = /* @__PURE__ */ new Uint32Array(1), a = /* @__PURE__ */ new Uint32Array(1), o = /* @__PURE__ */ new Uint8Array(1);
	for (; r > 0;) {
		o[0] = e[t];
		let s = Math.min(r, 8), c = 8 - s;
		a[0] = 0xff000000 >>> 24 + c << c, i[0] = (o[0] & a[0]) >> c, n = n ? n << s | i[0] : i[0], t += 1, r -= s;
	}
	return n;
}, Qs = class extends Ls {
	resetInitSegment(e, t, n, r) {
		super.resetInitSegment(e, t, n, r), this._audioTrack = {
			container: "audio/mpeg",
			type: "audio",
			id: 2,
			pid: -1,
			sequenceNumber: 0,
			segmentCodec: "mp3",
			samples: [],
			manifestCodec: t,
			duration: r,
			inputTimeScale: 9e4,
			dropped: 0
		};
	}
	static probe(e) {
		if (!e) return !1;
		let t = Rn(e, 0), n = t?.length || 0;
		if (t && e[n] === 11 && e[n + 1] === 119 && nr(t) !== void 0 && Zs(e, n) <= 16) return !1;
		for (let t = e.length; n < t; n++) if (Js(e, n)) return q.log("MPEG Audio sync word found !"), !0;
		return !1;
	}
	canParse(e, t) {
		return qs(e, t);
	}
	appendFrame(e, t, n) {
		if (this.basePTS !== null) return Us(e, t, n, this.basePTS, this.frameIndex);
	}
}, $s = /\/emsg[-/]ID3/i, ec = class {
	constructor(e, t, n, r = q) {
		this.remainderData = null, this.timeOffset = 0, this.config = void 0, this.videoTrack = void 0, this.audioTrack = void 0, this.id3Track = void 0, this.txtTrack = void 0, this.initData = void 0, this.logger = void 0, this.config = t, this.logger = r;
	}
	resetTimeStamp() {}
	resetInitSegment(e, t, n, r) {
		let i = this.videoTrack = Is("video", 1), a = this.audioTrack = Is("audio", 1), o = this.txtTrack = Is("text", 1);
		if (this.id3Track = Is("id3", 1), this.initData = void 0, this.timeOffset = 0, !(e != null && e.byteLength)) return;
		let s = this.initData = gr(e);
		if (s.video) {
			let { id: e, timescale: t, codec: n, supplemental: r } = s.video;
			i.id = e, i.timescale = o.timescale = t, i.codec = n, i.supplemental = r;
		}
		if (s.audio) {
			let { id: e, timescale: t, codec: n } = s.audio;
			a.id = e, a.timescale = t, a.codec = n;
		}
		o.id = sr.text, i.sampleDuration = 0, i.duration = a.duration = r;
	}
	resetContiguity() {
		this.remainderData = null;
	}
	static probe(e) {
		return pr(e, "moof");
	}
	demux(e, t, n) {
		this.timeOffset = t;
		let r = e, i = this.videoTrack, a = this.txtTrack;
		if (this.config.progressive) {
			this.remainderData && (r = Pr(this.remainderData, e));
			let t = Nr(r);
			this.remainderData = t.remainder, i.samples = t.valid || /* @__PURE__ */ new Uint8Array();
		} else i.samples = r;
		let o = this.extractID3Track(i, t), s = this.parseFragment(i, a, t, n);
		return {
			videoTrack: i,
			audioTrack: this.audioTrack,
			id3Track: o,
			textTrack: this.txtTrack,
			initData: this.initData,
			sampleData: s
		};
	}
	flush(e, t) {
		let n = this.timeOffset, r = this.videoTrack, i = this.txtTrack;
		r.samples = this.remainderData || /* @__PURE__ */ new Uint8Array(), this.remainderData = null;
		let a = this.extractID3Track(r, this.timeOffset), o = this.parseFragment(r, i, n, t);
		return {
			videoTrack: r,
			audioTrack: Is(),
			id3Track: a,
			textTrack: Is(),
			initData: this.initData,
			sampleData: o
		};
	}
	parseFragment(e, t, n, r) {
		let i = this.initData;
		if (i && r) {
			let { samples: r, sampleData: a } = jr(n, e, i, this.logger, !1);
			return t.samples = r, a;
		}
		t.samples = Fr(n, e);
	}
	extractID3Track(e, t) {
		let n = this.id3Track;
		if (e.samples.length) {
			let r = X(e.samples, ["emsg"]);
			r && r.forEach((e) => {
				let r = Br(e);
				if ($s.test(r.schemeIdUri)) {
					let e = tc(r, t), i = r.eventDuration === 0xffffffff ? 1e400 : r.eventDuration / r.timeScale;
					i <= .001 && (i = 1e400);
					let a = r.payload;
					n.samples.push({
						data: a,
						len: a.byteLength,
						dts: e,
						pts: e,
						type: ss.emsg,
						duration: i
					});
				} else if (this.config.enableEmsgKLVMetadata) {
					let e = this.config.emsgKLVSchemaUri || ss.misbklv;
					if (r.schemeIdUri.startsWith(e)) {
						let e = tc(r, t);
						n.samples.push({
							data: r.payload,
							len: r.payload.byteLength,
							dts: e,
							pts: e,
							type: ss.misbklv,
							duration: 1e400
						});
					}
				}
			});
		}
		return n;
	}
	demuxSampleAes(e, t, n) {
		return Promise.reject(/* @__PURE__ */ Error("The MP4 demuxer does not support SAMPLE-AES decryption"));
	}
	destroy() {
		this.config = null, this.remainderData = null, this.videoTrack = this.audioTrack = this.id3Track = this.txtTrack = void 0, this.initData = void 0;
	}
};
function tc(e, t) {
	return B(e.presentationTime) ? e.presentationTime / e.timeScale : t + e.presentationTimeDelta / e.timeScale;
}
var nc = 1, rc = 2, ic = 3, ac = -1, oc = class {
	constructor() {
		this.VideoSample = null;
	}
	createVideoSample(e, t, n) {
		return {
			key: e,
			frame: !1,
			pts: t,
			dts: n,
			units: [],
			length: 0
		};
	}
	getLastNalUnit(e) {
		var t;
		let n = this.VideoSample, r;
		if (n && n.units.length !== 0 || (n = e[e.length - 1]), (t = n) != null && t.units) {
			let e = n.units;
			r = e[e.length - 1];
		}
		return r;
	}
	pushAccessUnit(e, t) {
		if (e.units.length && e.frame) {
			if (e.pts === void 0) {
				let n = t.samples, r = n.length;
				if (r) {
					let t = n[r - 1];
					e.pts = t.pts, e.dts = t.dts;
				} else {
					t.dropped++;
					return;
				}
			}
			t.samples.push(e);
		}
	}
	parseNALu(e, t, n) {
		let r = t.byteLength;
		if (r === 0) return [];
		let i = e.naluState || 0, a = i === ac ? 0 : i, o = [], s = 0, c = 0, l = -1, u = 0;
		for (i === ac && (l = 0, u = this.getNALuType(t, 0), c = 1); c < r;) {
			let n = t.indexOf(nc, c);
			if (n === -1) break;
			c = n + 1;
			let i = n;
			for (; i > 0 && t[i - 1] === 0;) i--;
			let d = n - i + (i === 0 ? a : 0);
			if (d < rc) continue;
			let f = Math.min(d, ic), p = Math.min(n - i, f), m = f - p;
			if (i = n - p, l >= 0) o.push({
				data: t.subarray(l, i),
				type: u
			});
			else {
				let n = this.getLastNalUnit(e.samples);
				n && (i > 0 ? n.data = Pr(n.data, t.subarray(0, i)) : m > 0 && (n.data = n.data.subarray(0, n.data.byteLength - m)), n.state = 0);
			}
			if (c < r) l = c, u = this.getNALuType(t, c);
			else {
				s = ac, l = -1;
				break;
			}
		}
		if (s !== ac) {
			let e = r;
			for (; e > 0 && t[e - 1] === 0;) e--;
			s = r - e + (e === 0 ? a : 0);
		}
		if (l >= 0) o.push({
			data: t.subarray(l),
			type: u,
			state: s
		});
		else if (o.length === 0 && s !== ac) {
			let n = this.getLastNalUnit(e.samples);
			n && (n.data = Pr(n.data, t), n.state = s);
		}
		return e.naluState = s, o;
	}
}, sc = class {
	constructor(e) {
		this.data = void 0, this.bytesAvailable = void 0, this.word = void 0, this.bitsAvailable = void 0, this.data = e, this.bytesAvailable = e.byteLength, this.word = 0, this.bitsAvailable = 0;
	}
	loadWord() {
		let e = this.data, t = this.bytesAvailable, n = e.byteLength - t, r = /* @__PURE__ */ new Uint8Array(4), i = Math.min(4, t);
		if (i === 0) throw Error("no bytes available");
		r.set(e.subarray(n, n + i)), this.word = new DataView(r.buffer).getUint32(0), this.bitsAvailable = i * 8, this.bytesAvailable -= i;
	}
	skipBits(e) {
		let t;
		e = Math.min(e, this.bytesAvailable * 8 + this.bitsAvailable), this.bitsAvailable > e ? (this.word <<= e, this.bitsAvailable -= e) : (e -= this.bitsAvailable, t = e >> 3, e -= t << 3, this.bytesAvailable -= t, this.loadWord(), this.word <<= e, this.bitsAvailable -= e);
	}
	readBits(e) {
		let t = Math.min(this.bitsAvailable, e), n = this.word >>> 32 - t;
		if (e > 32 && q.error("Cannot read more than 32 bits at a time"), this.bitsAvailable -= t, this.bitsAvailable > 0) this.word <<= t;
		else if (this.bytesAvailable > 0) this.loadWord();
		else throw Error("no bits available");
		return t = e - t, t > 0 && this.bitsAvailable ? n << t | this.readBits(t) : n;
	}
	skipLZ() {
		let e = 0;
		for (; e < this.bitsAvailable; ++e) if (this.word & 0x80000000 >>> e) return this.word <<= e, this.bitsAvailable -= e, e;
		return this.loadWord(), e + this.skipLZ();
	}
	skipUEG() {
		this.skipBits(1 + this.skipLZ());
	}
	skipEG() {
		this.skipBits(1 + this.skipLZ());
	}
	readUEG() {
		let e = this.skipLZ();
		return this.readBits(e + 1) - 1;
	}
	readEG() {
		let e = this.readUEG();
		return 1 & e ? 1 + e >>> 1 : -1 * (e >>> 1);
	}
	readBoolean() {
		return this.readBits(1) === 1;
	}
	readUByte() {
		return this.readBits(8);
	}
}, cc = class extends oc {
	parsePES(e, t, n, r, i) {
		let a = i.iframe, o = this.parseNALu(e, n.data, r), s = this.VideoSample, c, l = !1;
		n.data = null, s && o.length && !e.audFound && (this.pushAccessUnit(s, e), s = this.VideoSample = this.createVideoSample(!1, n.pts, n.dts)), o.forEach((r) => {
			var i, o;
			switch (r.type) {
				case 1: {
					if (a) break;
					let t = !1;
					c = !0;
					let i = r.data;
					if (l && i.length > 4) {
						let e = this.readSliceType(i);
						(e === 2 || e === 4 || e === 7 || e === 9) && (t = !0);
					}
					if (t) {
						var u;
						(u = s) != null && u.frame && !s.key && (this.pushAccessUnit(s, e), s = this.VideoSample = null);
					}
					s ||= this.VideoSample = this.createVideoSample(!0, n.pts, n.dts), s.frame = !0, s.key = t;
					break;
				}
				case 5:
					c = !0, (i = s) != null && i.frame && !s.key && (this.pushAccessUnit(s, e), s = this.VideoSample = null), s ||= this.VideoSample = this.createVideoSample(!0, n.pts, n.dts), s.key = !0, s.frame = !0;
					break;
				case 6:
					if (a) break;
					c = !0, Rr(r.data, 1, n.pts, t.samples);
					break;
				case 7: {
					c = !0, l = !0;
					let t = r.data, n = this.readSPS(t);
					if (!e.sps || e.width !== n.width || e.height !== n.height || e.pixelRatio?.[0] !== n.pixelRatio[0] || e.pixelRatio?.[1] !== n.pixelRatio[1]) {
						e.width = n.width, e.height = n.height, e.pixelRatio = n.pixelRatio, e.sps = [t];
						let r = t.subarray(1, 4), i = "avc1.";
						for (let e = 0; e < 3; e++) {
							let t = r[e].toString(16);
							t.length < 2 && (t = "0" + t), i += t;
						}
						e.codec = i;
					}
					break;
				}
				case 8:
					c = !0, e.pps = [r.data];
					break;
				case 9:
					c = !0, e.audFound = !0, (o = s) != null && o.frame && (this.pushAccessUnit(s, e), s = null), s ||= this.VideoSample = this.createVideoSample(!1, n.pts, n.dts);
					break;
				case 12:
					c = !0;
					break;
				default: c = !1;
			}
			s && c && s.units.push(r);
		}), r && s && (this.pushAccessUnit(s, e), this.VideoSample = null);
	}
	getNALuType(e, t) {
		return e[t] & 31;
	}
	readSliceType(e) {
		let t = new sc(e);
		return t.readUByte(), t.readUEG(), t.readUEG();
	}
	skipScalingList(e, t) {
		let n = 8, r = 8, i;
		for (let a = 0; a < e; a++) r !== 0 && (i = t.readEG(), r = (n + i + 256) % 256), n = r === 0 ? n : r;
	}
	readSPS(e) {
		let t = new sc(e), n = 0, r = 0, i = 0, a = 0, o, s, c, l = t.readUByte.bind(t), u = t.readBits.bind(t), d = t.readUEG.bind(t), f = t.readBoolean.bind(t), p = t.skipBits.bind(t), m = t.skipEG.bind(t), h = t.skipUEG.bind(t), g = this.skipScalingList.bind(this);
		l();
		let _ = l();
		if (u(5), p(3), l(), h(), _ === 100 || _ === 110 || _ === 122 || _ === 244 || _ === 44 || _ === 83 || _ === 86 || _ === 118 || _ === 128) {
			let e = d();
			if (e === 3 && p(1), h(), h(), p(1), f()) for (s = e === 3 ? 12 : 8, c = 0; c < s; c++) f() && g(c < 6 ? 16 : 64, t);
		}
		h();
		let v = d();
		if (v === 0) d();
		else if (v === 1) for (p(1), m(), m(), o = d(), c = 0; c < o; c++) m();
		h(), p(1);
		let y = d(), b = d(), x = u(1);
		x === 0 && p(1), p(1), f() && (n = d(), r = d(), i = d(), a = d());
		let S = [1, 1];
		if (f() && f()) switch (l()) {
			case 1:
				S = [1, 1];
				break;
			case 2:
				S = [12, 11];
				break;
			case 3:
				S = [10, 11];
				break;
			case 4:
				S = [16, 11];
				break;
			case 5:
				S = [40, 33];
				break;
			case 6:
				S = [24, 11];
				break;
			case 7:
				S = [20, 11];
				break;
			case 8:
				S = [32, 11];
				break;
			case 9:
				S = [80, 33];
				break;
			case 10:
				S = [18, 11];
				break;
			case 11:
				S = [15, 11];
				break;
			case 12:
				S = [64, 33];
				break;
			case 13:
				S = [160, 99];
				break;
			case 14:
				S = [4, 3];
				break;
			case 15:
				S = [3, 2];
				break;
			case 16:
				S = [2, 1];
				break;
			case 255: S = [l() << 8 | l(), l() << 8 | l()];
		}
		return {
			width: Math.ceil((y + 1) * 16 - n * 2 - r * 2),
			height: (2 - x) * (b + 1) * 16 - (x ? 2 : 4) * (i + a),
			pixelRatio: S
		};
	}
}, lc = 188, uc = class e {
	constructor(e, t, n, r) {
		this.logger = void 0, this.observer = void 0, this.config = void 0, this.typeSupported = void 0, this.sampleAes = null, this.pmtParsed = !1, this.audioCodec = void 0, this.videoCodec = void 0, this._pmtId = -1, this._videoTrack = void 0, this._audioTrack = void 0, this._id3Track = void 0, this._txtTrack = void 0, this._klvPid = -1, this.aacOverFlow = null, this.remainderData = null, this.videoParser = void 0, this.videoIntegrityChecker = null, this.observer = e, this.config = t, this.typeSupported = n, this.logger = r, this.videoParser = null;
	}
	static probe(t, n) {
		let r = e.syncOffset(t);
		return r > 0 && n.warn(`MPEG2-TS detected but first sync word found @ offset ${r}`), r !== -1;
	}
	static syncOffset(e) {
		let t = e.length, n = Math.min(940, t - lc) + 1, r = 0;
		for (; r < n;) {
			let i = !1, a = -1, o = 0;
			for (let s = r; s < t; s += lc) if (e[s] === 71 && (t - s === lc || e[s + lc] === 71)) {
				if (o++, a === -1 && (a = s, a !== 0 && (n = Math.min(a + 18612, e.length - lc) + 1)), i ||= dc(e, s) === 0, i && o > 1 && (a === 0 && o > 2 || s + lc > n)) return a;
			} else if (o) return -1;
			else break;
			r++;
		}
		return -1;
	}
	static createTrack(e, t) {
		return {
			container: e === "video" || e === "audio" ? "video/mp2t" : void 0,
			type: e,
			id: sr[e],
			pid: -1,
			inputTimeScale: 9e4,
			sequenceNumber: 0,
			samples: [],
			dropped: 0,
			duration: e === "audio" ? t : void 0
		};
	}
	resetInitSegment(t, n, r, i, a, o) {
		this.pmtParsed = !1, this._pmtId = -1, this._videoTrack = e.createTrack("video"), this._videoTrack.duration = i, this.videoIntegrityChecker = this.config.handleMpegTsVideoIntegrityErrors === "skip" ? new _c(this.logger) : null, this._audioTrack = e.createTrack("audio", i), this._id3Track = e.createTrack("id3"), this._txtTrack = e.createTrack("text"), this._audioTrack.segmentCodec = "aac", this.videoParser = null, this.aacOverFlow = null, this.remainderData = null, this.audioCodec = n, this.videoCodec = r, t && this.demux(t, 0, o, a?.method === "SAMPLE-AES");
	}
	resetTimeStamp() {}
	resetContiguity() {
		let { _audioTrack: e, _videoTrack: t, _id3Track: n } = this;
		e && (e.pesData = null), t && (t.pesData = null), n && (n.pesData = null), this.videoParser = null, this.aacOverFlow = null, this.remainderData = null;
	}
	demux(t, n, r, i = !1, a = !1) {
		i || (this.sampleAes = null);
		let o, s = this._videoTrack, c = this.videoIntegrityChecker, l = this._audioTrack, u = this._id3Track, d = this._txtTrack, f = r.iframe, p = s.pid, m = s.pesData, h = l.pid, g = u.pid, _ = this._klvPid, v = l.pesData, y = u.pesData, b = null, x = null, S = this.pmtParsed, C = this._pmtId, w = t.length;
		if (this.remainderData &&= (t = Pr(this.remainderData, t), w = t.length, null), w < lc && !a) return this.remainderData = t, {
			audioTrack: l,
			videoTrack: s,
			id3Track: u,
			textTrack: d
		};
		let T = Math.max(0, e.syncOffset(t));
		w -= (w - T) % lc, w < t.byteLength && !a && (this.remainderData = new Uint8Array(t.buffer, w, t.buffer.byteLength - w));
		let E = 0;
		for (let e = T; e < w; e += lc) if (t[e] === 71) {
			let n = !!(t[e + 1] & 64), a = dc(t, e), w = (t[e + 3] & 48) >> 4, E;
			if (w > 1) {
				if (E = e + 5 + t[e + 4], E === e + lc) continue;
			} else E = e + 4;
			switch (a) {
				case p:
					n && (m && !(c != null && c.isCorrupted) && (o = gc(m, this.logger)) && (this.readyVideoParser(s.segmentCodec), this.videoParser !== null && this.videoParser.parsePES(s, d, o, !1, r)), m = {
						data: [],
						size: 0
					}, c?.reset(p)), c?.handlePacket(t.subarray(e)), m && (m.data.push(t.subarray(E, e + lc)), m.size += e + lc - E);
					break;
				case h:
					if (f) break;
					if (n) {
						if (v && (o = gc(v, this.logger))) switch (l.segmentCodec) {
							case "aac":
								this.parseAACPES(l, o, r);
								break;
							case "mp3": this.parseMPEGPES(l, o);
						}
						v = {
							data: [],
							size: 0
						};
					}
					v && (v.data.push(t.subarray(E, e + lc)), v.size += e + lc - E);
					break;
				case g:
					if (f) break;
					n && (y && (o = gc(y, this.logger)) && this.parseID3PES(u, o), y = {
						data: [],
						size: 0
					}), y && (y.data.push(t.subarray(E, e + lc)), y.size += e + lc - E);
					break;
				case _:
					if (f) break;
					n && (b && (o = gc(b, this.logger)) && this.parseKlvPES(u, o), b = {
						data: [],
						size: 0
					}), b && (b.data.push(t.subarray(E, e + lc)), b.size += e + lc - E);
					break;
				case 0:
					n && (E += t[E] + 1), C = this._pmtId = fc(t, E);
					break;
				case C: {
					n && (E += t[E] + 1);
					let a = pc(t, E, this.typeSupported, i, this.observer, this.logger, this.config, r);
					p = a.videoPid, p > 0 && (s.pid = p, s.segmentCodec = a.segmentVideoCodec), h = a.audioPid, h > 0 && (l.pid = h, l.segmentCodec = a.segmentAudioCodec), g = a.id3Pid, g > 0 && (u.pid = g), _ = a.klvPid, _ > 0 && (this._klvPid = _), x !== null && !S && (this.logger.warn(`MPEG-TS PMT found at ${e} after unknown PID '${x}'. Backtracking to sync byte @${T} to parse all TS packets.`), x = null, e = T - 188), S = this.pmtParsed = !0;
					break;
				}
				case 17:
				case 8191: break;
				default: x = a;
			}
		} else E++;
		E > 0 && mc(this.observer, /* @__PURE__ */ Error(`Found ${E} TS packet/s that do not start with 0x47`), r, void 0, this.logger), s.pesData = m, l.pesData = v, u.pesData = y;
		let D = {
			audioTrack: l,
			videoTrack: s,
			id3Track: u,
			textTrack: d
		};
		return a && this.extractRemainingSamples(D, r), D;
	}
	flush(e, t) {
		let { remainderData: n } = this;
		this.remainderData = null;
		let r;
		return r = n ? this.demux(n, 0, t, !1, !0) : {
			videoTrack: this._videoTrack,
			audioTrack: this._audioTrack,
			id3Track: this._id3Track,
			textTrack: this._txtTrack
		}, this.extractRemainingSamples(r, t), this.sampleAes ? this.decrypt(r, this.sampleAes) : r;
	}
	extractRemainingSamples(e, t) {
		let { audioTrack: n, videoTrack: r, id3Track: i, textTrack: a } = e, o = r.pesData, s = n.pesData, c = i.pesData, l = this.videoIntegrityChecker, u;
		if (o && !(l != null && l.isCorrupted) && (u = gc(o, this.logger)) ? (this.readyVideoParser(r.segmentCodec), this.videoParser !== null && (this.videoParser.parsePES(r, a, u, !0, t), r.pesData = null)) : r.pesData = o, s && (u = gc(s, this.logger))) {
			switch (n.segmentCodec) {
				case "aac":
					this.parseAACPES(n, u, t);
					break;
				case "mp3": this.parseMPEGPES(n, u);
			}
			n.pesData = null;
		} else s != null && s.size && this.logger.log("last AAC PES packet truncated,might overlap between fragments"), n.pesData = s;
		c && (u = gc(c, this.logger)) ? (this.parseID3PES(i, u), i.pesData = null) : i.pesData = c;
	}
	demuxSampleAes(e, t, n, r) {
		let i = this.demux(e, n, r, !0, !this.config.progressive), a = this.sampleAes = new Ys(this.observer, this.config, t);
		return this.decrypt(i, a);
	}
	readyVideoParser(e) {
		this.videoParser === null && e === "avc" && (this.videoParser = new cc());
	}
	decrypt(e, t) {
		return new Promise((n) => {
			let { audioTrack: r, videoTrack: i } = e;
			r.samples && r.segmentCodec === "aac" ? t.decryptAacSamples(r.samples, 0, () => {
				i.samples ? t.decryptAvcSamples(i.samples, 0, 0, () => {
					n(e);
				}) : n(e);
			}) : i.samples && t.decryptAvcSamples(i.samples, 0, 0, () => {
				n(e);
			});
		});
	}
	destroy() {
		this.observer && this.observer.removeAllListeners(), this.config = this.logger = this.observer = null, this.aacOverFlow = this.videoParser = this.remainderData = this.sampleAes = null, this._videoTrack = this._audioTrack = this._id3Track = this._txtTrack = void 0, this.videoIntegrityChecker = null;
	}
	parseAACPES(e, t, n) {
		let r = 0, i = this.aacOverFlow, a = t.data;
		if (i) {
			this.aacOverFlow = null;
			let t = i.missing, n = i.sample.unit.byteLength;
			if (t === -1) a = Pr(i.sample.unit, a);
			else {
				let o = n - t;
				i.sample.unit.set(a.subarray(0, t), o), e.samples.push(i.sample), r = i.missing;
			}
		}
		let o, s;
		for (o = r, s = a.length; o < s - 1 && !ks(a, o); o++);
		if (o !== r) {
			let e, t = o < s - 1;
			if (e = t ? `AAC PES did not start with ADTS header,offset:${o}` : "No ADTS header found in AAC PES", mc(this.observer, Error(e), n, t, this.logger), !t) return;
		}
		Ms(e, this.observer, a, o, this.audioCodec);
		let c;
		if (t.pts !== void 0) c = t.pts;
		else if (i) {
			let t = Ns(e.samplerate);
			c = i.sample.pts + t;
		} else {
			this.logger.warn("[tsdemuxer]: AAC PES unknown PTS");
			return;
		}
		let l = 0, u;
		for (; o < s;) {
			if (u = Fs(e, a, o, c, l), o += u.length, u.missing) {
				this.aacOverFlow = u;
				break;
			}
			for (l++; o < s - 1 && !ks(a, o); o++);
		}
	}
	parseMPEGPES(e, t) {
		let n = t.data, r = n.length, i = 0, a = 0, o = t.pts;
		if (o === void 0) this.logger.warn("[tsdemuxer]: MPEG PES unknown PTS");
		else for (; a < r;) if (Ks(n, a)) {
			let t = Us(e, n, a, o, i);
			if (t) a += t.length, i++;
			else break;
		} else a++;
	}
	parseAC3PES(e, t) {}
	parseID3PES(e, t) {
		if (t.pts === void 0) {
			this.logger.warn("[tsdemuxer]: ID3 PES unknown PTS");
			return;
		}
		let n = qt({}, t, {
			type: this._videoTrack ? ss.emsg : ss.audioId3,
			duration: 1e400
		});
		e.samples.push(n);
	}
	parseKlvPES(e, t) {
		let n = t.pts ?? t.dts;
		if (n === void 0) {
			this.logger.warn("[tsdemuxer]: KLV PES unknown PTS and DTS");
			return;
		}
		let r = t.data;
		if (r.length < 16) {
			this.logger.warn("[tsdemuxer]: KLV PES payload too short");
			return;
		}
		let i = 0;
		for (; i < r.length && !(i + 16 > r.length);) {
			let a = i;
			if (i += 16, i >= r.length) break;
			let o = r[i];
			i += 1;
			let s = 0;
			if (o & 128) {
				let e = o & 127;
				if (e === 0 || e > 4 || i + e > r.length) {
					this.logger.warn("[tsdemuxer]: Invalid KLV length encoding");
					break;
				}
				for (let t = 0; t < e; t++) s = s << 8 | r[i + t];
				i += e;
			} else s = o;
			if (i + s > r.length) {
				this.logger.warn("[tsdemuxer]: KLV value extends beyond PES payload");
				break;
			}
			let c = i + s, l = r.subarray(a, c), u = {
				data: l,
				len: l.byteLength,
				pts: n,
				dts: t.dts ?? n,
				type: ss.misbklv,
				duration: 1e400
			};
			e.samples.push(u), i = c;
		}
	}
};
function dc(e, t) {
	return ((e[t + 1] & 31) << 8) + e[t + 2];
}
function fc(e, t) {
	return (e[t + 10] & 31) << 8 | e[t + 11];
}
function pc(e, t, n, r, i, a, o, s) {
	let c = {
		audioPid: -1,
		videoPid: -1,
		id3Pid: -1,
		klvPid: -1,
		segmentVideoCodec: "avc",
		segmentAudioCodec: "aac"
	}, l = (e[t + 1] & 15) << 8 | e[t + 2], u = t + 3 + l - 4, d = (e[t + 10] & 15) << 8 | e[t + 11];
	for (t += 12 + d; t < u;) {
		let l = dc(e, t), u = (e[t + 3] & 15) << 8 | e[t + 4];
		switch (e[t]) {
			case 207: if (!r) {
				hc("ADTS AAC", a);
				break;
			}
			case 15:
				c.audioPid === -1 && (c.audioPid = l);
				break;
			case 21:
				c.id3Pid === -1 && (c.id3Pid = l);
				break;
			case 219: if (!r) {
				hc("H.264", a);
				break;
			}
			case 27:
				c.videoPid === -1 && (c.videoPid = l);
				break;
			case 3:
			case 4:
				!n.mpeg && !n.mp3 ? a.log("MPEG audio found, not supported in this browser") : c.audioPid === -1 && (c.audioPid = l, c.segmentAudioCodec = "mp3");
				break;
			case 193: if (!r) {
				hc("AC-3", a);
				break;
			}
			case 129:
				a.warn("AC-3 in M2TS support not included in build");
				break;
			case 6:
				if (u > 0) {
					let n = t + 5, r = u;
					for (; r > 2;) {
						switch (e[n]) {
							case 106:
								c.audioPid === -1 && a.warn("AC-3 in M2TS support not included in build");
								break;
							case 5: c.klvPid === -1 && o.enableEmsgKLVMetadata && (c.klvPid = l, a.log(`KLV metadata PID found: ${l}`));
						}
						let t = e[n + 1] + 2;
						n += t, r -= t;
					}
				}
				break;
			case 194:
			case 135: return mc(i, /* @__PURE__ */ Error("Unsupported EC-3 in M2TS found"), s, void 0, a), c;
			case 36: return mc(i, /* @__PURE__ */ Error("Unsupported HEVC in M2TS found"), s, void 0, a), c;
		}
		t += u + 5;
	}
	return c;
}
function mc(e, t, n, r, i) {
	i.warn(`parsing error: ${t.message}`), e.emit(U.ERROR, U.ERROR, {
		type: V.MEDIA_ERROR,
		details: H.FRAG_PARSING_ERROR,
		fatal: !1,
		levelRetry: r,
		chunkMeta: n,
		error: t,
		reason: t.message
	});
}
function hc(e, t) {
	t.log(`${e} with AES-128-CBC encryption found in unencrypted stream`);
}
function gc(e, t) {
	let n = 0, r, i, a, o, s, c = e.data;
	if (!e || e.size === 0) return null;
	for (; c[0].length < 19 && c.length > 1;) c[0] = Pr(c[0], c[1]), c.splice(1, 1);
	if (r = c[0], (r[0] << 16) + (r[1] << 8) + r[2] === 1) {
		if (i = (r[4] << 8) + r[5], i && i > e.size - 6) return null;
		let l = r[7];
		l & 192 && (o = (r[9] & 14) * 536870912 + (r[10] & 255) * 4194304 + (r[11] & 254) * 16384 + (r[12] & 255) * 128 + (r[13] & 254) / 2, l & 64 ? (s = (r[14] & 14) * 536870912 + (r[15] & 255) * 4194304 + (r[16] & 254) * 16384 + (r[17] & 255) * 128 + (r[18] & 254) / 2, o - s > 54e5 && (t.warn(`${Math.round((o - s) / 9e4)}s delta between PTS and DTS, align them`), o = s)) : s = o), a = r[8];
		let u = a + 9;
		if (e.size <= u) return null;
		e.size -= u;
		let d = new Uint8Array(e.size);
		for (let e = 0, t = c.length; e < t; e++) {
			r = c[e];
			let t = r.byteLength;
			if (u) {
				if (u > t) {
					u -= t;
					continue;
				}
				r = r.subarray(u), t -= u, u = 0;
			}
			d.set(r, n), n += t;
		}
		return i && (i -= a + 3), {
			data: d,
			pts: o,
			dts: s,
			len: i
		};
	}
	return null;
}
var _c = class {
	constructor(e) {
		this.logger = void 0, this.pid = 0, this.lastContinuityCounter = -1, this.integrityState = "ok", this.logger = e;
	}
	get isCorrupted() {
		return this.integrityState !== "ok";
	}
	reset(e) {
		this.pid = e, this.lastContinuityCounter = -1, this.integrityState = "ok";
	}
	handlePacket(e) {
		if (e.byteLength < 4) return;
		let t = dc(e, 0);
		if (t !== this.pid) {
			this.logger.debug(`Packet PID mismatch, expected ${this.pid} got ${t}`);
			return;
		}
		let n = (e[3] & 48) >> 4;
		if (n === 0) return;
		let r = e[3] & 15, i = this.lastContinuityCounter;
		this.lastContinuityCounter = r;
		let a = !!(n & 1);
		if (n & 2 && e[4] != 0 && e[5] & 128 || i < 0) return;
		let o = a ? i + 1 & 15 : i;
		r === o ? e[1] & 128 && (this.logger.warn(`MPEG-TS Packet had TEI flag set for PID='${t}'`), this.integrityState = "tei-bit") : (this.logger.warn(`MPEG-TS Continuity Counter check failed for PID='${t}', CC=${r}, Expected-CC=${o} Last-CC=${i}`), this.integrityState = "cc-failed");
	}
}, vc = class {
	static getSilentFrame(e, t) {
		if (e === "mp4a.40.2") {
			if (t === 1) return new Uint8Array([
				0,
				200,
				0,
				128,
				35,
				128
			]);
			if (t === 2) return new Uint8Array([
				33,
				0,
				73,
				144,
				2,
				25,
				0,
				35,
				128
			]);
			if (t === 3) return new Uint8Array([
				0,
				200,
				0,
				128,
				32,
				132,
				1,
				38,
				64,
				8,
				100,
				0,
				142
			]);
			if (t === 4) return new Uint8Array([
				0,
				200,
				0,
				128,
				32,
				132,
				1,
				38,
				64,
				8,
				100,
				0,
				128,
				44,
				128,
				8,
				2,
				56
			]);
			if (t === 5) return new Uint8Array([
				0,
				200,
				0,
				128,
				32,
				132,
				1,
				38,
				64,
				8,
				100,
				0,
				130,
				48,
				4,
				153,
				0,
				33,
				144,
				2,
				56
			]);
			if (t === 6) return new Uint8Array([
				0,
				200,
				0,
				128,
				32,
				132,
				1,
				38,
				64,
				8,
				100,
				0,
				130,
				48,
				4,
				153,
				0,
				33,
				144,
				2,
				0,
				178,
				0,
				32,
				8,
				224
			]);
		} else {
			if (t === 1) return new Uint8Array([
				1,
				64,
				34,
				128,
				163,
				78,
				230,
				128,
				186,
				8,
				0,
				0,
				0,
				28,
				6,
				241,
				193,
				10,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				94
			]);
			if (t === 2 || t === 3) return new Uint8Array([
				1,
				64,
				34,
				128,
				163,
				94,
				230,
				128,
				186,
				8,
				0,
				0,
				0,
				0,
				149,
				0,
				6,
				241,
				161,
				10,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				90,
				94
			]);
		}
	}
}, yc, bc = {
	video: new Uint8Array([
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		118,
		105,
		100,
		101,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		86,
		105,
		100,
		101,
		111,
		72,
		97,
		110,
		100,
		108,
		101,
		114,
		0
	]),
	audio: new Uint8Array([
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		115,
		111,
		117,
		110,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		83,
		111,
		117,
		110,
		100,
		72,
		97,
		110,
		100,
		108,
		101,
		114,
		0
	])
}, xc = new Uint8Array([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0
]), Sc = new Uint8Array([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0
]), Cc = new Uint8Array([
	0,
	0,
	0,
	1,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0
]), wc = new Uint8Array([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0
]), Tc = new Uint8Array([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1
]), Ec = new Uint8Array([
	105,
	115,
	111,
	109
]), Dc = new Uint8Array([
	97,
	118,
	99,
	49
]), Oc = new Uint8Array([
	0,
	0,
	0,
	1
]), kc = class e {
	static box(e, ...t) {
		let n = 8, r = t.length, i = r;
		for (; r--;) n += t[r].byteLength;
		let a = new Uint8Array(n);
		for (fr(a, 0, n), fr(a, 4, e), r = 0, n = 8; r < i; r++) a.set(t[r], n), n += t[r].byteLength;
		return a;
	}
	static hdlr(t) {
		return e.box(J.hdlr, bc[t]);
	}
	static mdat(t) {
		return e.box(J.mdat, t);
	}
	static mdhd(t, n) {
		n *= t;
		let r = Math.floor(n / (or + 1)), i = Math.floor(n % (or + 1));
		return e.box(J.mdhd, new Uint8Array([
			1,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			2,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			3,
			t >> 24 & 255,
			t >> 16 & 255,
			t >> 8 & 255,
			t & 255,
			r >> 24,
			r >> 16 & 255,
			r >> 8 & 255,
			r & 255,
			i >> 24,
			i >> 16 & 255,
			i >> 8 & 255,
			i & 255,
			85,
			196,
			0,
			0
		]));
	}
	static mdia(t) {
		return e.box(J.mdia, e.mdhd(t.timescale || 0, t.duration || 0), e.hdlr(t.type), e.minf(t));
	}
	static mfhd(t) {
		return e.box(J.mfhd, new Uint8Array([
			0,
			0,
			0,
			0,
			t >> 24,
			t >> 16 & 255,
			t >> 8 & 255,
			t & 255
		]));
	}
	static minf(t) {
		return t.type === "audio" ? e.box(J.minf, e.box(J.smhd, wc), e.DINF, e.stbl(t)) : e.box(J.minf, e.box(J.vmhd, Cc), e.DINF, e.stbl(t));
	}
	static moof(t, n, r) {
		return e.box(J.moof, e.mfhd(t), e.traf(r, n));
	}
	static moov(t) {
		let n = t.length, r = [];
		for (; n--;) r[n] = e.trak(t[n]);
		return e.box.apply(null, [J.moov, e.mvhd(t[0].timescale || 0, t[0].duration || 0)].concat(r).concat(e.mvex(t)));
	}
	static mvex(t) {
		let n = t.length, r = [];
		for (; n--;) r[n] = e.trex(t[n]);
		return e.box.apply(null, [J.mvex, ...r]);
	}
	static mvhd(t, n) {
		n *= t;
		let r = Math.floor(n / (or + 1)), i = Math.floor(n % (or + 1)), a = new Uint8Array([
			1,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			2,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			3,
			t >> 24 & 255,
			t >> 16 & 255,
			t >> 8 & 255,
			t & 255,
			r >> 24,
			r >> 16 & 255,
			r >> 8 & 255,
			r & 255,
			i >> 24,
			i >> 16 & 255,
			i >> 8 & 255,
			i & 255,
			0,
			1,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			64,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			255,
			255,
			255,
			255
		]);
		return e.box(J.mvhd, a);
	}
	static sdtp(t) {
		let n = t.samples || [], r = new Uint8Array(4 + n.length), i, a;
		for (i = 0; i < n.length; i++) a = n[i].flags, r[i + 4] = a.dependsOn << 4 | a.isDependedOn << 2 | a.hasRedundancy;
		return e.box(J.sdtp, r);
	}
	static stbl(t) {
		return e.box(J.stbl, e.stsd(t), e.box(J.stts, xc), e.box(J.stsc, xc), e.box(J.stsz, Sc), e.box(J.stco, xc));
	}
	static avc1(t) {
		let n = [], r = [], i, a, o;
		for (i = 0; i < t.sps.length; i++) a = t.sps[i], o = a.byteLength, n.push(o >>> 8 & 255), n.push(o & 255), n = n.concat(Array.prototype.slice.call(a));
		for (i = 0; i < t.pps.length; i++) a = t.pps[i], o = a.byteLength, r.push(o >>> 8 & 255), r.push(o & 255), r = r.concat(Array.prototype.slice.call(a));
		let s = e.box(J.avcC, new Uint8Array([
			1,
			n[3],
			n[4],
			n[5],
			255,
			224 | t.sps.length
		].concat(n).concat([t.pps.length]).concat(r))), c = t.width, l = t.height, u = t.pixelRatio[0], d = t.pixelRatio[1];
		return e.box(J.avc1, new Uint8Array([
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			c >> 8 & 255,
			c & 255,
			l >> 8 & 255,
			l & 255,
			0,
			72,
			0,
			0,
			0,
			72,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			1,
			18,
			100,
			97,
			105,
			108,
			121,
			109,
			111,
			116,
			105,
			111,
			110,
			47,
			104,
			108,
			115,
			46,
			106,
			115,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			24,
			17,
			17
		]), s, e.box(J.btrt, new Uint8Array([
			0,
			28,
			156,
			128,
			0,
			45,
			198,
			192,
			0,
			45,
			198,
			192
		])), e.box(J.pasp, new Uint8Array([
			u >> 24,
			u >> 16 & 255,
			u >> 8 & 255,
			u & 255,
			d >> 24,
			d >> 16 & 255,
			d >> 8 & 255,
			d & 255
		])));
	}
	static esds(e) {
		let t = e.config, n = t.length;
		return new Uint8Array([
			0,
			0,
			0,
			0,
			3,
			23 + n,
			0,
			1,
			0,
			4,
			15 + n,
			64,
			21,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			5,
			n,
			...t,
			6,
			1,
			2
		]);
	}
	static audioStsd(e) {
		let t = e.samplerate || 0;
		return new Uint8Array([
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			e.channelCount || 0,
			0,
			16,
			0,
			0,
			0,
			0,
			t >> 8 & 255,
			t & 255,
			0,
			0
		]);
	}
	static mp4a(t) {
		return e.box(J.mp4a, e.audioStsd(t), e.box(J.esds, e.esds(t)));
	}
	static mp3(t) {
		return e.box(J[".mp3"], e.audioStsd(t));
	}
	static ac3(t) {
		return e.box(J["ac-3"], e.audioStsd(t), e.box(J.dac3, t.config));
	}
	static stsd(t) {
		let { segmentCodec: n } = t;
		if (t.type === "audio") {
			if (n === "aac") return e.box(J.stsd, Tc, e.mp4a(t));
			if (n === "mp3" && t.codec === "mp3") return e.box(J.stsd, Tc, e.mp3(t));
		} else if (t.pps && t.sps) {
			if (n === "avc") return e.box(J.stsd, Tc, e.avc1(t));
		} else throw Error("video track missing pps or sps");
		throw Error(`unsupported ${t.type} segment codec (${n}/${t.codec})`);
	}
	static tkhd(t) {
		let n = t.id, r = (t.duration || 0) * (t.timescale || 0), i = t.width || 0, a = t.height || 0, o = Math.floor(r / (or + 1)), s = Math.floor(r % (or + 1));
		return e.box(J.tkhd, new Uint8Array([
			1,
			0,
			0,
			7,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			2,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			3,
			n >> 24 & 255,
			n >> 16 & 255,
			n >> 8 & 255,
			n & 255,
			0,
			0,
			0,
			0,
			o >> 24,
			o >> 16 & 255,
			o >> 8 & 255,
			o & 255,
			s >> 24,
			s >> 16 & 255,
			s >> 8 & 255,
			s & 255,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			64,
			0,
			0,
			0,
			i >> 8 & 255,
			i & 255,
			0,
			0,
			a >> 8 & 255,
			a & 255,
			0,
			0
		]));
	}
	static traf(t, n) {
		let r = e.sdtp(t), i = t.id, a = Math.floor(n / (or + 1)), o = Math.floor(n % (or + 1));
		return e.box(J.traf, e.box(J.tfhd, new Uint8Array([
			0,
			0,
			0,
			0,
			i >> 24,
			i >> 16 & 255,
			i >> 8 & 255,
			i & 255
		])), e.box(J.tfdt, new Uint8Array([
			1,
			0,
			0,
			0,
			a >> 24,
			a >> 16 & 255,
			a >> 8 & 255,
			a & 255,
			o >> 24,
			o >> 16 & 255,
			o >> 8 & 255,
			o & 255
		])), e.trun(t, r.length + 16 + 20 + 8 + 16 + 8 + 8), r);
	}
	static trak(t) {
		return t.duration = t.duration || 0xffffffff, e.box(J.trak, e.tkhd(t), e.mdia(t));
	}
	static trex(t) {
		let n = t.id;
		return e.box(J.trex, new Uint8Array([
			0,
			0,
			0,
			0,
			n >> 24,
			n >> 16 & 255,
			n >> 8 & 255,
			n & 255,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			1,
			0,
			1
		]));
	}
	static trun(t, n) {
		let r = t.samples || [], i = r.length, a = 12 + 16 * i, o = new Uint8Array(a), s, c, l, u, d, f;
		for (n += 8 + a, o.set([
			+(t.type === "video"),
			0,
			15,
			1,
			i >>> 24 & 255,
			i >>> 16 & 255,
			i >>> 8 & 255,
			i & 255,
			n >>> 24 & 255,
			n >>> 16 & 255,
			n >>> 8 & 255,
			n & 255
		], 0), s = 0; s < i; s++) c = r[s], l = c.duration, u = c.size, d = c.flags, f = c.cts, o.set([
			l >>> 24 & 255,
			l >>> 16 & 255,
			l >>> 8 & 255,
			l & 255,
			u >>> 24 & 255,
			u >>> 16 & 255,
			u >>> 8 & 255,
			u & 255,
			d.isLeading << 2 | d.dependsOn,
			d.isDependedOn << 6 | d.hasRedundancy << 4 | d.paddingValue << 1 | d.isNonSync,
			d.degradPrio & 61440,
			d.degradPrio & 15,
			f >>> 24 & 255,
			f >>> 16 & 255,
			f >>> 8 & 255,
			f & 255
		], 12 + 16 * s);
		return e.box(J.trun, o);
	}
	static initSegment(t) {
		let n = e.moov(t);
		return Pr(e.FTYP, n);
	}
	static hvc1(e) {
		return /* @__PURE__ */ new Uint8Array();
	}
};
yc = kc, kc.FTYP = yc.box(J.ftyp, Ec, Oc, Ec, Dc), kc.DINF = yc.box(J.dinf, yc.box(J.dref, new Uint8Array([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	0,
	0,
	0,
	12,
	117,
	114,
	108,
	32,
	0,
	0,
	0,
	1
])));
var Ac = 9e4;
function jc(e, t, n = 1, r = !1) {
	let i = e * t * n;
	return r ? Math.round(i) : i;
}
function Mc(e, t = !1) {
	return jc(e, 1e3, 1 / Ac, t);
}
function Nc(e) {
	let t = [];
	for (let n in e) t[n] = e[n];
	return t;
}
function Pc(e) {
	let { baseTime: t, timescale: n, trackId: r } = e;
	return `${t / n} (${t}/${n}) trackId: ${r}`;
}
var Fc = 1e4, Ic = 1024, Lc = 1152, Rc = 1536, zc = 8589934592;
function Bc(e, t, n, r) {
	return {
		duration: t,
		size: n,
		cts: r,
		flags: {
			isLeading: 0,
			isDependedOn: 0,
			hasRedundancy: 0,
			degradPrio: 0,
			dependsOn: e ? 2 : 1,
			isNonSync: +!e,
			paddingValue: 0
		}
	};
}
var Vc = class extends dn {
	constructor(e, t, n, r) {
		super("mp4-remuxer", r), this.observer = void 0, this.config = void 0, this.typeSupported = void 0, this.ISGenerated = !1, this._initPTS = null, this._initDTS = null, this.nextVideoTs = null, this.nextAudioTs = null, this.videoSampleDuration = null, this.isAudioContiguous = !1, this.isVideoContiguous = !1, this.videoTrackConfig = void 0, this.observer = e, this.config = t, this.typeSupported = n, this.ISGenerated = !1;
	}
	destroy() {
		this.config = this.videoTrackConfig = this._initPTS = this._initDTS = null;
	}
	resetTimeStamp(e) {
		let t = this._initPTS;
		t && e && e.trackId === t.trackId && e.baseTime === t.baseTime && e.timescale === t.timescale || this.log(`Reset initPTS: ${t && Pc(t)} > ${e && Pc(e)}`), this._initPTS = this._initDTS = e;
	}
	resetNextTimestamp() {
		this.log("reset next timestamp"), this.isVideoContiguous = !1, this.isAudioContiguous = !1;
	}
	resetInitSegment() {
		this.log("ISGenerated flag reset"), this.ISGenerated = !1, this.videoTrackConfig = void 0;
	}
	getVideoStartPts(e) {
		let t = !1, n = e[0].pts, r = e.reduce((e, r) => {
			let i = r.pts, a = i - e;
			return a < -4294967296 && (t = !0, i = Hc(i, n), a = i - e), a > 0 ? e : i;
		}, n);
		return t && this.debug("PTS rollover detected"), r;
	}
	remux(e, t, n, r, i, a, o, s, c) {
		let l, u, d, f, p, m, h = i, g = i, _ = !c.iframe && e.pid > -1, v = t.pid > -1, y = t.samples.length, b = e.samples.length > 0, x = o && y > 0 || y > 1;
		if ((!_ || b) && (!v || x) || this.ISGenerated || o) {
			if (this.ISGenerated) {
				let e = this.videoTrackConfig;
				(e && (t.width !== e.width || t.height !== e.height || t.pixelRatio?.[0] !== e.pixelRatio?.[0] || t.pixelRatio?.[1] !== e.pixelRatio?.[1]) || !e && x || this.nextAudioTs === null && b) && this.resetInitSegment();
			}
			this.ISGenerated || (d = this.generateIS(e, t, i, a));
			let n = this.isVideoContiguous, r = -1, o;
			if (x && (r = Uc(t.samples), !n && this.config.forceKeyFrameOnDiscontinuity)) {
				if (m = !0, r > 0) {
					this.warn(`Dropped ${r} out of ${y} video samples due to a missing keyframe`);
					let e = this.getVideoStartPts(t.samples);
					t.samples = t.samples.slice(r), t.dropped += r, g += (t.samples[0].pts - e) / t.inputTimeScale, o = g;
				} else r === -1 && (this.warn(`No keyframe found out of ${y} video samples`), m = !1);
			}
			if (this.ISGenerated) {
				if (b && x && i) {
					let n = this.getVideoStartPts(t.samples), r = (Hc(e.samples[0].pts, n) - n) / t.inputTimeScale;
					h += Math.max(0, r), g += Math.max(0, -r);
				}
				if (b) {
					if (e.samplerate || (this.warn("regenerate InitSegment as audio detected"), d = this.generateIS(e, t, i, a)), u = this.remuxAudio(e, h, this.isAudioContiguous, a, v || x || s === G.AUDIO ? g : void 0, c), x) {
						let r = u ? u.endPTS - u.startPTS : 0;
						t.inputTimeScale || (this.warn("regenerate InitSegment as video detected"), d = this.generateIS(e, t, i, a)), l = this.remuxVideo(t, g, n, r, c);
					}
				} else x && (l = this.remuxVideo(t, g, n, 0, c));
				l && (l.firstKeyFrame = r, l.independent = r !== -1, l.firstKeyFramePTS = o);
			}
		}
		return this.ISGenerated && this._initPTS && this._initDTS && (n.samples.length && (p = Wc(n, i, this._initPTS, this._initDTS)), r.samples.length && (f = Gc(r, i, this._initPTS))), {
			audio: u,
			video: l,
			initSegment: d,
			independent: m,
			text: f,
			id3: p
		};
	}
	computeInitPts(e, t, n, r) {
		let i = Math.round(n * t), a = Hc(e, i);
		if (a < i) for (this.log(`Adjusting PTS for rollover in timeline near ${(i - a) / t} ${r}`); a < i;) a += zc;
		return a - i;
	}
	generateIS(e, t, n, r) {
		let i = e.samples, a = t.samples, o = this.typeSupported, s = {}, c = this._initPTS, l = !c || r, u = "audio/mp4", d, f, p, m = -1;
		if (l && (d = f = 1e400), e.config && i.length) {
			switch (e.timescale = e.samplerate, e.segmentCodec) {
				case "mp3":
					o.mpeg ? (u = "audio/mpeg", e.codec = "") : o.mp3 && (e.codec = "mp3");
					break;
				case "ac3": e.codec = "ac-3";
			}
			if (s.audio = {
				id: "audio",
				container: u,
				codec: e.codec,
				initSegment: e.segmentCodec === "mp3" && o.mpeg ? /* @__PURE__ */ new Uint8Array() : kc.initSegment([e]),
				metadata: { channelCount: e.channelCount }
			}, l) {
				m = e.id, p = e.inputTimeScale;
				let t = this.computeInitPts(i[0].pts, p, n, "audio");
				(!c || p !== c.timescale || n === 0 && t < c.baseTime) && (d = f = t);
			}
		}
		if (t.sps && t.pps && a.length) {
			if (t.timescale = t.inputTimeScale, s.video = {
				id: "main",
				container: "video/mp4",
				codec: t.codec,
				initSegment: kc.initSegment([t]),
				metadata: {
					width: t.width,
					height: t.height
				}
			}, l) {
				m = t.id, p = t.inputTimeScale;
				let e = this.getVideoStartPts(a), r = Hc(a[0].dts, e), i = this.computeInitPts(r, p, n, "video"), o = this.computeInitPts(e, p, n, "video");
				if (!c || p !== c.timescale || B(d) || n === 0 && o < c.baseTime) {
					f = Math.min(f, i);
					let e = !c && this.isVideoContiguous ? o : i;
					d = Math.min(d, e);
				}
			}
			this.videoTrackConfig = {
				width: t.width,
				height: t.height,
				pixelRatio: t.pixelRatio
			};
		}
		if (Object.keys(s).length) return this.ISGenerated = !0, l && B(d) ? (c && this.warn(`Timestamps at playlist time: ${r ? "" : "~"}${n} ${d / p} != initPTS: ${c.baseTime / c.timescale} (${c.baseTime}/${c.timescale}) trackId: ${c.trackId}`), this.log(`Found initPTS at playlist time: ${n} offset: ${d / p} (${d}/${p}) trackId: ${m}`), this._initPTS = {
			baseTime: d,
			timescale: p,
			trackId: m
		}, this._initDTS = {
			baseTime: f,
			timescale: p,
			trackId: m
		}) : d = p = void 0, {
			tracks: s,
			initPTS: d,
			timescale: p,
			trackId: m
		};
	}
	remuxVideo(e, t, n, r, i) {
		let a = e.inputTimeScale, o = e.samples, s = [], c = o.length, l = this._initPTS, u = l.baseTime * a / l.timescale, d = this.nextVideoTs, f = 8, p = this.videoSampleDuration, m, h, g = 1e400, _ = -1e400, v = !1;
		if (!n || d === null) {
			let e = u + t * a, r = o[0].pts - Hc(o[0].dts, o[0].pts);
			qr() && d !== null && Math.abs(e - r - (d + u)) < 15e3 ? n = !0 : d = e - r - u;
		}
		let y = d + u;
		for (let e = 0; e < c; e++) {
			let t = o[e];
			t.pts = Hc(t.pts, y), t.dts = Hc(t.dts, y), t.dts < o[e > 0 ? e - 1 : e].dts && (v = !0);
		}
		v && o.sort(function(e, t) {
			let n = e.dts - t.dts, r = e.pts - t.pts;
			return n || r;
		}), m = o[0].dts, h = o[o.length - 1].dts;
		let b = h - m, x = b ? Math.round(b / (c - 1)) : p || e.inputTimeScale / 30;
		if (n) {
			let n = m - y, r = n > x, i = n < -1;
			if ((r || i) && (r ? this.warn(`${(e.segmentCodec || "").toUpperCase()}: ${Mc(n, !0)} ms (${n}dts) hole between fragments detected at ${t.toFixed(3)}`) : this.warn(`${(e.segmentCodec || "").toUpperCase()}: ${Mc(-n, !0)} ms (${n}dts) overlapping between fragments detected at ${t.toFixed(3)}`), !i || y >= o[0].pts || qr())) {
				m = y;
				let e = o[0].pts - n;
				if (r) o[0].dts = m, o[0].pts = e;
				else {
					let t = !0;
					for (let r = 0; r < o.length && !(o[r].dts > e && t); r++) {
						let e = o[r].pts;
						if (o[r].dts -= n, o[r].pts -= n, r < o.length - 1) {
							let n = o[r + 1].pts;
							t = n <= o[r].pts == n <= e;
						}
					}
				}
				this.log(`Video: Initial PTS/DTS adjusted: ${Mc(e, !0)}/${Mc(m, !0)}, delta: ${Mc(n, !0)} ms`);
			}
		}
		m = Math.max(0, m);
		let S = 0, C = 0, w = m;
		for (let e = 0; e < c; e++) {
			let t = o[e], n = t.units, r = n.length, i = 0;
			for (let e = 0; e < r; e++) i += n[e].data.length;
			C += i, S += r, t.length = i, t.dts < w ? (t.dts = w, w += x / 4 | 0 || 1) : w = t.dts, g = Math.min(t.pts, g), _ = Math.max(t.pts, _);
		}
		h = o[c - 1].dts;
		let T = C + 4 * S + 8, E;
		try {
			E = new Uint8Array(T);
		} catch (e) {
			this.observer.emit(U.ERROR, U.ERROR, {
				type: V.MUX_ERROR,
				details: H.REMUX_ALLOC_ERROR,
				fatal: !1,
				chunkMeta: i,
				error: e,
				bytes: T,
				reason: `fail allocating video mdat ${T}`
			});
			return;
		}
		fr(E, 0, T), fr(E, 4, J.mdat);
		let D = !1, O = 1e400, k = 1e400, A = -1e400, j = -1e400;
		for (let e = 0; e < c; e++) {
			let t = o[e], l = t.units, d = 0;
			for (let e = 0, t = l.length; e < t; e++) {
				let t = l[e], n = t.data, r = t.data.byteLength;
				fr(E, f, r), f += 4, E.set(n, f), f += r, d += 4 + r;
			}
			let m;
			if (e < c - 1) p = o[e + 1].dts - t.dts, m = o[e + 1].pts - t.pts;
			else {
				let n = this.config, i = e > 0 ? t.dts - o[e - 1].dts : x;
				if (m = e > 0 ? t.pts - o[e - 1].pts : x, n.stretchShortVideoTrack && this.nextAudioTs !== null) {
					let e = Math.floor(n.maxBufferHole * a), o = (r ? g + r * a : this.nextAudioTs + u) - t.pts;
					o > e ? (p = o - i, p < 0 ? p = i : D = !0, this.log(`It is approximately ${o / 90} ms to the next segment; using duration ${p / 90} ms for the last video frame.`)) : p = i;
				} else p = i;
			}
			let h = Math.round(t.pts - t.dts);
			if (O = Math.min(O, p), A = Math.max(A, p), k = Math.min(k, m), j = Math.max(j, m), !n && e === 0 && h > p) {
				let e = Math.round(h / x) * x;
				e - h === 1 && (this.log(`pad first CTS ${h} -> ${e} of sn: ${i.sn}`), h = e);
			}
			s.push(Bc(t.key, p, d, h));
		}
		if (s.length) {
			let e = qr();
			if (e) {
				if (e < 70) {
					let e = s[0].flags;
					e.dependsOn = 2, e.isNonSync = 0;
				}
			} else if (Kr() && j - k < A - O && x / A < .025 && s[0].cts === 0) {
				this.warn("Found irregular gaps in sample duration. Using PTS instead of DTS to determine MP4 sample duration.");
				let e = m;
				for (let t = 0, n = s.length; t < n; t++) {
					let r = e + s[t].duration, i = e + s[t].cts;
					if (t < n - 1) {
						let e = r + s[t + 1].cts;
						s[t].duration = e - i;
					} else s[t].duration = t ? s[t - 1].duration : x;
					s[t].cts = 0, e = r;
				}
			}
		}
		p = D || !p ? x : p;
		let M = h + p;
		this.nextVideoTs = d = M - u, this.videoSampleDuration = p, this.isVideoContiguous = !0;
		let N = {
			data1: kc.moof(i.sn, m, qt(e, { samples: s })),
			data2: E,
			startPTS: (g - u) / a,
			endPTS: (_ + p - u) / a,
			startDTS: (m - u) / a,
			endDTS: d / a,
			type: "video",
			hasAudio: !1,
			hasVideo: !0,
			nb: s.length,
			dropped: e.dropped
		};
		return e.samples = [], e.dropped = 0, N;
	}
	getSamplesPerFrame(e) {
		switch (e.segmentCodec) {
			case "mp3": return Lc;
			case "ac3": return Rc;
			default: return Ic;
		}
	}
	remuxAudio(e, t, n, r, i, a) {
		let o = e.inputTimeScale, s = o / (e.samplerate ? e.samplerate : o), c = this.getSamplesPerFrame(e), l = c * s, u = this._initPTS, d = e.segmentCodec === "mp3" && this.typeSupported.mpeg, f = [], p = i !== void 0, m = e.samples, h = d ? 0 : 8, g = this.nextAudioTs || -1, _ = u.baseTime * o / u.timescale, v = _ + t * o;
		if (this.isAudioContiguous = n ||= m.length && g > 0 && (r && Math.abs(v - (g + _)) < 9e3 || Math.abs(Hc(m[0].pts, v) - (g + _)) < 20 * l), m.forEach(function(e) {
			e.pts = Hc(e.pts, v);
		}), !n || g < 0) {
			let e = m.length;
			if (m = m.filter((e) => e.pts >= 0), e !== m.length && this.warn(`Removed ${m.length - e} of ${e} samples (initPTS ${_} / ${o})`), !m.length) return;
			g = i === 0 ? 0 : r && !p ? Math.max(0, v - _) : m[0].pts - _;
		}
		if (e.segmentCodec === "aac") {
			let t = this.config.maxAudioFramesDrift;
			for (let n = 0, r = g + _; n < m.length; n++) {
				let i = m[n], a = i.pts, s = a - r, c = Math.abs(1e3 * s / o);
				if (s <= -t * l && p) n === 0 && (this.warn(`Audio frame @ ${(a / o).toFixed(3)}s overlaps marker by ${Math.round(1e3 * s / o)} ms.`), this.nextAudioTs = g = a - _, r = a);
				else if (s >= t * l && c < Fc && p) {
					let t = Math.round(s / l);
					for (r = a - t * l; r < _ && t && l;) t--, r += l;
					n === 0 && (this.nextAudioTs = g = r - _), this.warn(`Injecting ${t} audio frames @ ${((r - _) / o).toFixed(3)}s due to ${Math.round(1e3 * s / o)} ms gap.`);
					for (let a = 0; a < t; a++) {
						let t = vc.getSilentFrame(e.parsedCodec || e.manifestCodec || e.codec, e.channelCount);
						t ||= (this.log("Unable to get silent frame for given audio codec; duplicating last frame instead."), i.unit.subarray()), m.splice(n, 0, {
							unit: t,
							pts: r
						}), r += l, n++;
					}
				}
				i.pts = r, r += l;
			}
		}
		let y = null, b = null, x, S = 0, C = m.length;
		for (; C--;) S += m[C].unit.byteLength;
		for (let t = 0, r = m.length; t < r; t++) {
			let r = m[t], i = r.unit, o = r.pts;
			if (b !== null) {
				let e = f[t - 1];
				e.duration = Math.round((o - b) / s);
			} else if (n && e.segmentCodec === "aac" && (o = g + _), y = o, S > 0) {
				S += h;
				try {
					x = new Uint8Array(S);
				} catch (e) {
					this.observer.emit(U.ERROR, U.ERROR, {
						type: V.MUX_ERROR,
						details: H.REMUX_ALLOC_ERROR,
						fatal: !1,
						chunkMeta: a,
						error: e,
						bytes: S,
						reason: `fail allocating audio mdat ${S}`
					});
					return;
				}
				d || (fr(x, 0, S), fr(x, 4, J.mdat));
			} else return;
			x && x.set(i, h);
			let l = i.byteLength;
			h += l, f.push(Bc(!0, c, l, 0)), b = o;
		}
		let w = f.length;
		if (!w) return;
		let T = f[f.length - 1];
		g = b - _, this.nextAudioTs = g + s * T.duration;
		let E = d ? /* @__PURE__ */ new Uint8Array() : kc.moof(e.sequenceNumber++, y / s, qt({}, e, { samples: f }));
		e.samples = [];
		let D = (y - _) / o, O = this.nextAudioTs / o, k = {
			data1: E,
			data2: x,
			startPTS: D,
			endPTS: O,
			startDTS: D,
			endDTS: O,
			type: "audio",
			hasAudio: !0,
			hasVideo: !1,
			nb: w
		};
		return this.isAudioContiguous = !0, k;
	}
};
function Hc(e, t) {
	let n;
	if (t === null) return e;
	for (n = t < e ? -8589934592 : zc; Math.abs(e - t) > 4294967296;) e += n;
	return e;
}
function Uc(e) {
	for (let t = 0; t < e.length; t++) if (e[t].key) return t;
	return -1;
}
function Wc(e, t, n, r) {
	let i = e.samples.length;
	if (!i) return;
	let a = e.inputTimeScale;
	for (let o = 0; o < i; o++) {
		let i = e.samples[o];
		i.pts = Hc(i.pts - n.baseTime * a / n.timescale, t * a) / a, i.dts = Hc(i.dts - r.baseTime * a / r.timescale, t * a) / a;
	}
	let o = e.samples;
	return e.samples = [], { samples: o };
}
function Gc(e, t, n) {
	let r = e.samples.length;
	if (!r) return;
	let i = e.inputTimeScale;
	for (let a = 0; a < r; a++) {
		let r = e.samples[a];
		r.pts = Hc(r.pts - n.baseTime * i / n.timescale, t * i) / i;
	}
	e.samples.sort((e, t) => e.pts - t.pts);
	let a = e.samples;
	return e.samples = [], { samples: a };
}
var Kc = class extends dn {
	constructor(e, t, n, r) {
		super("passthrough-remuxer", r), this.observer = void 0, this.emitInitSegment = !1, this.audioCodec = void 0, this.videoCodec = void 0, this.initData = void 0, this.initPTS = null, this.initTracks = void 0, this.lastEndTime = null, this.isVideoContiguous = !1, this.videoOnlyRemux = !1, this.decryptdata = null, this.pendingInitSegment = void 0, this.observer = e;
	}
	destroy() {
		this.observer && this.observer.removeAllListeners(), this.observer = null;
	}
	resetTimeStamp(e) {
		this.lastEndTime = null;
		let t = this.initPTS;
		t && e && t.baseTime === e.baseTime && t.timescale === e.timescale || (this.initPTS = e);
	}
	resetNextTimestamp() {
		this.isVideoContiguous = !1, this.lastEndTime = null;
	}
	resetInitSegment(e, t, n, r) {
		this.audioCodec = t, this.videoCodec = n, this.decryptdata = r, this.pendingInitSegment = e, this.videoOnlyRemux = !1, this.initTracks = void 0, this.initData = void 0, this.emitInitSegment = !0;
	}
	generateInitSegment(e, t, n) {
		this.videoOnlyRemux = !1;
		let { audioCodec: r, videoCodec: i } = this;
		if (!(e != null && e.byteLength)) {
			this.initTracks = void 0, this.initData = void 0;
			return;
		}
		let { audio: a, video: o } = this.initData = n || gr(e);
		if (t) Cr(e, t);
		else {
			let e = a || o;
			e != null && e.encrypted && this.warn(`Init segment with encrypted track with has no key ("${e.codec}")!`);
		}
		a && (r = Yc(a, K.AUDIO, this)), o && (i = Yc(o, K.VIDEO, this));
		let s = {};
		a && o ? s.audiovideo = {
			container: "video/mp4",
			codec: r + "," + i,
			supplemental: o.supplemental,
			encrypted: o.encrypted,
			initSegment: e,
			id: "main"
		} : a ? s.audio = {
			container: "audio/mp4",
			codec: r,
			encrypted: a.encrypted,
			initSegment: e,
			id: "audio"
		} : o ? s.video = {
			container: "video/mp4",
			codec: i,
			supplemental: o.supplemental,
			encrypted: o.encrypted,
			initSegment: e,
			id: "main"
		} : this.warn("initSegment does not contain moov or trak boxes."), this.initTracks = s;
	}
	remux(e, t, n, r, i, a, o, s, c, l, u) {
		var d, f;
		let { initPTS: p, lastEndTime: m } = this, h = {
			audio: void 0,
			video: void 0,
			text: void 0,
			id3: n,
			initSegment: void 0
		};
		B(m) || (m = this.lastEndTime = i || 0);
		let g = t.samples;
		if (!g.length) return h;
		let _ = this.pendingInitSegment;
		_ && (this.pendingInitSegment = void 0, this.generateInitSegment(_, this.decryptdata, l));
		let v = {
			initPTS: void 0,
			timescale: void 0,
			trackId: void 0
		}, y = this.initData;
		if ((d = y) != null && d.length || (this.generateInitSegment(g), y = this.initData), !((f = y) != null && f.length)) return this.warn("Failed to generate initSegment."), h;
		this.emitInitSegment &&= (v.tracks = this.initTracks, h.initSegment = v, !1);
		let b = u ? u.tracks : Ar(g, y, c, this, !1), x = y.audio ? b[y.audio.id] : null, S = y.video ? b[y.video.id] : null, C = !!y.audio, w = !!y.video, T = "";
		C && (T += "audio"), w && (T += "video");
		let E = qc(S, 1e400), D = qc(x, 1e400), O = qc(S, 0, !0), k = qc(x, 0, !0), A = i, j = 0;
		S && x && y.audio && (D > O || E > k) && this.warn(`audio and video track sample timestamps do not overlap. v: ${E}-${O} a: ${D}-${k}}`, S, x);
		let M = !!x && (!S || !p && D < E || !!p && p.trackId === y.audio.id), N = M ? x : S;
		if (!N) return this.log(`No media samples found in ${s} ${c.level} ${c.part === -1 ? "" : `part: ${c.part} of`} sn: ${c.sn} at playlist time: ${i}`), h;
		let ee = g, te;
		j = M ? k - D : O - E;
		let ne = N.timescale, re = N.start - i * ne, ie = M ? y.audio.id : y.video.id;
		A = N.start / ne;
		let ae = !!p && c.id > 1, oe = (N.ptsMin ?? N.start) / ne, se = !!p && oe < p.baseTime / p.timescale;
		if (!ae && (a || !p) && (Jc(p, A, i, j) || se || ne !== p.timescale)) {
			let e = !1, t = M ? "audio" : "video";
			if (p) {
				let n = i === 0 ? 1 + A / 1 : A / i;
				e = !se && A >= 0 && Math.abs(1 - n) < .001, this.log(`${t} timestamps in track ${ie} at playlist time: ${a ? "" : "~"}${i} maps to ${A} with initPTS: ${p.baseTime / p.timescale} (${re / ne - p.baseTime / p.timescale}s diff) (${T}) drift estimate: ${n} ${e ? "(ignoring drift)" : "remapping timestamps (initPTS)"}`);
			}
			e || (this.log(`Found initPTS in ${t} track ${ie} at playlist time: ${i} offset: ${A - i} (${re}/${ne})`), p = null, v.initPTS = re, v.timescale = ne, v.trackId = ie);
		}
		p ? (v.initPTS = p.baseTime, v.timescale = p.timescale, v.trackId = p.trackId) : (v.timescale && v.trackId !== void 0 && v.initPTS !== void 0 || (this.warn("Could not set initPTS"), v.initPTS = A, v.timescale = 1, v.trackId = -1), this.initPTS = p = {
			baseTime: v.initPTS,
			timescale: v.timescale,
			trackId: v.trackId
		});
		let ce = A - p.baseTime / p.timescale, le = ce + j, ue = w && N?.ptsMin !== void 0 ? N.ptsMin / N.timescale - p.baseTime / p.timescale : ce, de = w && N != null && N.ptsMax ? N.ptsMax / N.timescale - p.baseTime / p.timescale : le;
		j > 0 ? this.lastEndTime = le : (this.warn("Duration parsed from mp4 should be greater than zero"), this.resetNextTimestamp());
		let P = (y.audio ? y.audio.encrypted : !1) || (y.video ? y.video.encrypted : !1), F = {
			data1: ee,
			data2: te,
			startPTS: ue,
			startDTS: ce,
			endPTS: de,
			endDTS: le,
			type: T,
			hasAudio: C,
			hasVideo: w,
			nb: 1,
			dropped: 0,
			encrypted: P
		};
		h.audio = C && !w ? F : void 0, h.video = w ? F : void 0;
		let fe = this.isVideoContiguous, I = S?.sampleCount;
		if (I) {
			let e = S.keyFrameIndex, t = e !== -1;
			F.nb = I, F.dropped = e === 0 || fe ? 0 : t ? e : I, F.independent = t, F.firstKeyFrame = e, t && S.keyFrameStart !== void 0 && (F.firstKeyFramePTS = S.keyFrameStart / S.timescale - p.baseTime / p.timescale), fe || (h.independent = t), this.isVideoContiguous ||= t, F.dropped && this.warn(`fmp4 does not start with IDR: firstIDR ${e}/${I} dropped: ${F.dropped} start: ${F.firstKeyFramePTS || "NA"}`);
		}
		return h.initSegment = v, h.id3 = Wc(n, i, p, p), r.samples.length && (h.text = Gc(r, i, p)), h;
	}
};
function qc(e, t, n = !1) {
	return e?.start === void 0 ? t : (e.start + (n ? e.duration : 0)) / e.timescale;
}
function Jc(e, t, n, r) {
	if (e === null) return !0;
	let i = Math.max(r, 1), a = t - e.baseTime / e.timescale;
	return Math.abs(a - n) >= i;
}
function Yc(e, t, n) {
	let r = e.codec;
	return r && r.length > 4 ? r : t === K.AUDIO ? r === "ec-3" || r === "ac-3" || r === "alac" ? r : r === "fLaC" || r === "Opus" ? si(r, !1) : (n.warn(`Unhandled audio codec "${r}" in mp4 MAP`), r || "mp4a") : r === "mjpg" ? r : (n.warn(`Unhandled video codec "${r}" in mp4 MAP`), r || "avc1");
}
var Xc;
try {
	Xc = self.performance.now.bind(self.performance);
} catch {
	Xc = Date.now;
}
var Zc = [
	{
		demux: ec,
		remux: Kc
	},
	{
		demux: uc,
		remux: Vc
	},
	{
		demux: Xs,
		remux: Vc
	},
	{
		demux: Qs,
		remux: Vc
	}
], Qc = class {
	constructor(e, t, n, r, i, a) {
		this.asyncResult = !1, this.logger = void 0, this.observer = void 0, this.typeSupported = void 0, this.config = void 0, this.id = void 0, this.demuxer = void 0, this.remuxer = void 0, this.decrypter = void 0, this.probe = void 0, this.decryptionPromise = null, this.transmuxConfig = void 0, this.currentTransmuxState = void 0, this.observer = e, this.typeSupported = t, this.config = n, this.id = i, this.logger = a;
	}
	configure(e) {
		this.transmuxConfig = e, this.decrypter && this.decrypter.reset();
	}
	push(e, t, n, r) {
		if (!this.observer) return el(n);
		let i = n.transmuxing;
		i.executeStart = Xc();
		let a = new Uint8Array(e), { currentTransmuxState: o, transmuxConfig: s } = this;
		r && (this.currentTransmuxState = r);
		let { contiguous: c, discontinuity: l, trackSwitch: u, accurateTimeOffset: d, timeOffset: f, initSegmentChange: p } = r || o, { audioCodec: m, videoCodec: h, defaultInitPts: g, duration: _, initSegmentData: v } = s, y = $c(a, t);
		if (y && oa(y.method)) {
			let e = this.getDecrypter(), t = sa(y.method);
			return this.asyncResult = !0, this.decryptionPromise = e.decrypt(a, y.key.buffer, y.iv.buffer, t, n.decryptRange).then((e) => {
				let t = this.push(e, null, n);
				return this.decryptionPromise = null, t;
			}), this.decryptionPromise;
		}
		let b = this.needsProbing(l, u);
		if (b) {
			let e = n.iframe && v && uc.probe(v, this.logger) ? v : a, t = this.configureTransmuxer(e);
			if (t) return this.logger.warn(`[transmuxer] ${t.message}`), this.observer.emit(U.ERROR, U.ERROR, {
				type: V.MEDIA_ERROR,
				details: H.FRAG_PARSING_ERROR,
				fatal: !1,
				error: t,
				reason: t.message
			}), i.executeEnd = Xc(), el(n);
		}
		(l || u || p || b) && this.resetInitSegment(v, m, h, _, t, n), (l || p || b) && this.resetInitialTimestamp(g), c || this.resetContiguity();
		let x = this.transmux(a, y, f, d, n);
		this.asyncResult = tl(x);
		let S = this.currentTransmuxState;
		return S.contiguous = !0, S.discontinuity = !1, S.trackSwitch = !1, i.executeEnd = Xc(), x;
	}
	flush(e) {
		let t = e.transmuxing;
		t.executeStart = Xc();
		let { decrypter: n, currentTransmuxState: r, decryptionPromise: i } = this;
		if (i) return this.asyncResult = !0, i.then(() => this.flush(e));
		let a = [], { timeOffset: o } = r;
		if (n) {
			let t = n.flush();
			t && a.push(this.push(t.buffer, null, e));
		}
		let { demuxer: s, remuxer: c } = this;
		if (!s || !c) {
			t.executeEnd = Xc();
			let n = [el(e)];
			return this.asyncResult ? Promise.resolve(n) : n;
		}
		let l = s.flush(o, e);
		return tl(l) ? (this.asyncResult = !0, l.then((t) => (this.flushRemux(a, t, e), a))) : (this.flushRemux(a, l, e), this.asyncResult ? Promise.resolve(a) : a);
	}
	flushRemux(e, t, n) {
		if (!this.remuxer) return;
		let { audioTrack: r, videoTrack: i, id3Track: a, textTrack: o } = t, { accurateTimeOffset: s, timeOffset: c } = this.currentTransmuxState;
		this.logger.log(`[transmuxer.ts]: Flushed ${this.id} sn: ${n.sn}${n.part > -1 ? " part: " + n.part : ""} of ${this.id} playlist ${n.level}`);
		let l = this.remuxer.remux(r, i, a, o, c, s, !0, this.id, n, t.initData, t.sampleData);
		e.push({
			remuxResult: l,
			chunkMeta: n
		}), n.transmuxing.executeEnd = Xc();
	}
	resetInitialTimestamp(e) {
		let { demuxer: t, remuxer: n } = this;
		t && n && (t.resetTimeStamp(e), n.resetTimeStamp(e));
	}
	resetContiguity() {
		let { demuxer: e, remuxer: t } = this;
		e && t && (e.resetContiguity(), t.resetNextTimestamp());
	}
	resetInitSegment(e, t, n, r, i, a) {
		let { demuxer: o, remuxer: s } = this;
		o && s && (o.resetInitSegment(e, t, n, r, i, a), s.resetInitSegment(e, t, n, i));
	}
	destroy() {
		this.demuxer &&= (this.demuxer.destroy(), void 0), this.remuxer &&= (this.remuxer.destroy(), void 0), this.observer && this.observer.removeAllListeners(), this.decryptionPromise = null, this.decrypter = this.observer = void 0, this.logger = this.config = this.probe = void 0;
	}
	transmux(e, t, n, r, i) {
		return t?.method === "SAMPLE-AES" ? this.transmuxSampleAes(e, t, n, r, i) : this.transmuxUnencrypted(e, n, r, i);
	}
	transmuxUnencrypted(e, t, n, r) {
		let { demuxer: i, remuxer: a } = this;
		if (!i || !a) return el(r);
		let o = i.demux(e, t, r, !1, !this.config.progressive), { audioTrack: s, videoTrack: c, id3Track: l, textTrack: u } = o;
		return {
			remuxResult: a.remux(s, c, l, u, t, n, !1, this.id, r, o.initData, o.sampleData),
			chunkMeta: r
		};
	}
	transmuxSampleAes(e, t, n, r, i) {
		return this.demuxer ? this.demuxer.demuxSampleAes(e, t, n, i).then((e) => ({
			remuxResult: this.remuxer.remux(e.audioTrack, e.videoTrack, e.id3Track, e.textTrack, n, r, !1, this.id, i, e.initData, e.sampleData),
			chunkMeta: i
		})) : Promise.reject(/* @__PURE__ */ Error("no demuxer"));
	}
	configureTransmuxer(e) {
		let { config: t, observer: n, typeSupported: r } = this;
		if (!n) return;
		let i;
		try {
			for (let t = 0, n = Zc.length; t < n; t++) {
				var a;
				if ((a = Zc[t].demux) != null && a.probe(e, this.logger)) {
					i = Zc[t];
					break;
				}
			}
		} catch (e) {
			return e;
		}
		if (!i) return /* @__PURE__ */ Error("Failed to find demuxer by probing fragment data");
		let o = this.demuxer, s = this.remuxer, c = i.demux, l = i.remux;
		o && o instanceof c || (this.logger.log(`Using ${c.name}`), this.demuxer = new c(n, t, r, this.logger), this.probe = c.probe), s && s instanceof l || (this.logger.log(`Using ${l.name}`), this.remuxer = new l(n, t, r, this.logger));
	}
	needsProbing(e, t) {
		return !this.demuxer || !this.remuxer || e || t;
	}
	getDecrypter() {
		let e = this.decrypter;
		return e ||= this.decrypter = new To(this.config);
	}
};
function $c(e, t) {
	let n = null;
	return e.byteLength > 0 && t?.key != null && t.iv !== null && t.method != null && (n = t), n;
}
var el = (e) => ({
	remuxResult: {},
	chunkMeta: e
});
function tl(e) {
	return "then" in e && e.then instanceof Function;
}
var nl = class {
	constructor(e, t, n, r, i) {
		this.audioCodec = void 0, this.videoCodec = void 0, this.initSegmentData = void 0, this.duration = void 0, this.defaultInitPts = void 0, this.audioCodec = e, this.videoCodec = t, this.initSegmentData = n, this.duration = r, this.defaultInitPts = i || null;
	}
}, rl = class {
	constructor(e, t, n, r, i, a) {
		this.discontinuity = void 0, this.contiguous = void 0, this.accurateTimeOffset = void 0, this.trackSwitch = void 0, this.timeOffset = void 0, this.initSegmentChange = void 0, this.discontinuity = e, this.contiguous = t, this.accurateTimeOffset = n, this.trackSwitch = r, this.timeOffset = i, this.initSegmentChange = a;
	}
}, il = 0, al = class {
	constructor(e, t, n, r) {
		this.error = null, this.hls = void 0, this.id = void 0, this.instanceNo = il++, this.observer = void 0, this.frag = null, this.part = null, this.useWorker = void 0, this.workerContext = null, this.transmuxer = null, this.onTransmuxComplete = void 0, this.onFlush = void 0, this.onWorkerMessage = (e) => {
			let t = e.data, n = this.hls;
			if (n && t != null && t.event && t.instanceNo === this.instanceNo) switch (t.event) {
				case "init": {
					let e = this.workerContext?.objectURL;
					e && self.URL.revokeObjectURL(e);
					break;
				}
				case "transmuxComplete":
					this.handleTransmuxComplete(t.data);
					break;
				case "flush":
					this.onFlush(t.data);
					break;
				case "workerLog":
					n.logger[t.data.logType] && n.logger[t.data.logType](t.data.message);
					break;
				default: t.data = t.data || {}, t.data.frag = this.frag, t.data.part = this.part, t.data.id = this.id, n.trigger(t.event, t.data);
			}
		}, this.onWorkerError = (e) => {
			if (!this.hls) return;
			let t = /* @__PURE__ */ Error(`${e.message}  (${e.filename}:${e.lineno})`);
			this.hls.config.enableWorker = !1, this.hls.logger.warn(`Error in "${this.id}" Web Worker, fallback to inline`), this.hls.trigger(U.ERROR, {
				type: V.OTHER_ERROR,
				details: H.INTERNAL_EXCEPTION,
				fatal: !1,
				event: "demuxerWorker",
				error: t
			});
		};
		let i = e.config;
		this.hls = e, this.id = t, this.useWorker = !!i.enableWorker, this.onTransmuxComplete = n, this.onFlush = r;
		let a = (e, t) => {
			t ||= {}, t.frag = this.frag || void 0, e === U.ERROR && (t = t, t.parent = this.id, t.part = this.part, this.error = t.error), this.hls.trigger(e, t);
		};
		this.observer = new $o(), this.observer.on(U.FRAG_DECRYPTED, a), this.observer.on(U.ERROR, a);
		let o = fi(i.preferManagedMediaSource);
		if (this.useWorker && typeof Worker < "u") {
			let n = this.hls.logger;
			if (i.workerPath || bs()) {
				try {
					i.workerPath ? (n.log(`loading Web Worker ${i.workerPath} for "${t}"`), this.workerContext = Ss(i.workerPath)) : (n.log(`injecting Web Worker for "${t}"`), this.workerContext = xs());
					let { worker: e } = this.workerContext;
					e.addEventListener("message", this.onWorkerMessage), e.addEventListener("error", this.onWorkerError), e.postMessage({
						instanceNo: this.instanceNo,
						cmd: "init",
						typeSupported: o,
						id: t,
						config: Di(i)
					});
				} catch (r) {
					n.warn(`Error setting up "${t}" Web Worker, fallback to inline`, r), this.terminateWorker(), this.error = null, this.transmuxer = new Qc(this.observer, o, i, "", t, e.logger);
				}
				return;
			}
		}
		this.transmuxer = new Qc(this.observer, o, i, "", t, e.logger);
	}
	reset() {
		if (this.frag = null, this.part = null, this.workerContext) {
			let e = this.instanceNo;
			this.instanceNo = il++;
			let t = this.hls.config, n = fi(t.preferManagedMediaSource);
			this.workerContext.worker.postMessage({
				instanceNo: this.instanceNo,
				cmd: "reset",
				resetNo: e,
				typeSupported: n,
				id: this.id,
				config: Di(t)
			});
		}
	}
	terminateWorker() {
		if (this.workerContext) {
			let { worker: e } = this.workerContext;
			this.workerContext = null, e.removeEventListener("message", this.onWorkerMessage), e.removeEventListener("error", this.onWorkerError), Cs(this.hls.config.workerPath);
		}
	}
	destroy() {
		if (this.workerContext) this.terminateWorker(), this.onWorkerMessage = this.onWorkerError = null;
		else {
			let e = this.transmuxer;
			e && (e.destroy(), this.transmuxer = null);
		}
		let e = this.observer;
		e && e.removeAllListeners(), this.frag = null, this.part = null, this.observer = null, this.hls = null;
	}
	push(e, t, n, r, i, a, o, s, c, l) {
		c.transmuxing.start = self.performance.now();
		let { instanceNo: u, transmuxer: d } = this, f = a ? a.start : i.start, p = i.decryptdata, m = this.frag, h = !m || i.cc !== m.cc, g = !m || c.level !== m.level, _ = m ? c.sn - m.sn : -1, v = this.part ? c.part - this.part.index : -1, y = _ === 0 && c.id > 1 && c.id === m?.stats.chunkCount, b = !g && (_ === 1 || _ === 0 && (v === 1 || y && v <= 0)), x = self.performance.now();
		(g || _ || i.stats.parsing.start === 0) && (i.stats.parsing.start = x), a && (v || !b) && (a.stats.parsing.start = x);
		let S = !(m && i.initSegment?.url === m.initSegment?.url), C = new rl(h, b, s, g, f, S);
		if (!b || h || S) {
			this.hls.logger.log(`[transmuxer-interface]: Starting new transmux session for ${i.type} sn: ${c.sn}${c.part > -1 ? " part: " + c.part : ""} ${this.id} playlist: ${c.level} id: ${c.id}
        discontinuity: ${h}
        trackSwitch: ${g}
        contiguous: ${b}
        accurateTimeOffset: ${s}
        timeOffset: ${f}
        initSegmentChange: ${S}`);
			let e = new nl(n, r, t, o, l);
			this.configureTransmuxer(e);
		}
		if (this.frag = i, this.part = a, this.workerContext) this.workerContext.worker.postMessage({
			instanceNo: u,
			cmd: "demux",
			data: e,
			decryptdata: p,
			chunkMeta: c,
			state: C
		}, e instanceof ArrayBuffer ? [e] : []);
		else if (d) {
			let t = d.push(e, p, c, C);
			tl(t) ? t.then((e) => {
				this.handleTransmuxComplete(e);
			}).catch((e) => {
				this.transmuxerError(e, c, "transmuxer-interface push error");
			}) : this.handleTransmuxComplete(t);
		}
	}
	flush(e) {
		e.transmuxing.start = self.performance.now();
		let { instanceNo: t, transmuxer: n } = this;
		if (this.workerContext) this.workerContext.worker.postMessage({
			instanceNo: t,
			cmd: "flush",
			chunkMeta: e
		});
		else if (n) {
			let t = n.flush(e);
			tl(t) ? t.then((t) => {
				this.handleFlushResult(t, e);
			}).catch((t) => {
				this.transmuxerError(t, e, "transmuxer-interface flush error");
			}) : this.handleFlushResult(t, e);
		}
	}
	transmuxerError(e, t, n) {
		this.hls && (this.error = e, this.hls.trigger(U.ERROR, {
			type: V.MEDIA_ERROR,
			details: H.FRAG_PARSING_ERROR,
			chunkMeta: t,
			frag: this.frag || void 0,
			part: this.part || void 0,
			fatal: !1,
			error: e,
			err: e,
			reason: n
		}));
	}
	handleFlushResult(e, t) {
		e.forEach((e) => {
			this.handleTransmuxComplete(e);
		}), this.onFlush(t);
	}
	configureTransmuxer(e) {
		let { instanceNo: t, transmuxer: n } = this;
		this.workerContext ? this.workerContext.worker.postMessage({
			instanceNo: t,
			cmd: "configure",
			config: e
		}) : n && n.configure(e);
	}
	handleTransmuxComplete(e) {
		e.chunkMeta.transmuxing.end = self.performance.now(), this.onTransmuxComplete(e);
	}
};
function ol() {
	return self.SourceBuffer || self.WebKitSourceBuffer;
}
function sl() {
	if (!wn()) return !1;
	let e = ol();
	return !e || e.prototype && typeof e.prototype.appendBuffer == "function" && typeof e.prototype.remove == "function";
}
function cl() {
	if (!sl()) return !1;
	let e = wn();
	return typeof e?.isTypeSupported == "function" && ([
		"avc1.42E01E,mp4a.40.2",
		"av01.0.01M.08",
		"vp09.00.50.08"
	].some((t) => e.isTypeSupported(ti(t, "video"))) || ["mp4a.40.2", "fLaC"].some((t) => e.isTypeSupported(ti(t, "audio"))));
}
function ll() {
	var e;
	let t = ol();
	return typeof (t == null || (e = t.prototype) == null ? void 0 : e.changeType) == "function";
}
var ul = {
	DISABLED: 0,
	SWITCHING: 1,
	SWITCHED: 2
}, dl = 100, fl = class extends Uo {
	constructor(e, t, n) {
		super(e, t, n, "stream-controller", G.MAIN), this.audioCodecSwap = !1, this.level = -1, this._forceStartLoad = !1, this._hasEnoughToStart = !1, this.altAudio = ul.DISABLED, this.audioOnly = !1, this._couldBacktrack = !1, this._backtrackFragment = void 0, this.audioCodecSwitch = !1, this.videoBuffer = null, this.onMediaPlaying = () => {
			this.tick();
		}, this.onMediaSeeked = () => {
			let e = this.media, t = e ? e.currentTime : null;
			if (t === null || !B(t) || (this.log(`Media seeked to ${t}`), !this.getBufferedFrag(t))) return;
			let n = this.getFwdBufferInfoAtPos(e, t, G.MAIN, 0);
			!n || n.len === 0 ? this.log(`Main buffer empty at ${t} on "seeked" event: ${n && n.len}`) : this.tick();
		}, this.registerListeners();
	}
	registerListeners() {
		super.registerListeners();
		let { hls: e } = this;
		e.on(U.MANIFEST_PARSED, this.onManifestParsed, this), e.on(U.LEVEL_LOADING, this.onLevelLoading, this), e.on(U.LEVEL_LOADED, this.onLevelLoaded, this), e.on(U.FRAG_LOAD_EMERGENCY_ABORTED, this.onFragLoadEmergencyAborted, this), e.on(U.AUDIO_TRACK_SWITCHING, this.onAudioTrackSwitching, this), e.on(U.AUDIO_TRACK_SWITCHED, this.onAudioTrackSwitched, this), e.on(U.BUFFER_CREATED, this.onBufferCreated, this), e.on(U.BUFFER_FLUSHED, this.onBufferFlushed, this), e.on(U.LEVELS_UPDATED, this.onLevelsUpdated, this), e.on(U.FRAG_BUFFERED, this.onFragBuffered, this);
	}
	unregisterListeners() {
		super.unregisterListeners();
		let { hls: e } = this;
		e.off(U.MANIFEST_PARSED, this.onManifestParsed, this), e.off(U.LEVEL_LOADED, this.onLevelLoaded, this), e.off(U.FRAG_LOAD_EMERGENCY_ABORTED, this.onFragLoadEmergencyAborted, this), e.off(U.AUDIO_TRACK_SWITCHING, this.onAudioTrackSwitching, this), e.off(U.AUDIO_TRACK_SWITCHED, this.onAudioTrackSwitched, this), e.off(U.BUFFER_CREATED, this.onBufferCreated, this), e.off(U.BUFFER_FLUSHED, this.onBufferFlushed, this), e.off(U.LEVELS_UPDATED, this.onLevelsUpdated, this), e.off(U.FRAG_BUFFERED, this.onFragBuffered, this);
	}
	onHandlerDestroying() {
		this.onMediaPlaying = this.onMediaSeeked = null, this.unregisterListeners(), super.onHandlerDestroying();
	}
	startLoad(e, t) {
		if (this.levels) {
			let { lastCurrentTime: n, hls: r } = this;
			if (this.stopLoad(), this.setInterval(dl), this.level = -1, !this.startFragRequested) {
				let e = r.startLevel;
				e === -1 && (r.config.testBandwidth && this.levels.length > 1 ? (e = 0, this.bitrateTest = !0) : e = r.firstAutoLevel), r.nextLoadLevel = e, this.level = r.loadLevel, this._hasEnoughToStart = !!t;
			}
			n > 0 && e === -1 && !t && this.initPTS.length && (this.log(`Override startPosition with lastCurrentTime @${n}`), e = n), this.state = Q.IDLE, this.nextLoadPosition = this.lastCurrentTime = e + this.timelineOffset, this.startPosition = t ? -1 : e, !t && !this.fragmentTracker.hasFragments(this.playlistType) && (this._hasEnoughToStart = this.startFragRequested = !1), this.tick();
		} else this._forceStartLoad = !0, this.state = Q.STOPPED;
	}
	stopLoad() {
		this._forceStartLoad = !1, super.stopLoad();
	}
	doTick() {
		switch (this.state) {
			case Q.WAITING_LEVEL: {
				let { levels: e, level: t } = this, n = e?.[t], r = n?.details;
				if (r && (!r.live || this.levelLastLoaded === n && !this.waitForLive(n))) {
					if (this.waitForCdnTuneIn(r)) break;
					this.state = Q.IDLE;
					break;
				}
				if (this.hls.nextLoadLevel !== this.level) {
					this.state = Q.IDLE;
					break;
				}
				break;
			}
			case Q.FRAG_LOADING_WAITING_RETRY: this.checkRetryDate();
		}
		this.state === Q.IDLE && this.doTickIdle(), this.onTickEnd();
	}
	onTickEnd() {
		super.onTickEnd(), this.checkFragmentChanged();
	}
	doTickIdle() {
		let { hls: e, levelLastLoaded: t, levels: n, media: r } = this;
		if (t === null || !r && !this.primaryPrefetch && (this.startFragRequested || !e.config.startFragPrefetch) || this.altAudio && this.audioOnly) return;
		let i = this.buffering ? e.nextLoadLevel : e.loadLevel;
		if (!(n != null && n[i])) return;
		let a = n[i], o = this.getMainFwdBufferInfo();
		if (o === null) return;
		let s = this.getLevelDetails();
		if (s && this._streamEnded(o, s) && this.altAudio !== ul.SWITCHING) {
			let e = { type: this.targetBufferType() };
			this.hls.trigger(U.BUFFER_EOS, e), this.state = Q.ENDED;
			return;
		}
		if (!this.buffering) return;
		e.loadLevel !== i && e.manualLevel === -1 && this.log(`Adapting to level ${i} from level ${this.level}`), this.level = e.nextLoadLevel = i;
		let c = a.details;
		if (!c || this.state === Q.WAITING_LEVEL || this.waitForLive(a)) {
			this.level = i, this.state = Q.WAITING_LEVEL, this.startFragRequested = !1;
			return;
		}
		let l = o.len, u = this.getMaxBufferLength(a.maxBitrate);
		if (l >= u) return;
		this.backtrackFragment && this.backtrackFragment.start > o.end && (this.backtrackFragment = void 0);
		let d = this.backtrackFragment ? this.backtrackFragment.start : o.end, f = this.getNextFragment(d, c);
		if (this.couldBacktrack && !this.fragPrevious && f && zt(f) && this.fragmentTracker.getState(f) !== mo.OK) {
			let e = (this.backtrackFragment ?? f).sn - c.startSN, t = c.fragments[e - 1];
			t && f.cc === t.cc && (f = t, this.fragmentTracker.removeFragment(t));
		} else this.backtrackFragment && o.len && (this.backtrackFragment = void 0);
		if (f && this.isLoopLoading(f, d)) {
			if (!f.gap) {
				let e = this.audioOnly && !this.altAudio ? K.AUDIO : K.VIDEO, t = (e === K.VIDEO ? this.videoBuffer : this.mediaBuffer) || this.media;
				t && this.afterBufferFlushed(t, e);
			}
			f = this.getNextFragmentLoopLoading(f, c, o, G.MAIN, u);
		}
		f && (this.exceedsMaxBuffer(o, u, f) || this.loadFragment(f, a, d));
	}
	loadFragment(e, t, n) {
		let r = this.fragmentTracker.getState(e);
		r === mo.NOT_LOADED || r === mo.PARTIAL ? this.bitrateTest ? (this.log(`Fragment ${e.sn} of level ${e.level} is being downloaded to test bitrate and will not be buffered`), this._loadBitrateTestFrag(e, t)) : super.loadFragment(e, t, n) : this.clearTrackerIfNeeded(e);
	}
	immediateLevelSwitch() {
		this.abortCurrentFrag(), this.flushMainBuffer(0, 1e400), this.altAudio !== ul.DISABLED && (this.getLevelDetails()?.fragmentStart || 0) > this.lastCurrentTime && super.flushMainBuffer(0, 1e400, "audio");
	}
	getBufferOutput() {
		return this.mediaBuffer && this.altAudio === ul.SWITCHED ? this.mediaBuffer : this.media;
	}
	checkFragmentChanged() {
		let e = this.fragPlaying;
		if (!this.checkFragPlaying()) return !1;
		let t = this.fragPlaying;
		if (t) {
			let n = t.level;
			this.hls.trigger(U.FRAG_CHANGED, {
				frag: t,
				previousFrag: e
			}), e?.level !== n && this.hls.trigger(U.LEVEL_SWITCHED, { level: n });
		}
		return !0;
	}
	get backtrackFragment() {
		return this._backtrackFragment;
	}
	set backtrackFragment(e) {
		this._backtrackFragment = e;
	}
	get couldBacktrack() {
		return this._couldBacktrack;
	}
	set couldBacktrack(e) {
		this._couldBacktrack = e;
	}
	abortCurrentFrag() {
		this.backtrackFragment = void 0, super.abortCurrentFrag();
	}
	flushMainBuffer(e, t) {
		super.flushMainBuffer(e, t, this.targetBufferType());
	}
	targetBufferType() {
		return this.altAudio === ul.SWITCHED && !this.audioOnly ? "video" : null;
	}
	onMediaAttached(e, t) {
		super.onMediaAttached(e, t);
		let n = t.media;
		Xa(n, "playing", this.onMediaPlaying), Xa(n, "seeked", this.onMediaSeeked);
	}
	onMediaDetaching(e, t) {
		let { media: n } = this;
		n && (Za(n, "playing", this.onMediaPlaying), Za(n, "seeked", this.onMediaSeeked)), this.videoBuffer = null, super.onMediaDetaching(e, t), t.transferMedia || (this._hasEnoughToStart = !1);
	}
	onManifestLoading() {
		super.onManifestLoading(), this.log("Trigger BUFFER_RESET"), this.hls.trigger(U.BUFFER_RESET, void 0), this.couldBacktrack = !1, this.backtrackFragment = void 0, this.altAudio = ul.DISABLED, this.audioOnly = !1;
	}
	onManifestParsed(e, t) {
		let n = !1, r = !1;
		for (let e = 0; e < t.levels.length; e++) {
			let i = t.levels[e].audioCodec;
			i && (n ||= i.indexOf("mp4a.40.2") !== -1, r ||= i.indexOf("mp4a.40.5") !== -1);
		}
		this.audioCodecSwitch = n && r && !ll(), this.audioCodecSwitch && this.log("Both AAC/HE-AAC audio found in levels; declaring level codec as HE-AAC"), this.levels = t.levels, this.startFragRequested = !1;
	}
	onLevelLoading(e, t) {
		let { levels: n } = this;
		if (!n || this.state !== Q.IDLE) return;
		let r = t.levelInfo;
		(!r.details || r.details.live && (this.levelLastLoaded !== r || r.details.expired) || this.waitForCdnTuneIn(r.details)) && (this.state = Q.WAITING_LEVEL);
	}
	onLevelLoaded(e, t) {
		var n;
		let { levels: r, startFragRequested: i } = this, a = t.level, o = t.details, s = o.totalduration;
		if (!r) {
			this.warn(`Levels were reset while loading level ${a}`);
			return;
		}
		this.log(`Level ${a} loaded [${o.startSN},${o.endSN}]${o.lastPartSn ? `[part-${o.lastPartSn}-${o.lastPartIndex}]` : ""}, cc [${o.startCC}, ${o.endCC}] duration:${s}`);
		let c = t.levelInfo, l = this.fragCurrent;
		l && (this.state === Q.FRAG_LOADING || this.state === Q.FRAG_LOADING_WAITING_RETRY) && l.level !== t.level && l.loader && this.abortCurrentFrag();
		let u = 0;
		if (o.live || (n = c.details) != null && n.live) {
			if (this.checkLiveUpdate(o), o.deltaUpdateFailed) return;
			u = this.alignPlaylists(o, c.details, this.levelLastLoaded?.details);
		}
		if (c.details = o, this.levelLastLoaded = c, i || this.setStartPosition(o, u), this.hls.trigger(U.LEVEL_UPDATED, {
			details: o,
			level: a
		}), this.state === Q.WAITING_LEVEL) {
			if (this.waitForCdnTuneIn(o)) return;
			this.state = Q.IDLE;
		}
		i && o.live && this.synchronizeToLiveEdge(o);
		for (let e in this.initPTS) {
			if (+e >= o.startCC) break;
			delete this.initPTS[e];
		}
		this.tick();
	}
	synchronizeToLiveEdge(e) {
		let { config: t, media: n } = this;
		if (!n) return;
		let r = this.hls.liveSyncPosition, i = this.playhead, a = e.fragmentStart, o = e.edge, s = i >= a - t.maxFragLookUpTolerance && i <= o;
		if (r !== null && n.duration > r && (i < r || !s)) {
			let a = t.liveMaxLatencyDuration === void 0 ? t.liveMaxLatencyDurationCount * e.targetduration : t.liveMaxLatencyDuration;
			if ((!s && n.readyState < 4 || i < o - a) && (this._hasEnoughToStart || (this.nextLoadPosition = r), n.readyState)) {
				if (this.warn(`Playback: ${i} is located too far from the end of live sliding playlist: ${o}, reset currentTime to : ${r}`), this.config.liveSyncMode === "buffered") {
					var c;
					let e = Z.bufferInfo(n, r, 0);
					if (!((c = e.buffered) != null && c.length) || e.start <= i) {
						n.currentTime = r;
						return;
					}
					let { nextStart: t } = Z.bufferedInfo(e.buffered, i, 0);
					t && (n.currentTime = t);
				} else n.currentTime = r;
			}
		}
	}
	_handleFragmentLoadProgress(e) {
		let t = e.frag, { part: n, payload: r } = e, { levels: i } = this;
		if (!i) {
			this.warn(`Levels were reset while fragment load was in progress. Fragment ${t.sn} of level ${t.level} will not be buffered`);
			return;
		}
		let a = i[t.level];
		if (!a) {
			this.warn(`Level ${t.level} not found on progress`);
			return;
		}
		let o = a.details;
		if (!o) {
			this.warn(`Dropping fragment ${t.sn} of level ${t.level} after level details were reset`), this.fragmentTracker.removeFragment(t);
			return;
		}
		let s = a.videoCodec, c = o.PTSKnown || !o.live, l = t.initSegment?.data, u = this._getAudioCodec(a), d = this.transmuxer = this.transmuxer || new al(this.hls, G.MAIN, this._handleTransmuxComplete.bind(this), this._handleTransmuxerFlush.bind(this)), f = n ? n.index : -1, p = f !== -1, { decryptRange: m, byteRange: h } = ko(t, n, this.iframesOnly), g = new Po(t.level, t.sn, t.stats.chunkCount, h ? h.end - h.start : r.byteLength, f, p, t.duration, this.iframesOnly, m), _ = this.initPTS[t.cc];
		d.push(r, l, u, s, t, n, o.totalduration, c, g, _);
	}
	onAudioTrackSwitching(e, t) {
		let n = this.hls, r = this.altAudio !== ul.DISABLED;
		if (Mi(t.url, n)) this.altAudio = ul.SWITCHING;
		else {
			if (this.mediaBuffer !== this.media) {
				this.log("Switching on main audio, use media.buffered to schedule main fragment loading"), this.mediaBuffer = this.media;
				let e = this.fragCurrent;
				e && (this.log("Switching to main audio track, cancel main fragment load"), e.abortRequests(), this.fragmentTracker.removeFragment(e)), this.resetTransmuxer(), this.resetLoadingState();
			} else this.audioOnly && this.resetTransmuxer();
			if (r) {
				this.altAudio = ul.DISABLED, this.fragmentTracker.removeAllFragments(), n.once(U.BUFFER_FLUSHED, () => {
					this.hls && this.hls.trigger(U.AUDIO_TRACK_SWITCHED, t);
				}), n.trigger(U.BUFFER_FLUSHING, {
					startOffset: 0,
					endOffset: 1e400,
					type: null
				});
				return;
			}
			n.trigger(U.AUDIO_TRACK_SWITCHED, t);
		}
	}
	onAudioTrackSwitched(e, t) {
		let n = Mi(t.url, this.hls);
		if (n) {
			let e = this.videoBuffer;
			e && this.mediaBuffer !== e && (this.log("Switching on alternate audio, use video.buffered to schedule main fragment loading"), this.mediaBuffer = e);
		}
		this.altAudio = n ? ul.SWITCHED : ul.DISABLED, this.tick();
	}
	onBufferCreated(e, t) {
		let n = t.tracks, r, i, a = !1;
		for (let e in n) {
			let t = n[e];
			if (t.id === "main") {
				if (i = e, r = t, e === "video") {
					let t = n[e];
					t && (this.videoBuffer = t.buffer);
				}
			} else a = !0;
		}
		a && r ? (this.log(`Alternate track found, use ${i}.buffered to schedule main fragment loading`), this.mediaBuffer = r.buffer) : this.mediaBuffer = this.media;
	}
	onFragBuffered(e, t) {
		let { frag: n, part: r } = t, i = n.type === G.MAIN;
		if (i) {
			if (this.fragContextChanged(n)) {
				this.warn(`Fragment ${n.sn}${r ? " p: " + r.index : ""} of level ${n.level} finished buffering, but was aborted. state: ${this.state}`), this.state === Q.PARSED && (this.state = Q.IDLE);
				return;
			}
			let e = !1;
			if (zt(n) && (e = !!n.gap && !n.tagList.some((e) => e[0] === "GAP")), this.fragBufferedComplete(n, r), e) {
				n.stats.retry++;
				let e = this.levels?.[n.level];
				e && e.fragmentError++;
			}
		}
		let a = this.media;
		a && (!this._hasEnoughToStart && Z.getBuffered(a).length && (this.seekToStartPos(), this._hasEnoughToStart = !0), i && this.tick());
	}
	get hasEnoughToStart() {
		return this._hasEnoughToStart;
	}
	onError(e, t) {
		if (t.fatal) this.state = Q.ERROR;
		else switch (t.details) {
			case H.FRAG_GAP:
			case H.FRAG_PARSING_ERROR:
			case H.FRAG_DECRYPT_ERROR:
			case H.FRAG_LOAD_ERROR:
			case H.FRAG_LOAD_TIMEOUT:
			case H.KEY_LOAD_ERROR:
			case H.KEY_LOAD_TIMEOUT:
				this.onFragmentOrKeyLoadError(G.MAIN, t);
				break;
			case H.LEVEL_LOAD_ERROR:
			case H.LEVEL_LOAD_TIMEOUT:
			case H.LEVEL_PARSING_ERROR:
				!t.levelRetry && this.state === Q.WAITING_LEVEL && t.context?.type === W.LEVEL && (this.state = Q.IDLE);
				break;
			case H.BUFFER_APPEND_NO_PROGRESS:
				if (t.parent !== "main") return;
				t.frag && (t.appendsWithoutProgress || 0) >= this.config.appendErrorMaxRetry && (this.warn(`Marking fragment ${t.frag.sn} of level ${t.frag.level} as a gap after ${t.appendsWithoutProgress} appends without buffered range growth, to prevent loop loading`), this.fragmentTracker.addAsGap(t.frag));
				break;
			case H.MEDIA_SOURCE_REQUIRES_RESET:
				this.onSourceBufferError(G.MAIN, t);
				break;
			case H.BUFFER_ADD_CODEC_ERROR:
			case H.BUFFER_APPEND_ERROR:
				if (t.parent !== "main") return;
				this.reduceLengthAndFlushBuffer(t) && this.resetLoadingState();
				break;
			case H.BUFFER_FULL_ERROR:
				if (t.parent !== "main") return;
				this.reduceLengthAndFlushBuffer(t) && (!this.config.interstitialsController && this.config.assetPlayerId ? this._hasEnoughToStart = !0 : this.flushMainBuffer(0, 1e400));
				break;
			case H.INTERNAL_EXCEPTION: this.recoverWorkerError(t);
		}
	}
	onFragLoadEmergencyAborted() {
		this.state = Q.IDLE, this._hasEnoughToStart || (this.startFragRequested = !1, this.nextLoadPosition = this.lastCurrentTime), this.tickImmediate();
	}
	onBufferFlushed(e, { type: t }) {
		if (t !== K.AUDIO || !this.altAudio) {
			let e = (t === K.VIDEO ? this.videoBuffer : this.mediaBuffer) || this.media;
			e && (this.afterBufferFlushed(e, t), this.tick());
		}
	}
	onLevelsUpdated(e, t) {
		this.level > -1 && this.fragCurrent && (this.level = this.fragCurrent.level, this.level === -1 && this.resetWhenMissingContext(this.fragCurrent)), this.levels = t.levels;
	}
	swapAudioCodec() {
		this.audioCodecSwap = !this.audioCodecSwap;
	}
	seekToStartPos() {
		let { media: e } = this;
		if (!e) return;
		let t = e.currentTime, n = this.startPosition;
		if (n >= 0 && t < n) {
			if (e.seeking) {
				this.log(`could not seek to ${n}, already seeking at ${t}`);
				return;
			}
			let r = this.timelineOffset;
			r && n && (n += r);
			let i = this.getLevelDetails(), a = Z.getBuffered(e), o = a.length ? a.start(0) : 0, s = o - n, c = Math.max(this.config.maxBufferHole, this.config.maxFragLookUpTolerance);
			(this.config.startOnSegmentBoundary || s > 0 && (s < c || this.loadingParts && s < 2 * (i?.partTarget || 0))) && (this.log(`adjusting start position by ${s} to match buffer start`), n += s, this.startPosition = n), t < n && (this.log(`seek to target start position ${n} from current time ${t} buffer start ${o}`), e.currentTime = n);
		}
	}
	_getAudioCodec(e) {
		let t = this.config.defaultAudioCodec || e.audioCodec;
		return this.audioCodecSwap && t && (this.log("Swapping audio codec"), t = t.indexOf("mp4a.40.5") === -1 ? "mp4a.40.5" : "mp4a.40.2"), t;
	}
	_loadBitrateTestFrag(e, t) {
		e.bitrateTest = !0, this._doFragLoad(e, t).then((e) => {
			let { hls: n } = this, r = e?.frag;
			if (!r || this.fragContextChanged(r)) return;
			t.fragmentError = 0, this.state = Q.IDLE, this.startFragRequested = !1, this.bitrateTest = !1;
			let i = r.stats;
			i.parsing.start = i.parsing.end = i.buffering.start = i.buffering.end = self.performance.now(), n.trigger(U.FRAG_LOADED, e), r.bitrateTest = !1;
		}).catch((t) => {
			this.state !== Q.STOPPED && this.state !== Q.ERROR && (this.warn(t), this.resetFragmentLoading(e));
		});
	}
	_handleTransmuxComplete(e) {
		let t = this.playlistType, { hls: n } = this, { remuxResult: r, chunkMeta: i } = e, a = this.getCurrentContext(i);
		if (!a) {
			this.resetWhenMissingContext(i);
			return;
		}
		let { frag: o, part: s, level: c } = a, { video: l, text: u, id3: d, initSegment: f } = r, { details: p } = c, m = this.altAudio ? void 0 : r.audio;
		if (this.fragContextChanged(o)) this.fragmentTracker.removeFragment(o);
		else {
			if (this.state = Q.PARSING, f) {
				let e = f.tracks;
				if (e) {
					let r = o.initSegment || o;
					if (this.unhandledEncryptionError(f, o)) return;
					this._bufferInitSegment(c, e, r, i), n.trigger(U.FRAG_PARSING_INIT_SEGMENT, {
						frag: r,
						id: t,
						tracks: e
					});
				}
				let r = f.initPTS, a = f.timescale, s = this.initPTS[o.cc];
				if (B(r) && (!s || s.baseTime !== r || s.timescale !== a)) {
					let e = f.trackId;
					this.initPTS[o.cc] = {
						baseTime: r,
						timescale: a,
						trackId: e
					};
					let i = Nc(this.initPTS);
					n.trigger(U.INIT_PTS_FOUND, {
						timestampOffsets: i,
						frag: o,
						id: t,
						initPTS: r,
						timescale: a,
						trackId: e
					});
				}
			}
			if (l && p) {
				m && l.type === "audiovideo" && this.logMuxedErr(o);
				let e = p.fragments[o.sn - 1 - p.startSN], t = o.sn === p.startSN, n = !e || o.cc > e.cc;
				if (r.independent !== !1) {
					let { startPTS: e, endPTS: r, startDTS: a, endDTS: c } = l;
					if (s) s.elementaryStreams[l.type] = {
						startPTS: e,
						endPTS: r,
						startDTS: a,
						endDTS: c
					};
					else if (l.firstKeyFrame && l.independent && i.id === 1 && !n && (this.couldBacktrack = !0), l.dropped && l.independent) {
						let i = this.getMainFwdBufferInfo(), a = (i ? i.end : this.getLoadPosition()) + this.config.maxBufferHole, s = l.firstKeyFramePTS ? l.firstKeyFramePTS : e;
						if (!t && a < s - this.config.maxBufferHole && !n) {
							this.backtrack(o);
							return;
						}
						n && (o.gap = !0), o.setElementaryStreamInfo(l.type, o.start, r, o.start, c, !0);
					} else t && e - (p.appliedTimelineOffset || 0) > es && (o.gap = !0);
					o.setElementaryStreamInfo(l.type, e, r, a, c), this.backtrackFragment &&= o, this.bufferFragmentData(l, o, s, i, t || n);
				} else if (t || n) o.gap = !0;
				else {
					this.backtrack(o);
					return;
				}
			}
			if (m) {
				let { startPTS: e, endPTS: t, startDTS: n, endDTS: r } = m;
				s && (s.elementaryStreams[K.AUDIO] = {
					startPTS: e,
					endPTS: t,
					startDTS: n,
					endDTS: r
				}), o.setElementaryStreamInfo(K.AUDIO, e, t, n, r), this.bufferFragmentData(m, o, s, i);
			}
			if (p && d != null && d.samples.length) {
				let e = {
					id: t,
					frag: o,
					details: p,
					samples: d.samples
				};
				n.trigger(U.FRAG_PARSING_METADATA, e);
			}
			if (p && u) {
				let e = {
					id: t,
					frag: o,
					details: p,
					samples: u.samples
				};
				n.trigger(U.FRAG_PARSING_USERDATA, e);
			}
		}
	}
	logMuxedErr(e) {
		this.warn(`${zt(e) ? "Media" : "Init"} segment with muxed audiovideo where only video expected: ${e.url}`);
	}
	_bufferInitSegment(e, t, n, r) {
		if (this.state !== Q.PARSING) return;
		this.audioOnly = !!t.audio && !t.video, this.altAudio && !this.audioOnly && (delete t.audio, t.audiovideo && this.logMuxedErr(n));
		let { audio: i, video: a, audiovideo: o } = t;
		if (i) {
			let n = e.audioCodec, r = li(i.codec, n);
			if (r === "mp4a" && (r = "mp4a.40.5"), this.audioCodecSwitch) {
				r &&= r.indexOf("mp4a.40.5") === -1 ? "mp4a.40.5" : "mp4a.40.2";
				let e = i.metadata;
				e && "channelCount" in e && (e.channelCount || 1) !== 1 && !Jr() && (r = "mp4a.40.5");
			}
			r && r.indexOf("mp4a.40.5") !== -1 && Xr() && i.container !== "audio/mpeg" && (r = "mp4a.40.2", this.log(`Android: force audio codec to ${r}`)), n && n !== r && this.log(`Swapping manifest audio codec "${n}" for "${r}"`), i.levelCodec = r, i.id = G.MAIN, this.log(`Init audio buffer, container:${i.container}, codecs[selected/level/parsed]=[${r || ""}/${n || ""}/${i.codec}]`), delete t.audiovideo;
		}
		if (a) {
			a.levelCodec = e.videoCodec, a.id = G.MAIN;
			let n = a.codec;
			if (n?.length === 4) switch (n) {
				case "hvc1":
				case "hev1":
					a.codec = "hvc1.1.6.L120.90";
					break;
				case "av01":
					a.codec = "av01.0.04M.08";
					break;
				case "avc1": a.codec = "avc1.42e01e";
			}
			this.log(`Init video buffer, container:${a.container}, codecs[level/parsed]=[${e.videoCodec || ""}/${n}]${a.codec === n ? "" : " parsed-corrected=" + a.codec}${a.supplemental ? " supplemental=" + a.supplemental : ""}`), delete t.audiovideo;
		}
		o && (this.iframesOnly && this.logMuxedErr(n), this.log(`Init audiovideo buffer, container:${o.container}, codecs[level/parsed]=[${e.codecs}/${o.codec}]`), delete t.video, delete t.audio);
		let s = Object.keys(t);
		if (s.length) {
			if (this.hls.trigger(U.BUFFER_CODECS, t), !this.hls) return;
			s.forEach((e) => {
				let i = t[e].initSegment;
				i != null && i.byteLength && this.hls.trigger(U.BUFFER_APPENDING, {
					type: e,
					data: i,
					frag: n,
					part: null,
					chunkMeta: r,
					parent: n.type
				});
			});
		}
		this.tickImmediate();
	}
	getMainFwdBufferInfo() {
		let e = this.getBufferOutput();
		return this.getFwdBufferInfo(e, G.MAIN);
	}
	get maxBufferLength() {
		let { levels: e, level: t } = this, n = e?.[t];
		return n ? this.getMaxBufferLength(n.maxBitrate) : this.config.maxBufferLength;
	}
	backtrack(e) {
		this.couldBacktrack = !0, this.backtrackFragment = e, this.resetTransmuxer(), this.flushBufferGap(e), this.fragmentTracker.removeFragment(e), this.fragPrevious = null, this.nextLoadPosition = e.start, this.state = Q.IDLE;
	}
	get nextLevel() {
		let e = this.nextBufferedFrag;
		return e ? e.level : -1;
	}
	get currentFrag() {
		if (this.fragPlaying) return this.fragPlaying;
		let e = this.media?.currentTime || this.lastCurrentTime;
		return B(e) ? this.getAppendedFrag(e) : null;
	}
	get currentProgramDateTime() {
		let e = this.media?.currentTime || this.lastCurrentTime;
		if (B(e)) {
			let t = this.getLevelDetails(), n = this.currentFrag || (t ? Ii(null, t.fragments, e) : null);
			if (n) {
				let t = n.programDateTime;
				if (t !== null) {
					let r = t + (e - n.start) * 1e3;
					return new Date(r);
				}
			}
		}
		return null;
	}
	get currentLevel() {
		let e = this.currentFrag;
		return e ? e.level : -1;
	}
	get nextBufferedFrag() {
		let e = this.currentFrag;
		return e ? this.followingBufferedFrag(e) : null;
	}
	get forceStartLoad() {
		return this._forceStartLoad;
	}
}, pl = class {
	constructor() {
		this.requestTimeout = void 0, this.retryTimeout = void 0, this.retryDelay = 0, this.config = null, this.callbacks = null, this.context = null, this.stats = new Lt();
	}
	destroy() {
		this.callbacks = this.context = this.config = null, this.abortInternal(), this.stats = null;
	}
	load(e, t, n) {
		let r = this.stats;
		if (r.loading.start) throw Error("Loader can only be used once.");
		r.loading.start = self.performance.now(), this.context = e, this.config = t, this.callbacks = n, this.loadInternal();
	}
	abort() {
		var e;
		this.abortInternal(), (e = this.callbacks) != null && e.onAbort && this.callbacks.onAbort(this.stats, this.context, this.getNetworkDetails());
	}
	loadtimeout() {
		if (!this.config) return;
		let e = this.config.loadPolicy.timeoutRetry;
		if (an(e, this.stats.retry, !0)) this.retry(e);
		else {
			q.warn(`timeout while loading ${this.context?.url}`);
			let e = this.callbacks;
			e && (this.abortInternal(), e.onTimeout(this.stats, this.context, this.getNetworkDetails()));
		}
	}
	retry(e) {
		let { context: t, stats: n } = this;
		this.retryDelay = nn(e, n.retry), n.retry++, q.warn(`${status ? "HTTP Status " + status : "Timeout"} while loading ${t?.url}, retrying ${n.retry}/${e.maxNumRetry} in ${this.retryDelay}ms`), this.abortInternal(), this.resetInternalLoader(), self.clearTimeout(this.retryTimeout), this.retryTimeout = self.setTimeout(() => this.loadInternal(), this.retryDelay);
	}
}, ml = class {
	constructor() {
		this.chunks = [], this.dataLength = 0;
	}
	push(e) {
		this.chunks.push(e), this.dataLength += e.length;
	}
	flush() {
		let { chunks: e, dataLength: t } = this, n;
		if (e.length) n = e.length === 1 ? e[0] : hl(e, t);
		else return /* @__PURE__ */ new Uint8Array();
		return this.reset(), n;
	}
	reset() {
		this.chunks.length = 0, this.dataLength = 0;
	}
};
function hl(e, t) {
	let n = new Uint8Array(t), r = 0;
	for (let t = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
function gl() {
	if (self.fetch && self.AbortController && self.ReadableStream && self.Request) try {
		return new self.ReadableStream({}), !0;
	} catch {}
	return !1;
}
var _l = /(\d+)-(\d+)\/(\d+)/, vl = class extends pl {
	constructor(e) {
		super(), this.fetchSetup = void 0, this.request = null, this.response = null, this.controller = null, this.fetchSetup = e.fetchSetup || Sl;
	}
	destroy() {
		this.request = null, super.destroy(), this.response = null, this.controller = null, this.fetchSetup = null;
	}
	abortInternal() {
		self.clearTimeout(this.retryTimeout), this.controller && !this.stats.loading.end && (this.stats.aborted = !0, this.controller.abort());
	}
	getNetworkDetails() {
		return this.response;
	}
	resetInternalLoader() {
		this.response = null;
	}
	loadInternal() {
		let { config: e, context: t, stats: n } = this;
		if (!e || !t) return;
		n.loading.first = 0, n.loaded = 0, n.aborted = !1, this.controller = new self.AbortController();
		let r = yl(t, this.controller.signal), i = t.responseType === "arraybuffer", a = i ? "byteLength" : "length", { maxTimeToFirstByteMs: o, maxLoadTimeMs: s } = e.loadPolicy;
		this.request = this.fetchSetup(t, r), self.clearTimeout(this.requestTimeout), e.timeout = o && B(o) ? o : s, this.requestTimeout = self.setTimeout(() => {
			this.loadtimeout();
		}, e.timeout), (tl(this.request) ? this.request.then(self.fetch) : self.fetch(this.request)).then((r) => {
			this.response = r;
			let a = Math.max(self.performance.now(), n.loading.start);
			if (self.clearTimeout(this.requestTimeout), e.timeout = s, this.requestTimeout = self.setTimeout(() => {
				this.loadtimeout();
			}, s - (a - n.loading.start)), !r.ok) {
				let { status: e, statusText: t } = r;
				throw new Cl(t || "fetch, bad network response", e, r);
			}
			n.loading.first = a, n.total = xl(r.headers) || n.total;
			let o = this.callbacks?.onProgress;
			return o && B(e.highWaterMark) ? this.loadProgressively(r, n, t, e.highWaterMark, o) : i ? r.arrayBuffer() : t.responseType === "json" ? r.json() : r.text();
		}).then((r) => {
			var i;
			let o = this.response;
			if (!o) throw Error("loader destroyed");
			self.clearTimeout(this.requestTimeout), n.loading.end = Math.max(self.performance.now(), n.loading.first);
			let s = r[a];
			s && (n.loaded = n.total = s);
			let c = {
				url: o.url,
				data: r,
				code: o.status
			}, l = this.callbacks?.onProgress;
			l && !B(e.highWaterMark) && l(n, t, r, o), (i = this.callbacks) == null || i.onSuccess(c, n, t, o);
		}).catch((r) => {
			if (self.clearTimeout(this.requestTimeout), n.aborted) return;
			let i = r && r.code || 0, a = r ? r.message : null, o = e.loadPolicy.errorRetry;
			if (an(o, n.retry, !1, {
				url: t.url,
				data: void 0,
				code: i
			})) this.retry(o);
			else {
				var s;
				q.error(`${i} while loading ${t.url}`), (s = this.callbacks) == null || s.onError({
					code: i,
					text: a
				}, t, r ? r.details : null, n);
			}
		});
	}
	getCacheAge() {
		let e = null;
		if (this.response) {
			let t = this.response.headers.get("age");
			e = t ? parseFloat(t) : null;
		}
		return e;
	}
	getResponseHeader(e) {
		return this.response ? this.response.headers.get(e) : null;
	}
	loadProgressively(e, t, n, r = 0, i) {
		let a = new ml(), o = e.body.getReader(), s = () => o.read().then((o) => {
			if (o.done) return a.dataLength && i(t, n, a.flush().buffer, e), Promise.resolve(/* @__PURE__ */ new ArrayBuffer(0));
			let c = o.value, l = c.length;
			return t.loaded += l, l < r || a.dataLength ? (a.push(c), a.dataLength >= r && i(t, n, a.flush().buffer, e)) : i(t, n, c.buffer, e), s();
		}).catch(() => Promise.reject());
		return s();
	}
};
function yl(e, t) {
	let n = {
		method: "GET",
		mode: "cors",
		credentials: "same-origin",
		signal: t,
		headers: new self.Headers(qt({}, e.headers))
	};
	return e.rangeEnd && n.headers.set("Range", "bytes=" + e.rangeStart + "-" + String(e.rangeEnd - 1)), n;
}
function bl(e) {
	let t = _l.exec(e);
	if (t) return parseInt(t[2]) - parseInt(t[1]) + 1;
}
function xl(e) {
	let t = e.get("Content-Range");
	if (t) {
		let e = bl(t);
		if (B(e)) return e;
	}
	let n = e.get("Content-Length");
	if (n) return parseInt(n);
}
function Sl(e, t) {
	return new self.Request(e.url, t);
}
var Cl = class extends Error {
	constructor(e, t, n) {
		super(e), this.code = void 0, this.details = void 0, this.code = t, this.details = n;
	}
}, wl = (e, t, n) => Math.max(t, Math.min(e, n)), Tl = /^age:\s*[\d.]+\s*$/im, El = class extends pl {
	constructor(e) {
		super(), this.xhrSetup = void 0, this.loader = null, this.xhrSetup = e.xhrSetup || null;
	}
	destroy() {
		super.destroy(), this.loader = null, this.xhrSetup = null;
	}
	abortInternal() {
		let e = this.loader;
		self.clearTimeout(this.requestTimeout), self.clearTimeout(this.retryTimeout), e && (e.onreadystatechange = null, e.onprogress = null, e.readyState !== 4 && (this.stats.aborted = !0, e.abort()));
	}
	getNetworkDetails() {
		return this.loader;
	}
	resetInternalLoader() {
		this.loader = null;
	}
	loadInternal() {
		let { config: e, context: t } = this;
		if (!e || !t) return;
		let n = this.loader = new self.XMLHttpRequest(), r = this.stats;
		r.loading.first = 0, r.loaded = 0, r.aborted = !1;
		let i = this.xhrSetup;
		i ? Promise.resolve().then(() => {
			if (!(this.loader !== n || this.stats.aborted)) return i.call(this, n, t.url, t);
		}).catch((e) => {
			if (!(this.loader !== n || this.stats.aborted)) return n.open("GET", t.url, !0), i.call(this, n, t.url, t);
		}).then(() => {
			this.loader !== n || this.stats.aborted || this.openAndSendXhr(n, t, e);
		}).catch((e) => {
			var i;
			(i = this.callbacks) == null || i.onError({
				code: n.status,
				text: e.message
			}, t, n, r);
		}) : this.openAndSendXhr(n, t, e);
	}
	openAndSendXhr(e, t, n) {
		e.readyState || e.open("GET", t.url, !0);
		let r = t.headers, { maxTimeToFirstByteMs: i, maxLoadTimeMs: a } = n.loadPolicy;
		if (r) for (let t in r) e.setRequestHeader(t, r[t]);
		t.rangeEnd && e.setRequestHeader("Range", `bytes=${t.rangeStart}-${t.rangeEnd - 1}`), e.onreadystatechange = this.readystatechange.bind(this), e.onprogress = this.loadprogress.bind(this), e.responseType = t.responseType, self.clearTimeout(this.requestTimeout), n.timeout = i && B(i) ? i : a, this.requestTimeout = self.setTimeout(this.loadtimeout.bind(this), n.timeout), e.send();
	}
	readystatechange() {
		let { context: e, loader: t, stats: n } = this;
		if (!e || !t) return;
		let r = t.readyState, i = this.config;
		if (!n.aborted && r >= 2 && (n.loading.first === 0 && (n.loading.first = Math.max(self.performance.now(), n.loading.start), i.timeout !== i.loadPolicy.maxLoadTimeMs && (self.clearTimeout(this.requestTimeout), i.timeout = i.loadPolicy.maxLoadTimeMs, this.requestTimeout = self.setTimeout(this.loadtimeout.bind(this), i.loadPolicy.maxLoadTimeMs - (n.loading.first - n.loading.start)))), r === 4)) {
			self.clearTimeout(this.requestTimeout), t.onreadystatechange = null, t.onprogress = null;
			let r = t.status, s = t.responseType === "text" ? t.responseText : null;
			if (r >= 200 && r < 300) {
				let i = s ?? t.response;
				if (i != null) {
					var a;
					n.loading.end = Math.max(self.performance.now(), n.loading.first);
					let o = t.responseType === "arraybuffer" ? i.byteLength : i.length;
					n.loaded = n.total = o, n.bwEstimate = n.total * 8e3 / (n.loading.end - n.loading.first);
					let s = this.callbacks?.onProgress;
					s && s(n, e, i, t);
					let c = {
						url: t.responseURL,
						data: i,
						code: r
					};
					e.rangeEnd && o !== e.rangeEnd - e.rangeStart && q.warn(`Payload length ${o} does not match requested Range: bytes=${e.rangeStart}-${e.rangeEnd - 1}`), (a = this.callbacks) == null || a.onSuccess(c, n, e, t);
					return;
				}
			}
			let c = i.loadPolicy.errorRetry;
			if (an(c, n.retry, !1, {
				url: e.url,
				data: void 0,
				code: r
			})) this.retry(c);
			else {
				var o;
				q.error(`${r} while loading ${e.url}`), (o = this.callbacks) == null || o.onError({
					code: r,
					text: t.statusText
				}, e, t, n);
			}
		}
	}
	loadprogress(e) {
		let t = this.stats;
		t.loaded = e.loaded, e.lengthComputable && (t.total = e.total);
	}
	getCacheAge() {
		let e = null;
		if (this.loader && Tl.test(this.loader.getAllResponseHeaders())) {
			let t = this.loader.getResponseHeader("age");
			e = t ? parseFloat(t) : null;
		}
		return e;
	}
	getResponseHeader(e) {
		return this.loader && RegExp(`^${e}:\\s*[\\d.]+\\s*$`, "im").test(this.loader.getAllResponseHeaders()) ? this.loader.getResponseHeader(e) : null;
	}
}, Dl = {
	maxTimeToFirstByteMs: 8e3,
	maxLoadTimeMs: 2e4,
	timeoutRetry: null,
	errorRetry: null
}, Ol = Yt(Yt({
	autoStartLoad: !0,
	startPosition: -1,
	defaultAudioCodec: void 0,
	debug: !1,
	capLevelOnFPSDrop: !1,
	capLevelToPlayerSize: !1,
	ignoreDevicePixelRatio: !1,
	maxDevicePixelRatio: 1e400,
	preferManagedMediaSource: !1,
	initialLiveManifestSize: 1,
	maxBufferLength: 30,
	backBufferLength: 1e400,
	frontBufferFlushThreshold: 1e400,
	loopBackBufferFlush: void 0,
	startOnSegmentBoundary: !1,
	nextAudioTrackBufferFlushForwardOffset: .25,
	maxBufferSize: 6e7,
	maxFragLookUpTolerance: .25,
	maxBufferHole: .1,
	detectStallWithCurrentTimeMs: 1250,
	highBufferWatchdogPeriod: 2,
	nudgeOffset: .1,
	nudgeMaxRetry: 3,
	nudgeOnVideoHole: !0,
	skipBufferHolePadding: .1,
	liveSyncMode: "edge",
	liveSyncDurationCount: 3,
	liveSyncOnStallIncrease: 1,
	liveMaxLatencyDurationCount: 1e400,
	liveMaxUnchangedPlaylistRefresh: 1e400,
	liveSyncDuration: void 0,
	liveMaxLatencyDuration: void 0,
	maxLiveSyncPlaybackRate: 1,
	liveDurationInfinity: !1,
	liveBackBufferLength: null,
	maxMaxBufferLength: 600,
	enableWorker: !0,
	workerPath: null,
	enableSoftwareAES: !0,
	startLevel: void 0,
	startFragPrefetch: !1,
	fpsDroppedMonitoringPeriod: 5e3,
	fpsDroppedMonitoringThreshold: .2,
	appendErrorMaxRetry: 3,
	appendTimeout: 1e400,
	ignorePlaylistParsingErrors: !1,
	loader: El,
	fLoader: void 0,
	pLoader: void 0,
	xhrSetup: void 0,
	licenseXhrSetup: void 0,
	licenseResponseCallback: void 0,
	stretchShortVideoTrack: !1,
	maxAudioFramesDrift: 1,
	forceKeyFrameOnDiscontinuity: !0,
	handleMpegTsVideoIntegrityErrors: "process",
	abrEwmaFastLive: 3,
	abrEwmaSlowLive: 9,
	abrEwmaFastVoD: 3,
	abrEwmaSlowVoD: 9,
	abrEwmaDefaultEstimate: 5e5,
	abrEwmaDefaultEstimateMax: 5e6,
	abrBandWidthFactor: .95,
	abrBandWidthUpFactor: .7,
	abrMaxWithRealBitrate: !1,
	abrSwitchInterval: 0,
	maxStarvationDelay: 4,
	maxLoadingDelay: 4,
	minAutoBitrate: 0,
	emeEnabled: !1,
	widevineLicenseUrl: void 0,
	drmSystems: {},
	drmSystemOptions: {},
	requestMediaKeySystemAccessFunc: null,
	requireKeySystemAccessOnStart: !1,
	reuseKeySessions: !1,
	testBandwidth: !0,
	progressive: !1,
	lowLatencyMode: !0,
	cmcd: void 0,
	enableDateRangeMetadataCues: !0,
	enableEmsgMetadataCues: !0,
	enableEmsgKLVMetadata: !1,
	enableID3MetadataCues: !0,
	emsgKLVSchemaUri: void 0,
	enableInterstitialPlayback: !1,
	interstitialAppendInPlace: !0,
	interstitialLiveLookAhead: 10,
	iframeCacheLimit: 2097152,
	useMediaCapabilities: !1,
	preserveManualLevelOnError: !1,
	errorPenaltyExpireMs: 0,
	certLoadPolicy: { default: Dl },
	keyLoadPolicy: { default: {
		maxTimeToFirstByteMs: 8e3,
		maxLoadTimeMs: 2e4,
		timeoutRetry: {
			maxNumRetry: 1,
			retryDelayMs: 1e3,
			maxRetryDelayMs: 2e4,
			backoff: "linear"
		},
		errorRetry: {
			maxNumRetry: 8,
			retryDelayMs: 1e3,
			maxRetryDelayMs: 2e4,
			backoff: "linear"
		}
	} },
	manifestLoadPolicy: { default: {
		maxTimeToFirstByteMs: 1e400,
		maxLoadTimeMs: 2e4,
		timeoutRetry: {
			maxNumRetry: 2,
			retryDelayMs: 0,
			maxRetryDelayMs: 0
		},
		errorRetry: {
			maxNumRetry: 1,
			retryDelayMs: 1e3,
			maxRetryDelayMs: 8e3
		}
	} },
	playlistLoadPolicy: { default: {
		maxTimeToFirstByteMs: 1e4,
		maxLoadTimeMs: 2e4,
		timeoutRetry: {
			maxNumRetry: 2,
			retryDelayMs: 0,
			maxRetryDelayMs: 0
		},
		errorRetry: {
			maxNumRetry: 2,
			retryDelayMs: 1e3,
			maxRetryDelayMs: 8e3
		}
	} },
	fragLoadPolicy: { default: {
		maxTimeToFirstByteMs: 1e4,
		maxLoadTimeMs: 12e4,
		timeoutRetry: {
			maxNumRetry: 4,
			retryDelayMs: 0,
			maxRetryDelayMs: 0
		},
		errorRetry: {
			maxNumRetry: 6,
			retryDelayMs: 1e3,
			maxRetryDelayMs: 8e3
		}
	} },
	steeringManifestLoadPolicy: { default: {
		maxTimeToFirstByteMs: 1e4,
		maxLoadTimeMs: 2e4,
		timeoutRetry: {
			maxNumRetry: 2,
			retryDelayMs: 0,
			maxRetryDelayMs: 0
		},
		errorRetry: {
			maxNumRetry: 1,
			retryDelayMs: 1e3,
			maxRetryDelayMs: 8e3
		}
	} },
	interstitialAssetListLoadPolicy: { default: Dl },
	manifestLoadingTimeOut: 1e4,
	manifestLoadingMaxRetry: 1,
	manifestLoadingRetryDelay: 1e3,
	manifestLoadingMaxRetryTimeout: 64e3,
	levelLoadingTimeOut: 1e4,
	levelLoadingMaxRetry: 4,
	levelLoadingRetryDelay: 1e3,
	levelLoadingMaxRetryTimeout: 64e3,
	fragLoadingTimeOut: 2e4,
	fragLoadingMaxRetry: 6,
	fragLoadingRetryDelay: 1e3,
	fragLoadingMaxRetryTimeout: 64e3,
	streamController: fl,
	abrController: Ni,
	bufferController: ao,
	capLevelController: Wo,
	errorController: Wi,
	fpsController: Yo,
	id3TrackController: gs,
	gapController: ns,
	latencyController: _s
}, kl()), {}, {
	subtitleStreamController: void 0,
	subtitleTrackController: void 0,
	timelineController: void 0,
	audioStreamController: void 0,
	audioTrackController: void 0,
	emeController: void 0,
	cmcdController: void 0,
	contentSteeringController: Ko,
	iframeController: void 0,
	interstitialsController: void 0
});
function kl() {
	return {
		cueHandler: Cn,
		enableWebVTT: !1,
		enableIMSC1: !1,
		enableCEA708Captions: !1,
		captionsTextTrack1Label: "English",
		captionsTextTrack1LanguageCode: "en",
		captionsTextTrack2Label: "Spanish",
		captionsTextTrack2LanguageCode: "es",
		captionsTextTrack3Label: "Unknown CC",
		captionsTextTrack3LanguageCode: "",
		captionsTextTrack4Label: "Unknown CC",
		captionsTextTrack4LanguageCode: "",
		renderTextTracksNatively: !0
	};
}
function Al(e, t, n) {
	if ((t.liveSyncDurationCount || t.liveMaxLatencyDurationCount) && (t.liveSyncDuration || t.liveMaxLatencyDuration)) throw Error("Illegal hls.js config: don't mix up liveSyncDurationCount/liveMaxLatencyDurationCount and liveSyncDuration/liveMaxLatencyDuration");
	if (t.liveMaxLatencyDurationCount !== void 0 && (t.liveSyncDurationCount === void 0 || t.liveMaxLatencyDurationCount <= t.liveSyncDurationCount)) throw Error("Illegal hls.js config: \"liveMaxLatencyDurationCount\" must be greater than \"liveSyncDurationCount\"");
	if (t.liveMaxLatencyDuration !== void 0 && (t.liveSyncDuration === void 0 || t.liveMaxLatencyDuration <= t.liveSyncDuration)) throw Error("Illegal hls.js config: \"liveMaxLatencyDuration\" must be greater than \"liveSyncDuration\"");
	if (t.liveMaxUnchangedPlaylistRefresh !== void 0) {
		let e = t.liveMaxUnchangedPlaylistRefresh, r = wl(e, 2, 1e400);
		r !== e && n.warn(`hls.js config: "liveMaxUnchangedPlaylistRefresh" clamped from ${e} to ${r}.`), t.liveMaxUnchangedPlaylistRefresh = r;
	}
	let r = jl(e), i = [
		"manifest",
		"level",
		"frag"
	], a = [
		"TimeOut",
		"MaxRetry",
		"RetryDelay",
		"MaxRetryTimeout"
	];
	return i.forEach((e) => {
		let i = `${e === "level" ? "playlist" : e}LoadPolicy`, o = t[i] === void 0, s = [];
		a.forEach((n) => {
			let a = `${e}Loading${n}`, c = t[a];
			if (c !== void 0 && o) {
				s.push(a);
				let e = r[i].default;
				switch (t[i] = { default: e }, n) {
					case "TimeOut":
						e.maxLoadTimeMs = c, e.maxTimeToFirstByteMs = c;
						break;
					case "MaxRetry":
						e.errorRetry.maxNumRetry = c, e.timeoutRetry.maxNumRetry = c;
						break;
					case "RetryDelay":
						e.errorRetry.retryDelayMs = c, e.timeoutRetry.retryDelayMs = c;
						break;
					case "MaxRetryTimeout": e.errorRetry.maxRetryDelayMs = c, e.timeoutRetry.maxRetryDelayMs = c;
				}
			}
		}), s.length && n.warn(`hls.js config: "${s.join("\", \"")}" setting(s) are deprecated, use "${i}": ${Di(t[i])}`);
	}), Yt(Yt({}, r), t);
}
function jl(e) {
	return e && typeof e == "object" ? Array.isArray(e) ? e.map(jl) : Object.keys(e).reduce((t, n) => (t[n] = jl(e[n]), t), {}) : e;
}
function Ml(e, t) {
	let n = e.loader;
	n !== vl && n !== El ? (t.log("[config]: Custom loader detected, cannot enable progressive streaming"), e.progressive = !1) : gl() && (e.loader = vl, e.progressive = !0, e.enableSoftwareAES = !0, t.log("[config]: Progressive streaming enabled, using FetchLoader"));
}
var Nl = class extends qa {
	constructor(e, t) {
		super(e, "level-controller"), this._levels = [], this._firstLevel = -1, this._maxAutoLevel = -1, this._startLevel = void 0, this.currentLevel = null, this.currentLevelIndex = -1, this.manualLevelIndex = -1, this.steering = void 0, this.lastABRSwitchTime = -1, this._iframeVariants = [], this.onParsedComplete = void 0, this.steering = t, this._registerListeners();
	}
	_registerListeners() {
		let { hls: e } = this;
		e.on(U.MANIFEST_LOADING, this.onManifestLoading, this), e.on(U.MANIFEST_LOADED, this.onManifestLoaded, this), e.on(U.LEVEL_LOADED, this.onLevelLoaded, this), e.on(U.LEVELS_UPDATED, this.onLevelsUpdated, this), e.on(U.FRAG_BUFFERED, this.onFragBuffered, this), e.on(U.ERROR, this.onError, this);
	}
	_unregisterListeners() {
		let { hls: e } = this;
		e.off(U.MANIFEST_LOADING, this.onManifestLoading, this), e.off(U.MANIFEST_LOADED, this.onManifestLoaded, this), e.off(U.LEVEL_LOADED, this.onLevelLoaded, this), e.off(U.LEVELS_UPDATED, this.onLevelsUpdated, this), e.off(U.FRAG_BUFFERED, this.onFragBuffered, this), e.off(U.ERROR, this.onError, this);
	}
	destroy() {
		this._unregisterListeners(), this.steering = null, this.resetLevels(), super.destroy();
	}
	stopLoad() {
		this._levels.forEach((e) => {
			e.loadError = 0, e.fragmentError = 0;
		}), super.stopLoad();
	}
	resetLevels() {
		this._startLevel = void 0, this.manualLevelIndex = -1, this.currentLevelIndex = -1, this.currentLevel = null, this._levels = [], this._maxAutoLevel = -1, this._iframeVariants = [];
	}
	onManifestLoading(e, t) {
		this.resetLevels();
	}
	onManifestLoaded(e, t) {
		let n = this.hls.config.preferManagedMediaSource, r = [], i = {}, a = {}, o = !1, s = !1, c = !1, l = !1;
		t.levels.forEach((e) => {
			let t = e.attrs, u = Il(e, n), { audioCodec: d, videoCodec: f, imageCodec: p, width: m, height: h } = e;
			if (!u) {
				this.log(`Some or all CODECS not supported "${t.CODECS}"`);
				return;
			}
			o ||= !!(m && h), s ||= !!f, c ||= !!d, l ||= !!p;
			let { CODECS: g, "FRAME-RATE": _, "HDCP-LEVEL": v, "PATHWAY-ID": y, RESOLUTION: b, "VIDEO-RANGE": x } = t, S = `${y || "."}-${e.bitrate}-${b}-${_}-${g}-${x}-${v}`;
			if (!i[S]) {
				let t = this.createLevel(e);
				i[S] = t, a[S] = 1, r.push(t);
			} else if (i[S].uri !== e.url && !e.attrs["PATHWAY-ID"]) {
				let t = a[S] += 1;
				e.attrs["PATHWAY-ID"] = Array(t + 1).join(".");
				let n = this.createLevel(e);
				i[S] = n, r.push(n);
			} else e.iframes || (i[S].addGroupId("audio", t.AUDIO), i[S].addGroupId("text", t.SUBTITLES));
		}), this.filterAndSortMediaOptions(r, t, o, s, c, l);
	}
	createLevel(e) {
		let t = new Si(e), n = e.supplemental;
		if (n != null && n.videoCodec && !Fl(n.videoCodec, this.hls.config.preferManagedMediaSource)) {
			let e = /* @__PURE__ */ Error(`SUPPLEMENTAL-CODECS not supported "${n.videoCodec}"`);
			this.log(e.message), t.supportedResult = Sn.getUnsupportedResult(e, []);
		}
		return t;
	}
	filterAndSortMediaOptions(e, t, n, r, i, a) {
		let o = [], s = [], c = e, l = t.stats?.parsing || {}, u = this.hls.config.preferManagedMediaSource;
		if ((n || r) && i && (c = c.filter(({ videoCodec: e, videoRange: t, width: n, height: r }) => (!!e || !!(n && r)) && vi(t))), r && a && (c = c.filter((e) => !e.imageCodec)), c.length === 0) {
			Promise.resolve().then(() => {
				if (this.hls) {
					let e = "no level with compatible codecs found in manifest", n = e;
					t.levels.length && (n = `one or more CODECS in variant not supported: ${Di(t.levels.map((e) => e.attrs.CODECS).filter((e, t, n) => n.indexOf(e) === t))}`, this.warn(n), e += ` (${n})`);
					let r = Error(e);
					this.hls.trigger(U.ERROR, {
						type: V.MEDIA_ERROR,
						details: H.MANIFEST_INCOMPATIBLE_CODECS_ERROR,
						fatal: !0,
						url: t.url,
						error: r,
						reason: n
					});
				}
			}), l.end = performance.now();
			return;
		}
		t.audioTracks && (o = t.audioTracks.filter((e) => !e.audioCodec || Pl(e.audioCodec, u)), Ll(o)), t.subtitles && (s = t.subtitles, Ll(s));
		let d = c.slice(0);
		c.sort((e, t) => {
			if (e.attrs["HDCP-LEVEL"] !== t.attrs["HDCP-LEVEL"]) return (e.attrs["HDCP-LEVEL"] || "") > (t.attrs["HDCP-LEVEL"] || "") ? 1 : -1;
			if (n && e.height !== t.height) return e.height - t.height;
			if (e.frameRate !== t.frameRate) return e.frameRate - t.frameRate;
			if (e.videoRange !== t.videoRange) return _i.indexOf(e.videoRange) - _i.indexOf(t.videoRange);
			if (e.videoCodec !== t.videoCodec) {
				let n = ni(e.videoCodec), r = ni(t.videoCodec);
				if (n !== r) return r - n;
			}
			if (e.uri === t.uri && e.codecSet !== t.codecSet) {
				let n = ri(e.codecSet), r = ri(t.codecSet);
				if (n !== r) return r - n;
			}
			return e.averageBitrate === t.averageBitrate ? 0 : e.averageBitrate - t.averageBitrate;
		});
		let f = d[0];
		if (this.steering && (c = this.steering.filterParsedLevels(c), c.length !== d.length)) {
			for (let e = 0; e < d.length; e++) if (d[e].pathwayId === c[0].pathwayId) {
				f = d[e];
				break;
			}
		}
		this._levels = c;
		for (let e = 0; e < c.length; e++) if (c[e] === f) {
			this._firstLevel = e;
			let t = f.bitrate, n = this.hls.bandwidthEstimate;
			if (this.log(`manifest loaded, ${c.length} level(s) found, first bitrate: ${t}`), this.hls.userConfig?.abrEwmaDefaultEstimate === void 0) {
				let e = Math.min(t, this.hls.config.abrEwmaDefaultEstimateMax);
				e > n && n === this.hls.abrEwmaDefaultEstimate && (this.hls.bandwidthEstimate = e);
			}
			break;
		}
		let p = t.iframeVariants.filter((e) => Il(e, u));
		this._iframeVariants = p;
		let m = i && !r, h = this.hls.config, g = !!(h.audioStreamController && h.audioTrackController), _ = {
			levels: c,
			audioTracks: o,
			subtitleTracks: s,
			iframeVariants: p,
			sessionData: t.sessionData,
			sessionKeys: t.sessionKeys,
			firstLevel: this._firstLevel,
			stats: t.stats,
			audio: i,
			video: r,
			altAudio: g && !m && o.some((e) => !!e.url)
		};
		l.end = performance.now(), this.hls.trigger(U.MANIFEST_PARSED, _);
	}
	get iframeVariants() {
		return this._iframeVariants.length === 0 ? null : this._iframeVariants;
	}
	get levels() {
		return this._levels.length === 0 ? null : this._levels;
	}
	get loadLevelObj() {
		return this.currentLevel;
	}
	get level() {
		return this.currentLevelIndex;
	}
	set level(e) {
		let t = this._levels;
		if (t.length === 0) return;
		if (e < 0 || e >= t.length) {
			let n = /* @__PURE__ */ Error("invalid level idx"), r = e < 0;
			if (this.hls.trigger(U.ERROR, {
				type: V.OTHER_ERROR,
				details: H.LEVEL_SWITCH_ERROR,
				level: e,
				fatal: r,
				error: n,
				reason: n.message
			}), r) return;
			e = Math.min(e, t.length - 1);
		}
		let n = this.currentLevelIndex, r = this.currentLevel, i = r ? r.attrs["PATHWAY-ID"] : void 0, a = t[e], o = a.attrs["PATHWAY-ID"];
		if (this.currentLevelIndex = e, this.currentLevel = a, n === e && r && i === o) return;
		this.log(`Switching to level ${e} (${a.height ? a.height + "p " : ""}${a.videoRange ? a.videoRange + " " : ""}${a.codecSet ? a.codecSet + " " : ""}@${a.bitrate})${o ? " with Pathway " + o : ""} from level ${n}${i ? " with Pathway " + i : ""}`);
		let s = {
			level: e,
			attrs: a.attrs,
			details: a.details,
			bitrate: a.bitrate,
			averageBitrate: a.averageBitrate,
			maxBitrate: a.maxBitrate,
			realBitrate: a.realBitrate,
			width: a.width,
			height: a.height,
			codecSet: a.codecSet,
			audioCodec: a.audioCodec,
			videoCodec: a.videoCodec,
			audioGroups: a.audioGroups,
			subtitleGroups: a.subtitleGroups,
			loaded: a.loaded,
			loadError: a.loadError,
			fragmentError: a.fragmentError,
			name: a.name,
			id: a.id,
			uri: a.uri,
			url: a.url,
			urlId: 0,
			audioGroupIds: a.audioGroupIds,
			textGroupIds: a.textGroupIds
		};
		this.hls.trigger(U.LEVEL_SWITCHING, s);
		let c = a.details;
		if (!c || c.live) {
			let e = this.switchParams(a.uri, r?.details, c);
			this.loadPlaylist(e);
		}
	}
	get manualLevel() {
		return this.manualLevelIndex;
	}
	set manualLevel(e) {
		this.manualLevelIndex = e, this._startLevel === void 0 && (this._startLevel = e), e !== -1 && (this.level = e);
	}
	get firstLevel() {
		return this._firstLevel;
	}
	set firstLevel(e) {
		this._firstLevel = e;
	}
	get startLevel() {
		if (this._startLevel === void 0) {
			let e = this.hls.config.startLevel;
			return e === void 0 ? this.hls.firstAutoLevel : e;
		}
		return this._startLevel;
	}
	set startLevel(e) {
		this._startLevel = e;
	}
	get pathways() {
		return this.steering ? this.steering.pathways() : [];
	}
	get pathwayPriority() {
		return this.steering ? this.steering.pathwayPriority : null;
	}
	set pathwayPriority(e) {
		if (this.steering) {
			let t = this.steering.pathways(), n = e.filter((e) => t.indexOf(e) !== -1);
			if (e.length < 1) {
				this.warn(`pathwayPriority ${e} should contain at least one pathway from list: ${t}`);
				return;
			}
			this.steering.pathwayPriority = n;
		}
	}
	onError(e, t) {
		!t.fatal && t.context && t.context.type === W.LEVEL && t.context.level === this.level && this.checkRetry(t);
	}
	onFragBuffered(e, { frag: t }) {
		if (t.type === G.MAIN) {
			let e = t.elementaryStreams;
			if (!Object.keys(e).some((t) => !!e[t])) return;
			let n = this._levels[t.level];
			n != null && n.loadError && (this.log(`Resetting level error count of ${n.loadError} on frag buffered`), n.loadError = 0);
		}
	}
	onLevelLoaded(e, t) {
		var n;
		let { level: r, details: i } = t, a = t.levelInfo;
		if (!a) {
			var o;
			this.warn(`Invalid level index ${r}`), (o = t.deliveryDirectives) != null && o.skip && (i.deltaUpdateFailed = !0);
		} else if (a === this.currentLevel || t.withoutMultiVariant) {
			a.fragmentError === 0 && (a.loadError = 0);
			let e = a.details;
			e === t.details && e.advanced && (e = void 0), this.playlistLoaded(r, t, e);
		} else (n = t.deliveryDirectives) != null && n.skip && (i.deltaUpdateFailed = !0);
	}
	loadPlaylist(e) {
		super.loadPlaylist(), this.shouldLoadPlaylist(this.currentLevel) && this.scheduleLoading(this.currentLevel, e);
	}
	loadingPlaylist(e, t) {
		super.loadingPlaylist(e, t);
		let n = this.getUrlWithDirectives(e.uri, t), r = this.currentLevelIndex, i = e.attrs["PATHWAY-ID"], a = e.details, o = a?.age;
		this.log(`Loading level index ${r}${t?.msn === void 0 ? "" : " at sn " + t.msn + " part " + t.part}${i ? " Pathway " + i : ""}${o && a.live ? " age " + o.toFixed(1) + (a.type && " " + a.type || "") : ""} ${n}`), this.hls.trigger(U.LEVEL_LOADING, {
			url: n,
			level: r,
			levelInfo: e,
			pathwayId: e.attrs["PATHWAY-ID"],
			id: 0,
			deliveryDirectives: t || null
		});
	}
	get nextLoadLevel() {
		return this.manualLevelIndex === -1 ? this.hls.nextAutoLevel : this.manualLevelIndex;
	}
	set nextLoadLevel(e) {
		let t = this.currentLevelIndex;
		if (this.manualLevelIndex === -1 && e !== t && e !== -1) {
			let n = this.hls.config.abrSwitchInterval;
			if (n > 0) {
				let r = performance.now(), i = r - this.lastABRSwitchTime, a = n * 1e3;
				if (this.lastABRSwitchTime > -1 && i < a) {
					this.warn(`Preventing ABR level switch: ${t} -> ${e} (${Math.round(i)}ms < ${a}ms / ${n}s)`);
					return;
				}
				this.lastABRSwitchTime = r, this.log(`Allowing ABR level switch: ${t} -> ${e} (${Math.round(i)}ms >= ${a}ms / ${n}s)`);
			}
		}
		this.level = e, this.manualLevelIndex === -1 && (this.hls.nextAutoLevel = e);
	}
	removeLevel(e) {
		var t;
		if (this._levels.length === 1) return;
		let n = this._levels.filter((t, n) => n !== e || (this.steering && this.steering.removeLevel(t), t === this.currentLevel && (this.currentLevel = null, this.currentLevelIndex = -1, t.details && t.details.fragments.forEach((e) => e.level = -1)), !1));
		Wa(n), this._levels = n, this.currentLevelIndex > -1 && (t = this.currentLevel) != null && t.details && (this.currentLevelIndex = this.currentLevel.details.fragments[0].level), this.manualLevelIndex > -1 && (this.manualLevelIndex = this.currentLevelIndex);
		let r = n.length - 1;
		this._firstLevel = Math.min(this._firstLevel, r), this._startLevel &&= Math.min(this._startLevel, r), this.hls.trigger(U.LEVELS_UPDATED, { levels: n });
	}
	onLevelsUpdated(e, { levels: t }) {
		this._levels = t;
	}
	checkMaxAutoUpdated() {
		let { autoLevelCapping: e, maxAutoLevel: t, maxHdcpLevel: n } = this.hls;
		this._maxAutoLevel !== t && (this._maxAutoLevel = t, this.hls.trigger(U.MAX_AUTO_LEVEL_UPDATED, {
			autoLevelCapping: e,
			levels: this.levels,
			maxAutoLevel: t,
			minAutoLevel: this.hls.minAutoLevel,
			maxHdcpLevel: n
		}));
	}
};
function Pl(e, t) {
	return $r(e, "audio", t);
}
function Fl(e, t) {
	return $r(e, "video", t);
}
function Il(e, t) {
	let { audioCodec: n, videoCodec: r } = e;
	n && (e.audioCodec = n = si(n, t) || void 0), r &&= e.videoCodec = di(r);
	let { unknownCodecs: i } = e;
	return !(i?.length || n && !Pl(n, t) || r && !Fl(r, t));
}
function Ll(e) {
	let t = {};
	e.forEach((e) => {
		let n = e.groupId || "";
		e.id = t[n] = t[n] || 0, t[n]++;
	});
}
var Rl = class extends dn {
	constructor(e, t) {
		super("key-loader", t), this.config = void 0, this.keyLoaderInfo = {}, this.emeController = null, this.config = e;
	}
	abort(e) {
		for (let t in this.keyLoaderInfo) {
			let n = this.keyLoaderInfo[t].loader;
			if (n) {
				if (e && e !== n.context?.frag.type) return;
				n.abort();
			}
		}
	}
	destroy() {
		for (let e in this.keyLoaderInfo) {
			let t = this.keyLoaderInfo[e].loader;
			t && t.destroy();
		}
		this.emeController = null, this.keyLoaderInfo = {};
	}
	loadClear(e, t, n) {
		return this.emeController ? this.emeController.loadClear(e, t, n) : null;
	}
	load(e, t) {
		return !e.decryptdata && e.encrypted && this.emeController && this.config.emeEnabled ? this.emeController.selectKeySystemFormat(e).then((n) => this.loadInternal(e, t, n)) : this.loadInternal(e, t);
	}
	loadInternal(e, t, n) {
		let r = e.decryptdata;
		if (!r) {
			let t = /* @__PURE__ */ Error(n ? `Expected frag.decryptdata to be defined after setting format ${n}` : `Missing decryption data on fragment in onKeyLoading (emeEnabled with controller: ${this.emeController && this.config.emeEnabled})`);
			return Promise.reject(zl(e, H.KEY_LOAD_ERROR, t));
		}
		let i = e;
		switch (r.method) {
			case "SAMPLE-AES":
			case "SAMPLE-AES-CENC":
			case "SAMPLE-AES-CTR": return r.keyFormat === "identity" ? this.loadKeyHTTP(i) : t ? t.then(() => this.loadKeyEME(i)) : this.loadKeyEME(i);
			case "AES-128":
			case "AES-256":
			case "AES-256-CTR": return this.loadKeyHTTP(i);
			default: return Promise.reject(zl(e, H.KEY_LOAD_ERROR, /* @__PURE__ */ Error(`Key supplied with unsupported METHOD: "${r.method}"`)));
		}
	}
	loadKeyEME(e) {
		if (this.emeController && this.config.emeEnabled) {
			var t;
			if (!e.decryptdata.keyId && (t = e.initSegment) != null && t.data) {
				let t = wr(e.initSegment.data);
				if (t.length) {
					let n = t[0], r = e.decryptdata.uri;
					if (n.some((e) => e !== 0)) this.log(`Using keyId found in init segment ${rr(n)} keyUri: ${r}`), la.setKeyIdForUri(r, n);
					else {
						let e = la.addKeyIdForUri(r);
						this.log(`Patching empty keyId with ${rr(e)} keyUri: ${r}`), n = e;
					}
					e.decryptdata.keyId = n;
				}
			}
			return this.emeController.loadKey(e).then(() => ({
				frag: e,
				keyInfo: { decryptdata: e.decryptdata }
			}));
		}
		return Promise.reject(zl(e, H.KEY_LOAD_ERROR, /* @__PURE__ */ Error(`emeEnabled with controller: ${this.emeController && this.config.emeEnabled})`)));
	}
	loadKeyHTTP(e) {
		let t = e.decryptdata, n = t.uri;
		if (!n) return Promise.reject(zl(e, H.KEY_LOAD_ERROR, /* @__PURE__ */ Error(`Invalid key URI: "${n}"`)));
		let r = this.keyLoaderInfo[n];
		if (r) {
			if (r.decryptdata.key) return t.key = r.decryptdata.key, r.keyLoadPromise = null, Promise.resolve({
				frag: e,
				keyInfo: r
			});
			if (r.keyLoadPromise) return r.keyLoadPromise.then((n) => (t.key = r.decryptdata.key, Yt(Yt({}, n), {}, { frag: e })));
		}
		this.log(`Loading${t.keyId ? " keyId: " + rr(t.keyId) : ""} URI: ${t.uri} from ${e.type} ${e.level}`);
		let i = this.config, a = new i.loader(i);
		e.keyLoader = a;
		let o = this.keyLoaderInfo[n] = {
			decryptdata: t,
			keyLoadPromise: null,
			loader: a
		};
		return o.keyLoadPromise = new Promise((t, r) => {
			let s = {
				type: W.KEY,
				keyInfo: o,
				frag: e,
				responseType: "arraybuffer",
				url: n
			}, c = i.keyLoadPolicy.default, l = {
				loadPolicy: c,
				timeout: c.maxLoadTimeMs,
				maxRetry: 0,
				retryDelay: 0,
				maxRetryDelay: 0
			};
			a.load(s, l, {
				onSuccess: (e, n, i, a) => {
					let { frag: o, keyInfo: s, url: c } = i;
					if (!o.decryptdata || s !== this.keyLoaderInfo[c]) return this.resetLoader(i), r(zl(o, H.KEY_LOAD_ERROR, /* @__PURE__ */ Error("after key load, decryptdata unset or changed"), a));
					s.decryptdata.key = o.decryptdata.key = new Uint8Array(e.data), o.keyLoader = s.loader = s.keyLoadPromise = null, t({
						frag: o,
						keyInfo: s
					});
				},
				onError: (t, i, a, o) => {
					this.resetLoader(i), r(zl(e, H.KEY_LOAD_ERROR, /* @__PURE__ */ Error(`HTTP Error ${t.code} loading key ${t.text}`), a, Yt({
						url: n,
						data: void 0
					}, t)));
				},
				onTimeout: (t, n, i) => {
					this.resetLoader(n), r(zl(e, H.KEY_LOAD_TIMEOUT, /* @__PURE__ */ Error("key loading timed out"), i));
				},
				onAbort: (t, n, i) => {
					this.resetLoader(n), r(zl(e, H.INTERNAL_ABORTED, /* @__PURE__ */ Error("key loading aborted"), i));
				}
			});
		});
	}
	resetLoader(e) {
		let { frag: t, keyInfo: n, url: r } = e, i = n.loader;
		t.keyLoader === i && (t.keyLoader = n.loader = n.keyLoadPromise = null), delete this.keyLoaderInfo[r], i && i.destroy();
	}
};
function zl(e, t = H.KEY_LOAD_ERROR, n, r, i) {
	return new Mo({
		type: V.NETWORK_ERROR,
		details: t,
		fatal: !1,
		frag: e,
		response: i,
		error: n,
		networkDetails: r || null
	});
}
function Bl(e) {
	let { type: t } = e;
	switch (t) {
		case W.AUDIO_TRACK: return G.AUDIO;
		case W.SUBTITLE_TRACK: return G.SUBTITLE;
		default: return G.MAIN;
	}
}
function Vl(e, t) {
	let n = e.url;
	return (n === void 0 || n.indexOf("data:") === 0) && (n = t.url), n;
}
var Hl = class {
	constructor(e) {
		this.hls = void 0, this.loaders = Object.create(null), this.variableList = null, this.onManifestLoaded = this.checkAutostartLoad, this.hls = e, this.registerListeners();
	}
	startLoad(e) {}
	stopLoad() {
		this.destroyInternalLoaders();
	}
	registerListeners() {
		let { hls: e } = this;
		e.on(U.MANIFEST_LOADING, this.onManifestLoading, this), e.on(U.LEVEL_LOADING, this.onLevelLoading, this), e.on(U.AUDIO_TRACK_LOADING, this.onAudioTrackLoading, this), e.on(U.SUBTITLE_TRACK_LOADING, this.onSubtitleTrackLoading, this), e.on(U.LEVELS_UPDATED, this.onLevelsUpdated, this);
	}
	unregisterListeners() {
		let { hls: e } = this;
		e.off(U.MANIFEST_LOADING, this.onManifestLoading, this), e.off(U.LEVEL_LOADING, this.onLevelLoading, this), e.off(U.AUDIO_TRACK_LOADING, this.onAudioTrackLoading, this), e.off(U.SUBTITLE_TRACK_LOADING, this.onSubtitleTrackLoading, this), e.off(U.LEVELS_UPDATED, this.onLevelsUpdated, this);
	}
	createInternalLoader(e) {
		let t = this.hls.config, n = t.pLoader, r = t.loader, i = new (n || r)(t);
		return this.loaders[e.type] = i, i;
	}
	getInternalLoader(e) {
		return this.loaders[e.type];
	}
	resetInternalLoader(e) {
		this.loaders[e] && delete this.loaders[e];
	}
	destroyInternalLoaders() {
		for (let e in this.loaders) {
			let t = this.loaders[e];
			t && t.destroy(), this.resetInternalLoader(e);
		}
	}
	destroy() {
		this.variableList = null, this.unregisterListeners(), this.destroyInternalLoaders();
	}
	onManifestLoading(e, t) {
		let { url: n } = t;
		this.variableList = null, this.load({
			id: null,
			level: 0,
			responseType: "text",
			type: W.MANIFEST,
			url: n,
			deliveryDirectives: null,
			levelOrTrack: null
		});
	}
	onLevelLoading(e, t) {
		let { id: n, level: r, pathwayId: i, url: a, deliveryDirectives: o, levelInfo: s } = t;
		this.load({
			id: n,
			level: r,
			pathwayId: i,
			responseType: "text",
			type: W.LEVEL,
			url: a,
			deliveryDirectives: o,
			levelOrTrack: s
		});
	}
	onAudioTrackLoading(e, t) {
		let { id: n, groupId: r, url: i, deliveryDirectives: a, track: o } = t;
		this.load({
			id: n,
			groupId: r,
			level: null,
			responseType: "text",
			type: W.AUDIO_TRACK,
			url: i,
			deliveryDirectives: a,
			levelOrTrack: o
		});
	}
	onSubtitleTrackLoading(e, t) {
		let { id: n, groupId: r, url: i, deliveryDirectives: a, track: o } = t;
		this.load({
			id: n,
			groupId: r,
			level: null,
			responseType: "text",
			type: W.SUBTITLE_TRACK,
			url: i,
			deliveryDirectives: a,
			levelOrTrack: o
		});
	}
	onLevelsUpdated(e, t) {
		let n = this.loaders[W.LEVEL];
		if (n) {
			let e = n.context;
			e && !t.levels.some((t) => t === e.levelOrTrack) && (n.abort(), delete this.loaders[W.LEVEL]);
		}
	}
	load(e) {
		let t = this.hls.config, n = this.getInternalLoader(e);
		if (n) {
			let t = this.hls.logger, r = n.context;
			if (r?.levelOrTrack === e.levelOrTrack && (r.url === e.url || r.deliveryDirectives && !e.deliveryDirectives)) {
				r.url === e.url ? t.log(`[playlist-loader]: ignore ${e.url} ongoing request`) : t.log(`[playlist-loader]: ignore ${e.url} in favor of ${r.url}`);
				return;
			}
			t.log(`[playlist-loader]: aborting previous loader for type: ${e.type}`), n.abort();
		}
		let r;
		if (r = e.type === W.MANIFEST ? t.manifestLoadPolicy.default : qt({}, t.playlistLoadPolicy.default, {
			timeoutRetry: null,
			errorRetry: null
		}), n = this.createInternalLoader(e), B(e.deliveryDirectives?.part)) {
			let t;
			if (e.type === W.LEVEL && e.level !== null ? t = this.hls.levels[e.level].details : e.type === W.AUDIO_TRACK && e.id !== null ? t = this.hls.audioTracks[e.id].details : e.type === W.SUBTITLE_TRACK && e.id !== null && (t = this.hls.subtitleTracks[e.id].details), t) {
				let e = t.partTarget, n = t.targetduration;
				if (e && n) {
					let t = Math.max(e * 3, n * .8) * 1e3;
					r = qt({}, r, {
						maxTimeToFirstByteMs: Math.min(t, r.maxTimeToFirstByteMs),
						maxLoadTimeMs: Math.min(t, r.maxTimeToFirstByteMs)
					});
				}
			}
		}
		let i = r.errorRetry || r.timeoutRetry || {}, a = {
			loadPolicy: r,
			timeout: r.maxLoadTimeMs,
			maxRetry: i.maxNumRetry || 0,
			retryDelay: i.retryDelayMs || 0,
			maxRetryDelay: i.maxRetryDelayMs || 0
		};
		n.load(e, a, {
			onSuccess: (e, t, n, r) => {
				let i = this.getInternalLoader(n);
				this.resetInternalLoader(n.type);
				let a = e.data;
				t.parsing.start = performance.now(), ga.isMediaPlaylist(a) || n.type !== W.MANIFEST ? this.handleTrackOrLevelPlaylist(e, t, n, r || null, i) : this.handleMasterPlaylist(e, t, n, r);
			},
			onError: (e, t, n, r) => {
				this.handleNetworkError(t, n, !1, e, r);
			},
			onTimeout: (e, t, n) => {
				this.handleNetworkError(t, n, !0, void 0, e);
			}
		});
	}
	checkAutostartLoad() {
		if (!this.hls) return;
		let { config: { autoStartLoad: e, startPosition: t }, forceStartLoad: n } = this.hls;
		(e || n) && (this.hls.logger.log(`${e ? "auto" : "force"} startLoad with configured startPosition ${t}`), this.hls.startLoad(t));
	}
	handleMasterPlaylist(e, t, n, r) {
		let i = this.hls, a = e.data, o = Vl(e, n), s = ga.parseMasterPlaylist(a, o);
		if (s.playlistParsingError) {
			t.parsing.end = performance.now(), this.handleManifestParsingError(e, n, s.playlistParsingError, r, t);
			return;
		}
		let { contentSteering: c, levels: l, iframeVariants: u, sessionData: d, sessionKeys: f, startTimeOffset: p, variableList: m } = s;
		this.variableList = m, l.forEach((e) => {
			let { unknownCodecs: t } = e;
			if (t) {
				let { preferManagedMediaSource: n } = this.hls.config, { audioCodec: r, videoCodec: i } = e;
				for (let a = t.length; a--;) {
					let o = t[a];
					$r(o, "audio", n) ? (e.audioCodec = r = r ? `${r},${o}` : o, Zr.audio[r.substring(0, 4)] = 2, t.splice(a, 1)) : $r(o, "video", n) && (e.videoCodec = i = i ? `${i},${o}` : o, Zr.video[i.substring(0, 4)] = 2, t.splice(a, 1));
				}
			}
		});
		let { AUDIO: h = [], SUBTITLES: g, "CLOSED-CAPTIONS": _ } = ga.parseMasterPlaylistMedia(a, o, s);
		h.length && !h.some((e) => !e.url) && l[0].audioCodec && !l[0].attrs.AUDIO && (this.hls.logger.log("[playlist-loader]: audio codec signaled in quality level, but no embedded audio track signaled, create one"), h.unshift({
			type: "main",
			name: "main",
			groupId: "main",
			default: !1,
			autoselect: !1,
			forced: !1,
			id: -1,
			attrs: new Xi({}),
			bitrate: 0,
			url: ""
		})), i.trigger(U.MANIFEST_LOADED, {
			levels: l,
			audioTracks: h,
			subtitles: g,
			iframeVariants: u,
			captions: _,
			contentSteering: c,
			url: o,
			stats: t,
			networkDetails: r,
			sessionData: d,
			sessionKeys: f,
			startTimeOffset: p,
			variableList: m
		});
	}
	handleTrackOrLevelPlaylist(e, t, n, r, i) {
		let a = this.hls, { id: o, level: s, type: c } = n, l = Vl(e, n), u = B(s) ? s : B(o) ? o : 0, d = Bl(n), f = ga.parseLevelPlaylist(e.data, l, u, d, 0, this.variableList);
		if (c === W.MANIFEST) {
			let e = {
				attrs: new Xi({}),
				bitrate: 0,
				details: f,
				name: "",
				url: l
			};
			f.requestScheduled = t.loading.start + Ba(f, 0), a.trigger(U.MANIFEST_LOADED, {
				levels: [e],
				audioTracks: [],
				iframeVariants: [],
				url: l,
				stats: t,
				networkDetails: r,
				sessionData: null,
				sessionKeys: null,
				contentSteering: null,
				startTimeOffset: null,
				variableList: null
			});
		}
		t.parsing.end = performance.now(), n.levelDetails = f, this.handlePlaylistLoaded(f, e, t, n, r, i);
	}
	handleManifestParsingError(e, t, n, r, i) {
		this.hls.trigger(U.ERROR, {
			type: V.NETWORK_ERROR,
			details: H.MANIFEST_PARSING_ERROR,
			fatal: t.type === W.MANIFEST,
			url: e.url,
			err: n,
			error: n,
			reason: n.message,
			response: e,
			context: t,
			networkDetails: r,
			stats: i
		});
	}
	handleNetworkError(e, t, n = !1, r, i) {
		let a = `A network ${n ? "timeout" : "error" + (r ? " (status " + r.code + ")" : "")} occurred while loading ${e.type}`;
		e.type === W.LEVEL ? a += `: ${e.level} id: ${e.id}` : (e.type === W.AUDIO_TRACK || e.type === W.SUBTITLE_TRACK) && (a += ` id: ${e.id} group-id: "${e.groupId}"`);
		let o = Error(a);
		this.hls.logger.warn(`[playlist-loader]: ${a}`);
		let s = H.UNKNOWN, c = !1, l = this.getInternalLoader(e);
		switch (e.type) {
			case W.MANIFEST:
				s = n ? H.MANIFEST_LOAD_TIMEOUT : H.MANIFEST_LOAD_ERROR, c = !0;
				break;
			case W.LEVEL:
				s = n ? H.LEVEL_LOAD_TIMEOUT : H.LEVEL_LOAD_ERROR, c = !1;
				break;
			case W.AUDIO_TRACK:
				s = n ? H.AUDIO_TRACK_LOAD_TIMEOUT : H.AUDIO_TRACK_LOAD_ERROR, c = !1;
				break;
			case W.SUBTITLE_TRACK: s = n ? H.SUBTITLE_TRACK_LOAD_TIMEOUT : H.SUBTITLE_LOAD_ERROR, c = !1;
		}
		l && this.resetInternalLoader(e.type);
		let u = {
			type: V.NETWORK_ERROR,
			details: s,
			fatal: c,
			url: e.url,
			loader: l,
			context: e,
			error: o,
			networkDetails: t,
			stats: i
		};
		if (r) {
			let n = e.url;
			t && "url" in t && (n = t.url), u.response = Yt({
				url: n,
				data: void 0
			}, r);
		}
		this.hls.trigger(U.ERROR, u);
	}
	handlePlaylistLoaded(e, t, n, r, i, a) {
		let o = this.hls, { type: s, level: c, levelOrTrack: l, id: u, groupId: d, deliveryDirectives: f } = r, p = Vl(t, r), m = Bl(r), h = typeof r.level == "number" && m === G.MAIN ? c : void 0, g = e.playlistParsingError;
		if (g) {
			if (this.hls.logger.warn(`${g} ${e.url}`), !o.config.ignorePlaylistParsingErrors) {
				o.trigger(U.ERROR, {
					type: V.NETWORK_ERROR,
					details: H.LEVEL_PARSING_ERROR,
					fatal: !1,
					url: p,
					error: g,
					reason: g.message,
					response: t,
					context: r,
					level: h,
					parent: m,
					networkDetails: i,
					stats: n
				});
				return;
			}
			e.playlistParsingError = null;
		}
		if (e.fragments.length) switch (e.live && a && (a.getCacheAge && (e.ageHeader = a.getCacheAge() || 0), (!a.getCacheAge || isNaN(e.ageHeader)) && (e.ageHeader = 0)), s) {
			case W.MANIFEST:
			case W.LEVEL:
				if (h) {
					if (!l) h = 0;
					else if (l !== o.levels[h]) {
						let e = o.levels.indexOf(l);
						e > -1 && (h = e);
					}
				}
				o.trigger(U.LEVEL_LOADED, {
					details: e,
					levelInfo: l || o.levels[0],
					level: h || 0,
					id: u || 0,
					stats: n,
					networkDetails: i,
					deliveryDirectives: f,
					withoutMultiVariant: s === W.MANIFEST,
					context: r
				});
				break;
			case W.AUDIO_TRACK:
				o.trigger(U.AUDIO_TRACK_LOADED, {
					details: e,
					track: l,
					id: u || 0,
					groupId: d || "",
					stats: n,
					networkDetails: i,
					deliveryDirectives: f,
					context: r
				});
				break;
			case W.SUBTITLE_TRACK: o.trigger(U.SUBTITLE_TRACK_LOADED, {
				details: e,
				track: l,
				id: u || 0,
				groupId: d || "",
				stats: n,
				networkDetails: i,
				deliveryDirectives: f,
				context: r
			});
		}
		else {
			let a = e.playlistParsingError = /* @__PURE__ */ Error("No Segments found in Playlist");
			o.trigger(U.ERROR, {
				type: V.NETWORK_ERROR,
				details: H.LEVEL_EMPTY_ERROR,
				fatal: !1,
				url: p,
				error: a,
				reason: a.message,
				response: t,
				context: r,
				level: h,
				parent: m,
				networkDetails: i,
				stats: n
			});
		}
	}
}, Ul = class e {
	static get version() {
		return vs;
	}
	static isMSESupported() {
		return sl();
	}
	static isSupported() {
		return cl();
	}
	static getMediaSource() {
		return wn();
	}
	static get Events() {
		return U;
	}
	static get MetadataSchema() {
		return ss;
	}
	static get ErrorTypes() {
		return V;
	}
	static get ErrorDetails() {
		return H;
	}
	static get DefaultConfig() {
		return e.defaultConfig ? e.defaultConfig : Ol;
	}
	static set DefaultConfig(t) {
		e.defaultConfig = t;
	}
	constructor(t = {}) {
		this.config = void 0, this.userConfig = void 0, this.logger = void 0, this._url = null, this.streamController = void 0, this.coreComponents = void 0, this.networkControllers = void 0, this._emitter = new $o(), this._autoLevelCapping = -1, this._maxHdcpLevel = null, this.abrController = void 0, this.bufferController = void 0, this.capLevelController = void 0, this.latencyController = void 0, this.levelController = void 0, this.audioStreamController = void 0, this.subtititleStreamController = void 0, this.audioTrackController = void 0, this.subtitleTrackController = void 0, this.interstitialsController = void 0, this.iframeController = void 0, this.gapController = void 0, this.emeController = void 0, this.cmcdController = void 0, this._media = null, this._sessionId = void 0, this.triggeringException = void 0, this.started = !1;
		let n = this.logger = vn(t.debug || !1, "Hls instance", t.loggerId || t.assetPlayerId), r = this.config = Al(e.DefaultConfig, t, n);
		this.userConfig = t, r.progressive && Ml(r, n);
		let { streamController: i, abrController: a, bufferController: o, capLevelController: s, errorController: c, fpsController: l, id3TrackController: u, iframeController: d, gapController: f } = r, p = new c(this), m = this.abrController = new a(this), h = new ho(this), g = r.interstitialsController, _ = g ? this.interstitialsController = new g(this, e) : null, v = o ? this.bufferController = new o(this, h) : null, y = s ? this.capLevelController = new s(this) : null, b = l ? new l(this) : null, x = r.cmcdController, S = x ? this.cmcdController = new x(this) : null, C = new Hl(this), w = r.contentSteeringController, T = w ? new w(this) : null, E = this.levelController = new Nl(this, T), D = u ? new u(this) : void 0, O = new Rl(this.config, this.logger), k = this.streamController = new i(this, h, O), A = this.gapController = f ? new f(this, h) : void 0;
		y && y.setStreamController(k);
		let j = [
			C,
			E,
			k
		];
		_ && j.splice(1, 0, _), T && j.splice(1, 0, T), this.networkControllers = j;
		let M = [m];
		v && M.push(v), A && M.push(A), y && M.push(y), b && (b.setStreamController(k), M.push(b)), D && M.push(D), M.push(h), this.audioTrackController = this.createController(r.audioTrackController, j);
		let N = r.audioStreamController;
		N && j.push(this.audioStreamController = new N(this, h, O)), this.subtitleTrackController = this.createController(r.subtitleTrackController, j);
		let ee = r.subtitleStreamController;
		ee && j.push(this.subtititleStreamController = new ee(this, h, O)), this.createController(r.timelineController, M), O.emeController = this.emeController = this.createController(r.emeController, M), S && M.push(S), this.latencyController = this.createController(r.latencyController, M), this.coreComponents = M, this.iframeController = d ? new d(this, e) : void 0, j.push(p);
		let te = p.onErrorOut;
		typeof te == "function" && this.on(U.ERROR, te, p), this.on(U.MANIFEST_LOADED, C.onManifestLoaded, C);
	}
	createController(e, t) {
		if (e) {
			let n = new e(this);
			return t && t.push(n), n;
		}
		return null;
	}
	on(e, t, n = this) {
		this._emitter.on(e, t, n);
	}
	once(e, t, n = this) {
		this._emitter.once(e, t, n);
	}
	removeAllListeners(e) {
		this._emitter.removeAllListeners(e);
	}
	off(e, t, n = this, r) {
		this._emitter.off(e, t, n, r);
	}
	listeners(e) {
		return this._emitter.listeners(e);
	}
	emit(e, t, n) {
		return this._emitter.emit(e, t, n);
	}
	trigger(e, t) {
		if (this.config.debug) return this.emit(e, e, t);
		try {
			return this.emit(e, e, t);
		} catch (t) {
			if (this.logger.error("An internal error happened while handling event " + e + ". Error message: \"" + t.message + "\". Here is a stacktrace:", t), !this.triggeringException) {
				this.triggeringException = !0;
				let n = e === U.ERROR;
				this.trigger(U.ERROR, {
					type: V.OTHER_ERROR,
					details: H.INTERNAL_EXCEPTION,
					fatal: n,
					event: e,
					error: t
				}), this.triggeringException = !1;
			}
		}
		return !1;
	}
	listenerCount(e) {
		return this._emitter.listenerCount(e);
	}
	destroy() {
		this.logger.log("destroy"), this.trigger(U.DESTROYING, void 0), this.detachMedia(), this.removeAllListeners(), this._autoLevelCapping = -1, this._url = null, this.networkControllers.forEach((e) => e.destroy()), this.networkControllers.length = 0, this.coreComponents.forEach((e) => e.destroy()), this.coreComponents.length = 0, this.iframeController = void 0;
		let e = this.config;
		e.xhrSetup = e.fetchSetup = void 0, this.userConfig = null;
	}
	attachMedia(e) {
		if (!e || "media" in e && !e.media) {
			let t = /* @__PURE__ */ Error(`attachMedia failed: invalid argument (${e})`);
			this.trigger(U.ERROR, {
				type: V.OTHER_ERROR,
				details: H.ATTACH_MEDIA_ERROR,
				fatal: !0,
				error: t
			});
			return;
		}
		this.logger.log("attachMedia"), this._media && (this.logger.warn("media must be detached before attaching"), this.detachMedia());
		let t = "media" in e, n = t ? e.media : e, r = t ? e : { media: n };
		this._media = n, this.trigger(U.MEDIA_ATTACHING, r);
	}
	detachMedia() {
		this.logger.log("detachMedia");
		let e = {};
		this.trigger(U.MEDIA_DETACHING, e), this._media = null, this.trigger(U.MEDIA_DETACHED, e);
	}
	transferMedia() {
		this._media = null;
		let e = this.bufferController?.transferMedia() || null, t = { transferMedia: e };
		return this.trigger(U.MEDIA_DETACHING, t), this.trigger(U.MEDIA_DETACHED, t), e;
	}
	loadSource(e) {
		var t;
		this.stopLoad();
		let n = this.media, r = this._url, i = this._url = It.buildAbsoluteURL(self.location.href, e, { alwaysNormalize: !0 });
		this._autoLevelCapping = -1, this._maxHdcpLevel = null, this.logger.log(`loadSource:${i}`), n && r && (r !== i || (t = this.bufferController) != null && t.hasSourceTypes()) && (this.detachMedia(), this.attachMedia(n)), this.trigger(U.MANIFEST_LOADING, { url: e });
	}
	get url() {
		return this._url;
	}
	get hasEnoughToStart() {
		return this.streamController.hasEnoughToStart;
	}
	get startPosition() {
		return this.streamController.startPositionValue;
	}
	startLoad(e = -1, t) {
		this.logger.log(`startLoad(${e + (t ? ", <skip seek to start>" : "")})`), this.started = !0, this.resumeBuffering();
		for (let n = 0; n < this.networkControllers.length && (this.networkControllers[n].startLoad(e, t), this.started && this.networkControllers); n++);
	}
	stopLoad() {
		this.logger.log("stopLoad"), this.started = !1;
		for (let e = 0; e < this.networkControllers.length && (this.networkControllers[e].stopLoad(), !this.started && this.networkControllers); e++);
	}
	get loadingEnabled() {
		return this.started && this.streamController.state !== Q.STOPPED;
	}
	get bufferingEnabled() {
		return this.streamController.bufferingEnabled;
	}
	resumeBuffering() {
		this.bufferingEnabled || (this.logger.log("resume buffering"), this.networkControllers.forEach((e) => {
			e.resumeBuffering && e.resumeBuffering();
		}));
	}
	pauseBuffering() {
		this.bufferingEnabled && (this.logger.log("pause buffering"), this.networkControllers.forEach((e) => {
			e.pauseBuffering && e.pauseBuffering();
		}));
	}
	get inFlightFragments() {
		let e = { [G.MAIN]: this.streamController.inFlightFrag };
		return this.audioStreamController && (e[G.AUDIO] = this.audioStreamController.inFlightFrag), this.subtititleStreamController && (e[G.SUBTITLE] = this.subtititleStreamController.inFlightFrag), e;
	}
	swapAudioCodec() {
		this.logger.log("swapAudioCodec"), this.streamController.swapAudioCodec();
	}
	recoverMediaError() {
		this.logger.log("recoverMediaError");
		let e = this._media, t = this.started, n = e?.currentTime;
		this.detachMedia(), e && (this.attachMedia(e), t && (n ? this.startLoad(n) : this.config.autoStartLoad || this.startLoad()));
	}
	removeLevel(e) {
		this.levelController.removeLevel(e);
	}
	get sessionId() {
		let e = this._sessionId;
		return e ||= this._sessionId = Nn();
	}
	get levels() {
		return this.levelController.levels || [];
	}
	get latestLevelDetails() {
		return this.streamController.getLevelDetails() || null;
	}
	get loadLevelObj() {
		return this.levelController.loadLevelObj;
	}
	get currentLevel() {
		return this.streamController.currentLevel;
	}
	set currentLevel(e) {
		this.logger.log(`set currentLevel:${e}`), this.levelController.manualLevel = e, this.streamController.immediateLevelSwitch();
	}
	get nextLevel() {
		return this.streamController.nextLevel;
	}
	set nextLevel(e) {
		this.logger.log(`set nextLevel:${e}`), this.levelController.manualLevel = e, this.streamController.nextLevelSwitch();
	}
	get loadLevel() {
		return this.levelController.level;
	}
	set loadLevel(e) {
		this.logger.log(`set loadLevel:${e}`), this.levelController.manualLevel = e;
	}
	get nextLoadLevel() {
		return this.levelController.nextLoadLevel;
	}
	set nextLoadLevel(e) {
		this.levelController.nextLoadLevel = e;
	}
	get firstLevel() {
		return Math.max(this.levelController.firstLevel, this.minAutoLevel);
	}
	set firstLevel(e) {
		this.logger.log(`set firstLevel:${e}`), this.levelController.firstLevel = e;
	}
	get startLevel() {
		let e = this.levelController.startLevel;
		return e === -1 && this.abrController.forcedAutoLevel > -1 ? this.abrController.forcedAutoLevel : e;
	}
	set startLevel(e) {
		this.logger.log(`set startLevel:${e}`), e !== -1 && (e = Math.max(e, this.minAutoLevel)), this.levelController.startLevel = e;
	}
	get capLevelToPlayerSize() {
		return this.config.capLevelToPlayerSize;
	}
	set capLevelToPlayerSize(e) {
		let t = this.capLevelController, n = !!e;
		t && n !== this.config.capLevelToPlayerSize && (n ? t.startCapping() : (t.stopCapping(), this.autoLevelCapping = -1, this.streamController.nextLevelSwitch()), this.config.capLevelToPlayerSize = n);
	}
	get autoLevelCapping() {
		return this._autoLevelCapping;
	}
	get bandwidthEstimate() {
		let { bwEstimator: e } = this.abrController;
		return e ? e.getEstimate() : NaN;
	}
	set bandwidthEstimate(e) {
		this.abrController.resetEstimator(e);
	}
	get abrEwmaDefaultEstimate() {
		let { bwEstimator: e } = this.abrController;
		return e ? e.defaultEstimate : NaN;
	}
	get ttfbEstimate() {
		let { bwEstimator: e } = this.abrController;
		return e ? e.getEstimateTTFB() : NaN;
	}
	set autoLevelCapping(e) {
		this._autoLevelCapping !== e && (this.logger.log(`set autoLevelCapping:${e}`), this._autoLevelCapping = e, this.levelController.checkMaxAutoUpdated());
	}
	get maxHdcpLevel() {
		return this._maxHdcpLevel;
	}
	set maxHdcpLevel(e) {
		gi(e) && this._maxHdcpLevel !== e && (this._maxHdcpLevel = e, this.levelController.checkMaxAutoUpdated());
	}
	get autoLevelEnabled() {
		return this.levelController.manualLevel === -1;
	}
	get manualLevel() {
		return this.levelController.manualLevel;
	}
	get minAutoLevel() {
		let { levels: e, config: { minAutoBitrate: t } } = this;
		if (!e) return 0;
		let n = e.length;
		for (let r = 0; r < n; r++) if (e[r].maxBitrate >= t) return r;
		return 0;
	}
	get maxAutoLevel() {
		let { levels: e, autoLevelCapping: t, maxHdcpLevel: n } = this, r;
		if (r = t === -1 && e != null && e.length ? e.length - 1 : t, n) for (let t = r; t--;) {
			let r = e[t].attrs["HDCP-LEVEL"];
			if (r && r <= n) return t;
		}
		return r;
	}
	get firstAutoLevel() {
		return this.abrController.firstAutoLevel;
	}
	get nextAutoLevel() {
		return this.abrController.nextAutoLevel;
	}
	set nextAutoLevel(e) {
		this.abrController.nextAutoLevel = e;
	}
	get playingDate() {
		return this.streamController.currentProgramDateTime;
	}
	get mainForwardBufferInfo() {
		return this.streamController.getMainFwdBufferInfo();
	}
	get audioForwardBufferInfo() {
		return this.audioStreamController?.getFwdBufferInfo() || null;
	}
	get maxBufferLength() {
		return this.streamController.maxBufferLength;
	}
	setAudioOption(e) {
		return this.audioTrackController?.setAudioOption(e) || null;
	}
	setSubtitleOption(e) {
		return this.subtitleTrackController?.setSubtitleOption(e) || null;
	}
	get allAudioTracks() {
		let e = this.audioTrackController;
		return e ? e.allAudioTracks : [];
	}
	get audioTracks() {
		let e = this.audioTrackController;
		return e ? e.audioTracks : [];
	}
	get audioTrack() {
		let e = this.audioTrackController;
		return e ? e.audioTrack : -1;
	}
	set audioTrack(e) {
		let t = this.audioTrackController;
		t && (t.audioTrack = e);
	}
	get nextAudioTrack() {
		return this.audioStreamController?.nextAudioTrack ?? -1;
	}
	set nextAudioTrack(e) {
		let { audioTrackController: t } = this;
		t && (t.nextAudioTrack = e);
	}
	get allSubtitleTracks() {
		let e = this.subtitleTrackController;
		return e ? e.allSubtitleTracks : [];
	}
	get subtitleTracks() {
		let e = this.subtitleTrackController;
		return e ? e.subtitleTracks : [];
	}
	get subtitleTrack() {
		let e = this.subtitleTrackController;
		return e ? e.subtitleTrack : -1;
	}
	get media() {
		return this._media;
	}
	set subtitleTrack(e) {
		let t = this.subtitleTrackController;
		t && (t.subtitleTrack = e);
	}
	get subtitleDisplay() {
		let e = this.subtitleTrackController;
		return e ? e.subtitleDisplay : !1;
	}
	set subtitleDisplay(e) {
		let t = this.subtitleTrackController;
		t && (t.subtitleDisplay = e);
	}
	get lowLatencyMode() {
		return this.config.lowLatencyMode;
	}
	set lowLatencyMode(e) {
		this.config.lowLatencyMode = e;
	}
	get liveSyncPosition() {
		return this.latencyController?.liveSyncPosition ?? null;
	}
	get latency() {
		return this.latencyController?.latency || 0;
	}
	get maxLatency() {
		return this.latencyController?.maxLatency || 0;
	}
	get targetLatency() {
		return this.latencyController?.targetLatency || null;
	}
	set targetLatency(e) {
		this.latencyController && (this.latencyController.targetLatency = e);
	}
	get drift() {
		return this.latencyController?.drift || null;
	}
	get forceStartLoad() {
		return this.streamController.forceStartLoad;
	}
	get pathways() {
		return this.levelController.pathways;
	}
	get pathwayPriority() {
		return this.levelController.pathwayPriority;
	}
	set pathwayPriority(e) {
		this.levelController.pathwayPriority = e;
	}
	get bufferedToEnd() {
		var e;
		return !!((e = this.bufferController) != null && e.bufferedToEnd);
	}
	get interstitialsManager() {
		return null;
	}
	get iframeVariants() {
		return this.levelController.iframeVariants || [];
	}
	createIFramePlayer(e) {
		return null;
	}
	createImageIFramePlayer(e) {
		return null;
	}
	getMediaDecodingInfo(e, t = this.allAudioTracks) {
		let n = Ai(t);
		return Sn.getMediaDecodingInfoPromise(e, n, navigator.mediaCapabilities);
	}
};
Ul.defaultConfig = void 0, Sn.KeySystemFormats, Sn.KeySystems, Sn.SubtitleStreamController, Sn.TimelineController, Sn.requestMediaKeySystemAccess;
// src/components/cc-playback.ts
var Wl = class extends Oe {
	constructor(...e) {
		super(...e), this.cam = "", this.windowStart = 0, this.windowEnd = 0, this.segments = [], this.seekTo = 0, this.seekSeq = 0, this.playing = !0, this.rate = 1, this.pieces = [], this.loadedKey = "", this.appliedSeq = -1, this.ready = !1, this.muted = !0;
	}
	static {
		this.styles = o`
    :host { position: absolute; inset: 0; display: block; background: #000; }
    video { width: 100%; height: 100%; object-fit: contain; background: #000; }
  `;
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.destroy();
	}
	destroy() {
		if (clearTimeout(this.retryTimer), this.hls?.destroy(), this.hls = void 0, this.ready = !1, this.loadedKey = "", this.video) {
			this.video.removeAttribute("src");
			try {
				this.video.load();
			} catch {}
		}
	}
	fire(e, t) {
		this.dispatchEvent(new CustomEvent(e, {
			detail: t,
			bubbles: !0,
			composed: !0
		}));
	}
	updated() {
		if (!this.cam || !this.windowEnd) return;
		let e = `${this.cam}|${this.windowStart}|${this.windowEnd}|${this.segments.length}`;
		e === this.loadedKey ? this.seekSeq !== this.appliedSeq && this.applySeek() : this.load(e), this.video && (this.video.playbackRate !== this.rate && (this.video.playbackRate = this.rate), this.video.muted !== this.muted && (this.video.muted = this.muted), this.ready && (this.playing && this.video.paused && this.video.play().catch(() => this.fire("state", "paused")), !this.playing && !this.video.paused && this.video.pause()));
	}
	load(e) {
		if (this.destroy(), this.loadedKey = e, this.pieces = Ct(this.segments, this.windowStart, this.windowEnd), !this.pieces.length) {
			this.appliedSeq = this.seekSeq, this.fire("nodata", this.seekTo);
			return;
		}
		this.fire("state", "loading");
		let t = this.source.vodUrl(this.cam, this.windowStart, this.windowEnd), n = this.video;
		if (Ul.isSupported()) {
			let r = new Ul({
				maxBufferLength: 30,
				backBufferLength: 30,
				enableWorker: !0,
				xhrSetup: async (e, n) => {
					if (new URL(n, location.href).origin !== new URL(t, location.href).origin) return;
					let r = await this.source.authHeader();
					for (let [t, n] of Object.entries(r)) e.setRequestHeader(t, n);
				}
			});
			this.hls = r, r.on(Ul.Events.MANIFEST_PARSED, () => {
				this.ready = !0, this.fire("state", "ready"), this.applySeek(!0);
			}), r.on(Ul.Events.ERROR, (t, n) => {
				n.details === Ul.ErrorDetails.MANIFEST_INCOMPATIBLE_CODECS_ERROR || n.details === Ul.ErrorDetails.BUFFER_ADD_CODEC_ERROR || n.details === Ul.ErrorDetails.BUFFER_INCOMPATIBLE_CODECS_ERROR ? (this.fire("state", "unsupported"), this.destroy(), this.loadedKey = e) : n.fatal && (n.type === Ul.ErrorTypes.MEDIA_ERROR ? r.recoverMediaError() : (this.fire("state", "error"), this.retryTimer = window.setTimeout(() => {
					let e = this.loadedKey;
					this.loadedKey = "", this.load(e);
				}, 4e3)));
			}), r.loadSource(t), r.attachMedia(n);
		} else this.fire("state", "error");
	}
	applySeek(e = !1) {
		if (this.appliedSeq = this.seekSeq, !this.ready) return;
		let t = wt(this.pieces, this.seekTo);
		t === null ? (this.video.pause(), this.fire("nodata", this.seekTo)) : (this.video.currentTime = t, this.playing ? this.video.play().catch(() => this.fire("state", "paused")) : e && this.video.pause());
	}
	onTime() {
		let e = Tt(this.pieces, this.video.currentTime);
		e !== null && this.fire("time", e);
	}
	render() {
		return P`<video playsinline muted disablepictureinpicture poster="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
      @timeupdate=${this.onTime}
      @playing=${() => this.fire("state", "playing")}
      @pause=${() => this.fire("state", "paused")}
      @waiting=${() => this.fire("state", "loading")}
      @ended=${() => this.fire("ended")}></video>`;
	}
};
z([L({ attribute: !1 })], Wl.prototype, "source", void 0), z([L()], Wl.prototype, "cam", void 0), z([L({ type: Number })], Wl.prototype, "windowStart", void 0), z([L({ type: Number })], Wl.prototype, "windowEnd", void 0), z([L({ attribute: !1 })], Wl.prototype, "segments", void 0), z([L({ type: Number })], Wl.prototype, "seekTo", void 0), z([L({ type: Number })], Wl.prototype, "seekSeq", void 0), z([L({ type: Boolean })], Wl.prototype, "playing", void 0), z([L({ type: Number })], Wl.prototype, "rate", void 0), z([Ne("video")], Wl.prototype, "video", void 0), z([L({ type: Boolean })], Wl.prototype, "muted", void 0), Wl = z([ke("cc-playback")], Wl);
// src/time/sun.ts
function Gl(e, t, n) {
	let r = Math.PI / 180, i = e / 86400 + 2440587.5, a = Math.round(i - 2451545 + 8e-4 - n / 360) - n / 360, o = (357.5291 + .98560028 * a) % 360, s = (o + (1.9148 * Math.sin(o * r) + .02 * Math.sin(2 * o * r) + 3e-4 * Math.sin(3 * o * r)) + 180 + 102.9372) % 360, c = 2451545 + a + .0053 * Math.sin(o * r) - .0069 * Math.sin(2 * s * r), l = Math.asin(Math.sin(s * r) * Math.sin(23.4397 * r)), u = (Math.sin(-.833 * r) - Math.sin(t * r) * Math.sin(l)) / (Math.cos(t * r) * Math.cos(l));
	if (u < -1 || u > 1) return null;
	let d = Math.acos(u) / r, f = (e) => (e - 2440587.5) * 86400;
	return {
		rise: f(c - d / 360),
		set: f(c + d / 360)
	};
}
// src/components/cc-daybar.ts
var Kl = class extends Oe {
	constructor(...e) {
		super(...e), this.start = 0, this.end = 86400, this.winStart = 0, this.winEnd = 0, this.cursor = 0, this.now = 0, this.hourSet = /* @__PURE__ */ new Map(), this.lat = 50.08, this.lon = 14.42, this.tz = "Europe/Prague", this.dragTs = null;
	}
	static {
		this.styles = [tt, o`
    :host { display: block; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; }
    .bar { touch-action: none; }
    .bar { position: relative; height: 44px; border-radius: var(--cc-radius-2); overflow: hidden; cursor: pointer; border: 1px solid var(--cc-line); }
    .rec { position: absolute; bottom: 0; height: 6px; background: var(--cc-avail); }
    .future { position: absolute; top: 0; bottom: 0; right: 0; background: repeating-linear-gradient(45deg, rgba(0,0,0,.45) 0 2px, transparent 2px 6px); }
    .win { position: absolute; top: 0; bottom: 0; border: 2px solid var(--cc-select); background: rgba(124,196,255,.18); border-radius: 3px; }
    .drag { position: absolute; top: 2px; transform: translateX(-50%); background: var(--cc-select); color: var(--cc-on-select); font-size: var(--cc-fs-xs); font-weight: 600; padding: 0 6px; border-radius: var(--cc-radius-1); pointer-events: none; font-variant-numeric: tabular-nums; }
    .labels { position: relative; height: 16px; font-size: var(--cc-fs-xs); color: var(--cc-text-3); font-variant-numeric: tabular-nums; }
    .labels span { position: absolute; transform: translateX(-50%); top: 2px; }
    .labels span:first-child { transform: none; } .labels span:last-child { transform: translateX(-100%); }
    .sun { position: absolute; top: 3px; font-size: 11px; color: rgba(0,0,0,.65); transform: translateX(-50%); pointer-events: none; }
  `];
	}
	pct(e) {
		return (e - this.start) / (this.end - this.start) * 100;
	}
	gradient() {
		let e = Gl((this.start + this.end) / 2, this.lat, this.lon), t = "#151a22", n = "#3b4658", r = "#9fb3c8";
		if (!e) return t;
		let i = (e) => `${Math.max(0, Math.min(100, this.pct(e))).toFixed(2)}%`;
		return `linear-gradient(to right, ${t} 0%, ${t} ${i(e.rise - 2700)}, ${n} ${i(e.rise)}, ${r} ${i(e.rise + 3600)}, ${r} ${i(e.set - 3600)}, ${n} ${i(e.set)}, ${t} ${i(e.set + 2700)}, ${t} 100%)`;
	}
	tsAt(e) {
		let t = e.currentTarget.getBoundingClientRect(), n = Math.max(0, Math.min(1, (e.clientX - t.left) / t.width));
		return Math.round(this.start + n * (this.end - this.start));
	}
	down(e) {
		e.preventDefault(), e.stopPropagation(), e.currentTarget.setPointerCapture(e.pointerId), this.dragTs = this.tsAt(e);
	}
	move(e) {
		this.dragTs !== null && (e.preventDefault(), e.stopPropagation(), this.dragTs = this.tsAt(e));
	}
	up(e) {
		if (this.dragTs === null) return;
		e.stopPropagation();
		let t = this.dragTs;
		this.dragTs = null, e.type === "pointerup" && this.dispatchEvent(new CustomEvent("pick", {
			detail: t,
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		let e = qe(this.start, this.tz), t = Gl((this.start + this.end) / 2, this.lat, this.lon), n = e.filter((e) => e.hour % 3 == 0 && !e.repeat);
		return P`
      <div class="bar" style="background:${this.gradient()}" role="slider" tabindex="0"
        aria-label="Den – výběr času" aria-valuemin=${this.start} aria-valuemax=${this.end} aria-valuenow=${this.cursor}
        aria-valuetext=${Qe(this.cursor, this.tz)}
        @pointerdown=${this.down} @pointermove=${this.move} @pointerup=${this.up} @pointercancel=${this.up}>
        ${e.filter((e) => Ot(this.hourSet, e.start, e.end) && e.start < this.now).map((e) => P`<div class="rec" style="left:${this.pct(e.start)}%;width:${this.pct(Math.min(e.end, this.now)) - this.pct(e.start)}%"></div>`)}
        ${this.now < this.end ? P`<div class="future" style="left:${Math.max(0, this.pct(this.now))}%"></div>` : ""}
        ${t ? P`<span class="sun" style="left:${this.pct(t.rise)}%" aria-hidden="true">☀↑</span><span class="sun" style="left:${this.pct(t.set)}%" aria-hidden="true">☀↓</span>` : ""}
        ${(() => {
			let e = this.dragTs === null ? this.winStart : this.dragTs - 1800, t = this.dragTs === null ? this.winEnd : this.dragTs + 1800;
			return t > this.start && e < this.end ? P`<div class="win" style="left:${Math.max(0, this.pct(e))}%;width:${Math.min(100, this.pct(t)) - Math.max(0, this.pct(e))}%"></div>` : "";
		})()}
        ${this.dragTs === null ? "" : P`<span class="drag" style="left:${Math.min(92, Math.max(8, this.pct(this.dragTs)))}%">${Qe(this.dragTs, this.tz)}</span>`}
      </div>
      <div class="labels">${n.map((e) => P`<span style="left:${this.pct(e.start)}%">${e.label}</span>`)}<span style="left:100%">24</span></div>`;
	}
};
z([L({ type: Number })], Kl.prototype, "start", void 0), z([L({ type: Number })], Kl.prototype, "end", void 0), z([L({ type: Number })], Kl.prototype, "winStart", void 0), z([L({ type: Number })], Kl.prototype, "winEnd", void 0), z([L({ type: Number })], Kl.prototype, "cursor", void 0), z([L({ type: Number })], Kl.prototype, "now", void 0), z([L({ attribute: !1 })], Kl.prototype, "hourSet", void 0), z([L({ type: Number })], Kl.prototype, "lat", void 0), z([L({ type: Number })], Kl.prototype, "lon", void 0), z([L()], Kl.prototype, "tz", void 0), z([R()], Kl.prototype, "dragTs", void 0), Kl = z([ke("cc-daybar")], Kl);
// src/components/cc-panel.ts
function ql() {
	let e = window;
	return !!(e.externalApp || e.webkit?.messageHandlers?.getExternalAuth);
}
var Jl = F`<circle cx="12" cy="7" r="3" fill="currentColor" stroke="none"/><path d="M7 19c0-3 2.2-5 5-5s5 2 5 5"/>`, Yl = F`<svg viewBox="0 0 34 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6 2 12l6 6"/><g transform="translate(10 0)">${Jl}</g></svg>`, Xl = F`<svg viewBox="0 0 34 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g transform="translate(0 0)">${Jl}</g><path d="M26 6l6 6-6 6"/></svg>`, Zl = F`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg>`, Ql = F`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/></svg>`, $l = [
	.5,
	1,
	2,
	4
], $ = class extends Oe {
	constructor(...e) {
		super(...e), this.narrow = !1, this.cams = [], this.cfg = { ...lt }, this.selected = "", this.maximized = !1, this.mode = "live", this.days = [], this.dayIdx = 6, this.winStart = 0, this.seekGen = 0, this.cursor = 0, this.scrubTs = null, this.hourSet = /* @__PURE__ */ new Map(), this.segments = [], this.ranges = [], this.reviews = [], this.playing = !0, this.rate = 1, this.seekTo = 0, this.seekSeq = 0, this.playState = "", this.sound = !1, this.ptzOpen = !1, this.visible = !0, this.loadError = "", this.timeInput = !1, this.timeError = "", this.ptzError = "", this.ptzActive = null, this.configOpen = !1, this.exportOpen = !1, this.exp = {
			phase: "edit",
			pre: 120,
			post: 300,
			marked: 0,
			got: 0,
			total: null
		}, this.jobs = [], this.exportsOpen = !1, this.summaryCache = /* @__PURE__ */ new Map(), this.loadSeq = 0, this.onVis = () => {
			this.visible = document.visibilityState === "visible", this.visible && this.source && (this.days = Ye(this.source.now(), this.tz));
		}, this.onTime = (e) => {
			this.scrubTs === null && (this.cursor = e.detail);
		}, this.onEnded = () => {
			let e = this.hour();
			e && this.findAcrossHours(e.end, 1);
		}, this.onNoData = (e) => {
			e.detail > 0 && this.segments.length && (this.cursor = e.detail, this.checkCoverage());
		}, this.onKey = (e) => {
			let t = e.composedPath();
			if (!t.includes(this) || t.some((e) => e.tagName === "INPUT" || e.tagName === "SELECT" || e.tagName === "TEXTAREA") || this.configOpen || this.exportOpen) return;
			let n = e.key;
			if (n === " " && this.mode === "record") this.notice || (this.playing = !this.playing), e.preventDefault();
			else if ((n === "ArrowLeft" || n === "ArrowRight") && this.mode === "record" && !t.some((e) => e.getAttribute?.("role") === "slider")) this.step((n === "ArrowLeft" ? -1 : 1) * (e.shiftKey ? 10 : 1)), e.preventDefault();
			else if (n === "PageUp") this.prevRange();
			else if (n === "PageDown") this.nextRange();
			else if (n === "Escape" && this.maximized) this.maximized = !1;
			else if (n === "f" || n === "F") this.maximized = !this.maximized;
			else if (n === "l" || n === "L") this.setMode("live");
			else if (n === "r" || n === "R") this.setMode("record");
			else if (/^[1-6]$/.test(n)) {
				let e = this.slotCams()[n - 1];
				e && this.selectCam(e.name);
			}
		}, this.ptzEnd = async () => {
			let e = this.cam();
			if (e && this.source && this.ptzActive) {
				this.ptzActive = null, await new Promise((e) => setTimeout(e, 150));
				try {
					await this.source.ptzStop(e);
				} catch {
					this.ptzError = "Kamera nepřijala příkaz zastavit.";
				}
			}
		}, this.planExport = async () => {
			let e = this.cam();
			if (!e || !this.source) return;
			let t = this.exp.marked, n = t - this.exp.pre, r = t + this.exp.post;
			this.exp = {
				...this.exp,
				phase: "checking",
				error: void 0
			};
			try {
				let i = await this.source.recordings(e.name, n - 15, r + 15), a = Et(t, this.exp.pre, this.exp.post, _t(i), this.source.now());
				this.exp = {
					...this.exp,
					phase: "edit",
					plan: a
				};
			} catch (e) {
				this.exp = {
					...this.exp,
					phase: "error",
					error: `Nelze ověřit dostupnost záznamu (${e instanceof Error ? e.message : e}). Server může být nedostupný.`
				};
			}
		}, this.runExport = async () => {
			let e = this.cam(), t = this.exp.plan;
			if (!e || !t?.ok || !this.source) return;
			let n = this.fileName(e, t.start);
			try {
				let r = await this.source.exportStart({
					camera: e.name,
					title: this.camTitle(e),
					start: t.start,
					end: t.end,
					file: n
				});
				this.exp = {
					...this.exp,
					phase: "queued",
					jobId: r.id,
					file: r.file
				}, this.jobs = [r, ...this.jobs.filter((e) => e.id !== r.id)], this.pollJobs();
			} catch (e) {
				this.exp = {
					...this.exp,
					phase: "error",
					error: `Export se nepodařilo zařadit (${e instanceof Error ? e.message : e}).`
				};
			}
		}, this.pollJobs = async () => {
			if (clearTimeout(this.jobsTimer), !this.source) return;
			try {
				this.jobs = await this.source.exportList();
			} catch {}
			let e = this.jobs.some((e) => e.status === "queued" || e.status === "running");
			(e || this.exportsOpen || this.exportOpen) && (this.jobsTimer = window.setTimeout(this.pollJobs, e ? 1e3 : 5e3));
		}, this.openExports = () => {
			this.exportsOpen = !0, this.maximized = !1, this.playing = !1, this.pollJobs();
		}, this.thumbs = /* @__PURE__ */ new Map(), this.playUrls = /* @__PURE__ */ new Map(), this.closeExport = () => {
			this.renderRoot.querySelector("#export")?.close(), this.exportOpen = !1;
		}, this.openConfig = async () => {
			this.draft = {
				...this.cfg,
				slots: this.slotCams().map((e) => e.name),
				names: { ...this.cfg.names }
			}, this.configOpen = !0, await this.updateComplete, this.renderRoot.querySelector("#config")?.showModal();
		}, this.saveConfig = async () => {
			if (this.draft && this.source) try {
				let e = this.draft.slots.filter((e, t, n) => e && n.indexOf(e) === t), t = Object.fromEntries(Object.entries(this.draft.names).filter(([, e]) => e.trim()).map(([e, t]) => [e, t.trim()]));
				this.cfg = {
					...await this.source.saveConfig({
						...this.draft,
						slots: e,
						names: t
					}),
					is_admin: this.cfg.is_admin
				}, this.closeConfig(), this.slotCams().some((e) => e.name === this.selected) || this.selectCam(this.slotCams()[0]?.name ?? "");
			} catch (e) {
				this.loadError = `Konfiguraci se nepodařilo uložit (${e instanceof Error ? e.message : e}).`;
			}
		}, this.closeConfig = () => {
			this.renderRoot.querySelector("#config")?.close(), this.configOpen = !1;
		}, this.openTimeInput = async () => {
			this.timeInput = !0, this.timeError = "", await this.updateComplete, this.renderRoot.querySelector(".head input")?.focus();
		};
	}
	static {
		this.styles = [tt, o`
    :host { display: block; min-height: 100vh; min-height: 100dvh; background: var(--cc-bg); overflow-x: clip; }
    .app { display: grid; grid-template-columns: minmax(0, 1fr); padding: 0 max(8px, var(--cc-safe-r)) calc(8px + var(--cc-safe-b)) max(8px, var(--cc-safe-l)); gap: 8px; max-width: 1600px; margin: 0 auto; }
    header { display: flex; align-items: center; gap: 8px; min-height: 44px; padding-top: var(--cc-safe-t); }
    header h1 { font-size: var(--cc-fs-l); font-weight: 600; margin: 0; flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    header button { background: transparent; border-color: transparent; }
    .demo-bar { display: flex; align-items: center; gap: 8px; min-height: 32px; padding: 0 8px; font-size: var(--cc-fs-s); background:
      linear-gradient(var(--cc-surface), var(--cc-surface)) padding-box, repeating-linear-gradient(45deg, var(--cc-demo) 0 4px, var(--cc-bg) 4px 8px) border-box;
      border-left: 8px solid transparent; }
    .grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2px; width: min(100%, 147vh); justify-self: center; }
    .grid.max { grid-template-columns: minmax(0, 1fr); }
    .grid.max cc-tile:not([maximized]) { display: none; }
    .grid.max cc-tile[maximized] { aspect-ratio: 16 / 9; height: auto; max-height: 75vh; }
    .controls { display: grid; gap: 8px; min-width: 0; align-content: start; }
    .switch { display: grid; grid-template-columns: 1fr 1fr 1fr; max-width: 560px; width: 100%; }
    .switch button[aria-pressed="true"].ctl { background: var(--cc-select); color: var(--cc-on-select); border-color: var(--cc-select); }
    .switch button { min-height: 48px; font-size: var(--cc-fs-m); font-weight: 600; background: var(--cc-surface); border-radius: 0; }
    .switch button:first-child { border-radius: var(--cc-radius-2) 0 0 var(--cc-radius-2); }
    .switch button:last-child { border-radius: 0 var(--cc-radius-2) var(--cc-radius-2) 0; }
    .switch button[aria-checked="true"].live { background: var(--cc-live); color: var(--cc-on-select); border-color: var(--cc-live); }
    .switch button[aria-checked="true"].rec { background: var(--cc-rec); color: var(--cc-on-select); border-color: var(--cc-rec); }
    .section { background: var(--cc-surface); border-radius: var(--cc-radius-3); padding: 8px; display: grid; gap: 8px; min-width: 0; }
    .section.off { opacity: .55; }
    .head { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; min-width: 0; }
    .head .cam { color: var(--cc-text-2); font-size: var(--cc-fs-s); min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1 1 120px; }
    .time { font-size: var(--cc-fs-time); font-weight: 600; font-variant-numeric: tabular-nums; background: none; border: 0; padding: 0 4px; min-width: 0; color: var(--cc-text); }
    .steps { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; }
    .steps button { padding: 0 2px; min-width: 0; min-height: 48px; }
    .steps .play { border-color: var(--cc-rec); color: var(--cc-rec); font-size: var(--cc-fs-m); }
    .steps .play:disabled { border-color: var(--cc-surface-2); color: var(--cc-disabled); }
    .rates { display: grid; grid-template-columns: 1.2fr repeat(4, minmax(0, 1fr)) 1.2fr; gap: 4px; }
    .rates .ev { display: inline-flex; align-items: center; justify-content: center; gap: 2px; padding: 0 4px; }
    .rates .ev svg { width: 30px; height: 20px; }
    .controls { user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; }
    .rates button { min-width: 0; }
    .rates button[aria-checked="true"]:not(:disabled) { background: var(--cc-select); color: var(--cc-on-select); border-color: var(--cc-select); }
    .exportbtn { margin-left: auto; }
    .notice { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; font-size: var(--cc-fs-s); background: var(--cc-surface-2); border-left: 3px solid var(--cc-rec); padding: 4px 8px; border-radius: var(--cc-radius-2); }
    .notice.err { border-left-color: var(--cc-offline); }
    .hours { display: grid; grid-template-columns: repeat(24, minmax(0, 1fr)); gap: 2px; }
    .days { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; }
    .cell { min-width: 0; padding: 0; font-variant-numeric: tabular-nums; background: var(--cc-surface-2); border-radius: var(--cc-radius-1); }
    .cell.avail { box-shadow: inset 0 -3px 0 var(--cc-avail); }
    .cell.empty { background: var(--cc-disabled-bg); color: var(--cc-disabled); border-color: var(--cc-surface-2); }
    .cell[aria-checked="true"] { background: var(--cc-select); color: var(--cc-on-select); border-color: var(--cc-select); box-shadow: none; }
    .days .cell { min-height: 48px; display: grid; line-height: 1.1; align-content: center; }
    .days small { font-size: var(--cc-fs-xs); opacity: .85; }
    .ptz { display: grid; grid-template-columns: repeat(3, 56px); grid-template-rows: repeat(3, 56px); gap: 4px; justify-content: center; }
    .ptz button { min-width: 56px; min-height: 56px; font-size: 20px; touch-action: none; user-select: none; -webkit-user-select: none; }
    .ptz button.on { background: var(--cc-select); color: var(--cc-on-select); }
    .ptz .c { grid-area: 2 / 2; display: grid; place-items: center; color: var(--cc-text-3); }
    .hint { font-size: var(--cc-fs-xs); color: var(--cc-text-3); text-align: center; }
    .err { color: var(--cc-offline); font-size: var(--cc-fs-s); }
    dialog { background: var(--cc-surface); color: var(--cc-text); border: 1px solid var(--cc-line); border-radius: var(--cc-radius-3); padding: 12px; width: min(520px, calc(100vw - 16px)); max-height: calc(100vh - 32px); overflow: auto; overscroll-behavior: contain; }
    dialog::backdrop { background: rgba(0,0,0,.6); }
    .tabs { display: inline-grid; grid-auto-flow: column; gap: 0; }
    .tabs button { min-height: 40px; border-radius: 0; font-weight: 600; background: var(--cc-surface); }
    .tabs button:first-child { border-radius: var(--cc-radius-2) 0 0 var(--cc-radius-2); }
    .tabs button:last-child { border-radius: 0 var(--cc-radius-2) var(--cc-radius-2) 0; }
    .tabs button[aria-selected="true"] { background: var(--cc-select); color: var(--cc-on-select); border-color: var(--cc-select); }
    .spacer { flex: 1; }
    .exports { grid-column: 1 / -1; display: grid; gap: 8px; }
    .exports .hint { margin: 0; color: var(--cc-text-2); font-size: var(--cc-fs-s); }
    .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 8px; }
    .card { background: var(--cc-surface); border: 1px solid var(--cc-line); border-radius: var(--cc-radius-3); overflow: hidden; display: grid; }
    .card .thumb { position: relative; aspect-ratio: 16 / 9; background: #000; display: grid; place-items: center; color: var(--cc-text-3); font-size: 28px; }
    .card .thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .card .dur { position: absolute; right: 6px; bottom: 6px; background: rgba(0,0,0,.72); color: var(--cc-text); font-size: var(--cc-fs-xs); padding: 0 6px; border-radius: var(--cc-radius-1); line-height: 20px; }
    .card .meta { display: grid; gap: 2px; padding: 8px 10px 4px; min-width: 0; }
    .card .meta b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .card .meta span { color: var(--cc-text-2); font-size: var(--cc-fs-s); }
    .card .playbig { position: absolute; inset: 0; margin: auto; width: 64px; height: 64px; border-radius: 50%; background: rgba(0,0,0,.55); border: 0; color: var(--cc-text); display: grid; place-items: center; }
    .card .playbig svg { width: 30px; height: 30px; }
    .card .viewer { display: block; background: #000; position: relative; }
    .vstage { position: relative; }
    .vload { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; color: var(--cc-text-2); font-size: var(--cc-fs-s); pointer-events: none; }
    .spinner { width: 34px; height: 34px; border-radius: 50%; border: 3px solid var(--cc-line); border-top-color: var(--cc-select); animation: ccspin .9s linear infinite; }
    @keyframes ccspin { to { transform: rotate(360deg); } }
    @media (prefers-reduced-motion: reduce) { .spinner { animation-duration: 2.5s; } }
    .vsnd { position: absolute; left: 4px; bottom: 4px; width: 40px; height: 40px; min-height: 40px; padding: 0; display: grid; place-items: center; background: rgba(0,0,0,.6); border: 0; color: var(--cc-text); z-index: 2; }
    .vsnd svg { width: 22px; height: 22px; }
    .vsnd[aria-pressed="true"] { color: var(--cc-select); }
    .card .viewer video { width: 100%; aspect-ratio: 16 / 9; display: block; background: #000; }
    .vbar { display: flex; align-items: center; gap: 6px; padding: 6px; background: var(--cc-surface-2); }
    .vbar button { min-width: 44px; min-height: 40px; padding: 0 8px; display: grid; place-items: center; }
    .vbar button svg { width: 20px; height: 20px; }
    .vbar .rate { min-width: 52px; font-weight: 600; color: var(--cc-rec); }
    .vprog { flex: 1; height: 28px; display: flex; align-items: center; cursor: pointer; touch-action: none; background: linear-gradient(var(--cc-line), var(--cc-line)) center / 100% 4px no-repeat; }
    .vprog i { display: block; height: 4px; background: var(--cc-select); }
    .verr { margin: 0; padding: 6px 8px; font-size: var(--cc-fs-s); }
    .vt { font-size: var(--cc-fs-xs); color: var(--cc-text-2); min-width: 36px; }
    .card .acts { display: flex; gap: 6px; padding: 6px 10px 10px; }
    .card .acts .primary { flex: 1; }
    .empty { color: var(--cc-text-2); }
    #export .info { min-height: 2.9em; margin: 4px 0; }
    .xstatus { min-height: 5.6em; }
    .xstatus p { margin: 4px 0; }
    .xstatus .dim { color: var(--cc-text-3); }
    .jobs { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
    .jobs li { display: grid; grid-template-columns: 1fr auto; gap: 4px 8px; padding: 8px; background: var(--cc-surface-2); border-radius: var(--cc-radius-2); }
    .jobs .js { grid-column: 1; color: var(--cc-text-2); font-size: var(--cc-fs-s); }
    .jobs .ja { grid-column: 2; grid-row: 1 / 3; display: flex; gap: 6px; align-items: center; }
    dialog h2 { font-size: var(--cc-fs-l); margin: 0 0 8px; }
    .field { display: grid; grid-template-columns: 80px minmax(0, 1fr); align-items: center; gap: 6px; margin: 6px 0; }
    .adj { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; }
    .adj button { min-width: 0; padding: 0 2px; }
    progress { width: 100%; height: 12px; accent-color: var(--cc-select); }
    .cfgrow { display: grid; gap: 4px; padding: 6px 0; border-bottom: 1px solid var(--cc-line); }
    .cfgrow .meta { font-size: var(--cc-fs-xs); color: var(--cc-text-3); }
    .actions { display: flex; gap: 8px; justify-content: flex-end; margin-top: 10px; flex-wrap: wrap; }
    .primary { background: var(--cc-select); color: var(--cc-on-select); border-color: var(--cc-select); font-weight: 600; }
    @media (max-width: 760px) {
      .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); width: 100%; }
      .hours { grid-template-columns: repeat(12, minmax(0, 1fr)); }
      .switch { max-width: none; }
    }
    @media (orientation: landscape) and (max-height: 540px) {
      .app { grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); align-items: start; }
      header, .demo-bar, .app > .notice { grid-column: 1 / -1; }
      .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); position: sticky; top: 0; }
      .controls { max-height: calc(100vh - 52px); overflow-y: auto; overscroll-behavior: contain; }
      .hours { grid-template-columns: repeat(12, minmax(0, 1fr)); }
    }
  `];
	}
	connectedCallback() {
		super.connectedCallback(), document.addEventListener("visibilitychange", this.onVis), window.addEventListener("keydown", this.onKey), this.isDemo() && !this.source && this.init(new gt());
	}
	disconnectedCallback() {
		super.disconnectedCallback(), document.removeEventListener("visibilitychange", this.onVis), window.removeEventListener("keydown", this.onKey), clearInterval(this.demoTimer), this.exportAbort?.abort(), clearTimeout(this.jobsTimer), this.exp.url && (URL.revokeObjectURL(this.exp.url), this.exp = {
			...this.exp,
			url: void 0
		});
	}
	isDemo() {
		return new URLSearchParams(location.search).has("demo");
	}
	updated(e) {
		e.has("hass") && this.hass && (!this.source && !this.isDemo() ? this.init(new dt(this.hass, String(this.panel?.config?.frigate_instance ?? "frigate"))) : this.source instanceof dt && this.source.setHass(this.hass));
	}
	async init(e) {
		this.source = e;
		try {
			let [t, n] = await Promise.all([e.loadConfig(), e.listCameras()]);
			this.cfg = t, this.cams = n, this.exp = {
				...this.exp,
				pre: t.export.pre,
				post: t.export.post
			}, this.selected = this.slotCams()[0]?.name ?? "", this.days = Ye(e.now(), e.tz), n.length || (this.loadError = "Nenašel jsem žádné kamery z integrace Frigate."), this.loadSummary(), this.pollJobs();
		} catch (e) {
			this.loadError = `Nepodařilo se načíst kamery z Frigate: ${e instanceof Error ? e.message : e}`;
		}
		e.demo && (this.demoTimer = window.setInterval(() => this.demoTick(), 250));
	}
	slotCams() {
		let e = new Map(this.cams.map((e) => [e.name, e])), t = (this.cfg.slots || []).filter((t) => !!t && e.has(t));
		return t.length || (t = this.cams.slice(0, 6).map((e) => e.name)), t.slice(0, 6).map((t) => e.get(t));
	}
	cam() {
		return this.cams.find((e) => e.name === this.selected);
	}
	camTitle(e) {
		return e ? this.cfg.names[e.name] || e.title : "";
	}
	get tz() {
		return this.source?.tz ?? "Europe/Prague";
	}
	hour() {
		return this.winStart ? {
			start: this.winStart,
			end: this.winStart + 3600
		} : void 0;
	}
	async loadSummary() {
		let e = this.selected;
		if (!e || !this.source) return;
		let t = this.summaryCache.get(e);
		if (t && Date.now() - t.at < 6e4) this.hourSet = t.set;
		else try {
			let t = Dt(await this.source.summary(e));
			this.summaryCache.set(e, {
				at: Date.now(),
				set: t
			}), e === this.selected && (this.hourSet = t);
		} catch {}
	}
	async loadHour(e = !0) {
		let t = this.hour(), n = this.selected;
		if (!t || !n || !this.source) return;
		let r = ++this.loadSeq;
		try {
			let [i, a] = await Promise.all([this.source.recordings(n, t.start - 15, t.end + 15), this.source.reviews(n, t.start, t.end).catch(() => [])]);
			if (r !== this.loadSeq) return;
			this.segments = i, this.ranges = _t(i), this.reviews = a, this.loadError = "", e && this.checkCoverage();
		} catch (e) {
			r === this.loadSeq && (this.loadError = `Záznamy se nepodařilo načíst (${e instanceof Error ? e.message : e}). Zkuste to znovu.`);
		}
	}
	checkCoverage() {
		if (vt(this.ranges, this.cursor)) {
			this.notice = void 0;
			return;
		}
		let e = yt(this.ranges, this.cursor), t = e.after ?? e.before, n = this.camTitle(this.cam());
		this.notice = t === null ? { text: `${n} nemá v této hodině záznam.` } : {
			text: `${n} nemá v ${Ze(this.cursor, this.tz)} záznam, nejbližší ${Ze(t, this.tz)}.`,
			target: t
		}, this.playing = !1;
	}
	locate(e) {
		let t = this.days.findIndex((t) => e >= t.start && e < t.end);
		if (t < 0) return !1;
		let n = this.winStart;
		(!n || e < n || e >= n + 3600) && (n = this.windowAround(e));
		let r = t !== this.dayIdx || n !== this.winStart;
		return this.dayIdx = t, this.winStart = n, r;
	}
	windowAround(e) {
		let t = this.source?.now() ?? e;
		return Math.floor(Math.min(e - 1800, t - 3300) / 300) * 300;
	}
	async seek(e, t) {
		if (!this.source) return;
		e = Math.min(Math.round(e), Math.floor(this.source.now() - 5)), this.days.length && e < this.days[0].start && (e = this.days[0].start), this.mode = "record";
		let n = this.locate(e);
		this.cursor = e, this.scrubTs = null, t !== void 0 && (this.playing = t), this.seekTo = e, this.seekSeq++;
		let r = ++this.seekGen;
		(n || !this.segments.length) && await this.loadHour(!1), r === this.seekGen && (vt(this.ranges, e) ? (this.notice = void 0, t === void 0 && (this.playing = !0)) : this.checkCoverage(), this.seekTo = e, this.seekSeq++);
	}
	setMode(e) {
		e !== this.mode && this.source && (e === "record" ? (this.ptzOpen = !1, this.days = Ye(this.source.now(), this.tz), this.seek(this.cursor || this.source.now() - 60, !0)) : (this.mode = "live", this.notice = void 0, this.playing = !1));
	}
	selectCam(e) {
		e && e !== this.selected && (this.selected = e, this.playState = "", this.segments = [], this.ranges = [], this.reviews = [], this.loadSummary(), this.mode === "record" && this.loadHour(!0).then(() => {
			this.seekTo = this.cursor, this.seekSeq++;
		}));
	}
	pickDay(e) {
		let t = this.days[e];
		if (!t) return;
		let n = qe(t.start, this.tz), r = this.days[this.dayIdx], i = r ? Math.max(0, this.cursor - r.start) : 0, a = t.start + Math.min(i, t.end - t.start - 1), o = n.filter((e) => Ot(this.hourSet, e.start, e.end)), s = o.some((e) => a >= e.start && a < e.end) || !o.length ? a : o[o.length - 1].start + 1800;
		this.pickTime(s);
	}
	pickTime(e) {
		this.winStart = this.windowAround(e), this.dayIdx = Math.max(0, this.days.findIndex((t) => e >= t.start && e < t.end)), this.segments = [], this.ranges = [], this.seek(e, !0);
	}
	step(e) {
		this.seek(this.cursor + e);
	}
	async jumpEvent(e) {
		let t = this.cam();
		if (!t || !this.source) return;
		let n = this.scrubTs ?? this.cursor, r = this.source.now(), i = e > 0 ? n : this.days[0]?.start ?? n - 604800, a = e > 0 ? r : n, o = [];
		try {
			o = await this.source.reviews(t.name, i - 10, a + 10);
		} catch {}
		let s = o.map((e) => e.start - 5).sort((e, t) => e - t), c = e > 0 ? s.find((e) => e > n + .5) : [...s].reverse().find((e) => e < n - 1.5);
		c === void 0 ? (this.notice = { text: e > 0 ? "Napravo už není žádná událost (osoba, auto)." : "Nalevo už není žádná událost (osoba, auto)." }, setTimeout(() => {
			this.notice?.target === void 0 && this.checkCoverage();
		}, 3e3)) : this.seek(c, !0);
	}
	nextRange() {
		let e = bt(this.ranges, this.cursor);
		if (e !== null) this.seek(e, !0);
		else {
			let e = this.hour();
			e && this.findAcrossHours(e.end, 1);
		}
	}
	prevRange() {
		let e = xt(this.ranges, this.cursor);
		if (e !== null) this.seek(e, !0);
		else {
			let e = this.hour();
			e && this.findAcrossHours(e.start - 1, -1);
		}
	}
	async findAcrossHours(e, t) {
		let n = this.days.flatMap((e) => qe(e.start, this.tz)), r = (t > 0 ? n.filter((t) => t.start >= e) : n.filter((t) => t.end <= e + 1).reverse()).find((e) => Ot(this.hourSet, e.start, e.end));
		if (!r) {
			this.playing = !1;
			return;
		}
		await this.seek(t > 0 ? r.start : r.end - 1, !1);
		let i = t > 0 ? vt(this.ranges, r.start) ? r.start : bt(this.ranges, r.start) : xt(this.ranges, r.end);
		i !== null && this.seek(i, !0);
	}
	demoTick() {
		if (this.mode !== "record" || !this.playing || this.notice) return;
		let e = this.cursor + .25 * this.rate, t = this.hour();
		if (t && e >= t.end) this.onEnded();
		else if (vt(this.ranges, e)) this.cursor = e;
		else {
			let e = bt(this.ranges, this.cursor);
			if (e !== null && t && e < t.end) {
				this.cursor = e;
				return;
			}
			this.onEnded();
		}
	}
	async ptzStart(e, t) {
		let n = this.cam();
		if (n && this.source) {
			t.currentTarget.setPointerCapture(t.pointerId), this.ptzActive = e, this.ptzError = "";
			try {
				await this.source.ptzMove(n, e);
			} catch {
				this.ptzError = "Kamera nepřijala příkaz.";
			}
		}
	}
	async openExport() {
		this.mode === "record" && (this.exportOpen = !0, this.playing = !1, this.exp = {
			phase: "edit",
			pre: this.cfg.export.pre,
			post: this.cfg.export.post,
			marked: Math.round(this.scrubTs ?? this.cursor),
			got: 0,
			total: null
		}, await this.updateComplete, this.renderRoot.querySelector("#export")?.showModal(), this.planExport());
	}
	adjExport(e, t) {
		let n = Math.max(0, Math.min(3600, this.exp[e] + t));
		this.exp = {
			...this.exp,
			[e]: n
		}, clearTimeout(this.planTimer), this.planTimer = window.setTimeout(this.planExport, 400);
	}
	async downloadJob(e) {
		if (this.source) try {
			let t = await this.source.exportFileUrl(e.file);
			if (ql()) window.open(t, "_blank", "noopener");
			else {
				let n = document.createElement("a");
				n.href = t, n.download = e.file, n.rel = "noopener", document.body.appendChild(n), n.click(), n.remove();
			}
		} catch (e) {
			this.loadError = `Odkaz ke stažení se nepodařilo vytvořit (${e instanceof Error ? e.message : e}).`;
		}
	}
	async deleteJob(e) {
		if (this.source && confirm(`Smazat export ${e.file}? Soubor bude nenávratně odstraněn.`)) {
			try {
				await this.source.exportDelete(e.id);
			} catch (e) {
				this.loadError = `Export se nepodařilo smazat (${e instanceof Error ? e.message : e}).`;
			}
			this.pollJobs();
		}
	}
	preparePlayUrl(e) {
		let t = this.playUrls.get(e.id);
		e.status !== "done" || !this.source || t && Date.now() - t.at < 72e5 || (this.playUrls.set(e.id, {
			url: "",
			at: Date.now()
		}), this.source.exportFileUrl(e.file, 10800).then((t) => this.playUrls.set(e.id, {
			url: t,
			at: Date.now()
		})).catch(() => this.playUrls.delete(e.id)));
	}
	async playJob(e) {
		if (!this.source) return;
		let t = this.playUrls.get(e.id)?.url;
		if (!t) try {
			t = await this.source.exportFileUrl(e.file, 10800);
		} catch (e) {
			this.loadError = `Video se nepodařilo otevřít (${e instanceof Error ? e.message : e}).`;
			return;
		}
		this.viewer = {
			id: e.id,
			url: t,
			rate: 1,
			paused: !0,
			t: 0,
			d: e.end - e.start,
			loading: !0,
			sound: !1
		}, await this.updateComplete;
		let n = this.viewerVideo();
		n && n.play().catch(() => {
			this.viewer &&= {
				...this.viewer,
				paused: !0
			};
		});
	}
	viewerVideo() {
		return this.renderRoot.querySelector(".card video");
	}
	togglePlay() {
		let e = this.viewerVideo();
		e && this.viewer && (e.paused ? e.play().catch(() => {}) : e.pause());
	}
	cycleRate() {
		if (!this.viewer) return;
		let e = this.viewer.rate >= 16 ? 1 : this.viewer.rate * 2;
		this.viewer = {
			...this.viewer,
			rate: e
		};
		let t = this.viewerVideo();
		t && (t.playbackRate = e);
	}
	seekViewer(e) {
		let t = this.viewerVideo();
		if (!t || !t.duration) return;
		let n = e.currentTarget.getBoundingClientRect();
		t.currentTime = Math.max(0, Math.min(1, (e.clientX - n.left) / n.width)) * t.duration;
	}
	loadThumb(e) {
		e.status === "done" && !this.thumbs.has(e.id) && this.source && (this.thumbs.set(e.id, null), this.source.exportThumb(e.id).then((t) => {
			t && (this.thumbs.set(e.id, t), this.requestUpdate());
		}).catch(() => this.thumbs.delete(e.id)));
	}
	fileName(e, t) {
		return `${this.camTitle(e).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || e.name}_${$e(t, this.tz)}.mp4`;
	}
	render() {
		if (!this.source) return P`<div class="app"><header><h1>Kamery</h1></header><p>Načítám…</p></div>`;
		let e = this.slotCams(), t = this.mode === "record", n = this.cam();
		return P`<div class="app">
      <header>
        ${this.narrow ? P`<button aria-label="Menu" @click=${() => this.dispatchEvent(new Event("hass-toggle-menu", {
			bubbles: !0,
			composed: !0
		}))}>☰</button>` : I}
        ${this.maximized ? P`<button @click=${() => this.maximized = !1}>← Zpět</button>` : I}
        ${this.maximized ? P`<h1>${this.camTitle(n)}</h1>` : P`<div class="tabs" role="tablist" aria-label="Zobrazení">
          <button role="tab" aria-selected=${this.exportsOpen ? "false" : "true"} @click=${() => {
			this.exportsOpen = !1, this.viewer = void 0;
		}}>Kamery</button>
          <button role="tab" aria-selected=${this.exportsOpen ? "true" : "false"} @click=${this.openExports}>Exporty${this.jobs.some((e) => e.status === "queued" || e.status === "running") ? " ◌" : ""}</button>
        </div>`}
        <span class="spacer"></span>
        <button aria-label="Nastavení kamer" @click=${this.openConfig}>⚙</button>
      </header>
      ${this.exportsOpen ? this.renderExports() : P`
      ${this.source.demo ? P`<div class="demo-bar" role="note">DEMO: ukázková data, nejde o skutečné kamery.</div>` : I}
      ${this.loadError ? P`<div class="notice err" role="alert">${this.loadError}</div>` : I}
      <div class="grid ${this.maximized ? "max" : ""}">
        ${e.map((e) => {
			let n = e.name === this.selected, r = t && n;
			return P`<cc-tile .cam=${e} .source=${this.source} .label=${this.camTitle(e)}
            ?selected=${n} ?maximized=${n && this.maximized} ?playback=${r} ?active=${this.visible} ?sound=${n && this.sound}
            @tile-sound=${() => {
				this.sound = !this.sound;
			}}
            .playbackLabel=${Ze(this.scrubTs ?? this.cursor, this.tz)} ?noRecording=${r && !!this.notice}
            @tile-select=${() => this.selectCam(e.name)}
            @tile-maximize=${() => {
				this.selectCam(e.name), this.maximized = !this.maximized;
			}}>
            ${r && !this.source.demo ? P`<cc-playback .source=${this.source} .cam=${e.name}
                .windowStart=${this.hour()?.start ?? 0} .windowEnd=${this.hour()?.end ?? 0}
                .segments=${this.segments} .seekTo=${this.seekTo} .seekSeq=${this.seekSeq}
                ?playing=${this.playing && !this.notice && this.visible} .rate=${this.rate} .muted=${!this.sound}
                @time=${this.onTime} @ended=${this.onEnded} @nodata=${this.onNoData} @state=${(e) => {
				this.playState = e.detail;
			}}></cc-playback>` : I}
          </cc-tile>`;
		})}
      </div>
      <div class="controls">
        <div class="switch" role="radiogroup" aria-label="Režim">
          <button class="live" role="radio" aria-checked=${!t} @click=${() => this.setMode("live")}>● ŽIVĚ</button>
          <button class="rec" role="radio" aria-checked=${t} @click=${() => this.setMode("record")}>▶ ZÁZNAM</button>
          <button class="ctl" aria-pressed=${this.ptzOpen && !t ? "true" : "false"} ?disabled=${t || !n?.ptz}
            title=${n?.ptz ? "Otáčení kamery" : "Vybraná kamera neumí otáčení"}
            @click=${() => {
			this.ptzOpen = !this.ptzOpen;
		}}>✥ OVLÁDÁNÍ</button>
        </div>
        ${!t && n?.ptz && this.ptzOpen ? this.renderPtz(n) : I}
        ${t ? P`${this.renderTimeline(t, n)}${this.renderDayBar()}${this.renderDays(t)}` : I}
      </div>
      ${this.exportOpen ? this.renderExport(n) : I}`}
      ${this.configOpen ? this.renderConfig() : I}
    </div>`;
	}
	renderPtz(e) {
		let t = (e, t, n, r) => P`<button style="grid-area:${t}" class=${this.ptzActive === e ? "on" : ""}
      aria-label=${`${n}, podržte`}
      @pointerdown=${(t) => this.ptzStart(e, t)} @pointerup=${this.ptzEnd} @pointercancel=${this.ptzEnd} @lostpointercapture=${this.ptzEnd}
      @contextmenu=${(e) => e.preventDefault()}>${r}</button>`;
		return P`<div class="section" aria-label="Otáčení kamery">
      <div class="ptz">
        ${t("up", "1 / 2", "Otočit nahoru", "▲")}${t("left", "2 / 1", "Otočit vlevo", "◀")}
        <span class="c" aria-hidden="true">✛</span>
        ${t("right", "2 / 3", "Otočit vpravo", "▶")}${t("down", "3 / 2", "Otočit dolů", "▼")}
      </div>
      <div class="hint">Podržte pro otáčení: ${this.camTitle(e)}</div>
      ${this.ptzError ? P`<div class="err" role="status">${this.ptzError}</div>` : I}
    </div>`;
	}
	renderTimeline(e, t) {
		let n = this.hour(), r = this.scrubTs ?? this.cursor, i = this.days[this.dayIdx], a = t && this.hass ? this.hass.states[`switch.${t.entityId.slice(7)}_detect`] : void 0, o = e && !this.reviews.length && a?.state === "off";
		return P`<div class="section ${e ? "" : "off"}" aria-disabled=${e ? "false" : "true"}>
      <div class="head">
        <span class="cam" translate="no">${this.camTitle(t)}${e && i ? ` · ${i.label}${i.isToday ? " dnes" : ""}` : e ? "" : " · živý obraz"}</span>
        ${e ? this.timeInput ? P`<input aria-label="Čas HH:MM:SS" inputmode="numeric" placeholder="14:32:15" size="8"
              @keydown=${(e) => {
			e.key === "Enter" && this.submitTime(e.target.value), e.key === "Escape" && (this.timeInput = !1);
		}}
              @blur=${() => this.timeInput = !1} />` : P`<button class="time" aria-label=${`Čas ${Ze(r, this.tz)}, zadat jiný`} @click=${this.openTimeInput}>${Ze(r, this.tz)}</button>` : P`<span class="time" style="color:var(--cc-disabled)">--:--:--</span>`}
        <button class="exportbtn" ?disabled=${!e} @click=${this.openExport}>⇩ Export</button>
      </div>
      ${this.timeError ? P`<div class="err" role="alert">${this.timeError}</div>` : I}
      ${e && this.playState === "unsupported" ? P`<div class="notice err" role="alert">⚠ Tento prohlížeč neumí přehrát záznam (kodek H.265). Použijte aplikaci Home Assistant v telefonu nebo Chrome či Edge s hardwarovým dekódováním H.265. Export MP4 funguje.</div>` : I}
      ${e && this.playState === "error" ? P`<div class="notice err" role="status">⚠ Záznam se nepodařilo načíst, zkouším znovu…</div>` : I}
      ${e && this.notice ? P`<div class="notice" role="status">⚠ ${this.notice.text}
        ${this.notice.target === void 0 ? I : P`<button @click=${() => this.seek(this.notice.target, !0)}>Přejít</button>`}</div>` : I}
      <cc-timeline .start=${n?.start ?? 0} .end=${n?.end ?? 3600} .segments=${e ? this.segments : []} .ranges=${e ? this.ranges : []}
        .reviews=${e ? this.reviews : []} .cursor=${this.cursor} ?disabled=${!e} ?detectionOff=${o} .tz=${this.tz}
        @scrub=${(t) => {
			e && (this.scrubTs = t.detail);
		}}
        @seek=${(e) => this.seek(e.detail)}></cc-timeline>
      <div class="steps">
        <button ?disabled=${!e} aria-label="Předchozí úsek" @click=${() => this.prevRange()}>|◀</button>
        <button ?disabled=${!e} aria-label="Zpět o 10 sekund" @click=${() => this.step(-10)}>−10</button>
        <button ?disabled=${!e} aria-label="Zpět o 1 sekundu" @click=${() => this.step(-1)}>−1</button>
        <button class="play" ?disabled=${!e} aria-label=${this.playing ? "Pauza" : "Přehrát"} @click=${() => {
			this.notice || (this.playing = !this.playing);
		}}>${this.playing && e ? "❚❚" : "▶"}</button>
        <button ?disabled=${!e} aria-label="Vpřed o 1 sekundu" @click=${() => this.step(1)}>+1</button>
        <button ?disabled=${!e} aria-label="Vpřed o 10 sekund" @click=${() => this.step(10)}>+10</button>
        <button ?disabled=${!e} aria-label="Další úsek" @click=${() => this.nextRange()}>▶|</button>
      </div>
      <div class="rates" role="radiogroup" aria-label="Rychlost přehrávání">
        <button class="ev" ?disabled=${!e} aria-label="Předchozí událost (5 s před ní)" title="Předchozí událost" @click=${() => this.jumpEvent(-1)}>${Yl}</button>
        ${$l.map((t) => P`<button role="radio" ?disabled=${!e} aria-checked=${this.rate === t ? "true" : "false"} @click=${() => this.rate = t}>${String(t).replace(".", ",")}×</button>`)}
        <button class="ev" ?disabled=${!e} aria-label="Další událost (5 s před ní)" title="Další událost" @click=${() => this.jumpEvent(1)}>${Xl}</button>
      </div>
    </div>`;
	}
	submitTime(e) {
		let t = this.days[this.dayIdx];
		if (!t) return;
		let n = et(e, t.start, this.tz);
		n === null ? this.timeError = `Čas „${e}“ neexistuje, zadejte 00:00:00 až 23:59:59.` : (this.timeInput = !1, this.timeError = "", this.seek(n, !0));
	}
	renderDayBar() {
		let e = this.days[this.dayIdx];
		if (!e) return I;
		let t = this.hour(), n = this.hass?.config;
		return P`<div class="section"><cc-daybar .start=${e.start} .end=${e.end} .winStart=${t?.start ?? 0} .winEnd=${t?.end ?? 0}
      .cursor=${this.scrubTs ?? this.cursor} .now=${this.source.now()} .hourSet=${this.hourSet} .tz=${this.tz}
      .lat=${n?.latitude ?? 50.08} .lon=${n?.longitude ?? 14.42}
      @pick=${(e) => this.pickTime(e.detail)}></cc-daybar></div>`;
	}
	renderDays(e) {
		return P`<div class="section ${e ? "" : "off"}"><div class="days" role="radiogroup" aria-label="Den">
      ${this.days.map((t, n) => {
			let r = Ot(this.hourSet, t.start, t.end), i = e && n === this.dayIdx, a = He(t.start + 43200, this.tz);
			return P`<button class="cell ${r ? "avail" : "empty"}" role="radio" aria-checked=${i ? "true" : "false"}
          aria-label=${`${t.label} ${a.day}. ${a.month}.${t.isToday ? ", dnes" : ""}${r ? "" : ", bez záznamu"}`}
          ?disabled=${!r && !i} @click=${() => this.pickDay(n)}>${t.label}<small>${t.isToday ? "dnes" : ""}</small></button>`;
		})}
    </div></div>`;
	}
	renderExport(e) {
		let t = this.exp, n = t.plan, r = (e) => `${Math.floor(e / 60)} min ${Math.round(e % 60)} s`, i = (e) => P`<div class="adj">
      <button ?disabled=${!1} @click=${() => this.adjExport(e, e === "pre" ? 60 : -60)}>−1 min</button>
      <button ?disabled=${!1} @click=${() => this.adjExport(e, e === "pre" ? 10 : -10)}>−10 s</button>
      <button ?disabled=${!1} @click=${() => this.adjExport(e, e === "pre" ? -10 : 10)}>+10 s</button>
      <button ?disabled=${!1} @click=${() => this.adjExport(e, e === "pre" ? -60 : 60)}>+1 min</button></div>`;
		return P`<dialog id="export" @cancel=${(e) => {
			e.preventDefault(), this.closeExport();
		}}>
      <h2>Export záznamu: ${this.camTitle(e)}</h2>
      <div class="field"><span>Začátek</span><span class="num">${Ze(t.marked - t.pre, this.tz)} (−${r(t.pre)})</span></div>${i("pre")}
      <div class="field"><span>Konec</span><span class="num">${Ze(n?.end ?? t.marked + t.post, this.tz)} (+${r(n ? n.end - t.marked : t.post)}${n && n.end < t.marked + t.post ? ", omezeno na aktuální čas" : ""})</span></div>${i("post")}
      <p class="num info">Označený čas ${Ze(t.marked, this.tz)}. ${n ? `Délka ${r(n.total)}${n.covered < n.total - 5 ? `, záznam pokrývá ${r(n.covered)} (mezery budou ve videu vynechány)` : ""}.` : ""}</p>
      <div class="xstatus" role="status">
        ${n && !n.ok && t.phase === "edit" ? P`<p class="err">⚠ ${{
			no_recording: "V tomto rozsahu není žádný záznam.",
			too_long: "Export může mít nejvýš 60 minut.",
			empty: "Rozsah je prázdný."
		}[n.reason ?? ""] ?? "Export nejde připravit."}</p>` : I}
        ${t.phase === "checking" ? P`<p class="dim">Ověřuji dostupnost záznamu…</p>` : I}
        ${t.phase === "error" ? P`<p class="err">⚠ ${t.error}</p>` : I}
        ${t.phase === "queued" ? this.renderJobLine(this.jobs.find((e) => e.id === t.jobId)) : I}
      </div>
      <div class="actions">
        <button @click=${this.closeExport}>Zavřít</button>
        ${t.phase === "queued" ? P`<button @click=${() => {
			this.closeExport(), this.openExports();
		}}>Přejít na exporty</button>` : t.phase === "error" ? P`<button class="primary" @click=${this.planExport}>Zkusit znovu</button>` : P`<button class="primary" ?disabled=${!n?.ok || t.phase !== "edit"} @click=${this.runExport}>Exportovat do složky</button>`}
      </div>
    </dialog>`;
	}
	renderJobLine(e) {
		if (!e) return P`<p role="status">Zařazuji…</p>`;
		let t = (e) => `${(e / 1048576).toFixed(1).replace(".", ",")} MB`;
		switch (e.status) {
			case "queued": return P`<p role="status">◌ Ve frontě…</p>`;
			case "running": return P`<p role="status" class="num">◌ Exportuji… ${t(e.bytes)}</p>`;
			case "error": return P`<p class="err" role="alert">⚠ ${e.error || "Export selhal."}</p>`;
			default: return P`<p role="status">✓ Uloženo do složky exportů (${t(e.bytes)}): <span translate="no">${e.file}</span></p>
        <p><button class="primary" @click=${() => this.downloadJob(e)}>⇩ Stáhnout</button></p>`;
		}
	}
	renderViewer(e, t) {
		let n = e.d ? Math.min(100, e.t / e.d * 100) : 0;
		return P`<div class="viewer">
      <div class="vstage"><video playsinline preload="auto" .muted=${!e.sound} poster="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" src=${e.url}
        @loadedmetadata=${(t) => {
			let n = t.target;
			n.playbackRate = e.rate, this.viewer = {
				...e,
				d: n.duration || e.d
			};
		}}
        @timeupdate=${(e) => {
			let t = e.target;
			this.viewer &&= {
				...this.viewer,
				t: t.currentTime
			};
		}}
        @play=${() => {
			this.viewer &&= {
				...this.viewer,
				paused: !1
			};
		}}
        @playing=${() => {
			this.viewer &&= {
				...this.viewer,
				loading: !1
			};
		}}
        @waiting=${() => {
			this.viewer &&= {
				...this.viewer,
				loading: !0
			};
		}}
        @canplay=${(e) => {
			this.viewer && e.target.paused && (this.viewer = {
				...this.viewer,
				loading: !1
			});
		}}
        @pause=${() => {
			this.viewer &&= {
				...this.viewer,
				paused: !0
			};
		}}
        @error=${() => {
			this.viewer &&= {
				...this.viewer,
				err: !0,
				loading: !1
			};
		}}></video>
      ${e.loading && !e.err ? P`<div class="vload" role="status" aria-label="Načítám video"><span class="spinner"></span><span>Načítám…</span></div>` : I}
      <button class="vsnd" aria-label=${e.sound ? "Vypnout zvuk" : "Zapnout zvuk"} aria-pressed=${e.sound ? "true" : "false"}
        @click=${() => {
			this.viewer &&= {
				...this.viewer,
				sound: !this.viewer.sound
			};
		}}>${e.sound ? at : it}</button></div>
      ${e.err ? P`<p class="err verr">⚠ Video nejde v tomto zařízení přehrát. Stáhněte ho tlačítkem ⇩ Stáhnout.</p>` : I}
      <div class="vbar">
        <button aria-label=${e.paused ? "Přehrát" : "Pauza"} @click=${() => this.togglePlay()}>${e.paused ? Zl : Ql}</button>
        <div class="vprog" role="slider" aria-label="Pozice videa" aria-valuemin="0" aria-valuemax=${Math.round(e.d)} aria-valuenow=${Math.round(e.t)}
          @pointerdown=${(e) => {
			e.stopPropagation(), this.seekViewer(e);
		}}><i style="width:${n}%"></i></div>
        <span class="num vt">${t(e.t)}</span>
        <button class="rate num" aria-label="Rychlost, klepnutím zrychlit" @click=${() => this.cycleRate()}>${e.rate}×</button>
        <button aria-label="Zavřít přehrávání" @click=${() => {
			this.viewer = void 0;
		}}>✕</button>
      </div>
    </div>`;
	}
	renderExports() {
		let e = (e) => `${(e / 1048576).toFixed(1).replace(".", ",")} MB`, t = (e) => `${Math.floor(e / 60)}:${String(Math.round(e % 60)).padStart(2, "0")}`, n = (e) => {
			let t = He(e, this.tz);
			return `${t.day}. ${t.month}. ${t.year}`;
		};
		return P`<section class="exports" aria-label="Exporty">
      <p class="hint">Složka <b translate="no">cctv_exporty</b> (také Média → Místní média). Nic se nemaže automaticky.${ql() ? " Stažení otevře soubor v prohlížeči telefonu." : ""}</p>
      ${this.jobs.length ? P`<div class="cards">${this.jobs.map((r) => {
			this.loadThumb(r), this.preparePlayUrl(r);
			let i = this.thumbs.get(r.id);
			return P`<article class="card">
          ${this.viewer?.id === r.id ? this.renderViewer(this.viewer, t) : P`<div class="thumb">${i ? P`<img alt="" src=${i} />` : P`<span>${r.status === "done" ? "" : r.status === "error" ? "⚠" : "◌"}</span>`}
            ${r.status === "done" ? P`<button class="playbig" aria-label=${`Přehrát ${r.file}`} @click=${() => this.playJob(r)}>${Zl}</button>` : I}
            <span class="dur num">${t(r.end - r.start)}</span></div>`}
          <div class="meta">
            <b translate="no">${r.title || r.camera}</b>
            <span class="num">${n(r.start)} · ${Ze(r.start, this.tz)}–${Ze(r.end, this.tz)}</span>
            <span class="num st">${r.status === "done" ? e(r.bytes) : r.status === "error" ? P`<span class="err">⚠ ${r.error}</span>` : r.status === "running" ? `◌ Exportuji… ${e(r.bytes)}` : "◌ Ve frontě"}</span>
          </div>
          <div class="acts">
            ${r.status === "done" ? P`<button class="primary" @click=${() => this.downloadJob(r)}>⇩ Stáhnout</button>` : I}
            ${this.cfg.is_admin && (r.status === "done" || r.status === "error") ? P`<button aria-label=${`Smazat ${r.file}`} @click=${() => this.deleteJob(r)}>Smazat</button>` : I}
          </div>
        </article>`;
		})}</div>` : P`<p class="empty">Zatím žádné exporty. Vytvoříte je v režimu ZÁZNAM tlačítkem ⇩ Export.</p>`}
    </section>`;
	}
	renderConfig() {
		let e = this.draft, t = !!this.cfg.is_admin;
		return P`<dialog id="config" @cancel=${(e) => {
			e.preventDefault(), this.closeConfig();
		}}>
      <h2>Kamery v panelu</h2>
      ${t ? I : P`<p class="err">Změny může ukládat jen správce Home Assistantu.</p>`}
      ${[
			0,
			1,
			2,
			3,
			4,
			5
		].map((n) => P`<div class="field"><label for="slot${n}">Pozice ${n + 1}</label>
        <select id="slot${n}" ?disabled=${!t} @change=${(e) => {
			let t = [...this.draft.slots];
			t[n] = e.target.value || null, this.draft = {
				...this.draft,
				slots: t
			};
		}}>
          <option value="">—</option>
          ${this.cams.map((t) => P`<option value=${t.name} ?selected=${e.slots[n] === t.name}>${e.names[t.name] || t.title} (${t.name})</option>`)}
        </select></div>`)}
      <h2 style="margin-top:12px">Názvy a stav</h2>
      ${this.cams.map((n) => P`<div class="cfgrow">
        <input aria-label=${`Zobrazovaný název pro ${n.name}`} maxlength="40" ?disabled=${!t} .value=${e.names[n.name] ?? ""} placeholder=${n.title}
          @input=${(e) => {
			this.draft = {
				...this.draft,
				names: {
					...this.draft.names,
					[n.name]: e.target.value
				}
			};
		}} />
        <span class="meta" translate="no">${n.name} · ${n.online ? "● online" : "⚠ offline"} · ${n.hasSub ? "náhledový stream" : "jen hlavní stream"} · ${n.ptz ? "PTZ" : "bez PTZ"}</span>
      </div>`)}
      <div class="actions"><button @click=${this.closeConfig}>Zrušit</button>
        <button class="primary" ?disabled=${!t} @click=${this.saveConfig}>Uložit</button></div>
    </dialog>`;
	}
};
z([L({ attribute: !1 })], $.prototype, "hass", void 0), z([L({ type: Boolean })], $.prototype, "narrow", void 0), z([L({ attribute: !1 })], $.prototype, "panel", void 0), z([R()], $.prototype, "source", void 0), z([R()], $.prototype, "cams", void 0), z([R()], $.prototype, "cfg", void 0), z([R()], $.prototype, "selected", void 0), z([R()], $.prototype, "maximized", void 0), z([R()], $.prototype, "mode", void 0), z([R()], $.prototype, "days", void 0), z([R()], $.prototype, "dayIdx", void 0), z([R()], $.prototype, "winStart", void 0), z([R()], $.prototype, "cursor", void 0), z([R()], $.prototype, "scrubTs", void 0), z([R()], $.prototype, "hourSet", void 0), z([R()], $.prototype, "segments", void 0), z([R()], $.prototype, "ranges", void 0), z([R()], $.prototype, "reviews", void 0), z([R()], $.prototype, "playing", void 0), z([R()], $.prototype, "rate", void 0), z([R()], $.prototype, "seekTo", void 0), z([R()], $.prototype, "seekSeq", void 0), z([R()], $.prototype, "notice", void 0), z([R()], $.prototype, "playState", void 0), z([R()], $.prototype, "sound", void 0), z([R()], $.prototype, "ptzOpen", void 0), z([R()], $.prototype, "visible", void 0), z([R()], $.prototype, "loadError", void 0), z([R()], $.prototype, "timeInput", void 0), z([R()], $.prototype, "timeError", void 0), z([R()], $.prototype, "ptzError", void 0), z([R()], $.prototype, "ptzActive", void 0), z([R()], $.prototype, "configOpen", void 0), z([R()], $.prototype, "draft", void 0), z([R()], $.prototype, "exportOpen", void 0), z([R()], $.prototype, "exp", void 0), z([R()], $.prototype, "jobs", void 0), z([R()], $.prototype, "exportsOpen", void 0), z([R()], $.prototype, "viewer", void 0), $ = z([ke("frigate-cctv-panel")], $);
