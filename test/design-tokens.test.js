// Design tokens only (look and feel). One token file, docs/tokens.css, holds every colour, type, spacing, motion and image value, for dark and light.
// What these tests CANNOT show: how anything looks or moves in a real browser (the colours on a real screen, the smoothness of the motion, whether a
// hover feels right, whether a wider letter spacing wraps a heading at some width). They read the files as text and compare them with a picture of main.
// Pending owner check in the browser (see KIRO_LOG.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readDoc, themeVariables } from '../test-helpers/fake-page.js';
import { takeSnapshot, layoutRules } from '../test-helpers/layout-snapshot.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const plain = (text) => text.replace(/\/\*[\s\S]*?\*\//g, '');
const tokensText = plain(readDoc('tokens.css'));
const appCss = plain(readDoc('app/app.css'));
const oldCss = plain(readDoc('styles.css'));
const dark = themeVariables('dark');
const light = themeVariables('light');

const rgb = (hex) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
const isHex = (v) => /^#[0-9a-fA-F]{6}$/.test(v);
const hexColours = (vars) => Object.entries(vars).filter(([, v]) => isHex(v));
const lightness = (hex) => { const [r, g, b] = rgb(hex).map((v) => v / 255); return (Math.max(r, g, b) + Math.min(r, g, b)) / 2; };
const saturation = (hex) => {
  const [r, g, b] = rgb(hex).map((v) => v / 255);
  const [max, min] = [Math.max(r, g, b), Math.min(r, g, b)];
  const l = (max + min) / 2;
  return max === min ? 0 : (max - min) / (1 - Math.abs(2 * l - 1));
};
// Warm means red is at least green and green is at least blue; never blue means blue is not the strongest channel.
const warm = (hex) => { const [r, g, b] = rgb(hex); return r >= g && g >= b; };
const bluish = (hex) => { const [r, g, b] = rgb(hex); return b > r + 10 && b >= g; };

// Colours that stay blue on purpose: agent identity colours, which come from the colour-blind-safe Okabe-Ito set and are never the only signal
// (every agent also has a letter and a shape). Listed in KIRO_LOG.md so the owner can decide.
const BLUE_ON_PURPOSE = ['--agent-doors', '--agent-furniture'];
// Colours that have a job a warm tone would break: red (error, clash), green, pink, yellow and the orange of the agents.
const NOT_NEUTRAL = /^--(agent-(walls|doors|floors|lighting|furniture|decor)|danger|three-clash|three-floor-wood|three-floor-wood-dark|plan-unsure)/;

// ---- Palette ---------------------------------------------------------------------------------------------------------------------

test('tokens.dark.palette.test: the dark background is warm (not blue), the text is soft warm white (not pure white), the accent is muted bronze', () => {
  const [r, g, b] = rgb(dark['--bg']);
  assert.ok(lightness(dark['--bg']) < 0.08, 'a deep, near-black background');
  assert.ok(warm(dark['--bg']) && r - b >= 2, `the background is warm (${dark['--bg']})`);
  assert.ok(g <= r && b <= r, 'blue is never the strongest channel of the background');
  for (const name of ['--surface', '--surface-2', '--surface-3', '--line', '--bar-bg', '--bg-glow', '--three-background', '--three-slab']) {
    assert.ok(warm(dark[name]) && !bluish(dark[name]), `${name} is warm: ${dark[name]}`);
  }
  assert.notEqual(dark['--text'].toLowerCase(), '#ffffff');
  assert.ok(warm(dark['--text']) && lightness(dark['--text']) < 0.95, `the text is a soft warm white (${dark['--text']})`);
  for (const name of ['--text-muted', '--text-faint']) assert.ok(warm(dark[name]), `${name} is warm`);
  // The accent is a muted warm bronze / champagne: warm, and not saturated.
  assert.ok(warm(dark['--accent']) && saturation(dark['--accent']) < 0.4, `${dark['--accent']} is muted and warm`);
  // No hard borders: the structural line is a tonal step from the surfaces, not a bright edge.
  assert.ok(lightness(dark['--line']) - lightness(dark['--surface-3']) < 0.06, 'the line is as dark as the surfaces, so elements blend');
  // Nothing in dark is pure white or pure black, and nothing is blue except the listed agent colours.
  for (const [name, value] of hexColours(dark)) {
    assert.ok(!['#ffffff', '#000000'].includes(value.toLowerCase()), `${name} is ${value}`);
    if (!BLUE_ON_PURPOSE.includes(name)) assert.ok(!bluish(value), `${name} looks blue in dark: ${value}`);
  }
});

