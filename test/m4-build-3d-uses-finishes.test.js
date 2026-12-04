// M4 (C8) Part D: Build 3D takes the floor fill and the wall colour from finishes, through a pure function.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C12';
import { build3dPaint, materialById } from '../docs/app/finishes.js?v=C12';
import { emptyScene } from '../docs/app/scene.js?v=C12';

test('build3dPaint_is_pure_and_defaults_to_the_old_look', () => {
  assert.deepEqual(build3dPaint(emptyScene('living')), { floorFill: 'none', wallFill: 'none', wallOpacity: 1, wallStroke: 'currentColor' });
  const scene = { ...emptyScene('living'), finishes: { floor: 'walnut', wall: 'navy' } };
  const before = JSON.stringify(scene);
  const paint = build3dPaint(scene);
  assert.equal(paint.floorFill, materialById('walnut').colour);
  assert.equal(paint.wallFill, materialById('navy').colour);
  assert.equal(paint.wallStroke, materialById('navy').colour);
  assert.deepEqual(build3dPaint(scene), paint);
  assert.equal(JSON.stringify(scene), before);
  assert.equal(build3dPaint(null).floorFill, 'none');
});

test('the_3d_view_of_a_sample_uses_its_preset', async () => {
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('[data-action="build-view"][data-id="3d"]');
  assert.equal(app.$('#b3-floor').attrs.fill, materialById('dark-stone').colour);
  const walls = app.$$('.b3-wall');
  assert.equal(walls.length, 2);
  for (const w of walls) { assert.equal(w.attrs.fill, materialById('charcoal').colour); assert.equal(w.attrs.stroke, materialById('charcoal').colour); }
});

test('a_change_in_materials_shows_in_build_3d_and_clearing_returns_the_old_look', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('[data-action="build-view"][data-id="3d"]');
  assert.equal(app.$('#b3-floor').attrs.fill, 'none');
  app.click('[data-action="select-step"][data-id="materials"]');
  app.click('[data-action="materials-tab"][data-id="materials"]');
  app.click('[data-action="apply-finish"][data-id="light-stone"]');
  app.click('[data-action="apply-finish"][data-id="sage"]');
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$('#b3-floor').attrs.fill, materialById('light-stone').colour);
  assert.equal(app.$('.b3-wall').attrs.fill, materialById('sage').colour);
  app.click('[data-action="select-step"][data-id="materials"]');
  app.click('[data-action="clear-finish"][data-kind="floor"]');
  app.click('[data-action="clear-finish"][data-kind="wall"]');
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$('#b3-floor').attrs.fill, 'none');
  assert.equal(app.$('.b3-wall').attrs.fill, 'none');
  store.remove(p.id);
});
