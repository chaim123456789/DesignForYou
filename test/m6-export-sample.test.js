// M6 (C10) Part D: samples export their preset data.
import test from 'node:test';
import assert from 'node:assert/strict';
import { exportFor } from '../docs/app/export.js?v=C12';
import { sampleScene, PROJECTS } from '../docs/app/data.js?v=C12';
import * as store from '../docs/app/project-store.js?v=C12';

test('apartment_and_villa_export_both_rooms_with_their_fixed_sizes_and_preset_scenes_and_finishes', () => {
  for (const sample of PROJECTS) {
    const out = exportFor(sample.id);
    assert.equal(out.fileName, `${sample.name}.json`);
    const file = JSON.parse(out.text);
    assert.equal(file.project.name, sample.name);
    assert.deepEqual(file.project.rooms, ['living', 'bedroom']);
    for (const room of sample.rooms) {
      assert.deepEqual(file.project.roomSizes[room], sample.roomSizes[room]);
      assert.deepEqual(file.project.scenes[room], sampleScene(sample.id, room));
      assert.ok(file.project.scenes[room].finishes);
    }
  }
});

test('the_home_sample_exports_living_only_with_the_apartment_scene', () => {
  const file = JSON.parse(exportFor('sample-living').text);
  assert.equal(file.project.name, 'Sample Living project');
  assert.deepEqual(file.project.rooms, ['living']);
  assert.deepEqual(file.project.scenes.living, sampleScene('sample-living', 'living'));
});

test('exporting_a_sample_does_not_store_or_change_anything', () => {
  const before = JSON.stringify(sampleScene('villa', 'living'));
  exportFor('villa');
  assert.equal(JSON.stringify(sampleScene('villa', 'living')), before);
  assert.deepEqual(store.list(), []);
});
