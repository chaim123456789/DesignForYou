// C2: the files changed in docs/app/ have no fetch, XHR, other network API or external URL. Comments are ignored, as in the C1 test.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const CHANGED = ['project-store.js', 'routes.js', 'views.js', 'app.js', 'data.js', 'config.js', 'workspace-state.js'];
const code = (f) => readFileSync(new URL(`../docs/app/${f}`, import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

test('the_changed_files_include_the_store', () => {
  assert.ok(CHANGED.includes('project-store.js') && CHANGED.includes('views.js'));
});

test('no_fetch_xhr_or_other_network_api', () => {
  for (const f of CHANGED) assert.doesNotMatch(code(f), /\bfetch\s*\(|XMLHttpRequest|\bWebSocket\b|EventSource|sendBeacon|importScripts|navigator\.serviceWorker|\bimport\s*\(/, f);
});

test('no_external_urls', () => {
  for (const f of CHANGED) {
    assert.doesNotMatch(code(f), /(?:https?:)?\/\/[a-z0-9-]+\.[a-z]{2,}/i, f);
    assert.doesNotMatch(code(f), /@import|url\(\s*['"]?(?:https?:)?\/\//i, f);
  }
});

test('no_new_css_file', () => {
  const css = readFileSync(new URL('../docs/app.html', import.meta.url), 'utf8').match(/href="[^"]*\.css[^"]*"/g);
  assert.deepEqual(css, ['href="tokens.css?v=C11"', 'href="app/app.css?v=C11"']);
});
