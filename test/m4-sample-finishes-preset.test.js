// M4 (C8) Part B: the sample scenes carry finish presets. Apartment: oak + warm white. Villa: dark stone + charcoal.
import test from 'node:test';
import assert from 'node:assert/strict';
import { sampleScene, PROJECTS, SAMPLE } from '../docs/app/data.js?v=C19';
import { validateScene } from '../docs/app/scene.js?v=C19';
import * as store from '../docs/app/project-store.js?v=C19';
import { loadApp } from './helpers/stub-dom.js';

test('apartment_has_oak_and_warm_white_in_both_rooms', () => {
  for (const room of ['living', 'bedroom']) assert.deepEqual(sampleScene('apartment', room).finishes, { floor: 'oak', wall: 'warm-white' }, room);
});

test('villa_has_dark_stone_and_charcoal_in_both_rooms', () => {
  for (const room of ['living', 'bedroom']) assert.deepEqual(sampleScene('villa', room).finishes, { floor: 'dark-stone', wall: 'charcoal' }, room);
});

test('the_home_sample_uses_the_apartment_preset_and_every_sample_scene_still_validates_at_version_1', () => {
  assert.deepEqual(sampleScene(SAMPLE.id, 'living').finishes, { floor: 'oak', wall: 'warm-white' });
  for (const p of PROJECTS) for (const room of p.rooms) {
    const scene = sampleScene(p.id, room);
    assert.equal(scene.version, 1);
    assert.deepEqual(validateScene(scene, store.getRoomSize(p.id, room)), { ok: true, errors: [] });
  }
});

test('a_sample_hands_out_copies_so_the_preset_cannot_be_changed_from_outside', () => {
  sampleScene('villa', 'living').finishes.floor = 'oak';
  assert.equal(sampleScene('villa', 'living').finishes.floor, 'dark-stone');
});

test('the_materials_step_of_a_sample_shows_its_preset_in_applied_finishes', async () => {
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  app.click('[data-action="select-step"][data-id="materials"]');
  assert.match(app.$('[data-applied="floor"]').textContent, /Floor: Dark stone/);
  assert.match(app.$('[data-applied="wall"]').textContent, /Walls: Charcoal/);
});
