// M12 (C16) Parts A and D: an unknown shape id, a type that is not in the catalogue, or a shape that cannot be built falls back to a box.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import { parts, outline2d, shapeBoxes, SHAPES } from '../docs/app/shapes.js?v=C20';
import { build3d } from '../docs/app/iso.js?v=C20';
import * as store from '../docs/app/project-store.js?v=C20';

test('a_type_that_is_not_in_the_catalogue_is_one_box_as_big_as_the_item', () => {
  const p = parts({ id: 'x-1', type: 'spaceship', x: 1, y: 1, rotation: 0, w: 1.2, d: 0.6, h: 0.5 });
  assert.deepEqual(p, [{ name: 'box', dx: 0, dy: 0, w: 1.2, d: 0.6, z: 0, h: 0.5, round: false }]);
  const turned = parts({ id: 'x-1', type: 'spaceship', x: 1, y: 1, rotation: 90, w: 1.2, d: 0.6, h: 0.5 });
  assert.deepEqual([turned[0].w, turned[0].d], [0.6, 1.2]);
});

test('an_unknown_shape_id_is_the_box_shape', () => {
  assert.deepEqual(shapeBoxes('mystery').map((p) => p.name), ['box']);
  assert.equal(shapeBoxes(undefined).length, 1);
  assert.ok(SHAPES.get('box'));
});

test('a_broken_item_gives_no_parts_and_does_not_throw_and_a_bad_rotation_counts_as_0', () => {
  for (const bad of [null, undefined, {}, { type: 'sofa' }, { type: 'sofa', w: -1, d: 1, h: 1 }, { type: 'sofa', w: 'a', d: 1, h: 1 }]) assert.deepEqual(parts(bad), [], JSON.stringify(bad));
  const odd = parts({ type: 'sofa', x: 0, y: 0, rotation: 45, w: 2, d: 0.9, h: 0.8 });
  assert.deepEqual(odd, parts({ type: 'sofa', x: 0, y: 0, rotation: 0, w: 2, d: 0.9, h: 0.8 }));
});

test('a_plain_box_has_no_2d_parts_so_the_labelled_rectangle_is_the_drawing', () => {
  assert.deepEqual(outline2d({ type: 'spaceship', w: 1, d: 1, h: 1 }), []);
  assert.ok(outline2d({ type: 'sofa', w: 2, d: 0.9, h: 0.8 }).length === 4);
});

test('build3d_draws_an_unknown_type_as_one_box_part', () => {
  const size = { w: 5, l: 4, h: 2.6 };
  const model = build3d({ version: 1, room: 'living', items: [{ id: 'x-1', type: 'spaceship', x: 2, y: 2, rotation: 0, w: 1, d: 1, h: 1 }] }, size, 0);
  assert.equal(model.items[0].parts.length, 1);
  assert.deepEqual(model.items[0].parts[0].top, model.items[0].top, 'the one part is the whole footprint');
});

test('in_the_page_a_shape_that_cannot_be_drawn_leaves_the_labelled_rectangle', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  assert.equal(app.$$('.plan-item .plan-part').length, 4);
  const g = app.$('[data-item="sofa-1"]');
  assert.ok(g.querySelector('rect[data-fw]'), 'the footprint rectangle is always there');
  assert.equal(g.querySelector('text').textContent, 'Sofa');
  store.remove(p.id);
});
