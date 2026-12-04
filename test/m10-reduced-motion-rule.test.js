// M10 (C14) Part G: prefers-reduced-motion (and the Settings switch) turns off every animation, transition, smooth scroll and hover movement. New rules move only transform and opacity.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../docs/app/app.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const tokens = readFileSync(new URL('../docs/tokens.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

test('the_reduce_motion_block_stops_animation_transition_scroll_and_hover_movement', () => {
  const m = /@media \(prefers-reduced-motion: reduce\) \{\s*\*, \*::before, \*::after \{([^}]*)\}\s*\.app-card:hover \{ transform: none; \}/.exec(css);
  assert.ok(m);
  for (const p of ['animation: none !important', 'transition: none !important', 'scroll-behavior: auto !important']) assert.ok(m[1].includes(p), p);
});

test('the_settings_switch_does_the_same', () => {
  assert.match(css, /:root\[data-reduce-motion="yes"\] \*[^{]*\{ animation: none !important; transition: none !important; scroll-behavior: auto !important; \}/);
  assert.match(css, /:root\[data-reduce-motion="yes"\] \.app-card:hover \{ transform: none; \}/);
});

test('the_durations_become_nothing_in_the_token_file_too', () => {
  assert.match(tokens, /@media \(prefers-reduced-motion: reduce\) \{\s*:root \{[^}]*--dur-slow: 0\.01ms;/);
});

test('smooth_scrolling_is_set_once_and_is_switched_off_by_the_block', () => {
  assert.equal([...css.matchAll(/scroll-behavior:\s*smooth/g)].length, 1);
});

test('every_transition_and_every_hover_rule_moves_only_transform_or_opacity', () => {
  for (const m of css.matchAll(/(^|[;{\s])transition(?:-property)?:\s*([^;}]+)/g)) assert.match(m[2], /^(transform|opacity|none)\b/, m[2]); // "none !important" is the reduce-motion switch itself
  assert.doesNotMatch(css, /transition(-property)?:\s*all\b/);
  for (const m of css.matchAll(/([^{}]*:hover[^{}]*)\{([^}]*)\}/g)) for (const decl of m[2].split(';').map((x) => x.trim()).filter(Boolean)) assert.match(decl, /^(transform|opacity):/, `${m[1].trim()} { ${decl} }`);
});

test('the_new_m10_rules_added_no_animation_of_their_own', () => {
  const raw = readFileSync(new URL('../docs/app/app.css', import.meta.url), 'utf8'); // with its comments, so the markers can be found
  const block = raw.slice(raw.indexOf('\n:focus-visible {'), raw.indexOf('/* M3: pointer drag')).replace(/\/\*[\s\S]*?\*\//g, '');
  assert.ok(block.length > 3000);
  assert.doesNotMatch(block, /animation|transition|@keyframes|:hover/);
});
