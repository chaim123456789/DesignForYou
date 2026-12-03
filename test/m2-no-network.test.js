// M2: the files changed in docs/app/ (and the new config file) have no fetch, XHR, other network API or external URL. Comments are ignored, as in the C2 test.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const CHANGED = ['app.js', 'config.js', 'data.js', 'project-store.js', 'room-size.js', 'routes.js', 'views.js', 'workspace-state.js'];
const read = (rel) => readFileSync(new URL(`../docs/${rel}`, import.meta.url), 'utf8');
const code = (f) => read(`app/${f}`).replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

test('the_list_includes_the_new_and_main_files', () => {
  for (const f of ['room-size.js', 'views.js', 'project-store.js', 'app.js', 'data.js', 'workspace-state.js']) assert.ok(CHANGED.includes(f), f);
});

test('no_fetch_xhr_or_other_network_api', () => {
  for (const f of CHANGED) assert.doesNotMatch(code(f), /\bfetch\s*\(|XMLHttpRequest|\bWebSocket\b|EventSource|sendBeacon|importScripts|navigator\.serviceWorker|\bimport\s*\(/, f);
});

test('no_external_urls_in_code_css_or_config', () => {
  for (const f of CHANGED) {
    assert.doesNotMatch(code(f), /(?:https?:)?\/\/[a-z0-9-]+\.[a-z]{2,}/i, f);
    assert.doesNotMatch(code(f), /@import|url\(\s*['"]?(?:https?:)?\/\//i, f);
  }
  assert.doesNotMatch(read('app/app.css'), /@import|url\(\s*['"]?(?:https?:)?\/\/|https?:\/\//i);
  assert.doesNotMatch(read('config/room-limits.json'), /https?:|\/\//);
});

test('the_svg_is_inline_with_no_outside_address', () => {
  const views = code('views.js');
  assert.match(views, /<svg id="plan-svg"/);
  assert.doesNotMatch(views, /xmlns|<image|<img|xlink/);
});
