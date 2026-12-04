// M3 Part 0: "Make my own copy" in the real app.js creates the stored copy and routes to it. Delete asks in place.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C11';

test('make_my_own_copy_creates_the_copy_and_opens_it', async () => {
  const app = await loadApp({ hash: '#/projects' });
  assert.deepEqual(store.list(), []);
  app.click('[data-act="copy-sample"][data-id="villa"]');
  const saved = store.list();
  assert.equal(saved.length, 1);
  assert.equal(saved[0].name, 'Copy of Villa');
  assert.equal(app.location.hash, `#/project/${saved[0].id}`);
  assert.equal(app.$('#screen-heading').textContent, 'Copy of Villa');
  assert.deepEqual(store.getRoomSize(saved[0].id, 'living'), { w: 7.5, l: 5.5, h: 3 });
  assert.equal(app.storage.getItem('dfy.projects.v1').includes('Copy of Villa'), true);
  store.remove(saved[0].id);
});

test('the_copy_then_shows_in_your_projects_and_the_sample_stays', async () => {
  const app = await loadApp({ hash: '#/projects' });
  app.click('[data-act="copy-sample"][data-id="apartment"]');
  const id = store.list()[0].id;
  app.go('#/projects');
  assert.equal(app.$$('#project-list li').length, 1);
  assert.equal(app.$('#project-list [data-project]').attrs['data-project'], id);
  assert.equal(app.$$('#sample-list li').length, 2);
  assert.equal(app.$$('#sample-list [data-act="delete"]').length, 0);
  store.remove(id);
});

test('the_copy_is_not_a_sample_in_the_workspace', async () => {
  const app = await loadApp({ hash: '#/projects' });
  app.click('[data-act="copy-sample"][data-id="apartment"]');
  const id = store.list()[0].id;
  app.go(`#/workspace/${id}/living`);
  assert.equal(app.$('#sample-note'), null);
  assert.equal(app.$('#size-w').disabled, false);
  store.remove(id);
});

test('delete_asks_in_place_and_yes_removes_only_the_stored_project', async () => {
  const app = await loadApp({ hash: '#/projects' });
  app.click('[data-act="copy-sample"][data-id="villa"]');
  const id = store.list()[0].id;
  app.go('#/projects');
  app.click('[data-act="delete"]');
  assert.ok(app.$('.delete-confirm'));
  assert.equal(store.list().length, 1);
  app.click('[data-act="delete-no"]');
  assert.equal(app.$('.delete-confirm'), null);
  app.click('[data-act="delete"]');
  app.click('[data-act="delete-yes"]');
  assert.deepEqual(store.list(), []);
  assert.equal(app.$('#no-projects').textContent, 'No projects yet.');
  assert.equal(app.$$('#sample-list li').length, 2);
  assert.equal(id.length > 0, true);
});
