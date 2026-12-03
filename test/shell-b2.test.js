// Category B2: the ribbon, the steps bar and the Expand button, inside the app shell.
// What these tests CANNOT show: how it looks, whether the 2D/3D area really grows on a screen, the 60-70% width on a real display, real clicks and keys. Pending owner check in a real browser.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { readDoc } from '../test-helpers/fake-page.js';
import { buildConfig, CONFIG } from '../docs/app/config.js?v=design-tokens-only';
import { createState, dispatch, handleKey } from '../docs/app/workspace-state.js?v=design-tokens-only';
import { screenHtml, workspaceHtml } from '../docs/app/views.js?v=design-tokens-only';
import { PREFS_KEY } from '../docs/workspace/store.js?v=design-tokens-only';

const route = { name: 'workspace', project: 'villa', room: 'living' };
const count = (html, re) => (html.match(re) || []).length;
const tabLabels = (html) => [...html.matchAll(/class="ribbon-tab"[^>]*>([^<]*)</g)].map((m) => m[1]);

// A recording stand-in for the browser's storage.
function withStorage(fn) {
  const had = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const data = new Map();
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: (k) => (data.has(k) ? data.get(k) : null), setItem: (k, v) => data.set(k, String(v)), removeItem: (k) => data.delete(k) } });
  try { return fn(data); } finally { if (had) Object.defineProperty(globalThis, 'localStorage', had); else delete globalThis.localStorage; }
}

test('ribbon_tabs_load_from_config', () => {
  const ribbon = JSON.parse(readDoc('config/ribbon.json'));
  assert.deepEqual(ribbon.map((t) => [t.id, t.label]), [['tab-1', 'Tab 1'], ['tab-2', 'Tab 2'], ['tab-3', 'Tab 3']]);
  assert.ok(ribbon.every((t) => Array.isArray(t.items) && t.items.length > 0));
  assert.deepEqual(CONFIG.ribbon.map((t) => t.id), ribbon.map((t) => t.id));
  withStorage(() => {
    const html = screenHtml(route);
    assert.deepEqual(tabLabels(html), ['Tab 1', 'Tab 2', 'Tab 3']);
    assert.match(html, /<li class="ribbon-item">Item 1<\/li><li class="ribbon-item">Item 2<\/li>/);
    // Picking another tab shows that tab's items.
    const state = createState(CONFIG);
    assert.equal(dispatch(state, { type: 'select-tab', id: 'tab-2' }, CONFIG), true);
    assert.match(workspaceHtml(state, CONFIG), /Item 3<\/li>/);
    assert.equal(dispatch(state, { type: 'select-tab', id: 'nope' }, CONFIG), false);
  });
  // Bad entries in the file are left out instead of breaking the page.
  assert.deepEqual(buildConfig([{ id: 'a', label: 'A', items: 'x' }, { label: 'no id' }, null, { id: 'a', label: 'dup' }], 'x'), { ribbon: [{ id: 'a', label: 'A', items: [] }], steps: [] });
});

