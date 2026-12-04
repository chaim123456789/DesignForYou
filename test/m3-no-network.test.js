// M3: the files changed in docs/app/ (and the new config files) have no fetch, XHR, other network API, external URL, canvas or 3D library. Comments are ignored.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const CHANGED = ['app.js', 'config.js', 'data.js', 'iso.js', 'project-store.js', 'room-size.js', 'routes.js', 'scene.js', 'views.js', 'workspace-state.js'];
const CONFIG = ['build-view.json', 'room-limits.json', 'sample-scenes.json', 'stickers.json'];
const read = (rel) => readFileSync(new URL(`../docs/${rel}`, import.meta.url), 'utf8');
const code = (f) => read(`app/${f}`).replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

test('the_list_includes_the_new_files', () => {
  for (const f of ['scene.js', 'iso.js']) assert.ok(CHANGED.includes(f), f);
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
  for (const f of CONFIG) assert.doesNotMatch(read(`config/${f}`), /https?:|\/\/|cdn/i, f);
});

test('no_canvas_or_3d_library_and_the_svg_has_no_outside_address', () => {
  for (const f of CHANGED) assert.doesNotMatch(code(f), /\bthree\b|THREE\.|babylon|<canvas|getContext\(|WebGL|xmlns|xlink|<image|<img/i, f);
});

test('no_new_css_file_and_no_script_tag_added', () => {
  const html = read('app.html');
  assert.deepEqual(html.match(/href="[^"]*\.css[^"]*"/g), ['href="tokens.css?v=C17"', 'href="app/app.css?v=C17"']);
  assert.deepEqual(html.match(/<script[^>]*>/g), ['<script type="module" src="app/app.js?v=C17">']);
});
