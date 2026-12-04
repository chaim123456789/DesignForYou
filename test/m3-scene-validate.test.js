// M3 (C5): validateScene checks version, known types, numeric fields, rotation values, and that every item fits inside the room. The room size is not part of the scene.
import test from 'node:test';
import assert from 'node:assert/strict';
import { validateScene, emptyScene, clampCentre } from '../docs/app/scene.js?v=C11';

const SIZE = { w: 5, l: 4, h: 2.6 };
const sofa = (over = {}) => ({ id: 'sofa-1', type: 'sofa', x: 2.5, y: 3, rotation: 0, w: 2, d: 0.9, h: 0.8, ...over });
const scene = (items, over = {}) => ({ version: 1, room: 'living', items, ...over });
const bad = (s, size = SIZE) => { const r = validateScene(s, size); assert.equal(r.ok, false, JSON.stringify(s)); return r.errors.join(' | '); };

test('a_good_scene_passes', () => {
  assert.deepEqual(validateScene(scene([sofa()]), SIZE), { ok: true, errors: [] });
  assert.deepEqual(validateScene(emptyScene('bedroom'), SIZE), { ok: true, errors: [] });
  assert.equal(validateScene(emptyScene('living'), null).ok, true, 'an empty scene needs no size');
});

test('the_version_must_be_1', () => {
  assert.match(bad(scene([], { version: 2 })), /version/);
  assert.match(bad(scene([], { version: undefined })), /version/);
  assert.match(bad(scene([], { room: 'kitchen' })), /room/);
});

test('not_an_object_or_items_not_a_list', () => {
  for (const v of [null, undefined, 5, 'x', []]) assert.equal(validateScene(v, SIZE).ok, false);
  assert.match(bad(scene('x')), /items must be a list/);
  assert.match(bad(scene([null])), /not an object/);
});

test('unknown_types_and_wrong_room_types', () => {
  assert.match(bad(scene([sofa({ type: 'door' })])), /not a known sticker/);
  assert.match(bad(scene([sofa({ type: 'double-bed', id: 'b' })])), /does not belong in the living/);
  assert.equal(validateScene(scene([sofa({ type: 'rug', id: 'r', x: 2.5, y: 2, w: 2, d: 1.4, h: 0.02 })]), SIZE).ok, true, 'the rug is in both rooms');
});

test('numeric_fields', () => {
  for (const k of ['x', 'y']) for (const v of ['2', NaN, Infinity, null, undefined]) assert.match(bad(scene([sofa({ [k]: v })])), new RegExp(`${k} must be a number`));
  for (const k of ['w', 'd', 'h']) for (const v of ['2', 0, -1, NaN, undefined]) assert.match(bad(scene([sofa({ [k]: v })])), new RegExp(`${k} must be a number above 0`));
  assert.match(bad(scene([sofa({ id: '' })])), /id must be text/);
  assert.match(bad(scene([sofa(), sofa()])), /used twice/);
});

test('rotation_is_0_90_180_or_270', () => {
  for (const r of [0, 90, 180, 270]) assert.equal(validateScene(scene([sofa({ rotation: r, x: 2.5, y: 2.5 })]), SIZE).ok, true, String(r));
  for (const r of [45, 360, -90, '90', null, undefined]) assert.match(bad(scene([sofa({ rotation: r })])), /rotation/);
});

test('every_item_must_fit_inside_the_room_with_its_rotation', () => {
  assert.equal(validateScene(scene([sofa({ x: 1, y: 0.45 })]), SIZE).ok, true, 'touching two walls is inside');
  assert.match(bad(scene([sofa({ x: 0.9 })])), /does not fit/);
  assert.match(bad(scene([sofa({ y: 3.6 })])), /does not fit/);
  assert.match(bad(scene([sofa({ x: 4.1 })])), /does not fit/);
  // Turned 90 degrees the sofa is 0.9 wide and 2.0 deep: it fits at x 0.45 but not at y 3.2.
  assert.equal(validateScene(scene([sofa({ rotation: 90, x: 0.45, y: 2 })]), SIZE).ok, true);
  assert.match(bad(scene([sofa({ rotation: 90, x: 0.45, y: 3.2 })])), /does not fit/);
  assert.match(bad(scene([sofa({ rotation: 90, x: 4.7, y: 2 })])), /does not fit/);
});

test('items_need_a_room_size', () => {
  assert.match(bad(scene([sofa()]), null), /no size yet/);
  assert.match(bad(scene([sofa()]), { w: 0, l: 0 }), /no size yet/);
});

test('the_room_size_is_not_copied_into_the_scene', () => {
  for (const key of ['size', 'roomSize', 'width', 'length']) assert.match(bad(scene([], { [key]: SIZE })), /roomSizes/);
});

test('clampCentre_snaps_to_the_grid_and_keeps_the_item_inside', () => {
  const s = sofa();
  assert.deepEqual(clampCentre(s, SIZE, 2.34, 1.57), { x: 2.3, y: 1.6, fits: true });
  assert.deepEqual(clampCentre(s, SIZE, -5, 99), { x: 1, y: 3.5, fits: true });
  assert.deepEqual(clampCentre(sofa({ w: 9 }), SIZE, 1, 1).fits, false);
  for (const [x, y] of [[0, 0], [5, 4], [2.449, 1.951], [4.999, 3.999]]) {
    const at = clampCentre(s, SIZE, x, y);
    assert.equal(validateScene(scene([sofa({ x: at.x, y: at.y })]), SIZE).ok, true, `${x},${y}`);
  }
});