test('ribbon_hide_show_toggles_and_persists', () => {
  withStorage((data) => {
    const state = createState(CONFIG);
    assert.equal(state.ribbonShown, true);
    assert.match(workspaceHtml(state, CONFIG), /Hide ribbon<[\s\S]*data-ribbon="shown"/);
    dispatch(state, { type: 'toggle-ribbon' }, CONFIG);
    const hidden = workspaceHtml(state, CONFIG);
    assert.match(hidden, /data-ribbon="hidden"/);
    assert.match(hidden, /<section class="ws-box ws-ribbon"[^>]* hidden>/);
    assert.match(hidden, /Show ribbon/);
    // Kept in the browser through the existing "ribbon" preference, and a new visit starts hidden.
    assert.equal(JSON.parse(data.get(PREFS_KEY)).ribbon, false);
    assert.equal(createState(CONFIG).ribbonShown, false);
    assert.match(screenHtml(route), /data-ribbon="hidden"/);
    dispatch(state, { type: 'toggle-ribbon' }, CONFIG);
    assert.equal(JSON.parse(data.get(PREFS_KEY)).ribbon, true);
    assert.equal(createState(CONFIG).ribbonShown, true);
    // The other preferences are kept.
    data.set(PREFS_KEY, JSON.stringify({ ribbon: true, textSize: 'large' }));
    dispatch(createState(CONFIG), { type: 'toggle-ribbon' }, CONFIG);
    assert.equal(JSON.parse(data.get(PREFS_KEY)).textSize, 'large');
  });
  // No storage at all: it still works for this visit.
  const state = createState(CONFIG);
  assert.doesNotThrow(() => dispatch(state, { type: 'toggle-ribbon' }, CONFIG));
  // The CSS gives the freed height to the 2D/3D area.
  const css = readDoc('app/app.css');
  assert.match(css, /\.workspace-grid\[data-ribbon="hidden"\][^{]*\{[^}]*grid-template-areas: "steps steps steps" "libraries view agents"/);
  assert.match(css, /\.workspace-grid\[data-ribbon="hidden"\] \.ws-view \{ min-height: 20rem; \}/);
});

test('steps_load_from_config_and_highlight', () => {
  const steps = JSON.parse(readDoc('config/steps.json'));
  assert.deepEqual(steps.map((s) => s.label), ['Plan', 'Build', 'Materials']);
  withStorage(() => {
    const state = createState(CONFIG);
    const html = workspaceHtml(state, CONFIG);
    assert.equal(count(html, /class="step( current)?"/g), 3);
    assert.equal(count(html, /aria-current="step"/g), 1);
    assert.match(html, /class="step current" data-action="select-step" data-id="plan" aria-current="step">Plan</);
    // A click only moves the highlight: nothing else in the state changes.
    const before = { ...state };
    assert.equal(dispatch(state, { type: 'select-step', id: 'materials' }, CONFIG), true);
    assert.deepEqual({ ...state, currentStep: before.currentStep }, before);
    const after = workspaceHtml(state, CONFIG);
    assert.match(after, /class="step current"[^>]*data-id="materials" aria-current="step">Materials</);
    assert.equal(count(after, /aria-current="step"/g), 1);
    assert.equal(dispatch(state, { type: 'select-step', id: 'step-9' }, CONFIG), false);
    assert.equal(state.currentStep, 'materials');
  });
  const css = readDoc('app/app.css');
  assert.match(css, /\.step\.current/);
});

test('expand_enlarges_in_page_without_fullscreen_api', () => {
  withStorage(() => {
    const state = createState(CONFIG);
    const normal = workspaceHtml(state, CONFIG);
    assert.match(normal, /id="workspace-wrap" data-expanded="false"/);
    assert.match(normal, /data-action="expand">Expand</);
    assert.doesNotMatch(normal, /data-action="collapse"/);
    dispatch(state, { type: 'expand' }, CONFIG);
    const big = workspaceHtml(state, CONFIG);
    assert.match(big, /id="workspace-wrap" data-expanded="true"/);
    assert.match(big, /class="ws-box ws-view"[^>]*data-expanded="true"/);
    assert.match(big, /data-action="collapse" aria-label="Close the expanded view">X</);
    assert.doesNotMatch(big, /data-action="expand"/);
    assert.ok(count(big, /inert/g) >= 5, 'the other boxes and the toolbar are not reachable while expanded');
  });
  // The expanded box covers the workspace area (its wrapper), not the screen.
  const css = readDoc('app/app.css').replace(/\/\*[\s\S]*?\*\//g, '');
  const rule = /\.ws-view\[data-expanded="true"\] \{([^}]*)\}/.exec(css)[1];
  assert.match(rule, /position: absolute/);
  for (const side of ['top', 'right', 'bottom', 'left']) assert.match(rule, new RegExp(`${side}: 0`));
  assert.match(css, /\.workspace-wrap \{ position: relative; \}/);
  assert.doesNotMatch(css, /position:\s*fixed|100vw|100vh/);
  // No full screen anywhere in the shell's files.
  const files = ['app.html', ...readdirSync(new URL('../docs/app/', import.meta.url)).map((f) => `app/${f}`)];
  for (const f of files) {
    const code = readDoc(f).replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
    assert.doesNotMatch(code, /fullscreen|full-screen|requestFullscreen|webkitRequestFullscreen|exitFullscreen/i, f);
  }
});

test('x_and_esc_restore_normal_size', () => {
  withStorage(() => {
    const state = createState(CONFIG);
    dispatch(state, { type: 'expand' }, CONFIG);
    assert.equal(state.expanded, true);
    assert.equal(dispatch(state, { type: 'collapse' }, CONFIG), true);
    assert.equal(state.expanded, false);
    assert.match(workspaceHtml(state, CONFIG), /data-expanded="false"/);
    dispatch(state, { type: 'expand' }, CONFIG);
    assert.equal(handleKey(state, 'a', CONFIG), false);
    assert.equal(state.expanded, true);
    assert.equal(handleKey(state, 'Escape', CONFIG), true);
    assert.equal(state.expanded, false);
    assert.equal(handleKey(state, 'Escape', CONFIG), false, 'Esc does nothing when not expanded');
    // Expand is not remembered: a new visit starts normal.
    dispatch(state, { type: 'expand' }, CONFIG);
    assert.equal(createState(CONFIG).expanded, false);
  });
  // The page listens for Esc and the buttons.
  const app = readDoc('app/app.js');
  assert.match(app, /addEventListener\('keydown'/);
  assert.match(app, /handleKey\(/);
});

test('default_3d_width_uses_one_variable', () => {
  const css = readDoc('app/app.css').replace(/\/\*[\s\S]*?\*\//g, '');
  const declarations = css.match(/--view-width\s*:\s*[^;]+;/g) || [];
  assert.equal(declarations.length, 1, 'one place sets the width');
  const pct = Number(/:\s*(\d+)%/.exec(declarations[0])[1]);
  assert.ok(pct >= 60 && pct <= 70, `${pct}% is about 60-70%`);
  assert.match(css, /grid-template-columns: minmax\(0, 1fr\) var\(--view-width\) minmax\(0, 1fr\);/);
  // No other width is given to the 2D/3D area.
  assert.doesNotMatch(css, /\.ws-view[^{]*\{[^}]*\bwidth\s*:/);
});

test('renaming_a_tab_in_config_changes_the_ribbon', () => {
  const raw = JSON.parse(readDoc('config/ribbon.json'));
  raw[0].label = 'Walls and rooms';
  raw[2].items[0].label = 'Renamed item';
  const config = buildConfig(raw, JSON.parse(readDoc('config/steps.json')));
  withStorage(() => {
    const html = workspaceHtml(createState(config), config);
    assert.deepEqual(tabLabels(html), ['Walls and rooms', 'Tab 2', 'Tab 3']);
    assert.doesNotMatch(html, />Tab 1</);
    const state = createState(config);
    dispatch(state, { type: 'select-tab', id: 'tab-3' }, config);
    assert.match(workspaceHtml(state, config), /Renamed item/);
  });
  // The names live only in the config files: none is written in the shell's code.
  for (const f of readdirSync(new URL('../docs/app/', import.meta.url)).filter((n) => n.endsWith('.js'))) {
    assert.doesNotMatch(readFileSync(new URL(`../docs/app/${f}`, import.meta.url), 'utf8'), /Tab [123]|Step [1-5]|Item [1-6]/, f);
  }
});
