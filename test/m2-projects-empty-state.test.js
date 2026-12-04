// M2: with no stored projects, Your projects says "No projects yet" and has a Create button.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as store from '../docs/app/project-store.js?v=C14';
import { screenHtml } from '../docs/app/views.js?v=C14';

test('empty_store_shows_no_projects_yet_and_a_create_button_in_your_projects', () => {
  assert.deepEqual(store.list(), []);
  const html = screenHtml({ name: 'projects' });
  const mine = /<section id="your-projects"[\s\S]*?<\/section>/.exec(html)[0];
  assert.match(mine, /No projects yet/);
  assert.match(mine, /<a class="app-button" id="create-project" href="#\/projects\?new">Create<\/a>/);
  assert.doesNotMatch(mine, /data-project=/);
});

test('the_samples_do_not_stop_the_empty_state', () => {
  const html = screenHtml({ name: 'projects' });
  assert.match(html, /Apartment/);
  assert.match(html, /No projects yet/);
});

test('after_creating_one_the_empty_text_goes_and_create_stays', () => {
  const p = store.create({ name: 'One', rooms: ['living'] }).project;
  const mine = /<section id="your-projects"[\s\S]*?<\/section>/.exec(screenHtml({ name: 'projects' }))[0];
  assert.doesNotMatch(mine, /No projects yet/);
  assert.match(mine, /id="create-project"/);
  store.remove(p.id);
});
