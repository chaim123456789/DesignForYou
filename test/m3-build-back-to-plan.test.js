// M3 (C6): Back to Plan returns to the Plan step for the same room.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C16';

test('back_to_plan_shows_the_plan_step_of_the_same_room', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  store.setRoomSize(p.id, 'bedroom', { w: '4', l: '3.5', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/bedroom` });
  app.click('[data-sticker="desk"]');
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$('[data-step="plan"]').hidden, true);
  app.click('#back-to-plan');
  assert.equal(app.location.hash, `#/workspace/${p.id}/bedroom`, 'the route did not change');
  assert.equal(app.$('[data-step="plan"]').hidden, false);
  assert.equal(app.$('[data-step="build"]').hidden, true);
  assert.equal(app.$('#screen-heading').textContent, 'Flat: Bedroom');
  assert.equal(app.$('#room-switch a[aria-current="page"]').attrs['data-room-switch'], 'bedroom');
  assert.deepEqual(app.$$('.plan-item').map((g) => g.attrs['data-type']), ['desk']);
  assert.equal(app.$('[data-action="select-step"][data-id="plan"]').attrs['aria-current'], 'step');
  assert.equal(app.doc.activeElement.attrs['data-id'], 'plan', 'focus goes to the Plan step button');
  store.remove(p.id);
});

test('back_to_plan_also_works_from_the_3D_view_and_closes_the_larger_view', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('[data-action="build-view"][data-id="3d"]');
  app.click('[data-action="toggle-build-expand"]');
  app.click('#back-to-plan');
  assert.equal(app.$('[data-step="plan"]').hidden, false);
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$('#build-3d').attrs['data-size'], 'normal');
  store.remove(p.id);
});

test('the_steps_bar_still_moves_between_the_three_steps_and_materials_is_now_the_library_step', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  app.click('[data-action="select-step"][data-id="materials"]');
  assert.equal(app.$('[data-step="materials"]').hidden, false);
  // M4: Materials is no longer an empty frame; it holds the four-tab library, the preview and Applied finishes.
  assert.equal(app.$$('[data-step="materials"] [data-action="materials-tab"]').length, 4);
  assert.ok(app.$('[data-step="materials"] [data-region="applied"]'));
});
