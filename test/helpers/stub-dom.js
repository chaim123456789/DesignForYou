// A minimal stand-in for the browser page, enough to run the REAL docs/app/app.js against the REAL docs/app.html body.
// It is not a browser: no layout, no CSS, no real events. It has a small HTML reader, the few element methods app.js uses,
// a selector matcher (tag, #id, .class, [attr], [attr="v"], commas, and spaces for "inside"), events that bubble, and a location whose hash fires "hashchange".
import { readFileSync } from 'node:fs';

// Browser storage stand-in, installed when this file is first loaded, so a test that imports this helper BEFORE the project store gets a store that writes to it.
const memory = new Map();
export const sharedStorage = { getItem: (k) => (memory.has(k) ? memory.get(k) : null), setItem: (k, v) => memory.set(k, String(v)), removeItem: (k) => memory.delete(k), key: (i) => [...memory.keys()][i] ?? null, get length() { return memory.size; } };
if (!globalThis.localStorage) Object.defineProperty(globalThis, 'localStorage', { configurable: true, writable: true, value: sharedStorage });

const VOID = new Set(['input', 'br', 'hr', 'img', 'meta', 'link']);
const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

export class El {
  constructor(tag, attrs = {}) {
    this.tagName = tag.toLowerCase();
    this.attrs = { ...attrs };
    this.children = [];
    this.parent = null;
    this.listeners = {};
    this.scrollTop = 0;
    this.rect = null;
    this.captured = null;
    this._value = null;
    this._checked = null;
    this.classes = new Set((attrs.class || '').split(/\s+/).filter(Boolean));
  }

  get id() { return this.attrs.id || ''; }
  get nodeType() { return 1; }
  get childNodes() { return this.children; }
  get dataset() { const d = {}; for (const [k, v] of Object.entries(this.attrs)) if (k.startsWith('data-')) d[camel(k.slice(5))] = v; return d; }
  get classList() { const self = this; return { add: (c) => { self.classes.add(c); self.attrs.class = [...self.classes].join(' '); }, remove: (c) => { self.classes.delete(c); self.attrs.class = [...self.classes].join(' '); }, contains: (c) => self.classes.has(c) }; }
  get hidden() { return 'hidden' in this.attrs; }
  get disabled() { return 'disabled' in this.attrs; }
  get name() { return this.attrs.name || ''; }
  get value() { return this._value === null ? (this.attrs.value || '') : this._value; }
  set value(v) { this._value = String(v); }
  get checked() { return this._checked === null ? 'checked' in this.attrs : this._checked; }
  set checked(v) { this._checked = Boolean(v); }
  get textContent() { return this.children.map((c) => (typeof c === 'string' ? c : c.textContent)).join(''); }
  get scrollHeight() { return 100; }
  get offsetWidth() { return 1; }
  get innerHTML() { return this.children.map((c) => (typeof c === 'string' ? c : c.outerHTML)).join(''); }
  get outerHTML() { const a = Object.entries(this.attrs).map(([k, v]) => ` ${k}="${v}"`).join(''); return `<${this.tagName}${a}>${this.innerHTML}</${this.tagName}>`; }

  getAttribute(n) { return n in this.attrs ? this.attrs[n] : null; }
  setAttribute(n, v) { this.attrs[n] = String(v); if (n === 'class') this.classes = new Set(String(v).split(/\s+/).filter(Boolean)); }
  removeAttribute(n) { delete this.attrs[n]; }
  hasAttribute(n) { return n in this.attrs; }
  addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); }
  removeEventListener(type, fn) { this.listeners[type] = (this.listeners[type] || []).filter((f) => f !== fn); }
  focus() { if (this.ownerDocument) this.ownerDocument.activeElement = this; }
  setPointerCapture(id) { this.captured = id; }
  releasePointerCapture() { this.captured = null; }
  hasPointerCapture() { return this.captured !== null; }
  getBoundingClientRect() {
    if (this.rect) return this.rect;
    const vb = /^0 0 ([\d.]+) ([\d.]+)$/.exec(this.attrs.viewBox || '');
    const w = vb ? Number(vb[1]) : 100; const h = vb ? Number(vb[2]) : 100;
    return { left: 0, top: 0, width: w, height: h, right: w, bottom: h };
  }

  replaceChildren(...nodes) { this.children.forEach((c) => { if (c.parent) c.parent = null; }); this.children = []; nodes.forEach((n) => this.append(n)); }
  append(...nodes) { nodes.forEach((n) => { if (typeof n !== 'string') { n.parent = this; n.setOwner(this.ownerDocument); } this.children.push(n); }); }
  replaceWith(node) {
    const siblings = this.parent.children; const i = siblings.indexOf(this);
    node.parent = this.parent; node.setOwner(this.ownerDocument); siblings[i] = node; this.parent = null;
  }
  setOwner(doc) { this.ownerDocument = doc; this.children.forEach((c) => { if (typeof c !== 'string') c.setOwner(doc); }); }

  matches(sel) { return sel.split(',').some((one) => matchCompound(this, one.trim())); }
  closest(sel) { for (let e = this; e; e = e.parent) if (e.matches(sel)) return e; return null; }
  querySelectorAll(sel) {
    const paths = sel.split(',').map((one) => one.trim().split(/\s+/));
    const out = [];
    const walk = (node) => {
      for (const c of node.children) {
        if (typeof c === 'string') continue;
        if (paths.some((parts) => matchPath(c, parts))) out.push(c);
        walk(c);
      }
    };
    walk(this);
    return out;
  }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  getElementById(id) { return this.querySelectorAll(`#${id}`)[0] || null; }
}