test('tokens.light.palette.test: the light background is cream (not #fff, not grey), the text is warm dark brown-black (not pure black), the accents are beige, stone and wood', () => {
  const [r, , b] = rgb(light['--bg']);
  assert.notEqual(light['--bg'].toLowerCase(), '#ffffff');
  assert.ok(lightness(light['--bg']) > 0.85, 'a light page');
  assert.ok(warm(light['--bg']) && r - b >= 8, `cream, not grey (${light['--bg']})`);
  for (const name of ['--surface', '--surface-2', '--surface-3', '--bar-bg', '--line']) assert.ok(warm(light[name]) && rgb(light[name])[0] - rgb(light[name])[2] >= 6, `${name} is warm: ${light[name]}`);
  assert.notEqual(light['--text'].toLowerCase(), '#000000');
  assert.ok(warm(light['--text']) && lightness(light['--text']) > 0.05 && lightness(light['--text']) < 0.25, `the text is a warm dark charcoal-brown (${light['--text']})`);
  for (const name of ['--accent', '--accent-soft', '--note-line']) assert.ok(warm(light[name]), `${name} is a warm beige, stone or wood tone: ${light[name]}`);
  assert.ok(saturation(light['--accent']) < 0.45, 'the wood accent is muted');
  for (const [name, value] of hexColours(light)) {
    assert.ok(!['#ffffff', '#000000'].includes(value.toLowerCase()), `${name} is ${value}`);
    if (!BLUE_ON_PURPOSE.includes(name) && !NOT_NEUTRAL.test(name)) assert.ok(!bluish(value), `${name} looks blue in light: ${value}`);
  }
});

// ---- One file, one switch --------------------------------------------------------------------------------------------------------

test('tokens.theme.switch.test: one token file loaded once per page; both modes define every token; every var(--name) in the styles is defined; the old theme switch is reused', () => {
  // Loaded once, and before the page's own stylesheet.
  for (const page of ['index.html', 'app.html', 'old-flow.html']) {
    const html = readDoc(page);
    const links = [...html.matchAll(/<link rel="stylesheet" href="([^"?]+)/g)].map((m) => m[1]);
    assert.equal(links.filter((l) => l === 'tokens.css').length, 1, `${page} loads tokens.css once`);
    assert.equal(links[0], 'tokens.css', `${page} loads tokens.css first`);
    assert.doesNotMatch(html, /theme\.css/, `${page} has no second token file`);
    assert.match(html, /<html lang="en" data-theme="dark">/, `${page} starts with the existing theme switch`);
  }
  const files = readdirSync(join(ROOT, 'docs'), { recursive: true }).filter((f) => /\.css$/.test(f)).sort();
  assert.deepEqual(files, ['app/app.css', 'styles.css', 'tokens.css'], 'there is one token file next to the two stylesheets');

  // The switch is the one that was already there: dark with no attribute at all, light with data-theme="light".
  assert.match(tokensText, /:root,\s*:root\[data-theme="dark"\] \{/);
  assert.match(tokensText, /:root\[data-theme="light"\] \{/);
  assert.deepEqual([...new Set([...tokensText.matchAll(/data-theme="([\w-]+)"/g)].map((m) => m[1]))].sort(), ['dark', 'light', 'warm']); // M10: the warm theme was added

  // Both modes define every token. A name set in only one mode (apart from the shared block) would be missing in the other.
  const block = (selector) => new Set([...(new RegExp(`${selector}\\s*\\{([^}]*)\\}`).exec(tokensText) || [, ''])[1].matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
  const darkOwn = block(':root,\\s*:root\\[data-theme="dark"\\]');
  const lightOwn = block(':root\\[data-theme="light"\\]');
  assert.deepEqual([...darkOwn].filter((n) => !lightOwn.has(n)), [], 'every dark token is also in light');
  assert.deepEqual([...lightOwn].filter((n) => !darkOwn.has(n)), [], 'every light token is also in dark');
  for (const name of ['--hover-lift', '--reveal-shift', '--img-tone', '--img-shadow', '--bg', '--text', '--accent', '--line', '--shadow-1']) {
    assert.ok(darkOwn.has(name) && lightOwn.has(name), `${name} is in both modes`);
  }
  // The shared block holds the type, space, motion and image names.
  for (const name of ['--tracking-heading', '--leading-heading', '--weight-display', '--weight-heading', '--space-1', '--space-2', '--space-3', '--space-4', '--space-5', '--space-6', '--space-7', '--space-8', '--space-9',
    '--ease-calm', '--dur-slow', '--dur-slower', '--rise-distance', '--hover-zoom', '--img-radius']) {
    assert.ok(Object.hasOwn(dark, name) && Object.hasOwn(light, name), `${name} is defined in both modes`);
  }
  // No missing variable: every var(--name) in the three stylesheets has a value in dark and in light.
  const localNames = new Set([...appCss.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]).concat([...oldCss.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1])));
  for (const [file, css] of [['tokens.css', tokensText], ['app.css', appCss], ['styles.css', oldCss]]) {
    for (const name of new Set([...css.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]))) {
      if (localNames.has(name)) continue;
      assert.ok(Object.hasOwn(dark, name), `${file}: ${name} is missing in dark`);
      assert.ok(Object.hasOwn(light, name), `${file}: ${name} is missing in light`);
    }
  }
  // The shell writes no colour, font or time of its own.
  assert.doesNotMatch(appCss, /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/, 'app.css has a colour of its own');
  assert.doesNotMatch(appCss, /font-family:\s*(?!var\()\S/, 'app.css has a font of its own');
  assert.doesNotMatch(appCss, /@font-face/);
  assert.doesNotMatch(oldCss, /@font-face/);
});

