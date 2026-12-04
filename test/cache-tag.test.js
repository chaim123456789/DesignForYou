// C16: every ?v= asset URL in the docs/ HTML pages is C16. old-flow.html is a named exception: it keeps its own tag (fix-look-2), which other tests pin.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const docs = new URL('../docs/', import.meta.url);
const EXCEPTIONS = { 'old-flow.html': 'fix-look-2' };
const pages = readdirSync(docs).filter((f) => f.endsWith('.html'));
const read = (f) => readFileSync(new URL(f, docs), 'utf8');

test('every_asset_url_in_the_docs_pages_has_v_C16', () => {
  assert.ok(pages.includes('app.html') && pages.includes('index.html'));
  for (const page of pages.filter((p) => !(p in EXCEPTIONS))) {
    const urls = [...read(page).matchAll(/(?:href|src)="([^"]*\?v=[^"]*)"/g)].map((m) => m[1]);
    assert.ok(urls.length >= 3, page);
    for (const u of urls) assert.match(u, /\?v=C17(#.*)?$/, `${page}: ${u}`);
  }
});

test('the_one_exception_is_named_and_unchanged', () => {
  assert.deepEqual(Object.keys(EXCEPTIONS), ['old-flow.html']);
  for (const m of read('old-flow.html').matchAll(/(?:href|src)="[^"]*\?v=([^"]*)"/g)) assert.equal(m[1], EXCEPTIONS['old-flow.html']);
});

test('the_module_imports_in_docs_app_carry_C16_too', () => {
  for (const f of readdirSync(new URL('app/', docs)).filter((n) => n.endsWith('.js'))) {
    for (const m of readFileSync(new URL(`app/${f}`, docs), 'utf8').matchAll(/from '([^']*\?v=[^']*)'|import '([^']*\?v=[^']*)'/g)) assert.match(m[1] || m[2], /\?v=C17$/, `${f}: ${m[1] || m[2]}`);
  }
});
