// M10 (C14): no web font, no remote image, no CDN. Everything the look needs is in the three local stylesheets.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const docs = new URL('../docs/', import.meta.url);
const read = (f) => readFileSync(new URL(f, docs), 'utf8');
const strip = (t) => t.replace(/\/\*[\s\S]*?\*\//g, '');

test('the_stylesheets_have_no_import_url_font_face_or_web_address', () => {
  for (const f of ['tokens.css', 'app/app.css']) {
    const css = strip(read(f));
    assert.doesNotMatch(css, /@import|@font-face|url\(|https?:|\/\/[a-z0-9-]+\.[a-z]{2,}|data:/i, f);
  }
});

test('the_pages_load_only_local_files', () => {
  for (const page of ['app.html', 'index.html']) {
    const html = read(page);
    for (const m of html.matchAll(/(?:href|src)="([^"]*)"/g)) assert.doesNotMatch(m[1], /^(https?:)?\/\//, `${page}: ${m[1]}`);
    assert.doesNotMatch(html, /fonts\.googleapis|fonts\.gstatic|cdn|<img|<link[^>]*rel="(preload|preconnect|prefetch|dns-prefetch)"/i, page);
    assert.match(html, /default-src 'self'/);
    assert.match(html, /style-src 'self'/);
  }
});

test('no_font_or_image_file_was_added_to_docs', () => {
  const files = readdirSync(docs, { recursive: true }).filter((f) => !f.startsWith('knowledge'));
  assert.deepEqual(files.filter((f) => /\.(woff2?|ttf|otf|eot|png|jpe?g|gif|webp|svg|ico)$/i.test(f)), []);
});

test('the_font_stack_is_the_device_fonts_only', () => {
  const tokens = strip(read('tokens.css'));
  for (const name of ['--font-text', '--font-display']) {
    const value = new RegExp(`${name}:\\s*([^;]+);`).exec(tokens)[1];
    assert.match(value, /system-ui/);
    assert.match(value, /sans-serif\s*$/);
  }
});

test('the_look_code_has_no_network_api_and_the_theme_module_is_pure', () => {
  for (const f of ['app/theme.js', 'app/views.js', 'app/app.js']) assert.doesNotMatch(strip(read(f)).replace(/(^|[^:])\/\/.*$/gm, '$1'), /\bfetch\s*\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon|FontFace|document\.fonts/, f);
  assert.doesNotMatch(strip(read('app/theme.js')).replace(/(^|[^:])\/\/.*$/gm, '$1'), /document|window|localStorage|import /);
});
