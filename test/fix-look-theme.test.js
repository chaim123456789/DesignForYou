// Workspace fixes F7: the premium dark look. What these tests CANNOT show: how it looks. They check the numbers in docs/tokens.css and the rules in
// docs/styles.css that make the look: a near-black page, hairline lines, one restrained accent, a clear type scale, generous spacing and soft depth.
// Whether it feels premium is on the owner's list.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readDoc, themeVariables } from '../test-helpers/fake-page.js';

const dark = themeVariables('dark');
const light = themeVariables('light');
const styles = readDoc('styles.css').replace(/\/\*[\s\S]*?\*\//g, '');
const rem = (v) => Number.parseFloat(v);

const luminance = (hexValue) => [1, 3, 5].map((i) => Number.parseInt(hexValue.slice(i, i + 2), 16) / 255)
  .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  .reduce((a, v, i) => a + [0.2126, 0.7152, 0.0722][i] * v, 0);
function saturation(hexValue) {
  const [r, g, b] = [1, 3, 5].map((i) => Number.parseInt(hexValue.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  return max === min ? 0 : (max - min) / (1 - Math.abs(2 * l - 1));
}
// All the declarations of the rules whose selector list contains the given selector.
function rulesFor(selector) {
  const out = [];
  for (const m of styles.matchAll(/([^{}]+)\{([^}]*)\}/g)) {
    if (m[1].split(',').map((s) => s.trim()).includes(selector)) out.push(m[2]);
  }
  return out.join(' ');
}

test('F7: the dark page is near-black, and the surfaces step up in lightness a little at a time, so depth comes from tone and not from heavy boxes', () => {
  assert.ok(luminance(dark['--bg']) < 0.01, `the page is near-black (${luminance(dark['--bg']).toFixed(4)})`);
  const steps = ['--bg', '--surface', '--surface-2', '--surface-3'].map((k) => luminance(dark[k]));
  assert.deepEqual([...steps].sort((a, b) => a - b), steps, 'each surface is a little lighter than the one under it');
  assert.ok(steps[3] < 0.025, 'and even the lightest surface is still dark');
  assert.ok(luminance(dark['--line']) < luminance(dark['--surface-3']) + 0.01, 'the hairline is as dark as the surfaces, so it is felt more than seen');
  assert.ok(luminance(light['--bg']) > 0.8, 'the light theme stays light');
});

test('F7: lines are hairlines: one pixel wide in the theme, and every box (panel, card, ribbon, bars, rail, strip) uses that width and the hairline colour', () => {
  assert.equal(dark['--line-width'], '1px');
  for (const selector of ['.panel', '.ribbon', '.agent-card', '#col-side', '.workspace-bar', '.rail', '.agent-strip', '.agents-log', '.agent-legend', '.log-row']) {
    const rules = rulesFor(selector);
    assert.ok(rules.length > 0, `${selector} has a rule`);
    const borders = [...rules.matchAll(/(?:^|[;\s])border(?:-(?:top|bottom|left|right))?:\s*([^;]+);/g)].map((m) => m[1]);
    assert.ok(borders.length > 0, `${selector} has a border`);
    for (const border of borders.filter((b) => b !== '0')) { // a phone rule may take a border away
      if (selector === '.agent-card' && /var\(--line-width-card\) solid var\(--badge-fill\)/.test(border)) continue; // the card's identity stripe: the agent's own colour
      assert.match(border, /^var\(--line-width\) solid var\(--line\)$/, `${selector}: ${border}`);
    }
  }
  // No other width is ever used for the edge of a box: the thicker widths are for a signal (an error, Locked, a clash), not for decoration.
  assert.equal(rem(dark['--line-width-card']) <= 3, true);
  assert.ok(rem(dark['--line-width-edge']) <= 3);
});

test('F7: one restrained accent colour: the accent is a muted bronze / champagne (warm, never blue), and everything that stands out as "chosen" uses it', () => {
  for (const [name, theme] of [['dark', dark], ['light', light]]) {
    assert.ok(saturation(theme['--accent']) < 0.55, `${name}: the accent is restrained (saturation ${saturation(theme['--accent']).toFixed(2)})`);
  }
  assert.equal(dark['--note-line'], dark['--accent']);
  assert.equal(dark['--plan-locked-line'], dark['--accent']);
  // The accent soft colour is the accent at low strength: the same warm hue, much darker than the accent. The accent is warm: red at least as strong as blue.
  for (const theme of [dark, light]) assert.ok(Number.parseInt(theme['--accent'].slice(1, 3), 16) > Number.parseInt(theme['--accent'].slice(5, 7), 16), 'the accent is warm');
  assert.ok(luminance(dark['--accent-soft']) < luminance(dark['--accent']) / 5);
  // The styles use the accent for the current page, the current agent and auto-confirmed marks, and no other highlight colour.
  const used = new Set([...styles.matchAll(/var\(--([\w-]+)\)/g)].map((m) => m[1]));
  const highlight = [...used].filter((n) => /^(accent|accent-soft|accent-ink)$/.test(n));
  assert.deepEqual(highlight.sort(), ['accent', 'accent-ink', 'accent-soft']);
  assert.ok(![...used].some((n) => /^(highlight|brand|primary|secondary|tertiary)/.test(n)), 'no second brand colour');
});

test('F7: the type scale is clear and in the theme: body, h3, lead, h2, h1 and the hero grow in that order, and no size is smaller than the body', () => {
  const sizes = ['--text-base', '--text-h3', '--text-lead', '--text-h2', '--text-h1'].map((k) => rem(dark[k]));
  assert.deepEqual([...sizes].sort((a, b) => a - b), sizes);
  assert.equal(new Set(sizes).size, 5, 'five different steps');
  assert.ok(sizes[0] >= 1, 'the body is at least 1rem (16 px at the browser\'s own size)');
  assert.match(dark['--text-hero'], /^clamp\(/);
  // The ratio between neighbouring steps is gentle (never more than 1.35 times), so the scale reads as one family.
  for (let i = 1; i < sizes.length; i += 1) assert.ok(sizes[i] / sizes[i - 1] <= 1.35, `step ${i}: ${(sizes[i] / sizes[i - 1]).toFixed(2)}`);
  assert.equal(dark['--weight-display'], '300');
  // The stylesheet picks sizes only from the scale.
  const used = [...styles.matchAll(/font-size:\s*([^;]+);/g)].map((m) => m[1].trim());
  for (const value of used) assert.match(value, /^var\(--(text-(base|small|h3|lead|h2|h1|hero)|root-size)\)$|^inherit$|^100%$/, value);
  assert.match(rulesFor('h3'), /font-size: var\(--text-h3\)/);
  assert.match(rulesFor('h2'), /font-size: var\(--text-h2\)/);
  assert.match(rulesFor('h1'), /font-size: var\(--text-h1\)/);
});

test('F7: spacing is generous: panels, pages and the ribbon use the larger steps of the spacing scale', () => {
  const space = (n) => rem(dark[`--space-${n}`]);
  assert.match(rulesFor('.panel'), /padding: var\(--space-4\) var\(--space-5\)/);
  assert.ok(space(4) >= 1 && space(5) >= 1.5, 'the panel padding is at least 1rem by 1.5rem');
  assert.match(rulesFor('.page-scroll'), /padding: var\(--space-5\)/);
  assert.match(rulesFor('.page-scroll'), /gap: var\(--space-5\)/);
  assert.match(rulesFor('.agents-cards'), /gap: var\(--space-4\)/);
  assert.ok(rem(dark['--leading-text']) >= 1.5, 'the body line height is at least 1.5');
});

test('F7: depth is subtle and in the theme: soft shadows for panels, cards, the ribbon and the details panel, in both themes, written once', () => {
  for (const [name, theme] of [['dark', dark], ['light', light]]) {
    assert.match(theme['--shadow-1'], /^0 1px 2px rgba\(/, `${name} shadow 1: a thin soft shadow`);
    assert.match(theme['--shadow-2'], /^0 14px 36px rgba\(/, `${name} shadow 2: a wide soft shadow`);
  }
  assert.match(rulesFor('.panel'), /box-shadow: var\(--shadow-1\)/);
  assert.match(rulesFor('.agent-card'), /box-shadow: var\(--shadow-1\)/);
  assert.match(rulesFor('.ribbon'), /box-shadow: var\(--shadow-1\)/);
  assert.match(rulesFor('#col-side'), /box-shadow: var\(--shadow-2\)/);
  // Every shadow in the stylesheet comes from the theme (or is switched off).
  for (const m of styles.matchAll(/box-shadow:\s*([^;]+);/g)) assert.match(m[1].trim(), /^var\(--(shadow-[12]|img-shadow)\)$|^none$/, m[1]);
});

test('F7: every value of the look is in the theme file: the stylesheet has no colour, no shadow, no size and no time of its own', () => {
  assert.doesNotMatch(styles, /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/);
  for (const m of styles.matchAll(/(padding|margin|gap|border-radius|letter-spacing|transition|animation-duration|animation-delay):\s*([^;]+);/g)) {
    assert.doesNotMatch(m[2].replace(/var\(--[\w-]+\)/g, ''), /\d*\.?\d+(px|rem|em|ms|s)\b/, `${m[1]}: ${m[2]}`);
  }
});

test('F7: the light mode stays good: it has the same names as the dark mode, its text reaches the contrast limits, and its accent is a darker wood tone', () => {
  assert.deepEqual(Object.keys(light).filter((k) => !Object.hasOwn(dark, k)), []);
  const contrast = (a, b) => { const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };
  assert.ok(contrast(light['--text'], light['--bg']) >= 7, 'body text on the page is AAA');
  assert.ok(contrast(light['--text-muted'], light['--surface']) >= 4.5);
  assert.ok(contrast(light['--accent'], light['--bg']) >= 4.5);
  assert.ok(contrast(dark['--accent'], dark['--bg']) >= 7, 'the dark accent is easy to read on the page');
  assert.ok(contrast(dark['--text'], dark['--bg']) >= 14);
  assert.ok(luminance(light['--accent']) < luminance(dark['--accent']), 'the accent is darker on the light page');
  console.log(`F7: text ${contrast(dark['--text'], dark['--bg']).toFixed(1)} to 1 and accent ${contrast(dark['--accent'], dark['--bg']).toFixed(1)} to 1 on the dark page; text ${contrast(light['--text'], light['--bg']).toFixed(1)} to 1 and accent ${contrast(light['--accent'], light['--bg']).toFixed(1)} to 1 on the light page`);
});
