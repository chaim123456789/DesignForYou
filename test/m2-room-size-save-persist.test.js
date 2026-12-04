// M2 (C4): a valid save shows "Size saved" and a rectangle; sizes are stored in project.roomSizes and survive a reload.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createStore, STORAGE_KEY } from '../docs/app/project-store.js?v=C18';
import * as store from '../docs/app/project-store.js?v=C18';
import { screenHtml } from '../docs/app/views.js?v=C18';
import { parseHash } from '../docs/app/routes.js?v=C18';

const fake = () => { const data = {}; return { data, getItem: (k) => (k in data ? data[k] : null), setItem: (k, v) => { data[k] = String(v); } }; };

test('a_valid_save_is_kept_in_the_project_roomSizes_field', () => {
  const s = fake();
  const a = createStore(s);
  const p = a.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  assert.deepEqual(a.setRoomSize(p.id, 'living', { w: '5.5', l: '4', h: '2.7' }), { ok: true, size: { w: 5.5, l: 4, h: 2.7 } });
  assert.deepEqual(JSON.parse(s.data[STORAGE_KEY])[0].roomSizes, { living: { w: 5.5, l: 4, h: 2.7 } });
  assert.deepEqual(a.get(p.id).scenes, {}, 'the scenes field is untouched');
});

test('the_size_survives_a_reload', () => {
  const s = fake();
  const p = createStore(s).create({ name: 'Flat', rooms: ['living'] }).project;
  createStore(s).setRoomSize(p.id, 'living', { w: '6', l: '3.25', h: '2.5' });
  const reloaded = createStore(s);
  assert.deepEqual(reloaded.getRoomSize(p.id, 'living'), { w: 6, l: 3.25, h: 2.5 });
  assert.deepEqual(reloaded.get(p.id).roomSizes, { living: { w: 6, l: 3.25, h: 2.5 } });
});

test('saving_again_replaces_the_size', () => {
  const s = createStore(fake());
  const p = s.create({ name: 'Flat', rooms: ['living'] }).project;
  s.setRoomSize(p.id, 'living', { w: '5', l: '5', h: '3' });
  s.setRoomSize(p.id, 'living', { w: '6', l: '4', h: '3' });
  assert.deepEqual(s.getRoomSize(p.id, 'living'), { w: 6, l: 4, h: 3 });
});

test('a_project_saved_before_roomSizes_existed_loads_with_none', () => {
  const old = JSON.stringify([{ id: 'old1', name: 'Old', rooms: ['living'], createdAt: '', scenes: {} }]);
  const s = createStore({ getItem: () => old, setItem() {} });
  assert.deepEqual(s.get('old1').roomSizes, {});
  assert.equal(s.getRoomSize('old1', 'living'), null);
});

test('with_no_storage_the_size_is_kept_in_memory', () => {
  const s = createStore(null);
  const p = s.create({ name: 'Flat', rooms: ['living'] }).project;
  assert.equal(s.setRoomSize(p.id, 'living', { w: '4', l: '4', h: '3' }).ok, true);
  assert.deepEqual(s.getRoomSize(p.id, 'living'), { w: 4, l: 4, h: 3 });
});

test('after_a_save_the_page_says_size_saved_and_draws_the_rectangle', () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const html = screenHtml(parseHash(`#/workspace/${p.id}/living`));
  assert.match(html, /<p id="size-status" role="status">Size saved<\/p>/);
  assert.doesNotMatch(html, /Waiting for size/);
  assert.match(html, /<svg id="plan-svg"/);
  assert.match(html, /id="size-w"[^>]*value="5"/);
  assert.match(html, /id="size-h"[^>]*value="2.6"/);
  store.remove(p.id);
});
