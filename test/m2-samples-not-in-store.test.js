// M2: samples are never written to the store, never counted in Your projects or in the Home first-time check.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from '../docs/app/project-store.js?v=C19';
import * as store from '../docs/app/project-store.js?v=C19';
import { screenHtml } from '../docs/app/views.js?v=C19';
import { parseHash } from '../docs/app/routes.js?v=C19';

test('viewing_the_samples_writes_nothing', () => {
  const writes = [];
  const own = createStore({ getItem: () => null, setItem: (k, v) => writes.push([k, v]) });
  screenHtml({ name: 'projects' });
  for (const id of ['apartment', 'villa']) { screenHtml(parseHash(`#/project/${id}`)); screenHtml(parseHash(`#/workspace/${id}/living`)); }
  assert.deepEqual(writes, []);
  assert.deepEqual(own.list(), []);
  assert.deepEqual(store.list(), []);
});

test('the_sizes_of_a_sample_are_read_without_a_write', () => {
  const writes = [];
  const own = createStore({ getItem: () => null, setItem: (k, v) => writes.push([k, v]) });
  assert.deepEqual(own.getRoomSize('apartment', 'living'), { w: 5, l: 4, h: 2.6 });
  assert.deepEqual(writes, []);
  assert.equal(own.get('apartment'), null);
});

test('home_first_time_check_ignores_the_samples', () => {
  const home = screenHtml({ name: 'home' });
  assert.match(home, /Create your first project/);
  assert.doesNotMatch(home, /id="your-projects"|Apartment|Villa/);
});

test('only_the_copy_counts_after_making_one', () => {
  const p = store.copySample('apartment').project;
  assert.deepEqual(store.list().map((x) => x.id), [p.id]);
  const home = screenHtml({ name: 'home' });
  assert.match(home, /Create a project/);
  assert.doesNotMatch(home, /Create your first project/);
  assert.equal((home.match(/<section id="your-projects"[\s\S]*?<\/section>/)[0].match(/<li>/g) || []).length, 1);
  store.remove(p.id);
});

test('sample_ids_keep_their_names_and_stay_reserved', () => {
  assert.deepEqual(parseHash('#/project/apartment'), { name: 'project', project: 'apartment' });
  assert.deepEqual(parseHash('#/workspace/villa/bedroom'), { name: 'workspace', project: 'villa', room: 'bedroom' });
  assert.deepEqual(parseHash('#/workspace/sample-living/living'), { name: 'workspace', project: 'sample-living', room: 'living' });
});
