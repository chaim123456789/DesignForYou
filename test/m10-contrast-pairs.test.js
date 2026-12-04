// M10 (C14) Part G: text and background token pairs meet contrast 4.5:1 in both the warm and the dark theme (WCAG relative luminance).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const tokens = readFileSync(new URL('../docs/tokens.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const block = (selector) => {
  const m = new RegExp(`${selector}\\s*\\{([^}]*)\\}`).exec(tokens);
  return Object.fromEntries([...(m ? m[1] : '').matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((x) => [x[1], x[2].trim()]));
};
const themes = { dark: block(':root,\\s*:root\\[data-theme="dark"\\]'), warm: block(':root\\[data-theme="warm"\\]') };

const channel = (v) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const luminance = (hex) => { const n = Number.parseInt(hex.slice(1), 16); return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255); };
export const ratio = (a, b) => { const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };

// [text token, background token]: every pair the shell puts together.
const PAIRS = [
  ['--text', '--bg'], ['--text', '--surface'], ['--text', '--surface-2'], ['--text', '--surface-3'], ['--text', '--accent-soft'], ['--text', '--danger-bg'],
  ['--text-muted', '--bg'], ['--text-muted', '--surface'], ['--text-muted', '--surface-2'],
  ['--text-faint', '--bg'], ['--text-faint', '--surface'], ['--text-faint', '--surface-2'],
  ['--accent', '--bg'], ['--accent', '--surface'], ['--accent', '--surface-2'],
  ['--accent-ink', '--accent'],
  ['--danger', '--bg'], ['--danger', '--surface'],
  ['--note-text', '--note-bg'],
  ['--bar-text', '--bar-bg'],
  ['--focus', '--bg'], ['--focus', '--surface'],
];

test('the_ratio_function_is_right', () => {
  assert.equal(Math.round(ratio('#000000', '#ffffff')), 21);
  assert.equal(ratio('#777777', '#777777'), 1);
  assert.ok(Math.abs(ratio('#767676', '#ffffff') - 4.54) < 0.02);
});

for (const [name, vars] of Object.entries(themes)) {
  test(`every_text_and_background_pair_is_at_least_4_5_to_1_in_the_${name}_theme`, () => {
    const bad = [];
    for (const [fg, bg] of PAIRS) {
      assert.ok(vars[fg] && vars[bg], `${fg} and ${bg} exist in ${name}`);
      const r = ratio(vars[fg], vars[bg]);
      if (r < 4.5) bad.push(`${fg} on ${bg}: ${r.toFixed(2)}`);
    }
    assert.deepEqual(bad, []);
  });
}

test('control_borders_are_at_least_3_to_1_against_the_page_in_both_themes', () => {
  for (const [name, vars] of Object.entries(themes)) for (const bg of ['--bg', '--surface']) assert.ok(ratio(vars['--line-control'], vars[bg]) >= 3, `${name} ${bg}`);
});
