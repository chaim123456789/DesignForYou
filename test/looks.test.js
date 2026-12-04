// M13 (C17): the three looks exist, use known materials, and applying one never moves an item or a wall.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LOOKS, applyLook, lookOf, nextLook } from '../docs/app/looks.js?v=C19';
import { materialById } from '../docs/app/finishes.js?v=C19';
import { sampleScene, PROJECTS } from '../docs/app/data.js?v=C19';

const file = JSON.parse(readFileSync(new URL('../docs/config/looks.json', import.meta.url), 'utf8'));
const materials = JSON.parse(readFileSync(new URL('../docs/config/materials.json', import.meta.url), 'utf8'));

test('three_looks_exist_in_the_order_warm_dark_bright', () => {
  assert.deepEqual(file.map((l) => l.id), ['warm', 'dark', 'bright']);
  assert.deepEqual(file.map((l) => l.label), ['Warm', 'Dark Luxury', 'Bright']);
  assert.deepEqual(LOOKS.map((l) => l.id), ['warm', 'dark', 'bright'], 'none was dropped as incomplete');
  for (const l of file) assert.deepEqual(Object.keys(l).sort(), ['floor', 'id', 'label', 'tint', 'wall', 'why']);
});

test('every_floor_and_wall_id_exists_in_materials_json_with_the_right_kind', () => {
  for (const l of file) {
    assert.equal(materials.find((m) => m.id === l.floor)?.kind, 'floor', l.id);
    assert.equal(materials.find((m) => m.id === l.wall)?.kind, 'wall', l.id);
    assert.ok(materialById(l.floor) && materialById(l.wall));
  }
});

test('the_materials_of_each_look_are_the_agreed_ones', () => {
  const by = Object.fromEntries(file.map((l) => [l.id, l]));
  assert.deepEqual([by.warm.floor, by.warm.wall], ['oak', 'warm-white']);
  assert.deepEqual([by.dark.floor, by.dark.wall], ['dark-stone', 'charcoal']);
  assert.equal(by.bright.floor, 'light-stone');
  assert.equal(materialById(by.bright.wall).colour, '#ffffff');
});

test('applyLook_leaves_every_item_and_wall_position_unchanged_and_sets_finishes_only', () => {
  for (const p of PROJECTS) for (const room of p.rooms) {
    const scene = sampleScene(p.id, room);
    scene.walls = [{ id: 'w1', x1: 1, y1: 1, x2: 3, y2: 1 }];
    const frozen = JSON.stringify(scene);
    for (const l of LOOKS) {
      const out = applyLook(scene, l.id);
      assert.equal(JSON.stringify(scene), frozen, 'the input is not changed');
      assert.deepEqual(out.items, scene.items);
      assert.deepEqual(out.walls, scene.walls);
      assert.deepEqual(out.finishes, { floor: l.floor, wall: l.wall });
      assert.deepEqual({ ...out, finishes: undefined }, { ...scene, finishes: undefined });
      assert.equal(lookOf(out), l.id);
    }
  }
});

test('applyLook_is_idempotent', () => {
  const scene = sampleScene('apartment', 'living');
  for (const l of LOOKS) {
    const once = applyLook(scene, l.id);
    assert.deepEqual(applyLook(once, l.id), once);
  }
  assert.equal(applyLook(scene, 'nope'), null);
  assert.equal(applyLook(null, 'warm'), null);
});

test('lookOf_and_nextLook_cycle_warm_dark_bright_warm', () => {
  assert.equal(lookOf({ items: [] }), null);
  assert.equal(lookOf({ items: [], finishes: { floor: 'oak', wall: 'charcoal' } }), null, 'a mix is no look');
  assert.equal(nextLook('warm'), 'dark');
  assert.equal(nextLook('dark'), 'bright');
  assert.equal(nextLook('bright'), 'warm');
  assert.equal(nextLook(null), 'warm');
  assert.equal(nextLook('unknown'), 'warm');
});
