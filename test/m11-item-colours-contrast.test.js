// M11 (C15) Part C: items are filled by category with tokens, and their labels keep a contrast of 4.5 to 1 in the warm and dark themes.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadApp } from './helpers/stub-dom.js';
import { categoryOf, CATEGORIES } from '../docs/app/look.js?v=C19';
import { STICKERS } from '../docs/app/scene.js?v=C19';

const tokens = readFileSync(new URL('../docs/tokens.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const css = readFileSync(new URL('../docs/app/app.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const block = (selector) => { const m = new RegExp(`${selector}\\s*\\{([^}]*)\\}`).exec(tokens); return Object.fromEntries([...(m ? m[1] : '').matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((x) => [x[1], x[2].trim()])); };
const themes = { dark: block(':root,\\s*:root\\[data-theme="dark"\\]'), warm: block(':root\\[data-theme="warm"\\]'), light: block(':root\\[data-theme="light"\\]') };
const channel = (v) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = (hex) => { const n = Number.parseInt(hex.slice(1), 16); return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255); };
const ratio = (a, b) => { const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };

// The token each category is filled with (read from the style sheet, not written again here).
const fillOf = (category) => { const m = new RegExp(`\\[data-category="${category}"\\](?:, \\[data-category="[a-z]+"\\])* \\{ --item-fill: var\\((--[\\w-]+)\\)`).exec(css); return m && m[1]; };

test('every_catalogue_item_is_in_a_known_category_and_unknown_types_are_other', () => {
  for (const s of STICKERS) assert.ok(CATEGORIES.includes(categoryOf(s.id)) && categoryOf(s.id) !== 'other', s.id);
  assert.equal(categoryOf('spaceship'), 'other');
  assert.equal(categoryOf(undefined), 'other');
  assert.equal(categoryOf('sofa'), 'seating');
  assert.equal(categoryOf('double-bed'), 'beds');
  assert.equal(categoryOf('rug'), 'soft');
});

test('every_category_has_a_fill_token_in_the_style_sheet', () => {
  for (const c of CATEGORIES) assert.match(fillOf(c) || '', /^--agent-[a-z]+$/, c);
});

for (const theme of ['dark', 'warm', 'light']) {
  test(`the_label_ink_on_every_category_fill_is_at_least_4_5_to_1_in_the_${theme}_theme`, () => {
    const vars = themes[theme];
    for (const c of CATEGORIES) {
      const fill = fillOf(c);
      const r = ratio(vars['--agent-ink'], vars[fill]);
      assert.ok(r >= 4.5, `${theme} ${c}: ${fill} with --agent-ink is ${r.toFixed(2)}`);
    }
  });
}

test('the_plan_item_rule_and_the_label_rule_use_the_fill_and_the_ink_tokens', () => {
  assert.match(css, /\.plan-item rect \{ fill: var\(--item-fill, var\(--agent-style\)\)/);
  assert.match(css, /\.plan-item text \{ fill: var\(--agent-ink\)/);
  assert.match(css, /\.b3-item text \{ fill: var\(--agent-ink\)/);
  assert.match(css, /\.plan-item\[data-selected="true"\] rect \{ stroke: var\(--focus\)/);
});

test('in_the_page_each_plan_item_carries_its_category_and_nothing_carries_a_colour', async () => {
  const app = await loadApp({ hash: '#/workspace/villa/bedroom' });
  const items = app.$$('.plan-item');
  assert.ok(items.length >= 4);
  for (const g of items) { assert.equal(g.attrs['data-category'], categoryOf(g.attrs['data-type'])); assert.equal(g.querySelector('rect').attrs.fill, 'none', 'the fill comes from the style sheet'); }
});
