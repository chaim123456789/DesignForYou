// M3 Part 0: submitting the create form in the real app.js puts the project in the store and changes the route. Errors show inline and nothing is stored.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C10';

const STORE_KEY = 'dfy.projects.v1';

test('a_valid_form_stores_the_project_and_opens_its_folder', async () => {
  const app = await loadApp({ hash: '#/projects?new' });
  assert.ok(app.$('#create-form'));
  app.type('#project-name', '  My flat ');
  app.$$('#create-form input[name="rooms"]').forEach((box) => { box.checked = box.value === 'living' || box.value === 'bedroom'; });
  const event = app.submit('#create-form');
  assert.equal(event.defaultPrevented, true);
  const saved = store.list();
  assert.equal(saved.length, 1);
  assert.equal(saved[0].name, 'My flat');
  assert.deepEqual(saved[0].rooms, ['living', 'bedroom']);
  assert.equal(app.location.hash, `#/project/${saved[0].id}`);
  assert.equal(app.$('#screen-heading').textContent, 'My flat');
  assert.deepEqual(app.$$('#room-list a').map((a) => a.attrs['data-room']), ['living', 'bedroom']);
  assert.equal(JSON.parse(app.storage.getItem(STORE_KEY))[0].name, 'My flat', 'written to this browser storage');
  store.remove(saved[0].id);
});

test('an_empty_name_shows_an_inline_error_and_stores_nothing', async () => {
  const app = await loadApp({ hash: '#/projects?new' });
  app.type('#project-name', '   ');
  app.submit('#create-form');
  assert.equal(app.$('#name-error').textContent, 'Enter a project name.');
  assert.equal(app.$('#rooms-error').textContent, 'Choose at least one room.');
  assert.deepEqual(store.list(), []);
  assert.equal(app.location.hash, '#/projects?new');
  assert.equal(app.doc.activeElement.id, 'project-name', 'focus goes to the first error');
});

test('the_typed_name_and_ticked_room_are_kept_after_an_error', async () => {
  const app = await loadApp({ hash: '#/projects?new' });
  app.type('#project-name', 'x'.repeat(61));
  app.$$('#create-form input[name="rooms"]').forEach((box) => { box.checked = box.value === 'bedroom'; });
  app.submit('#create-form');
  assert.match(app.$('#name-error').textContent, /60/);
  assert.equal(app.$('#project-name').value, 'x'.repeat(61));
  assert.equal(app.$$('#create-form input[name="rooms"]').filter((b) => b.attrs.checked !== undefined).map((b) => b.value).join(), 'bedroom');
  assert.deepEqual(store.list(), []);
});

test('the_home_card_follows_the_store_after_creating', async () => {
  const app = await loadApp({ hash: '#/projects?new' });
  app.type('#project-name', 'Two');
  app.$$('#create-form input[name="rooms"]').forEach((box) => { box.checked = box.value === 'living'; });
  app.submit('#create-form');
  app.go('#/home');
  assert.equal(app.$('#card-create').textContent, 'Create a project');
  assert.equal(app.$$('#your-projects li').length, 1);
  store.remove(store.list()[0].id);
});
