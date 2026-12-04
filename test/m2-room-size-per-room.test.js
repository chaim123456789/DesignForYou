// M2 (C4): Living and Bedroom keep separate sizes, per project.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from '../docs/app/project-store.js?v=C15';
import * as store from '../docs/app/project-store.js?v=C15';
import { screenHtml } from '../docs/app/views.js?v=C15';
import { parseHash } from '../docs/app/routes.js?v=C15';

const fake = () => { const data = {}; return { getItem: (k) => (k in data ? data[k] : null), setItem: (k, v) => { data[k] = String(v); } }; };

test('living_and_bedroom_are_separate', () => {
  const s = createStore(fake());
  const p = s.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  s.setRoomSize(p.id, 'living', { w: '6', l: '5', h: '2.8' });
  assert.equal(s.getRoomSize(p.id, 'bedroom'), null, 'the bedroom still waits');
  s.setRoomSize(p.id, 'bedroom', { w: '3.5', l: '3', h: '2.5' });
  assert.deepEqual(s.getRoomSize(p.id, 'living'), { w: 6, l: 5, h: 2.8 });
  assert.deepEqual(s.getRoomSize(p.id, 'bedroom'), { w: 3.5, l: 3, h: 2.5 });
  assert.deepEqual(s.get(p.id).roomSizes, { living: { w: 6, l: 5, h: 2.8 }, bedroom: { w: 3.5, l: 3, h: 2.5 } });
});

test('two_projects_do_not_share_sizes', () => {
  const s = createStore(fake());
  const a = s.create({ name: 'A', rooms: ['living'] }).project;
  const b = s.create({ name: 'B', rooms: ['living'] }).project;
  s.setRoomSize(a.id, 'living', { w: '4', l: '4', h: '3' });
  assert.equal(s.getRoomSize(b.id, 'living'), null);
});

test('each_room_page_shows_its_own_state', () => {
  const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  store.setRoomSize(p.id, 'living', { w: '6', l: '5', h: '2.8' });
  const living = screenHtml(parseHash(`#/workspace/${p.id}/living`));
  const bedroom = screenHtml(parseHash(`#/workspace/${p.id}/bedroom`));
  assert.match(living, /Size saved/);
  assert.match(living, /6 × 5 m/);
  assert.match(bedroom, /<p id="size-status" role="status">Waiting for size<\/p>/);
  assert.doesNotMatch(bedroom, /<svg/);
  store.remove(p.id);
});
