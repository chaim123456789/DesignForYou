// M8 (C12) Part A: Make my own copy carries walls. Sample scenes have none.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as store from '../docs/app/project-store.js?v=C20';
import { sampleScene, cloneScene, PROJECTS, SAMPLE } from '../docs/app/data.js?v=C20';
import { validateScene } from '../docs/app/scene.js?v=C20';
import { addWall } from '../docs/app/walls.js?v=C20';
import { saveTemplate } from '../docs/app/template-store.js?v=C20';

test('no_sample_scene_has_walls_and_all_still_validate', () => {
  for (const p of PROJECTS) for (const room of p.rooms) {
    const scene = sampleScene(p.id, room);
    assert.equal('walls' in scene, false, `${p.id} ${room}`);
    assert.deepEqual(validateScene(scene, store.getRoomSize(p.id, room)), { ok: true, errors: [] });
  }
  assert.equal('walls' in sampleScene(SAMPLE.id, 'living'), false);
});

test('a_copy_of_a_sample_has_no_walls_and_can_get_some', () => {
  const p = store.copySample('apartment').project;
  assert.equal('walls' in store.getScene(p.id, 'living'), false);
  assert.equal(store.updateScene(p.id, 'living', (s) => addWall(s, { x1: 2, y1: 0, x2: 2, y2: 3 })).ok, true);
  assert.equal('walls' in sampleScene('apartment', 'living'), false, 'the sample did not change');
  store.remove(p.id);
});

test('the_copy_code_keeps_walls_items_and_finishes_and_shares_nothing_with_the_original', () => {
  const scene = { version: 1, room: 'living', finishes: { floor: 'oak' }, items: [{ id: 'a', type: 'sofa', x: 1, y: 1, rotation: 0, w: 1, d: 1, h: 1 }], walls: [{ id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3 }] };
  const copy = cloneScene(scene);
  assert.deepEqual(copy, scene);
  copy.walls[0].y2 = 1; copy.items[0].x = 9; copy.finishes.floor = 'walnut';
  assert.equal(scene.walls[0].y2, 3);
  assert.equal(scene.items[0].x, 1);
  assert.equal(scene.finishes.floor, 'oak');
  assert.equal('walls' in cloneScene({ version: 1, room: 'living', items: [] }), false);
});

test('a_template_keeps_the_walls_and_a_project_made_from_it_has_them', () => {
  store.resetAll();
  const base = store.create({ name: 'Source', rooms: ['living'] }).project;
  store.setRoomSize(base.id, 'living', { w: '5', l: '4', h: '2.6' });
  store.updateScene(base.id, 'living', (s) => addWall(s, { x1: 2, y1: 0, x2: 2, y2: 3 }));
  const t = saveTemplate({ name: 'With wall', room: 'living', size: store.getRoomSize(base.id, 'living'), scene: store.getScene(base.id, 'living') });
  assert.equal(t.ok, true);
  const made = store.create({ name: 'From template', rooms: [], template: t.template.id });
  assert.deepEqual(store.getScene(made.project.id, 'living').walls, [{ id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3 }]);
  store.resetAll();
});

test('a_saved_project_with_a_bad_wall_loses_that_scene_on_load_not_the_page', () => {
  const d = {};
  const storage = { getItem: (k) => d[k] ?? null, setItem: (k, v) => { d[k] = v; } };
  const st = store.createStore(storage);
  const p = st.create({ name: 'A', rooms: ['living'] }).project;
  st.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  st.updateScene(p.id, 'living', (s) => addWall(s, { x1: 2, y1: 0, x2: 2, y2: 3 }));
  const key = Object.keys(d)[0];
  const raw = JSON.parse(d[key]);
  raw[0].scenes.living.walls[0].y2 = 9;
  d[key] = JSON.stringify(raw);
  assert.equal('walls' in store.createStore(storage).getScene(p.id, 'living'), false);
});