// ---- Typography ------------------------------------------------------------------------------------------------------------------

test('tokens.typography.test: heading letter-spacing and line-height tokens are wide and generous and are applied; headings are light or regular; no new font file', () => {
  const em = (v) => Number.parseFloat(v);
  assert.ok(em(dark['--tracking-heading']) >= 0.04, 'wide letter-spacing on headings');
  assert.ok(em(dark['--leading-heading']) >= 1.4, 'a generous line height on headings');
  assert.ok(em(dark['--leading-text']) >= 1.5);
  assert.ok(Number(dark['--weight-display']) <= 400 && Number(dark['--weight-heading']) <= 400, 'headings are light or regular');
  assert.ok(Number(dark['--weight-title']) <= 500, 'card titles are at most medium');
  const rule = (selector) => [...appCss.matchAll(/([^{}]+)\{([^}]*)\}/g)].filter((m) => m[1].split(',').map((x) => x.trim()).includes(selector)).map((m) => m[2]).join(' ');
  for (const selector of ['h1', 'h2', 'h3']) {
    const body = rule(selector);
    assert.match(body, /letter-spacing: var\(--tracking-heading\)/, `${selector} uses the letter-spacing token`);
    assert.match(body, /line-height: var\(--leading-heading\)/, `${selector} uses the line-height token`);
    assert.match(body, /font-weight: var\(--weight-(display|heading)\)/, `${selector} uses a light or regular weight token`);
  }
  assert.match(rule('.app-card strong'), /font-weight: var\(--weight-title\)/);
  // The one long heading keeps normal spacing so it does not wrap onto another line (a layout shift); its token can be raised in Category B.
  assert.match(rule('#landing-heading'), /letter-spacing: var\(--tracking-heading-long\)/);
  assert.equal(dark['--tracking-heading-long'], '0em');
  assert.doesNotMatch(appCss, /font-weight:\s*(bold|[6-9]00)/, 'no heavy bold in the shell stylesheet');
  // The fonts are the ones already on the device. No font file is added to the repository.
  const found = readdirSync(join(ROOT, 'docs'), { recursive: true }).filter((f) => /\.(woff2?|ttf|otf|eot)$/i.test(f));
  assert.deepEqual(found, []);
  assert.match(dark['--font-text'], /^system-ui/);
  assert.doesNotMatch(tokensText, /url\(/);
});

