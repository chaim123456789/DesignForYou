// C2: with zero stored projects, Home shows "Create your first project", no "Your projects" list, and the static sample link.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as store from '../docs/app/project-store.js?v=C10';
import { screenHtml } from '../docs/app/views.js?v=C10';

test('first_time_home_is_driven_by_an_empty_store', () => {
  assert.deepEqual(store.list(), []);
  const html = screenHtml({ name: 'home' });
  assert.match(html, /<a class="app-card" id="card-create" href="#\/projects\?new"><strong>Create your first project<\/strong>/);
  assert.doesNotMatch(html, /Create a project/);
  assert.doesNotMatch(html, /Your projects/);
  assert.match(html, /<a class="app-button" id="open-sample" href="#\/workspace\/sample-living\/living">Open sample Living project<\/a>/);
  assert.match(html, /Start your profile/);
});
