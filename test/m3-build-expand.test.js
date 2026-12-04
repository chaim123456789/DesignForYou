// M3 (C6): Expand / Collapse makes the 3D view larger inside the page (not fullscreen). Sizes come from docs/config/build-view.json. Esc collapses.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadApp } from './helpers/stub-dom.js';
import { BUILD_VIEW } from '../docs/app/config.js?v=C20';

const file = JSON.parse(readFileSync(new URL('../docs/config/build-view.json', import.meta.url), 'utf8'));
async function setup() {
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('[data-action="build-view"][data-id="3d"]');
  return app;
}
const button = (app) => app.$('[data-action="toggle-build-expand"]');
const width = (app) => app.$('#build-3d-svg').attrs.width;

test('the_config_has_normal_40_and_expanded_in_the_60_to_70_range', () => {
  assert.equal(file.normal, 40); // M16: the file also has a "tour" block, so only these two keys are checked
  assert.equal(file.expanded, 65);
  assert.ok(file.expanded >= 60 && file.expanded <= 70);
  assert.ok(file.normal < file.expanded);
  assert.deepEqual(BUILD_VIEW, { normal: 40, expanded: 65 });
  const code = readFileSync(new URL('../docs/app/views.js', import.meta.url), 'utf8').replace(/\/\/.*$/gm, '');
  assert.doesNotMatch(code, /\b(?:40|65)%/, 'the sizes are not written in the view code');
});

test('it_starts_normal_and_the_button_says_Expand', async () => {
  const app = await setup();
  assert.equal(button(app).textContent, 'Expand');
  assert.equal(button(app).attrs['aria-expanded'], 'false');
  assert.equal(app.$('#build-3d').attrs['data-size'], 'normal');
  assert.equal(width(app), '40%');
});

test('expand_makes_it_larger_and_collapse_returns_it', async () => {
  const app = await setup();
  app.click('[data-action="toggle-build-expand"]');
  assert.equal(button(app).textContent, 'Collapse');
  assert.equal(button(app).attrs['aria-expanded'], 'true');
  assert.equal(app.$('#build-3d').attrs['data-size'], 'expanded');
  assert.equal(width(app), '65%');
  assert.equal(app.doc.activeElement.attrs['data-action'], 'toggle-build-expand');
  app.click('[data-action="toggle-build-expand"]');
  assert.equal(width(app), '40%');
  assert.equal(button(app).textContent, 'Expand');
});

test('esc_collapses_it', async () => {
  const app = await setup();
  app.click('[data-action="toggle-build-expand"]');
  assert.equal(width(app), '65%');
  app.key('Escape');
  assert.equal(width(app), '40%');
  assert.equal(button(app).textContent, 'Expand');
  assert.equal(app.doc.activeElement.attrs['data-action'], 'toggle-build-expand');
  app.key('Escape');
  assert.equal(width(app), '40%', 'a second Esc changes nothing');
});

test('it_stays_inside_the_page_and_never_uses_the_fullscreen_api', () => {
  for (const f of ['app.js', 'views.js', 'workspace-state.js', 'iso.js']) assert.doesNotMatch(readFileSync(new URL(`../docs/app/${f}`, import.meta.url), 'utf8').replace(/\/\/.*$/gm, ''), /requestFullscreen|fullscreenElement|webkitRequestFullscreen|exitFullscreen/i, f);
});

test('the_rotation_and_the_items_are_kept_when_expanding', async () => {
  const app = await setup();
  app.click('[data-action="rotate-view"][data-id="right"]');
  const count = app.$$('.b3-item').length;
  app.click('[data-action="toggle-build-expand"]');
  assert.equal(app.$('#build-3d-svg').attrs['data-turn'], '1');
  assert.equal(app.$$('.b3-item').length, count);
});

test('the_2d_area_expand_button_from_before_still_works_next_to_it', async () => {
  const app = await setup();
  app.click('.view-expand');
  assert.equal(app.$('#workspace-wrap').attrs['data-expanded'], 'true');
  app.key('Escape');
  assert.equal(app.$('#workspace-wrap').attrs['data-expanded'], 'false');
});
