// M11 (C15) Part D: Expand and Collapse of the 3D view are smooth, and the smoothness is switched off under prefers-reduced-motion and the Settings switch.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadApp } from './helpers/stub-dom.js';

const css = readFileSync(new URL('../docs/app/app.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const open = async () => { const app = await loadApp({ hash: '#/workspace/villa/living' }); app.click('[data-action="select-step"][data-id="build"]'); app.click('[data-action="build-view"][data-id="3d"]'); return app; };

test('the_3d_picture_has_a_slow_calm_transition_on_transform_and_opacity_only', () => {
  const rule = /#build-3d-svg \{ transition: ([^;]+);/.exec(css);
  assert.ok(rule);
  for (const part of rule[1].split(',')) assert.match(part.trim(), /^(transform|opacity) var\(--dur-slow\) var\(--ease-calm\)$/);
  assert.doesNotMatch(css, /transition:\s*all|transition:[^;]*\b(width|height|left|top|right|bottom)\b/);
  assert.match(css, /#build-3d-svg\.motion-from-expand \{ transform: scale\(0\.62\); opacity: 0\.6; \}/, '40 percent to 65 percent is a factor of 0.62');
  assert.match(css, /#build-3d-svg\.motion-from-collapse \{ transform: scale\(1\.6\); opacity: 0\.6; \}/);
});

test('the_two_reduce_motion_rules_still_switch_every_transition_and_animation_off', () => {
  assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{\s*\*, \*::before, \*::after \{[^}]*transition: none !important;/);
  assert.match(css, /:root\[data-reduce-motion="yes"\] \*[^{]*\{ animation: none !important; transition: none !important;/);
  const tokens = readFileSync(new URL('../docs/tokens.css', import.meta.url), 'utf8');
  assert.match(tokens, /@media \(prefers-reduced-motion: reduce\) \{\s*:root \{[^}]*--dur-slow: 0\.01ms;/);
});

test('no_keyframes_were_added_so_the_old_motion_test_still_sees_only_reveal_and_rise_in', () => {
  assert.deepEqual([...css.matchAll(/@keyframes ([\w-]+)/g)].map((m) => m[1]).sort(), ['reveal', 'rise-in']);
});

test('expand_draws_the_picture_once_at_the_old_size_and_then_lets_the_style_sheet_move_it', async () => {
  const app = await open();
  const seen = [];
  const original = app.doc.getElementById;
  app.doc.getElementById = function (id) { const el = original.call(this, id); if (id === 'build-3d-svg' && el) seen.push([...el.classes]); return el; };
  app.click('[data-action="toggle-build-expand"]');
  app.doc.getElementById = original;
  assert.equal(app.$('#build-3d').attrs['data-size'], 'expanded');
  assert.equal(app.$('#build-3d-svg').attrs.width, '65%');
  assert.deepEqual([...app.$('#build-3d-svg').classes], [], 'the start class is gone, so the transition runs');
  assert.ok(seen.some((c) => c.includes('motion-from-expand')), 'the picture was drawn with the start class first');
});

test('collapse_by_the_button_and_by_escape_does_the_same_the_other_way', async () => {
  const app = await open();
  app.click('[data-action="toggle-build-expand"]');
  app.click('[data-action="toggle-build-expand"]');
  assert.equal(app.$('#build-3d-svg').attrs.width, '40%');
  assert.deepEqual([...app.$('#build-3d-svg').classes], []);
  app.click('[data-action="toggle-build-expand"]');
  app.key('Escape');
  assert.equal(app.$('#build-3d').attrs['data-size'], 'normal');
  assert.deepEqual([...app.$('#build-3d-svg').classes], []);
});

test('rotating_the_view_never_replays_the_motion_and_the_state_has_no_leftover_flag', async () => {
  const app = await open();
  app.click('[data-action="toggle-build-expand"]');
  app.click('[data-action="rotate-view"][data-id="right"]');
  assert.deepEqual([...app.$('#build-3d-svg').classes], []);
  assert.equal(app.$('#build-3d-svg').attrs['data-turn'], '1');
  assert.equal(app.$('#build-3d').attrs['data-size'], 'expanded', 'expand is behaviour and is unchanged');
});
