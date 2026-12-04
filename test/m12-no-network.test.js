// M12 (C16): the files changed or added in docs/app/ and docs/config/ have no fetch, XHR, other network API, external URL, canvas, image or 3D library. Comments are ignored.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const NEW_OR_CHANGED = ['app.js', 'iso.js', 'scene.js', 'shapes.js', 'views.js'];
const CONFIG = ['stickers.json', 'furniture-shapes.json'];
const ALL = readdirSync(new URL('../docs/app/', import.meta.url)).filter((n) => n.endsWith('.js'));
const read = (rel) => readFileSync(new URL(`../docs/${rel}`, import.meta.url), 'utf8');
const code = (f) => read(`app/${f}`).replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

test('the_new_shape_module_is_in_the_list_and_is_pure', () => {
  assert.ok(ALL.includes('shapes.js'));
  assert.doesNotMatch(code('shapes.js'), /document|window|localStorage|sessionStorage|navigator|node:|skillsBrain|Knowledge/);
  for (const m of code('shapes.js').matchAll(/(?:from|import)\s+'([^']+)'/g)) assert.match(m[1], /^\.\.?\//, m[1]);
});

test('no_fetch_xhr_or_other_network_api_in_any_app_file', () => {
  for (const f of ALL) assert.doesNotMatch(code(f), /\bfetch\s*\(|XMLHttpRequest|\bWebSocket\b|EventSource|sendBeacon|importScripts|navigator\.serviceWorker|\bimport\s*\(/, f);
});

test('no_external_url_canvas_image_or_3d_library', () => {
  for (const f of NEW_OR_CHANGED) {
    assert.doesNotMatch(code(f), /(?:https?:)?\/\/[a-z0-9-]+\.[a-z]{2,}/i, f);
    assert.doesNotMatch(code(f), /\bthree\b|THREE\.|babylon|<canvas|getContext\(|WebGL|xmlns|xlink|<image|<img|new Image/i, f);
  }
  for (const f of CONFIG) assert.doesNotMatch(read(`config/${f}`), /https?:|\/\/|cdn|\.png|\.jpe?g|\.svg|\.glb|\.gltf|\.obj|data:/i, f);
});

test('no_new_dependency_and_no_new_script_tag_or_css_file', () => {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  for (const key of ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']) assert.equal(key in pkg, false, key);
  const html = read('app.html');
  assert.deepEqual(html.match(/<script[^>]*>/g), ['<script type="module" src="app/app.js?v=C19">']);
  assert.deepEqual(html.match(/href="[^"]*\.css[^"]*"/g), ['href="tokens.css?v=C19"', 'href="app/app.css?v=C19"']);
  assert.deepEqual(readdirSync(new URL('../docs/app/', import.meta.url)).filter((f) => f.endsWith('.css')), ['app.css']);
});

test('the_shape_drawing_has_no_colour_of_its_own', () => {
  for (const f of ['shapes.js', 'iso.js']) assert.doesNotMatch(code(f), /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/, f);
  assert.doesNotMatch(code('views.js').match(/function itemShape[\s\S]*?\n}\n/)[0], /#[0-9a-fA-F]{3,8}\b|rgba?\(|fill="|stroke="|style=/);
});
