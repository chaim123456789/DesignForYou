// M10 (C14) Part A: both themes exist in the token file, warm (warm timeless) and dark (dark luxury), and each defines every token the other does.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const tokens = readFileSync(new URL('../docs/tokens.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const block = (selector) => {
  const m = new RegExp(`${selector}\\s*\\{([^}]*)\\}`).exec(tokens);
  return Object.fromEntries([...(m ? m[1] : '').matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((x) => [x[1], x[2].trim()]));
};
const dark = block(':root,\\s*:root\\[data-theme="dark"\\]');
const warm = block(':root\\[data-theme="warm"\\]');
const light = block(':root\\[data-theme="light"\\]');

test('the_warm_and_dark_blocks_exist_and_are_big', () => {
  assert.ok(Object.keys(dark).length > 60);
  assert.ok(Object.keys(warm).length > 60);
});

test('warm_defines_every_token_dark_defines_and_the_other_way_round', () => {
  assert.deepEqual(Object.keys(dark).filter((n) => !(n in warm)), []);
  assert.deepEqual(Object.keys(warm).filter((n) => !(n in dark)), []);
});

test('the_existing_light_theme_is_still_there_and_dark_stays_the_default_for_the_old_page', () => {
  assert.deepEqual(Object.keys(light).filter((n) => !(n in dark)), []);
  assert.match(tokens, /:root,\s*:root\[data-theme="dark"\] \{/);
  assert.deepEqual([...new Set([...tokens.matchAll(/data-theme="([\w-]+)"/g)].map((m) => m[1]))].sort(), ['dark', 'light', 'warm']);
});

test('the_two_themes_look_different_dark_is_dark_and_warm_is_light', () => {
  const lum = (hex) => { const n = Number.parseInt(hex.slice(1), 16); return (((n >> 16) & 255) + ((n >> 8) & 255) + (n & 255)) / 3; };
  assert.ok(lum(dark['--bg']) < 60, 'dark background');
  assert.ok(lum(warm['--bg']) > 200, 'warm background');
  assert.ok(lum(dark['--text']) > 200 && lum(warm['--text']) < 80);
  assert.notEqual(dark['--accent'], warm['--accent']);
});

test('the_warm_theme_is_cream_not_white_and_the_dark_theme_is_warm_charcoal_not_blue', () => {
  const rgb = (hex) => { const n = Number.parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const [wr, wg, wb] = rgb(warm['--bg']);
  assert.ok(wr > wb && wg > wb, 'cream leans yellow');
  assert.notEqual(warm['--bg'].toLowerCase(), '#ffffff');
  const [dr, , db] = rgb(dark['--bg']);
  assert.ok(dr >= db, 'dark is not blue');
});

test('both_themes_set_a_colour_scheme_and_the_shell_never_names_a_theme_in_its_own_css', () => {
  assert.equal(dark['color-scheme'], undefined, 'color-scheme is a property, not a token');
  assert.match(tokens, /:root\[data-theme="warm"\] \{\s*color-scheme: light;/);
  assert.match(tokens, /:root,\s*:root\[data-theme="dark"\] \{\s*color-scheme: dark;/);
  assert.doesNotMatch(readFileSync(new URL('../docs/app/app.css', import.meta.url), 'utf8'), /data-theme/);
});
