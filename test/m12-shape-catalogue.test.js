// M12 (C16) Part A: every sticker has a shape id (the placeholder "box" is gone), every shape is a list of good boxes, and an unknown shape id falls back to a box.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STICKERS } from '../docs/app/scene.js?v=C18';
import { SHAPES, shapeIdOf, shapeBoxes, BOX_SHAPE } from '../docs/app/shapes.js?v=C18';

const stickers = JSON.parse(readFileSync(new URL('../docs/config/stickers.json', import.meta.url), 'utf8'));
const shapes = JSON.parse(readFileSync(new URL('../docs/config/furniture-shapes.json', import.meta.url), 'utf8'));
const IDS = ['sofa', 'armchair', 'coffee-table', 'tv-unit', 'rug', 'floor-lamp', 'bookshelf', 'double-bed', 'bedside-table', 'wardrobe', 'desk', 'chair', 'dresser'];

test('the_catalogue_has_the_thirteen_items_each_with_its_own_shape_id', () => {
  assert.deepEqual(stickers.map((s) => s.id), IDS);
  for (const s of stickers) { assert.equal(s.shape, s.id); assert.notEqual(s.shape, 'box'); }
  assert.deepEqual(STICKERS.map((s) => s.shape), IDS, 'the code reads the shape of every entry');
});

test('the_schema_of_a_sticker_is_unchanged', () => {
  for (const s of stickers) assert.deepEqual(Object.keys(s).sort(), ['d', 'h', 'id', 'label', 'price', 'rooms', 'shape', 'w']);
});

test('every_catalogue_shape_exists_in_the_shape_file_and_the_file_has_a_box', () => {
  for (const id of IDS) assert.ok(SHAPES.has(id), id);
  assert.ok(SHAPES.has('box'));
  assert.deepEqual(Object.keys(shapes).sort(), [...IDS, 'box'].sort());
});

test('every_box_of_every_shape_is_six_fractions_with_a_start_before_its_end', () => {
  for (const [id, list] of SHAPES) {
    assert.ok(list.length >= 1, id);
    for (const p of list) {
      assert.equal(p.box.length, 6, id);
      for (const v of p.box) assert.ok(v >= 0 && v <= 1, `${id} ${p.name}`);
      assert.ok(p.box[0] < p.box[2] && p.box[1] < p.box[3] && p.box[4] < p.box[5], `${id} ${p.name}`);
    }
  }
});

test('a_shape_id_is_found_from_the_item_type_and_an_unknown_one_is_a_box', () => {
  assert.equal(shapeIdOf('sofa'), 'sofa');
  assert.equal(shapeIdOf('double-bed'), 'double-bed');
  assert.equal(shapeIdOf('spaceship'), 'box');
  assert.equal(shapeIdOf(undefined), 'box');
  assert.deepEqual(shapeBoxes('no-such-shape').map((p) => p.box), BOX_SHAPE.map((p) => p.box));
  assert.equal(shapeBoxes('no-such-shape').length, 1);
});

test('the_scene_schema_is_not_touched_a_scene_item_still_has_only_its_old_keys', () => {
  const scene = readFileSync(new URL('../docs/app/scene.js', import.meta.url), 'utf8');
  assert.match(scene, /export const VERSION = 1;/);
  assert.match(scene, /\{ id: freshId\(scene, sticker\.id\), type: sticker\.id, x, y, rotation: 0, w: sticker\.w, d: sticker\.d, h: sticker\.h \}/);
});
