// C2: #/project/<id> shows that project's rooms only; a room links to #/workspace/<id>/<room>.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as store from '../docs/app/project-store.js?v=C17';
import { parseHash } from '../docs/app/routes.js?v=C17';
import { screenHtml, breadcrumbHtml } from '../docs/app/views.js?v=C17';

const rooms = (html) => [...html.matchAll(/data-room="(\w+)" href="([^"]*)"><strong>([^<]*)<\/strong>/g)].map((m) => [m[1], m[2], m[3]]);

test('a_living_only_project_shows_living_only', () => {
  const p = store.create({ name: 'Just living', rooms: ['living'] }).project;
  const html = screenHtml(parseHash(`#/project/${p.id}`));
  assert.match(html, /<h1[^>]*>Just living<\/h1>/);
  assert.deepEqual(rooms(html), [['living', `#/workspace/${p.id}/living`, 'Living']]);
  assert.doesNotMatch(html, /Bedroom/);
  assert.deepEqual(parseHash(`#/workspace/${p.id}/living`), { name: 'workspace', project: p.id, room: 'living' });
  assert.equal(parseHash(`#/workspace/${p.id}/bedroom`).name, 'notfound', 'a room the project does not have is not a page');
  store.remove(p.id);
});

test('a_bedroom_only_and_a_two_room_project', () => {
  const b = store.create({ name: 'Sleep', rooms: ['bedroom'] }).project;
  assert.deepEqual(rooms(screenHtml(parseHash(`#/project/${b.id}`))).map((r) => r[0]), ['bedroom']);
  const both = store.create({ name: 'Both', rooms: ['bedroom', 'living'] }).project;
  assert.deepEqual(rooms(screenHtml(parseHash(`#/project/${both.id}`))).map((r) => r[2]), ['Living', 'Bedroom']);
  const ws = screenHtml(parseHash(`#/workspace/${both.id}/bedroom`));
  assert.match(ws, /<h1[^>]*>Both: Bedroom<\/h1>/);
  assert.match(ws, /Plan/); assert.match(ws, /Build/); assert.match(ws, /Materials/);
  assert.match(breadcrumbHtml(parseHash(`#/workspace/${both.id}/bedroom`)), /Both/);
  store.remove(b.id); store.remove(both.id);
});

test('the_sample_folder_shows_living_only', () => {
  assert.deepEqual(rooms(screenHtml(parseHash('#/project/sample-living'))).map((r) => r[0]), ['living']);
});
