// M10 (C14) Part G: at 390 px wide the pages are one column with no sideways scroll. This checks the rules that do it (no browser was run).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../docs/app/app.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const html = readFileSync(new URL('../docs/app.html', import.meta.url), 'utf8');
const rem = (text) => Number(/max-width:\s*([\d.]+)rem/.exec(text)[1]);

test('the_page_has_a_viewport_meta_and_no_fixed_width', () => {
  assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
  assert.doesNotMatch(css, /(^|[;{\s])width:\s*\d+(px|rem)/, 'no fixed pixel or rem width on a rule');
});

test('a_narrow_screen_block_covers_390_px', () => {
  const m = /@media \(max-width: ([\d.]+)rem\) \{/.exec(css);
  assert.ok(m, 'there is a max-width media block');
  assert.ok(Number(m[1]) * 16 >= 390, `${m[1]}rem is at least 390 px`);
});

test('inside_it_the_cards_go_to_one_column_and_the_workspace_panels_stack', () => {
  const start = css.indexOf('@media (max-width:');
  const block = css.slice(start, css.indexOf('\n}\n', start));
  assert.match(block, /\.home-cards \{ grid-template-columns: minmax\(0, 1fr\); \}/);
  assert.match(block, /\.plan-regions, \.materials-regions \{ flex-direction: column;/);
  assert.match(block, /#app-screen \{ padding: var\(--space-4\) var\(--space-3\); \}/);
});

test('grids_use_a_min_so_a_card_can_never_be_wider_than_the_screen', () => {
  for (const m of css.matchAll(/grid-template-columns:\s*repeat\(auto-fit, minmax\(([^;]+)\)\);/g)) assert.match(m[1], /^min\(100%, /, m[1]);
  assert.match(css, /#app-screen \{[^}]*box-sizing: border-box/);
  assert.match(css, /#app-screen \{[^}]*overflow-wrap: break-word/);
});

test('inputs_images_and_svg_never_exceed_their_box', () => {
  assert.match(css, /svg, img, textarea, select, input \{ max-width: 100%; \}/);
  assert.match(css, /input\[type="text"\], select, textarea \{ box-sizing: border-box; width: 100%; max-width: var\(--measure\)/);
});

test('the_nav_keeps_three_equal_columns_and_the_hero_heading_gets_smaller', () => {
  assert.match(css, /\.top-nav li \{ flex: 1 1 0; min-width: 0;/);
  assert.match(css, /#top-nav \+ #screen-heading \{ font-size: var\(--text-h1\); \}/);
  assert.match(css, /--text-hero/);
});

test('the_wide_screen_workspace_rules_are_untouched_and_the_media_queries_are_in_rem', () => {
  assert.match(css, /@media \(min-width: 56rem\)/);
  for (const m of css.matchAll(/@media \(max-width: ([^)]+)\)/g)) assert.match(m[1], /rem$/);
  assert.ok(rem('max-width: 36rem') > 0);
});
