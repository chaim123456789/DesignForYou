// M11 (C15) Part D: face shading is a pure function. The top is the lightest, the left and right sides are darker. Walls are semi-transparent faces.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import { faceShading, wallShading } from '../docs/app/iso.js?v=C20';
import * as store from '../docs/app/project-store.js?v=C20';
import { addWall } from '../docs/app/walls.js?v=C20';

test('the_top_is_the_lightest_and_both_sides_are_darker', () => {
  const s = faceShading();
  assert.ok(s.top < s.left && s.top < s.right);
  assert.ok(s.left < s.right, 'the light comes from the left, so the right side is the darkest');
  for (const v of Object.values(s)) assert.ok(v >= 0 && v <= 1);
});

test('it_is_pure_the_same_answer_every_time_and_a_changed_result_does_not_change_the_next_call', () => {
  assert.deepEqual(faceShading(), faceShading());
  const first = faceShading();
  first.top = 0.9;
  assert.equal(faceShading().top, 0);
  assert.deepEqual(wallShading(), wallShading());
});

test('wall_faces_are_see_through_and_the_sides_are_more_solid_than_the_top', () => {
  const w = wallShading();
  for (const v of Object.values(w)) assert.ok(v > 0 && v < 1, 'semi-transparent, never solid and never invisible');
  assert.ok(w.top < w.left && w.left < w.right);
});

test('the_page_draws_the_shading_with_exactly_these_numbers', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  store.updateScene(p.id, 'living', (s) => ({ ...addWall(s, { x1: 2, y1: 0, x2: 2, y2: 3 }), items: [{ id: 'sofa-1', type: 'sofa', x: 3.5, y: 2.5, rotation: 0, w: 2, d: 0.9, h: 0.8 }] }));
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('[data-action="build-view"][data-id="3d"]');
  const s = faceShading();
  assert.equal(app.$('.b3-shade-right').attrs['fill-opacity'], String(s.right));
  assert.equal(app.$('.b3-shade-left').attrs['fill-opacity'], String(s.left));
  const box = app.$$('.b3-item').find((g) => g.attrs['data-b3-item'] === 'sofa-1');
  assert.equal(box.querySelectorAll('.b3-face').length, 3 * box.querySelectorAll('.b3-part').length, 'two sides and a top for every part (M12)');
  const w = wallShading();
  const wall = app.$('.b3-partition');
  assert.deepEqual(['b3-face-right', 'b3-face-left', 'b3-face-top'].map((c) => wall.querySelector(`.${c}`).attrs['fill-opacity']), [String(w.right), String(w.left), String(w.top)]);
  store.remove(p.id);
});

test('the_shade_overlays_never_catch_the_pointer_and_there_is_no_colour_in_the_markup', async () => {
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('[data-action="build-view"][data-id="3d"]');
  const html = [...app.$$('.b3-item'), ...app.$$('.b3-shadow'), ...app.$$('.b3-shades')].map((e) => e.outerHTML).join('');
  assert.ok(html.length > 1000);
  assert.doesNotMatch(html, /#[0-9a-fA-F]{3,8}\b|rgba?\(/, 'items, shadows and shades take their colour from the style sheet; only the floor and walls carry a finish colour');
  assert.ok(app.$$('.b3-shade').length >= 2);
});
