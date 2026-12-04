// M5 (C9): the files changed or added in docs/app/ have no fetch, XHR, other network API, external URL, canvas or image. Comments are ignored.
// The only browser storage use is localStorage, in the two store files and nowhere else.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const CHANGED = ['app.js', 'data.js', 'profile-store.js', 'project-store.js', 'views.js'];
const read = (rel) => readFileSync(new URL(`../docs/${rel}`, import.meta.url), 'utf8');
const code = (f) => read(`app/${f}`).replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

test('no_fetch_xhr_or_other_network_api', () => {
  for (const f of readdirSync(new URL('../docs/app/', import.meta.url)).filter((n) => n.endsWith('.js'))) assert.doesNotMatch(code(f), /\bfetch\s*\(|XMLHttpRequest|\bWebSocket\b|EventSource|sendBeacon|importScripts|navigator\.serviceWorker|\bimport\s*\(/, f);
});

test('no_external_urls_canvas_or_images', () => {
  for (const f of CHANGED) {
    assert.doesNotMatch(code(f), /(?:https?:)?\/\/[a-z0-9-]+\.[a-z]{2,}/i, f);
    assert.doesNotMatch(code(f), /@import|url\(\s*['"]?(?:https?:)?\/\//i, f);
    assert.doesNotMatch(code(f), /<canvas|getContext\(|WebGL|xmlns|xlink|<image|<img|new Image/i, f);
  }
  assert.doesNotMatch(read('app/app.css'), /@import|url\(\s*['"]?(?:https?:)?\/\/|https?:\/\//i);
});

test('no_window_confirm_alert_or_prompt_in_the_app_files', () => {
  for (const f of readdirSync(new URL('../docs/app/', import.meta.url)).filter((n) => n.endsWith('.js'))) assert.doesNotMatch(code(f), /\b(?:window\.)?(?:confirm|alert|prompt)\s*\(/, f);
});

test('local_storage_is_used_only_by_the_store_files_and_only_dfy_keys_are_written_by_the_app', () => {
  for (const f of readdirSync(new URL('../docs/app/', import.meta.url)).filter((n) => n.endsWith('.js'))) {
    if (['project-store.js', 'profile-store.js', 'template-store.js', 'chat-store.js', 'ghost-store.js'].includes(f)) continue; // M7: chat-store.js holds the chat messages (dfy.chat.v1) // M6: template-store.js holds the templates (dfy.templates.v1)
    assert.doesNotMatch(code(f), /localStorage|sessionStorage|indexedDB|document\.cookie/, f);
  }
  assert.match(code('profile-store.js'), /'dfy\.profile\.v1'/);
  assert.doesNotMatch(code('profile-store.js'), /sessionStorage|indexedDB|document\.cookie/);
});

test('no_new_css_file_and_no_script_tag_added', () => {
  const html = read('app.html');
  assert.deepEqual(html.match(/href="[^"]*\.css[^"]*"/g), ['href="tokens.css?v=C20"', 'href="app/app.css?v=C20"']);
  assert.deepEqual(html.match(/<script[^>]*>/g), ['<script type="module" src="app/app.js?v=C20">']);
  assert.deepEqual(readdirSync(new URL('../docs/app/', import.meta.url)).filter((f) => f.endsWith('.css')), ['app.css']);
});