// ---- Motion ----------------------------------------------------------------------------------------------------------------------

test('motion.reduced.test: prefers-reduced-motion (and the Settings switch) turns off every animation, transition, smooth scroll and hover movement', () => {
  // The times become nothing.
  const media = /@media \(prefers-reduced-motion: reduce\) \{\s*:root \{([^}]*)\}/.exec(tokensText);
  assert.ok(media, 'the token file has a reduce-motion block');
  for (const name of ['--dur-fast', '--dur', '--dur-slow', '--dur-slower']) assert.match(media[1], new RegExp(`${name}: 0\\.01ms;`), `${name} becomes nothing`);
  assert.match(tokensText, /:root\[data-reduce-motion="yes"\] \{[^}]*--dur-slower: 0\.01ms;/);
  // The stylesheet switches animation, transition and smooth scrolling off.
  const off = /@media \(prefers-reduced-motion: reduce\) \{\s*\*, \*::before, \*::after \{([^}]*)\}\s*\.app-card:hover \{ transform: none; \}/.exec(appCss);
  assert.ok(off, 'app.css has a reduce-motion block that also stops the hover movement');
  assert.match(off[1], /animation: none !important;/);
  assert.match(off[1], /transition: none !important;/);
  assert.match(off[1], /scroll-behavior: auto !important;/);
  assert.match(appCss, /:root\[data-reduce-motion="yes"\] \*[^{]*\{ animation: none !important; transition: none !important; scroll-behavior: auto !important; \}/);
  // Smooth scroll is on only outside that block, and the scroll-driven reveal is only where the browser supports it.
  assert.equal([...appCss.matchAll(/scroll-behavior:\s*smooth/g)].length, 1);
  assert.match(appCss, /html \{ scroll-behavior: smooth; \}/);
  assert.match(appCss, /@supports \(animation-timeline: view\(\)\) \{\s*\.app-cards \{[^}]*animation-timeline: view\(\)/);
});

test('motion.transform.only.test: hover, load and scroll move only transform and opacity, with the calm easing and no overshoot', () => {
  // Easing: the two middle points of --ease-calm stay inside 0 to 1, so the curve never overshoots (no bounce).
  const bez = /^cubic-bezier\(([^)]*)\)$/.exec(dark['--ease-calm']);
  assert.ok(bez, '--ease-calm is a cubic-bezier');
  const [x1, y1, x2, y2] = bez[1].split(',').map(Number);
  assert.ok([x1, y1, x2, y2].every((n) => n >= 0 && n <= 1), `no overshoot: ${dark['--ease-calm']}`);
  assert.ok(Number.parseInt(dark['--dur-slow'], 10) >= 600 && Number.parseInt(dark['--dur-slower'], 10) > Number.parseInt(dark['--dur-slow'], 10), 'slow and slower');
  // Zoom is slight; the dark lift is a few pixels; the light one does not move.
  assert.ok(Number(dark['--hover-zoom']) >= 1.02 && Number(dark['--hover-zoom']) <= 1.04);
  const px = (v) => Math.abs(Number.parseFloat(v)) * 16;
  assert.ok(px(dark['--hover-lift']) > 0 && px(dark['--hover-lift']) <= 6, 'dark: a few pixels');
  assert.ok(px(dark['--reveal-shift']) > 0 && px(dark['--reveal-shift']) <= 8);
  assert.equal(px(light['--hover-lift']), 0, 'light: no lift');
  assert.equal(px(light['--reveal-shift']), 0, 'light: the reveal only fades');
  assert.ok(Number.parseFloat(dark['--rise-distance']) <= 1, 'the load rise is small');

  // Every transition in the shell stylesheet names only transform and opacity (never "all").
  for (const m of appCss.matchAll(/(^|[;{\s])transition(?:-property)?:\s*([^;}]+)/g)) {
    const properties = m[2].split(',').map((part) => part.trim().split(/\s+/)[0]).filter((p) => p !== 'none');
    for (const p of properties) assert.ok(['transform', 'opacity'].includes(p), `transition on ${p}`);
  }
  assert.doesNotMatch(appCss, /transition(-property)?:\s*all\b/);
  // Every keyframe sets only transform and opacity.
  const keyframes = [...appCss.matchAll(/@keyframes ([\w-]+) \{((?:[^{}]*\{[^{}]*\}\s*)+)\}/g)];
  assert.deepEqual(keyframes.map((m) => m[1]).sort(), ['reveal', 'rise-in']);
  for (const k of keyframes) {
    for (const d of k[2].matchAll(/\{([^}]*)\}/g)) {
      for (const decl of d[1].split(';').map((x) => x.trim()).filter(Boolean)) {
        assert.match(decl, /^(opacity|transform):/, `@keyframes ${k[1]}: ${decl}`);
      }
    }
  }
  // Hover rules set only transform. Animations use the calm easing and the slow times from the tokens.
  for (const m of appCss.matchAll(/([^{}]*:hover[^{}]*)\{([^}]*)\}/g)) {
    for (const decl of m[2].split(';').map((x) => x.trim()).filter(Boolean)) assert.match(decl, /^(transform|opacity):/, `${m[1].trim()} { ${decl} }`);
  }
  for (const m of appCss.matchAll(/(^|[;{\s])animation:\s*([^;}]+)/g)) {
    if (/^none\b/.test(m[2])) continue;
    assert.match(m[2], /var\(--ease-calm\)|\blinear\b/, `animation: ${m[2]}`);
    assert.doesNotMatch(m[2], /\d\s*m?s\b/, `a time written in the animation: ${m[2]}`);
  }
  assert.doesNotMatch(appCss, /\bcubic-bezier\(/, 'the easing comes from the token');
});

