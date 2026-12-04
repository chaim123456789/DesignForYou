// M4 (C8): the files changed or added in docs/app/ and docs/config/ have no fetch, XHR, other network API, external URL, canvas, 3D library or image. Comments are ignored.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const CHANGED = ['app.js', 'config.js', 'data.js', 'finishes.js', 'iso.js', 'project-store.js', 'room-size.js', 'routes.js', 'scene.js', 'views.js', 'workspace-state.js'];
const CONFIG = ['materials.json', 'inspiration.json', 'ready-prompts.json', 'sample-scenes.json'];
const read = (rel) => readFileSync(new URL(`../docs/${rel}`, import.meta.url), 'utf8');
const code = (f) => read(`app/${f}`).replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

test('the_new_finishes_module_is_in_the_list', () => {
  assert.ok(CHANGED.includes('finishes.js'));
});

test('no_fetch_xhr_or_other_network_api', () => {
  for (const f of CHANGED) assert.doesNotMatch(code(f), /\bfetch\s*\(|XMLHttpRequest|\bWebSocket\b|EventSource|sendBeacon|importScripts|navigator\.serviceWorker|\bimport\s*\(/, f);
});

test('the_only_navigator_use_is_the_clipboard', () => {
  for (const f of CHANGED) for (const m of code(f).matchAll(/navigator\.(\w+)/g)) assert.equal(m[1], 'clipboard', `${f}: navigator.${m[1]}`);
});

test('no_external_urls_in_code_css_or_config', () => {
  for (const f of CHANGED) {
    assert.doesNotMatch(code(f), /(?:https?:)?\/\/[a-z0-9-]+\.[a-z]{2,}/i, f);
    assert.doesNotMatch(code(f), /@import|url\(\s*['"]?(?:https?:)?\/\//i, f);
  }
  assert.doesNotMatch(read('app/app.css'), /@import|url\(\s*['"]?(?:https?:)?\/\/|https?:\/\//i);
  for (const f of CONFIG) assert.doesNotMatch(read(`config/${f}`), /https?:|\/\/|cdn|\.png|\.jpe?g|\.webp|\.svg|data:/i, f);
});

test('no_canvas_3d_library_or_image_and_the_svg_has_no_outside_address', () => {
  for (const f of CHANGED) assert.doesNotMatch(code(f), /\bthree\b|THREE\.|babylon|<canvas|getContext\(|WebGL|xmlns|xlink|<image|<img|new Image|\.(?:png|jpe?g|gif|webp)\b/i, f);
});

test('no_new_css_file_and_no_script_tag_added', () => {
  const html = read('app.html');
  assert.deepEqual(html.match(/href="[^"]*\.css[^"]*"/g), ['href="tokens.css?v=C20"', 'href="app/app.css?v=C20"']);
  assert.deepEqual(html.match(/<script[^>]*>/g), ['<script type="module" src="app/app.js?v=C20">']);
});
