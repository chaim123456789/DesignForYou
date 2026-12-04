// M4 (C8) Part D: Plan 2D (and the read-only Build 2D) take the floor fill and the wall outline from finishes, through a pure function.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C13';
import { planPaint, finishColours, materialById } from '../docs/app/finishes.js?v=C13';
import { emptyScene } from '../docs/app/scene.js?v=C13';

test('planPaint_and_finishColours_are_pure_and_default_to_the_old_look', () => {
  assert.deepEqual(planPaint(emptyScene('living')), { floorFill: 'none', wallStroke: 'currentColor', wallWidth: 2 });
  assert.deepEqual(finishColours(emptyScene('living')), { floor: null, wall: null });
  const scene = { ...emptyScene('living'), finishes: { floor: 'grey-tile', wall: 'sand' } };
  const before = JSON.stringify(scene);
  assert.deepEqual(finishColours(scene), { floor: materialById('grey-tile').colour, wall: materialById('sand').colour });
  assert.equal(planPaint(scene).floorFill, materialById('grey-tile').colour);
  assert.equal(planPaint(scene).wallStroke, materialById('sand').colour);
  assert.equal(JSON.stringify(scene), before);
  assert.deepEqual(finishColours({ ...emptyScene('living'), finishes: { floor: 'sage' } }), { floor: null, wall: null }, 'a wall id as a floor gives no colour');
});

test('plan_2d_of_a_sample_uses_its_preset', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/bedroom' });
  assert.equal(app.$('#plan-rect').attrs.fill, materialById('oak').colour);
  assert.equal(app.$('#plan-rect').attrs.stroke, materialById('warm-white').colour);
});

test('plan_2d_redraws_with_the_new_finish_and_items_stay_pickable', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  assert.equal(app.$('#plan-rect').attrs.fill, 'none');
  app.click('[data-action="select-step"][data-id="materials"]');
  app.click('[data-action="materials-tab"][data-id="materials"]');
  app.click('[data-action="apply-finish"][data-id="walnut"]');
  app.click('[data-action="select-step"][data-id="plan"]');
  assert.equal(app.$('#plan-rect').attrs.fill, materialById('walnut').colour);
  assert.equal(app.$$('#plan-svg [data-item]').length, 1);
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$('#build-2d #plan-rect').attrs.fill, materialById('walnut').colour);
  store.remove(p.id);
});
