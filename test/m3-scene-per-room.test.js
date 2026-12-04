// M3 (C5): each room has its own scene (project.scenes[room]) and its own stickers.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import { createStore, STORAGE_KEY } from '../docs/app/project-store.js?v=C19';
import * as store from '../docs/app/project-store.js?v=C19';
import { addItem } from '../docs/app/scene.js?v=C19';

test('a_change_in_the_living_room_does_not_touch_the_bedroom', () => {
  const data = {};
  const st = createStore({ getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = v; } });
  const p = st.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  st.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  st.setRoomSize(p.id, 'bedroom', { w: '4', l: '3.5', h: '2.6' });
  st.updateScene(p.id, 'living', (s) => addItem(s, 'sofa', 2.5, 2, { w: 5, l: 4, h: 2.6 }));
  st.updateScene(p.id, 'bedroom', (s) => addItem(s, 'double-bed', 2, 1.75, { w: 4, l: 3.5, h: 2.6 }));
  st.updateScene(p.id, 'bedroom', (s) => addItem(s, 'desk', 1, 3, { w: 4, l: 3.5, h: 2.6 }));
  assert.deepEqual(st.getScene(p.id, 'living').items.map((i) => i.type), ['sofa']);
  assert.deepEqual(st.getScene(p.id, 'bedroom').items.map((i) => i.type), ['double-bed', 'desk']);
  const saved = JSON.parse(data[STORAGE_KEY])[0];
  assert.deepEqual(Object.keys(saved.scenes).sort(), ['bedroom', 'living']);
  assert.equal(saved.scenes.living.room, 'living');
  assert.equal(saved.scenes.bedroom.room, 'bedroom');
  assert.deepEqual(saved.roomSizes.bedroom, { w: 4, l: 3.5, h: 2.6 }, 'sizes stay in roomSizes');
  const reloaded = createStore({ getItem: (k) => data[k] ?? null, setItem() {} });
  assert.equal(reloaded.getScene(p.id, 'living').items.length, 1);
  assert.equal(reloaded.getScene(p.id, 'bedroom').items.length, 2);
});

test('a_living_scene_cannot_be_saved_as_the_bedroom_scene', () => {
  const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  store.setRoomSize(p.id, 'bedroom', { w: '4', l: '3.5', h: '2.6' });
  const wrong = store.updateScene(p.id, 'bedroom', () => ({ version: 1, room: 'living', items: [] }));
  assert.equal(wrong.ok, false);
  store.remove(p.id);
});

test('the_pages_show_each_rooms_own_items_and_switching_keeps_them', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  store.setRoomSize(p.id, 'bedroom', { w: '4', l: '3.5', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  app.go(`#/workspace/${p.id}/bedroom`);
  assert.equal(app.$$('.plan-item').length, 0);
  assert.equal(app.$('[data-sticker="sofa"]'), null);
  app.click('[data-sticker="double-bed"]');
  assert.deepEqual(app.$$('.plan-item').map((g) => g.attrs['data-type']), ['double-bed']);
  app.go(`#/workspace/${p.id}/living`);
  assert.deepEqual(app.$$('.plan-item').map((g) => g.attrs['data-type']), ['sofa']);
  store.remove(p.id);
});
