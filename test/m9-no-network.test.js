// M9 (C13): the files changed or added in docs/app/ have no fetch, XHR, other network API, external URL, canvas or image. Comments are ignored.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const NEW_OR_CHANGED = ['app.js', 'plan-scale.js', 'plan-command.js', 'project-store.js', 'scene.js', 'views.js', 'workspace-state.js'];
const ALL = readdirSync(new URL('../docs/app/', import.meta.url)).filter((n) => n.endsWith('.js'));
const read = (rel) => readFileSync(new URL(`../docs/${rel}`, import.meta.url), 'utf8');
const code = (f) => read(`app/${f}`).replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

test('the_new_files_are_in_the_list', () => {
  for (const f of ['plan-scale.js', 'plan-command.js']) assert.ok(ALL.includes(f) && NEW_OR_CHANGED.includes(f), f);
});

test('no_fetch_xhr_or_other_network_api_in_any_app_file', () => {
  for (const f of ALL) assert.doesNotMatch(code(f), /\bfetch\s*\(|XMLHttpRequest|\bWebSocket\b|EventSource|sendBeacon|importScripts|navigator\.serviceWorker|\bimport\s*\(/, f);
});

test('no_external_urls_canvas_or_images', () => {
  for (const f of NEW_OR_CHANGED) {
    assert.doesNotMatch(code(f), /(?:https?:)?\/\/[a-z0-9-]+\.[a-z]{2,}/i, f);
    assert.doesNotMatch(code(f), /@import|url\(\s*['"]?(?:https?:)?\/\//i, f);
    assert.doesNotMatch(code(f), /<canvas|getContext\(|WebGL|xmlns|xlink|<image|<img|new Image/i, f);
  }
  assert.doesNotMatch(read('app/app.css'), /@import|url\(\s*['"]?(?:https?:)?\/\/|https?:\/\//i);
});

test('the_two_new_files_are_pure_no_page_no_storage_and_import_only_local_files', () => {
  for (const f of ['plan-scale.js', 'plan-command.js']) {
    const text = code(f);
    assert.doesNotMatch(text, /document|window|localStorage|sessionStorage|indexedDB|navigator|node:|skillsBrain|Knowledge/, f);
    for (const m of text.matchAll(/(?:from|import)\s+'([^']+)'/g)) assert.match(m[1], /^\.\.?\//, `${f}: ${m[1]}`);
  }
});

test('no_browser_dialogs_no_new_css_file_and_no_script_tag_added_and_no_new_css_rule', () => {
  for (const f of ALL) assert.doesNotMatch(code(f), /\b(?:window\.)?(?:confirm|alert|prompt)\s*\(/, f);
  const html = read('app.html');
  assert.deepEqual(html.match(/href="[^"]*\.css[^"]*"/g), ['href="tokens.css?v=C13"', 'href="app/app.css?v=C13"']);
  assert.deepEqual(html.match(/<script[^>]*>/g), ['<script type="module" src="app/app.js?v=C13">']);
  assert.deepEqual(readdirSync(new URL('../docs/app/', import.meta.url)).filter((f) => f.endsWith('.css')), ['app.css']);
});
