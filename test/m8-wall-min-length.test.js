// M8 (C12): a wall shorter than 0.5 m, or one that leaves the room, is not created and shows an inline message.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C15';
import { buildWall, MESSAGES } from '../docs/app/walls.js?v=C15';

const size = { w: 5, l: 4, h: 2.6 };
const mk = () => { const p = store.create({ name: 'Flat', rooms: ['living'] }).project; store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' }); return p; };
const at = (x, y) => ({ clientX: 10 + x * 40, clientY: 10 + y * 40 });
const open = async (p) => { const app = await loadApp({ hash: `#/workspace/${p.id}/living` }); app.click('[data-action="select-step"][data-id="build"]'); app.click('#build-wall'); return app; };
const tap = (app, x, y) => app.fire(app.$('#build-2d #plan-rect'), 'click', at(x, y));

test('the_pure_check', () => {
  assert.deepEqual(buildWall({ x: 1, y: 1 }, { x: 1.4, y: 1 }, size), { ok: false, error: MESSAGES.short });
  assert.equal(buildWall({ x: 1, y: 1 }, { x: 1.5, y: 1 }, size).ok, true);
  assert.deepEqual(buildWall({ x: 1, y: 1 }, { x: 1, y: 1 }, size), { ok: false, error: MESSAGES.short });
  assert.deepEqual(buildWall({ x: 4, y: 1 }, { x: 6, y: 1 }, size), { ok: false, error: MESSAGES.outside });
});

test('a_too_short_wall_shows_the_message_and_is_not_saved', async () => {
  const p = mk();
  const app = await open(p);
  tap(app, 2, 1); tap(app, 2.3, 1);
  assert.equal(app.$('#wall-message').textContent, 'A wall must be at least 0.5 m long.');
  assert.equal('walls' in store.getScene(p.id, 'living'), false);
  assert.equal(app.$('#no-walls').textContent, 'No walls yet.');
  assert.equal(app.$('#wall-start'), null, 'the start point is cleared');
  assert.equal(app.$('#build-wall').attrs['aria-pressed'], 'true', 'the mode stays on so you can try again');
  store.remove(p.id);
});

test('an_end_point_outside_the_room_shows_the_message_and_nothing_is_saved', async () => {
  const p = mk();
  const app = await open(p);
  tap(app, 4, 2); tap(app, 6, 2);
  assert.equal(app.$('#wall-message').textContent, 'A wall must be inside the room.');
  assert.equal('walls' in store.getScene(p.id, 'living'), false);
  store.remove(p.id);
});

test('a_start_point_outside_the_room_is_refused_at_once', async () => {
  const p = mk();
  const app = await open(p);
  tap(app, 6, 2);
  assert.equal(app.$('#wall-message').textContent, 'A wall must be inside the room.');
  assert.equal(app.$('#wall-start'), null);
  tap(app, 2, 1); tap(app, 4, 1);
  assert.equal(store.getScene(p.id, 'living').walls.length, 1);
  store.remove(p.id);
});

test('exactly_half_a_metre_is_allowed', async () => {
  const p = mk();
  const app = await open(p);
  tap(app, 1, 1); tap(app, 1.5, 1);
  assert.equal(store.getScene(p.id, 'living').walls.length, 1);
  assert.equal(app.$('#wall-message').textContent, 'Wall built.');
  store.remove(p.id);
});
