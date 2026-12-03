// C1: "Open sample Living project" exists on Home and on the landing page, and opens the sample Living room in the shell.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readDoc } from '../test-helpers/fake-page.js';
import { parseHash } from '../docs/app/routes.js?v=B4';
import { screenHtml } from '../docs/app/views.js?v=B4';
import { PROJECTS, ROOMS } from '../docs/app/data.js?v=B4';

test('home_has_the_sample_living_entry_and_it_routes_to_a_project', () => {
  for (const ctx of [undefined, { savedProjects: [{ id: 'villa', name: 'Villa' }] }]) {
    const m = /<a class="app-button" id="open-sample" href="([^"]*)">Open sample Living project<\/a>/.exec(screenHtml({ name: 'home' }, ctx));
    assert.ok(m, 'the sample link is on Home in both states');
    const route = parseHash(m[1]);
    assert.equal(route.name, 'workspace');
    assert.equal(route.room, 'living');
    assert.ok(PROJECTS.some((p) => p.id === route.project));
    assert.match(screenHtml(route), /<h1[^>]*>[^<]*: Living<\/h1>/);
  }
});

test('landing_page_sample_link_is_renamed_and_opens_the_same_room', () => {
  const landing = readDoc('index.html');
  assert.doesNotMatch(landing, /Try the sample/);
  const m = /<a class="app-button" id="try-sample" href="([^"]*)">Open sample Living project<\/a>/.exec(landing);
  assert.ok(m);
  assert.deepEqual(parseHash(`#${m[1].split('#')[1]}`), { name: 'workspace', project: 'apartment', room: 'living' });
  assert.equal(ROOMS.find((r) => r.id === 'living').name, 'Living');
});