// ---- Nothing moved ---------------------------------------------------------------------------------------------------------------

test('layout.unchanged.test: DOM order, ids, classes, columns, grid areas and sizes match main (snapshot taken from main)', async () => {
  const before = JSON.parse(readFileSync(join(ROOT, 'test/fixtures/layout-main.json'), 'utf8'));
  const after = await takeSnapshot(ROOT);
  assert.deepEqual(after.html, before.html, 'the body of every page is the same, element for element');
  assert.deepEqual(Object.keys(after.screens), Object.keys(before.screens));
  for (const key of Object.keys(before.screens)) {
    assert.equal(after.screens[key].screen, before.screens[key].screen, `${key}: the same elements in the same order`);
    assert.equal(after.screens[key].breadcrumb, before.screens[key].breadcrumb, `${key}: the same breadcrumb`);
  }
  for (const file of Object.keys(before.rules)) {
    assert.deepEqual(after.rules[file], before.rules[file], `${file}: every rule that places or sizes a box (padding, margin, gap, width, grid, flex, position) is the same as on main`);
  }
  // The picture notices a real change (a planted one in a copy).
  const css = '.grid { display: grid; grid-template-columns: 1fr 2fr; gap: var(--space-3); }';
  assert.notDeepEqual(layoutRules(css, { '--space-3': '0.75rem' }), layoutRules(css.replace('1fr 2fr', '1fr 1fr 1fr'), { '--space-3': '0.75rem' }));
  assert.notDeepEqual(layoutRules(css, { '--space-3': '0.75rem' }), layoutRules(css, { '--space-3': '1rem' }));
  assert.deepEqual(layoutRules(css, { '--space-3': '0.75rem' }), layoutRules(css.replace('var(--space-3)', '0.75rem'), {}), 'a token with the same value is not a change');
  assert.deepEqual(layoutRules('.a { color: red; filter: none; animation: x 1s; transition: transform 1s; }', {}), [], 'looks and motion are not layout');
});

test('scenemodel.unchanged.test: the JSON scene model files are byte-identical to main', () => {
  const fixture = JSON.parse(readFileSync(join(ROOT, 'test/fixtures/scene-model.sha256.json'), 'utf8'));
  assert.deepEqual(Object.keys(fixture.files).sort(), ['docs/sample-run.json', 'docs/scene-data.js']);
  for (const [file, expected] of Object.entries(fixture.files)) {
    assert.equal(createHash('sha256').update(readFileSync(join(ROOT, file))).digest('hex'), expected, `${file} is the same as on main`);
  }
  assert.ok(statSync(join(ROOT, 'docs/sample-run.json')).size > 100000);
});
