// M3 (C6): the Build step has a header with a 2D | 3D toggle (default 2D). The 2D view is the plan, read-only.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C17';

async function setup() {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  app.click('[data-sticker="rug"]');
  app.click('[data-action="select-step"][data-id="build"]');
  return { p, app };
}
const pressed = (app) => app.$$('.view-toggle button').filter((b) => b.attrs['aria-pressed'] === 'true').map((b) => b.textContent);

test('the_build_header_has_the_toggle_defaulting_to_2D_and_back_to_plan', async () => {
  const { p, app } = await setup();
  assert.deepEqual(app.$$('.view-toggle button').map((b) => b.textContent), ['2D', '3D']);
  assert.deepEqual(pressed(app), ['2D']);
  assert.equal(app.$('#back-to-plan').textContent, 'Back to Plan');
  assert.ok(app.$('[data-step="build"]').querySelector('#build-header'));
  assert.equal(app.$('[data-step="build"]').hidden, false);
  assert.equal(app.$('[data-step="plan"]').hidden, true);
  store.remove(p.id);
});

test('2D_shows_the_same_plan_drawing_read_only', async () => {
  const { p, app } = await setup();
  const build = app.$('#build-2d');
  assert.ok(build.querySelector('#plan-rect'));
  assert.equal(build.querySelectorAll('.plan-item').length, 2, 'both items are drawn');
  assert.deepEqual(build.querySelectorAll('.plan-item').map((g) => g.querySelector('text').textContent), ['Sofa', 'Rug']);
  assert.equal(build.querySelectorAll('[data-item]').length, 0, 'nothing to select or drag');
  assert.ok(build.querySelectorAll('.plan-item').every((g) => !('tabindex' in g.attrs) && !('data-item' in g.attrs)));
  assert.equal(build.querySelector('#plan-label').textContent, '5 × 4 m');
  store.remove(p.id);
});

test('2D_ignores_pointer_and_key_changes', async () => {
  const { p, app } = await setup();
  const before = JSON.stringify(store.getScene(p.id, 'living'));
  const g = app.$('#build-2d .plan-item');
  app.fire(g, 'pointerdown', { clientX: 110, clientY: 90, pointerId: 1 });
  app.fire(g, 'pointermove', { clientX: 150, clientY: 90, pointerId: 1 });
  app.fire(g, 'pointerup', { clientX: 150, clientY: 90, pointerId: 1 });
  app.fire(g, 'click');
  for (const key of ['ArrowRight', 'r', 'Delete']) app.key(key);
  assert.equal(JSON.stringify(store.getScene(p.id, 'living')), before);
  store.remove(p.id);
});

test('the_toggle_switches_between_2D_and_3D', async () => {
  const { p, app } = await setup();
  app.click('[data-action="build-view"][data-id="3d"]');
  assert.deepEqual(pressed(app), ['3D']);
  assert.ok(app.$('#build-3d-svg'));
  assert.equal(app.$('#build-2d'), null);
  app.click('[data-action="build-view"][data-id="2d"]');
  assert.deepEqual(pressed(app), ['2D']);
  assert.equal(app.$('#build-3d-svg'), null);
  store.remove(p.id);
});

test('the_view_choice_is_per_visit_and_the_plan_is_not_changed_by_looking', async () => {
  const { p, app } = await setup();
  app.click('[data-action="build-view"][data-id="3d"]');
  app.go('#/home');
  app.go(`#/workspace/${p.id}/living`);
  assert.equal(app.$('[data-step="plan"]').hidden, false, 'a new visit starts at Plan');
  store.remove(p.id);
});

test('before_Build_is_chosen_its_frame_is_the_old_empty_one', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  assert.equal(app.$('[data-step="build"]').textContent, 'BuildBuild: placeholder, built later');
});
