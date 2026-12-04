// C2: remove deletes one stored project, and only a stored project.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from '../docs/app/project-store.js?v=C11';

const fake = () => { const data = new Map(); return { getItem: (k) => (data.has(k) ? data.get(k) : null), setItem: (k, v) => { data.set(k, String(v)); } }; };

test('remove_deletes_that_project_only_and_it_stays_gone', () => {
  const storage = fake();
  const store = createStore(storage);
  const a = store.create({ name: 'A', rooms: ['living'] }).project;
  const b = store.create({ name: 'B', rooms: ['bedroom'] }).project;
  assert.equal(store.remove(a.id), true);
  assert.equal(store.get(a.id), null);
  assert.deepEqual(store.list().map((p) => p.id), [b.id]);
  assert.deepEqual(createStore(storage).list().map((p) => p.id), [b.id], 'gone after a reload');
  assert.equal(store.remove(a.id), false, 'a second remove finds nothing');
});

test('remove_ignores_unknown_ids_the_sample_and_odd_values', () => {
  const store = createStore(fake());
  const a = store.create({ name: 'A', rooms: ['living'] }).project;
  for (const id of ['nope', 'sample-living', 'apartment', 'villa', '', undefined, null, 5, {}]) assert.equal(store.remove(id), false);
  assert.deepEqual(store.list().map((p) => p.id), [a.id]);
});
