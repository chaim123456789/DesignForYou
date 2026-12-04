// M6 (C10) Part D: buildExport is a pure function. The file is { app, exportVersion: 1, project: { name, rooms, roomSizes, scenes } }.
import test from 'node:test';
import assert from 'node:assert/strict';
import { buildExport, exportFileName, exportFor, EXPORT_VERSION } from '../docs/app/export.js?v=C12';
import * as store from '../docs/app/project-store.js?v=C12';
import { addItem } from '../docs/app/scene.js?v=C12';

const project = () => ({
  name: 'Flat', rooms: ['living', 'bedroom'],
  roomSizes: { living: { w: 5, l: 4, h: 2.6 } },
  scenes: { living: { version: 1, room: 'living', finishes: { floor: 'oak' }, items: [{ id: 'sofa-1', type: 'sofa', x: 2.5, y: 2, rotation: 0, w: 2, d: 0.9, h: 0.8 }] } },
});

test('the_shape_is_exactly_the_agreed_one', () => {
  const out = buildExport(project());
  assert.deepEqual(Object.keys(out), ['app', 'exportVersion', 'project']);
  assert.equal(out.app, 'DesignForYou');
  assert.equal(out.exportVersion, 1);
  assert.equal(EXPORT_VERSION, 1);
  assert.deepEqual(Object.keys(out.project), ['name', 'rooms', 'roomSizes', 'scenes']);
  assert.equal(out.project.name, 'Flat');
  assert.deepEqual(out.project.rooms, ['living', 'bedroom']);
  assert.deepEqual(out.project.roomSizes, { living: { w: 5, l: 4, h: 2.6 } });
  assert.deepEqual(out.project.scenes.living, project().scenes.living, 'items and finishes are in');
});

test('a_room_without_a_scene_gets_an_empty_one_and_a_room_without_a_size_has_none', () => {
  const out = buildExport(project());
  assert.deepEqual(out.project.scenes.bedroom, { version: 1, room: 'bedroom', items: [] });
  assert.equal('bedroom' in out.project.roomSizes, false);
});

test('it_is_pure_the_input_is_not_changed_and_the_output_is_a_copy', () => {
  const p = project();
  const before = JSON.stringify(p);
  const a = buildExport(p);
  const b = buildExport(p);
  assert.deepEqual(a, b);
  assert.equal(JSON.stringify(p), before);
  a.project.scenes.living.items.push({});
  a.project.roomSizes.living.w = 99;
  assert.equal(JSON.stringify(p), before);
});

test('rooms_the_project_does_not_have_are_left_out_and_bad_input_does_not_crash', () => {
  const out = buildExport({ name: 'One', rooms: ['living'], roomSizes: { living: { w: 5, l: 4, h: 2.6 }, bedroom: { w: 4, l: 4, h: 2.6 } }, scenes: { bedroom: { version: 1, room: 'bedroom', items: [] } } });
  assert.deepEqual(Object.keys(out.project.scenes), ['living']);
  assert.deepEqual(Object.keys(out.project.roomSizes), ['living']);
  assert.deepEqual(buildExport(null).project, { name: '', rooms: [], roomSizes: {}, scenes: {} });
});

test('the_output_survives_a_json_round_trip', () => {
  const out = buildExport(project());
  assert.deepEqual(JSON.parse(JSON.stringify(out)), out);
});

test('file_names_are_the_project_name_dot_json_with_unsafe_characters_removed', () => {
  assert.equal(exportFileName('Flat'), 'Flat.json');
  assert.equal(exportFileName('My Flat 2'), 'My Flat 2.json');
  assert.equal(exportFileName('a/b\\c:d*e?f"g<h>i|j'), 'a b c d e f g h i j.json');
  assert.equal(exportFileName('   '), 'project.json');
  assert.equal(exportFileName('..hidden'), 'hidden.json');
});

test('a_stored_project_exports_its_saved_data', () => {
  const p = store.create({ name: 'Mine', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  store.updateScene(p.id, 'living', (s) => addItem(s, 'sofa', 2.5, 2, { w: 5, l: 4, h: 2.6 }));
  const out = exportFor(p.id);
  assert.equal(out.fileName, 'Mine.json');
  const parsed = JSON.parse(out.text);
  assert.equal(parsed.project.scenes.living.items.length, 1);
  assert.deepEqual(parsed.project.roomSizes.living, { w: 5, l: 4, h: 2.6 });
  assert.equal(exportFor('ghost'), null);
  store.remove(p.id);
});
