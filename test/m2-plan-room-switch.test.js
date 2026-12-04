// M2 (C3): above the regions a room switch shows only the project's rooms; choosing one goes to #/workspace/<id>/<room>; the current room is marked.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as store from '../docs/app/project-store.js?v=C18';
import { screenHtml } from '../docs/app/views.js?v=C18';
import { parseHash } from '../docs/app/routes.js?v=C18';

const sw = (html) => /<nav class="room-switch"[\s\S]*?<\/nav>/.exec(html)[0];
const links = (nav) => [...nav.matchAll(/<a data-room-switch="([^"]+)" href="([^"]+)"( aria-current="page")?>([^<]+)<\/a>/g)].map((m) => ({ room: m[1], href: m[2], current: Boolean(m[3]), text: m[4] }));

test('a_living_only_project_shows_only_living', () => {
  const p = store.create({ name: 'L', rooms: ['living'] }).project;
  const l = links(sw(screenHtml(parseHash(`#/workspace/${p.id}/living`))));
  assert.deepEqual(l, [{ room: 'living', href: `#/workspace/${p.id}/living`, current: true, text: 'Living' }]);
  store.remove(p.id);
});

test('a_bedroom_only_project_shows_only_bedroom', () => {
  const p = store.create({ name: 'B', rooms: ['bedroom'] }).project;
  assert.deepEqual(links(sw(screenHtml(parseHash(`#/workspace/${p.id}/bedroom`)))).map((x) => x.text), ['Bedroom']);
  store.remove(p.id);
});

test('both_rooms_link_to_their_workspace_and_the_current_one_is_marked', () => {
  const p = store.create({ name: 'Both', rooms: ['living', 'bedroom'] }).project;
  for (const room of ['living', 'bedroom']) {
    const l = links(sw(screenHtml(parseHash(`#/workspace/${p.id}/${room}`))));
    assert.deepEqual(l.map((x) => x.room), ['living', 'bedroom']);
    for (const x of l) {
      assert.equal(x.href, `#/workspace/${p.id}/${x.room}`);
      assert.deepEqual(parseHash(x.href), { name: 'workspace', project: p.id, room: x.room });
      assert.equal(x.current, x.room === room);
    }
  }
  store.remove(p.id);
});

test('the_switch_comes_before_the_regions', () => {
  const html = screenHtml(parseHash('#/workspace/villa/bedroom'));
  assert.ok(html.indexOf('class="room-switch"') < html.indexOf('id="plan-regions"'));
});
