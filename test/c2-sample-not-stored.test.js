// C2: "Open sample Living project" is a static sample under the reserved id sample-living. It is never written to the store and cannot be deleted.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createStore, create, list, get, remove, RESERVED_IDS } from '../docs/app/project-store.js?v=C19';
import { SAMPLE } from '../docs/app/data.js?v=C19';
import { parseHash } from '../docs/app/routes.js?v=C19';
import { screenHtml } from '../docs/app/views.js?v=C19';

test('the_sample_has_the_reserved_id_and_opens', () => {
  assert.equal(SAMPLE.id, 'sample-living');
  assert.ok(RESERVED_IDS.includes('sample-living'));
  assert.deepEqual(parseHash('#/workspace/sample-living/living'), { name: 'workspace', project: 'sample-living', room: 'living' });
  assert.equal(parseHash('#/workspace/sample-living/bedroom').name, 'notfound');
  assert.match(screenHtml(parseHash('#/workspace/sample-living/living')), /Sample Living project: Living/);
});

test('looking_at_the_sample_writes_nothing', () => {
  const writes = [];
  const store = createStore({ getItem: () => null, setItem: (k, v) => writes.push([k, v]) });
  screenHtml({ name: 'home' }); screenHtml({ name: 'projects' }); screenHtml(parseHash('#/project/sample-living'));
  assert.deepEqual(writes, []);
  assert.deepEqual(store.list(), []);
  assert.equal(get('sample-living'), null, 'not in the store');
  assert.deepEqual(list(), []);
});

test('the_sample_is_not_listed_and_has_no_delete', () => {
  const p = create({ name: 'Mine', rooms: ['living'] }).project;
  const projects = screenHtml({ name: 'projects' });
  assert.doesNotMatch(/<section id="your-projects"[\s\S]*?<\/section>/.exec(projects)[0], /sample-living|Sample/, 'M2: the samples have their own section');
  assert.doesNotMatch(projects, /sample-living/);
  assert.equal((projects.match(/data-act="delete"/g) || []).length, 1, 'Delete only for the stored project');
  assert.doesNotMatch(screenHtml({ name: 'home' }, {}).match(/<section id="your-projects"[\s\S]*?<\/section>/)[0], /sample/i);
  assert.equal(remove('sample-living'), false);
  assert.ok(screenHtml({ name: 'projects' }, { confirmDelete: 'sample-living' }).indexOf('Delete? ') === -1, 'no question is asked for the sample');
  remove(p.id);
});

test('a_stored_project_can_never_take_the_sample_id', () => {
  const ids = ['sample-living', 'fresh'];
  const store = createStore({ getItem: () => null, setItem() {} }, { newId: () => ids.shift() });
  assert.equal(store.create({ name: 'A', rooms: ['living'] }).project.id, 'fresh');
  const tampered = JSON.stringify([{ id: 'sample-living', name: 'Sneaky', rooms: ['living'], createdAt: '', scenes: {} }]);
  assert.deepEqual(createStore({ getItem: () => tampered, setItem() {} }).list(), []);
});
