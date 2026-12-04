// M11 (C15): no web font, no remote image, no CDN, no new font or image file. The pictures are inline SVG drawn from tokens.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { loadApp } from './helpers/stub-dom.js';

const docs = new URL('../docs/', import.meta.url);
const read = (f) => readFileSync(new URL(f, docs), 'utf8');
const strip = (t) => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

test('the_stylesheets_and_the_code_have_no_import_url_font_face_or_web_address', () => {
  for (const f of ['tokens.css', 'app/app.css']) assert.doesNotMatch(read(f).replace(/\/\*[\s\S]*?\*\//g, ''), /@import|@font-face|url\(|https?:|data:/i, f);
  for (const f of ['app/views.js', 'app/app.js', 'app/iso.js', 'app/look.js', 'app/theme.js']) assert.doesNotMatch(strip(read(f)), /https?:\/\/|\bfetch\s*\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon|FontFace|document\.fonts|new Image\b|<img|<image|<canvas|xlink/i, f);
});

test('the_only_url_in_the_svg_is_a_local_pattern_or_filter_reference', async () => {
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('[data-action="build-view"][data-id="3d"]');
  const html = app.$('[data-step="build"]').outerHTML + app.$('[data-step="plan"]').outerHTML;
  const urls = [...html.matchAll(/url\(([^)]*)\)/g)].map((m) => m[1]);
  assert.ok(urls.length > 3);
  for (const u of urls) assert.match(u, /^#[a-z0-9-]+$/, u);
  assert.doesNotMatch(html, /xmlns|xlink|href="http/);
});

test('no_font_or_image_file_was_added_and_the_three_stylesheets_are_still_the_only_css', () => {
  const files = readdirSync(docs, { recursive: true }).filter((f) => !f.startsWith('knowledge'));
  assert.deepEqual(files.filter((f) => /\.(woff2?|ttf|otf|eot|png|jpe?g|gif|webp|svg|ico)$/i.test(f)), []);
  assert.deepEqual(files.filter((f) => f.endsWith('.css')).sort(), ['app/app.css', 'styles.css', 'tokens.css']);
});

test('the_pages_load_only_local_files_and_keep_their_content_policy', () => {
  for (const page of ['app.html', 'index.html']) {
    const html = read(page);
    for (const m of html.matchAll(/(?:href|src)="([^"]*)"/g)) assert.doesNotMatch(m[1], /^(https?:)?\/\//, `${page}: ${m[1]}`);
    assert.match(html, /default-src 'self'/);
    assert.match(html, /style-src 'self'/);
    assert.match(html, /img-src 'self' blob:/);
  }
});

test('the_font_stack_is_still_the_device_fonts', () => {
  const tokens = read('tokens.css').replace(/\/\*[\s\S]*?\*\//g, '');
  assert.match(/--font-text:\s*([^;]+);/.exec(tokens)[1], /^system-ui/);
});
