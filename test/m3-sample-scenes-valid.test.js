// M3 (C5): each of the four sample rooms has a preset scene of 4 to 7 items that validates against its fixed room size.
import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, sampleScene, SAMPLE } from '../docs/app/data.js?v=C12';
import { validateScene, stickersFor } from '../docs/app/scene.js?v=C12';
import * as store from '../docs/app/project-store.js?v=C12';

const ROOMS = ['living', 'bedroom'];

test('all_four_sample_scenes_validate_against_their_room_sizes', () => {
  let n = 0;
  for (const sample of PROJECTS) for (const room of ROOMS) {
    const scene = sampleScene(sample.id, room);
    const size = store.getRoomSize(sample.id, room);
    const r = validateScene(scene, size);
    assert.deepEqual(r, { ok: true, errors: [] }, `${sample.id} ${room}: ${r.errors.join('; ')}`);
    assert.equal(scene.version, 1);
    assert.equal(scene.room, room);
    assert.ok(scene.items.length >= 4 && scene.items.length <= 7, `${sample.id} ${room}: ${scene.items.length} items`);
    assert.deepEqual(Object.keys(scene).sort(), ['finishes', 'items', 'room', 'version'], 'only the optional finishes field was added; no room size inside the scene');
    n += 1;
  }
  assert.equal(n, 4);
});

test('items_use_only_stickers_of_that_room_and_the_catalogue_sizes', () => {
  for (const sample of PROJECTS) for (const room of ROOMS) {
    const allowed = stickersFor(room);
    for (const item of sampleScene(sample.id, room).items) {
      const s = allowed.find((a) => a.id === item.type);
      assert.ok(s, `${sample.id} ${room}: ${item.type}`);
      assert.deepEqual([item.w, item.d, item.h], [s.w, s.d, s.h]);
      assert.ok(Math.abs(item.x * 10 - Math.round(item.x * 10)) < 1e-9 && Math.abs(item.y * 10 - Math.round(item.y * 10)) < 1e-9, 'on the 0.1 m grid');
    }
  }
});

test('apartment_and_villa_differ_by_item_choice_only', () => {
  const types = (id, room) => sampleScene(id, room).items.map((i) => i.type);
  assert.notDeepEqual(types('apartment', 'living'), types('villa', 'living'));
  assert.notDeepEqual(types('apartment', 'bedroom'), types('villa', 'bedroom'));
  for (const sample of PROJECTS) for (const room of ROOMS) assert.doesNotMatch(JSON.stringify(sampleScene(sample.id, room)), /color|colour|#[0-9a-f]{3,6}|material/i);
});

test('the_home_sample_uses_the_apartment_living_scene_and_has_no_bedroom', () => {
  assert.deepEqual(sampleScene(SAMPLE.id, 'living'), sampleScene('apartment', 'living'));
  assert.equal(sampleScene(SAMPLE.id, 'bedroom'), null);
  assert.equal(validateScene(sampleScene(SAMPLE.id, 'living'), store.getRoomSize(SAMPLE.id, 'living')).ok, true);
});

test('unknown_ids_and_stored_ids_have_no_sample_scene_and_ids_are_unique', () => {
  assert.equal(sampleScene('castle', 'living'), null);
  for (const sample of PROJECTS) for (const room of ROOMS) {
    const ids = sampleScene(sample.id, room).items.map((i) => i.id);
    assert.equal(new Set(ids).size, ids.length);
  }
});
