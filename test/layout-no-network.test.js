// C1: docs/app/ has no fetch, XHR, other network API, or external URL. Comments are ignored, as in the B3 chat test.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const dir = new URL('../docs/app/', import.meta.url);
const files = readdirSync(dir).filter((f) => /\.(js|css|html)$/.test(f));
const code = (f) => readFileSync(new URL(f, dir), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

test('docs_app_has_files_to_check', () => {
  assert.ok(files.includes('app.js') && files.includes('views.js') && files.includes('app.css'));
});

test('docs_app_has_no_fetch_xhr_or_other_network_api', () => {
  for (const f of files) {
    assert.doesNotMatch(code(f), /\bfetch\s*\(|XMLHttpRequest|\bWebSocket\b|EventSource|sendBeacon|importScripts|navigator\.serviceWorker/, f);
  }
});

test('docs_app_has_no_external_urls_and_the_page_has_none_either', () => {
  for (const f of files) {
    assert.doesNotMatch(code(f), /(?:https?:)?\/\/[a-z0-9-]+\.[a-z]{2,}/i, f);
    assert.doesNotMatch(code(f), /@import|url\(\s*['"]?(?:https?:)?\/\//i, f);
  }
  const page = readFileSync(new URL('../docs/app.html', import.meta.url), 'utf8');
  assert.doesNotMatch(page, /https?:\/\//);
});
