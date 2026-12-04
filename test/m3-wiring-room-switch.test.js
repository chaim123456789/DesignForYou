// M3 Part 0: the room switch in the real app.js changes the route and the current room. The links are plain hash links, so the test follows them as a browser would.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C18';

test('choosing_the_other_room_changes_the_route_and_the_current_room', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  const current = () => app.$$('#room-switch a').filter((a) => a.attrs['aria-current'] === 'page').map((a) => a.attrs['data-room-switch']);
  assert.deepEqual(current(), ['living']);
  const link = app.$('#room-switch a[data-room-switch="bedroom"]');
  assert.equal(link.attrs.href, `#/workspace/${p.id}/bedroom`);
  app.go(link.attrs.href); // what the browser does when the link is followed
  assert.equal(app.location.hash, `#/workspace/${p.id}/bedroom`);
  assert.deepEqual(current(), ['bedroom']);
  assert.equal(app.$('#screen-heading').textContent, 'Flat: Bedroom');
  assert.equal(app.crumbs.querySelectorAll('li').pop().textContent, 'Bedroom');
  store.remove(p.id);
});

test('a_one_room_project_has_one_link_and_the_other_room_is_not_a_page', async () => {
  const p = store.create({ name: 'Solo', rooms: ['bedroom'] }).project;
  const app = await loadApp({ hash: `#/workspace/${p.id}/bedroom` });
  assert.equal(app.$$('#room-switch a').length, 1);
  app.go(`#/workspace/${p.id}/living`);
  assert.equal(app.$('#screen-heading').textContent, 'Page not found');
  store.remove(p.id);
});

test('each_room_keeps_its_own_size_across_the_switch', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  store.setRoomSize(p.id, 'living', { w: '6', l: '5', h: '2.8' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(app.$('#size-status').textContent, 'Size saved');
  app.go(`#/workspace/${p.id}/bedroom`);
  assert.equal(app.$('#size-status').textContent, 'Waiting for size');
  store.remove(p.id);
});
