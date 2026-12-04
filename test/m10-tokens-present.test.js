// M10 (C14) Part A: every docs/ page links the token file once and first, then the shell stylesheet; the tokens cover colour, type scale, spacing, radius and shadow.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const docs = new URL('../docs/', import.meta.url);
const read = (f) => readFileSync(new URL(f, docs), 'utf8');
const tokens = read('tokens.css').replace(/\/\*[\s\S]*?\*\//g, '');
const names = new Set([...tokens.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));

test('every_html_page_links_tokens_css_once_and_first', () => {
  const pages = readdirSync(docs).filter((f) => f.endsWith('.html'));
  assert.deepEqual(pages.sort(), ['app.html', 'index.html', 'old-flow.html']);
  for (const page of pages) {
    const links = [...read(page).matchAll(/<link rel="stylesheet" href="([^"?]+)/g)].map((m) => m[1]);
    assert.equal(links[0], 'tokens.css', page);
    assert.equal(links.filter((l) => l === 'tokens.css').length, 1, page);
  }
  for (const page of ['app.html', 'index.html']) assert.deepEqual([...read(page).matchAll(/<link rel="stylesheet" href="([^"?]+)/g)].map((m) => m[1]), ['tokens.css', 'app/app.css']);
});

test('the_token_file_has_the_colour_type_spacing_radius_and_shadow_names_the_shell_uses', () => {
  for (const group of [
    ['--bg', '--surface', '--surface-2', '--text', '--text-muted', '--text-faint', '--accent', '--accent-ink', '--accent-soft', '--line', '--line-control', '--focus', '--danger', '--danger-bg', '--danger-line', '--note-bg', '--note-line', '--note-text'],
    ['--text-base', '--text-small', '--text-h3', '--text-lead', '--text-h2', '--text-h1', '--text-hero'],
    ['--space-1', '--space-2', '--space-3', '--space-4', '--space-5', '--space-6', '--space-7'],
    ['--radius-sm', '--radius', '--radius-lg', '--radius-pill'],
    ['--shadow-1', '--shadow-2'],
  ]) for (const n of group) assert.ok(names.has(n), n);
});

test('the_shell_stylesheet_only_uses_names_the_token_file_defines', () => {
  const css = read('app/app.css').replace(/\/\*[\s\S]*?\*\//g, '');
  const local = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
  const used = new Set([...css.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]));
  for (const n of used) assert.ok(names.has(n) || local.has(n), `${n} is defined`);
  assert.ok(used.size > 40, `${used.size} names used`);
});

test('the_font_is_the_system_stack_and_no_font_file_or_font_rule_exists', () => {
  assert.match(tokens, /--font-text:\s*system-ui/);
  assert.doesNotMatch(tokens + read('app/app.css'), /@font-face|@import|url\(/);
  assert.deepEqual(readdirSync(docs, { recursive: true }).filter((f) => /\.(woff2?|ttf|otf|eot)$/i.test(f)), []);
});

test('there_are_still_exactly_three_stylesheets_and_the_token_file_is_loaded_before_the_shell', () => {
  assert.deepEqual(readdirSync(docs, { recursive: true }).filter((f) => f.endsWith('.css')).sort(), ['app/app.css', 'styles.css', 'tokens.css']);
  const html = read('app.html');
  assert.ok(html.indexOf('tokens.css') < html.indexOf('app/app.css'));
});
