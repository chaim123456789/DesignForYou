// M8 (C12) Part A: Export includes walls (inside each scene).
import test from 'node:test';
import assert from 'node:assert/strict';
import { buildExport, exportFor } from '../docs/app/export.js?v=C17';
import * as store from '../docs/app/project-store.js?v=C17';
import { addWall } from '../docs/app/walls.js?v=C17';

test('buildExport_keeps_the_walls_of_each_scene_and_is_still_pure', () => {
  const project = { name: 'Flat', rooms: ['living', 'bedroom'], roomSizes: { living: { w: 5, l: 4, h: 2.6 } }, scenes: { living: { version: 1, room: 'living', items: [], walls: [{ id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3 }] } } };
  const before = JSON.stringify(project);
  const out = buildExport(project);
  assert.deepEqual(out.project.scenes.living.walls, [{ id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3 }]);
  assert.equal('walls' in out.project.scenes.bedroom, false);
  out.project.scenes.living.walls[0].y2 = 0;
  assert.equal(JSON.stringify(project), before);
  assert.deepEqual(Object.keys(out.project), ['name', 'rooms', 'roomSizes', 'scenes'], 'the export shape is unchanged');
  assert.equal(out.exportVersion, 1);
});

test('a_stored_project_exports_its_walls_through_exportFor', () => {
  const p = store.create({ name: 'Mine', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  store.updateScene(p.id, 'living', (s) => addWall(addWall(s, { x1: 2, y1: 0, x2: 2, y2: 3 }), { x1: 0, y1: 1, x2: 2, y2: 1 }));
  const file = JSON.parse(exportFor(p.id).text);
  assert.deepEqual(file.project.scenes.living.walls.map((w) => w.id), ['wall-1', 'wall-2']);
  assert.equal(file.exportVersion, 1);
  store.remove(p.id);
});

test('samples_export_without_a_walls_field', () => {
  for (const id of ['apartment', 'villa', 'sample-living']) {
    const file = JSON.parse(exportFor(id).text);
    for (const scene of Object.values(file.project.scenes)) assert.equal('walls' in scene, false, id);
  }
});

test('after_a_delete_and_after_an_undo_the_export_follows_the_scene', () => {
  const p = store.create({ name: 'Mine', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  store.updateScene(p.id, 'living', (s) => addWall(s, { x1: 2, y1: 0, x2: 2, y2: 3 }));
  store.undo(p.id, 'living');
  assert.equal('walls' in JSON.parse(exportFor(p.id).text).project.scenes.living, false);
  store.redo(p.id, 'living');
  assert.equal(JSON.parse(exportFor(p.id).text).project.scenes.living.walls.length, 1);
  store.remove(p.id);
});