function matchPath(el, parts) {
  if (!matchCompound(el, parts[parts.length - 1])) return false;
  let at = el.parent;
  for (let i = parts.length - 2; i >= 0; i -= 1) {
    while (at && !matchCompound(at, parts[i])) at = at.parent;
    if (!at) return false;
    at = at.parent;
  }
  return true;
}

function matchCompound(el, sel) {
  const re = /(^[a-zA-Z][a-zA-Z0-9-]*)|#([\w-]+)|\.([\w-]+)|\[([\w-]+)(?:="([^"]*)")?\]/g;
  let m; let used = 0;
  while ((m = re.exec(sel))) {
    used += m[0].length;
    if (m[1] && el.tagName !== m[1].toLowerCase()) return false;
    if (m[2] && el.attrs.id !== m[2]) return false;
    if (m[3] && !el.classes.has(m[3])) return false;
    if (m[4] && (!(m[4] in el.attrs) || (m[5] !== undefined && el.attrs[m[4]] !== m[5]))) return false;
  }
  return used === sel.length && used > 0;
}

export function parseHtml(markup) {
  const root = new El('root');
  const stack = [root];
  const re = /<!--[\s\S]*?-->|<!DOCTYPE[^>]*>|<\/([a-zA-Z0-9-]+)\s*>|<([a-zA-Z][a-zA-Z0-9-]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>|([^<]+)/g;
  let m;
  while ((m = re.exec(markup))) {
    const top = stack[stack.length - 1];
    if (m[1]) {
      const i = stack.map((e) => e.tagName).lastIndexOf(m[1].toLowerCase());
      if (i > 0) stack.length = i;
    } else if (m[2]) {
      const attrs = {};
      for (const a of m[3].matchAll(/([^\s=>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) attrs[a[1]] = decode(a[2] ?? a[3] ?? a[4] ?? '');
      const el = new El(m[2], attrs);
      el.parent = top; top.children.push(el);
      if (!VOID.has(el.tagName) && !m[4]) stack.push(el);
    } else if (m[5] !== undefined) {
      top.children.push(decode(m[5]));
    }
  }
  return root;
}

// Installs the page globals app.js needs and loads the real app. Returns handles for the test.
// options: hash (start route), storage (default: the shared in-memory storage installed by this file).
export async function loadApp({ hash = '#/home', storage } = {}) {
  const html = readFileSync(new URL('../../docs/app.html', import.meta.url), 'utf8');
  const body = parseHtml(html.slice(html.indexOf('<body>') + 6, html.indexOf('</body>')));
  const doc = new El('document');
  doc.ownerDocument = doc;
  doc.append(...body.children);
  doc.documentElement = new El('html');
  doc.activeElement = null;
  doc.title = '';
  doc.importNode = (n) => n;
  doc.getElementById = (id) => El.prototype.getElementById.call(doc, id);
  doc.querySelector = (sel) => doc.querySelectorAll(sel)[0] || null;
  const mem = storage || globalThis.localStorage;
  const win = new El('window');
  const location = {
    _hash: hash,
    get hash() { return this._hash; },
    set hash(v) { const h = String(v).startsWith('#') ? String(v) : `#${v}`; if (h !== this._hash) { this._hash = h; win.fire('hashchange'); } },
    replace(v) { this._hash = String(v).replace(/^[^#]*/, ''); },
  };
  win.fire = (type, props = {}) => { for (const fn of win.listeners[type] || []) fn({ type, ...props }); };
  win.location = location;
  class DOMParserStub {
    parseFromString(markup) {
      const root = parseHtml(markup);
      root.ownerDocument = doc;
      return { body: { childNodes: root.children }, getElementById: (id) => root.querySelectorAll(`#${id}`)[0] || null };
    }
  }
  Object.assign(globalThis, { document: doc, window: win, location, DOMParser: DOMParserStub });
  const stamp = `${Date.now()}-${Math.random()}`;
  await import(`../../docs/app/app.js?v=C15&load=${stamp}`);
  const screen = doc.getElementById('app-screen');
  const crumbs = doc.getElementById('breadcrumb');

  // Bubbling events, like a browser: target first, then its parents, then the document.
  const fire = (target, type, props = {}) => {
    const event = { type, target, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; }, stopPropagation() {}, key: '', shiftKey: false, ...props };
    let reachedDoc = false;
    for (let e = target; e; e = e.parent) { if (e === doc) reachedDoc = true; for (const fn of e.listeners[type] || []) fn(event); }
    // The loop above reaches the document when the target is still in the page; a detached target (a redrawn element) still gets the document's listeners once.
    if (!reachedDoc) for (const fn of doc.listeners[type] || []) fn(event);
    return event;
  };
  return {
    doc, screen, crumbs, location, storage: mem, fire,
    $: (sel) => screen.querySelector(sel),
    $$: (sel) => screen.querySelectorAll(sel),
    click: (target) => { const el = typeof target === 'string' ? screen.querySelector(target) : target; if (!el) throw new Error(`nothing to click: ${target}`); if (el.disabled) return null; return fire(el, 'click'); },
    type: (target, value) => { const el = typeof target === 'string' ? screen.querySelector(target) : target; el.value = value; return fire(el, 'input'); },
    submit: (target) => fire(typeof target === 'string' ? screen.querySelector(target) : target, 'submit'),
    key: (key, props = {}) => fire(doc, 'keydown', { key, ...props }),
    go: (h) => { location.hash = h; },
  };
}
