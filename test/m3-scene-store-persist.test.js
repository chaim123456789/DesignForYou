// M3 (C5): all scene changes go through the store's updateScene; scenes persist in storage and survive a reload; each change is checked first.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createStore, STORAGE_KEY } from '../docs/app/project-store.js?v=C14';
import { addItem } from '../docs/app/scene.js?v=C14';

const fake = () => { const data = {}; return { data, getItem: (k) => (k in data ? data[k] : null), setItem: (k, v) => { data[k] = String(v); } }; };
const SIZE = { w: '5', l: '4', h: '2.6' };
function setup(opts) {
  const s = fake();
  const st = createStore(s, opts);
  const p = st.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  st.setRoomSize(p.id, 'living', SIZE);
  return { s, st, p };
}
const add = (type, x = 2.5, y = 2) => (scene) => addItem(scene, type, x, y, { w: 5, l: 4, h: 2.6 });

test('updateScene_saves_and_the_scene_survives_a_reload', () => {
  const { s, st, p } = setup();
  const made = st.updateScene(p.id, 'living', add('sofa'));
  assert.equal(made.ok, true);
  assert.equal(made.changed, true);
  assert.deepEqual(JSON.parse(s.data[STORAGE_KEY])[0].scenes.living.items.map((i) => i.type), ['sofa']);
  const again = createStore(s);
  const scene = again.getScene(p.id, 'living');
  assert.equal(scene.version, 1);
  assert.equal(scene.room, 'living');
  assert.deepEqual(scene.items[0], { id: 'sofa-1', type: 'sofa', x: 2.5, y: 2, rotation: 0, w: 2, d: 0.9, h: 0.8 });
  assert.deepEqual(Object.keys(scene).sort(), ['items', 'room', 'version'], 'no room size in the scene');
  assert.deepEqual(again.get(p.id).roomSizes.living, { w: 5, l: 4, h: 2.6 });
});

test('a_room_with_no_scene_gives_an_empty_one_and_an_unknown_room_gives_null', () => {
  const { st, p } = setup();
  assert.deepEqual(st.getScene(p.id, 'living'), { version: 1, room: 'living', items: [] });
  assert.equal(st.getScene(p.id, 'kitchen'), null);
  assert.equal(st.getScene('nope', 'living'), null);
  const solo = st.create({ name: 'Solo', rooms: ['living'] }).project;
  assert.equal(st.getScene(solo.id, 'bedroom'), null, 'a room the project does not have');
});

test('a_change_that_fails_validateScene_is_not_saved', () => {
  const { s, st, p } = setup();
  const before = s.data[STORAGE_KEY];
  const bad = st.updateScene(p.id, 'living', (scene) => ({ ...scene, items: [{ id: 'x', type: 'sofa', x: 0, y: 0, rotation: 0, w: 2, d: 0.9, h: 0.8 }] }));
  assert.equal(bad.ok, false);
  assert.match(bad.errors.project, /does not fit/);
  assert.equal(s.data[STORAGE_KEY], before, 'nothing written');
  const wrongRoom = st.updateScene(p.id, 'living', (scene) => ({ ...scene, room: 'bedroom' }));
  assert.equal(wrongRoom.ok, false);
});

test('no_change_writes_nothing', () => {
  const { s, st, p } = setup();
  const before = s.data[STORAGE_KEY];
  const r = st.updateScene(p.id, 'living', () => null);
  assert.deepEqual([r.ok, r.changed], [true, false]);
  assert.equal(s.data[STORAGE_KEY], before);
});

test('a_room_with_no_size_a_sample_and_an_unknown_project_refuse_changes', () => {
  const { st, p } = setup();
  assert.match(st.updateScene(p.id, 'bedroom', add('desk')).errors.project, /Set the room size first/);
  assert.match(st.updateScene('apartment', 'living', add('sofa')).errors.project, /Sample sizes are fixed/);
  assert.match(st.updateScene('nope', 'living', add('sofa')).errors.project, /not found/);
  assert.equal(st.updateScene(p.id, 'kitchen', add('sofa')).ok, false);
});

test('the_fn_gets_a_copy_so_it_cannot_change_the_saved_scene_by_accident', () => {
  const { st, p } = setup();
  st.updateScene(p.id, 'living', add('sofa'));
  st.updateScene(p.id, 'living', (scene) => { scene.items[0].x = 99; return null; });
  assert.equal(st.getScene(p.id, 'living').items[0].x, 2.5);
});

test('one_hook_sees_every_saved_change_for_a_later_undo', () => {
  const seen = [];
  const { st, p } = setup({ onSceneChange: (e) => seen.push(e) });
  st.updateScene(p.id, 'living', add('sofa'));
  st.updateScene(p.id, 'living', () => null);
  st.updateScene(p.id, 'living', add('rug', 2.5, 2));
  assert.equal(seen.length, 2);
  assert.deepEqual(seen.map((e) => [e.before.items.length, e.after.items.length]), [[0, 1], [1, 2]]);
  assert.equal(seen[0].projectId, p.id);
  assert.equal(seen[0].room, 'living');
});

test('a_hook_that_throws_does_not_stop_saving', () => {
  const { st, p } = setup({ onSceneChange: () => { throw new Error('boom'); } });
  assert.equal(st.updateScene(p.id, 'living', add('sofa')).ok, true);
  assert.equal(st.getScene(p.id, 'living').items.length, 1);
});

test('a_saved_scene_that_does_not_pass_is_dropped_on_load', () => {
  const good = { version: 1, room: 'living', items: [{ id: 'sofa-1', type: 'sofa', x: 2.5, y: 2, rotation: 0, w: 2, d: 0.9, h: 0.8 }] };
  const tampered = { ...good, items: [{ ...good.items[0], x: 40 }] };
  const make = (scenes) => JSON.stringify([{ id: 'x1', name: 'T', rooms: ['living'], createdAt: '', roomSizes: { living: { w: 5, l: 4, h: 2.6 } }, scenes }]);
  assert.equal(createStore({ getItem: () => make({ living: good }), setItem() {} }).getScene('x1', 'living').items.length, 1);
  assert.equal(createStore({ getItem: () => make({ living: tampered }), setItem() {} }).getScene('x1', 'living').items.length, 0);
  assert.equal(createStore({ getItem: () => make({ living: good, bedroom: good }), setItem() {} }).get('x1').scenes.bedroom, undefined, 'a room the project does not have');
  assert.equal(createStore({ getItem: () => make('junk'), setItem() {} }).getScene('x1', 'living').items.length, 0);
});

test('the_store_still_has_one_write_call_and_the_app_changes_scenes_only_through_updateScene', () => {
  const store = readFileSync(new URL('../docs/app/project-store.js', import.meta.url), 'utf8').replace(/\/\/.*$/gm, '');
  assert.equal((store.match(/\.setItem\(/g) || []).length, 1);
  for (const f of ['app.js', 'views.js', 'workspace-state.js']) assert.doesNotMatch(readFileSync(new URL(`../docs/app/${f}`, import.meta.url), 'utf8').replace(/\/\/.*$/gm, ''), /\.scenes\b|scenes\[/, `${f} does not write scenes`);
});
