// C2: projects are written to localStorage under dfy.projects.v1 and read back by a new store. Uses a fake storage object.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createStore, STORAGE_KEY } from '../docs/app/project-store.js?v=C16';

const fake = (start = {}) => { const data = new Map(Object.entries(start)); const calls = []; return { getItem: (k) => { calls.push(['get', k]); return data.has(k) ? data.get(k) : null; }, setItem: (k, v) => { calls.push(['set', k]); data.set(k, String(v)); }, data, calls }; };

test('the storage key is dfy.projects.v1 and the data is plain JSON', () => {
  assert.equal(STORAGE_KEY, 'dfy.projects.v1');
  const storage = fake();
  const p = createStore(storage).create({ name: 'Flat', rooms: ['living'] }).project;
  assert.deepEqual([...storage.data.keys()], ['dfy.projects.v1']);
  assert.deepEqual(JSON.parse(storage.data.get('dfy.projects.v1')), [p]);
});

test('a new store on the same storage sees the saved projects', () => {
  const storage = fake();
  const first = createStore(storage);
  const a = first.create({ name: 'A', rooms: ['living'] }).project;
  const b = first.create({ name: 'B', rooms: ['bedroom'] }).project;
  const second = createStore(storage);
  assert.deepEqual(second.list(), [a, b]);
  assert.deepEqual(second.get(b.id), b);
  assert.equal(second.inMemory, false);
});

test('bad saved data is ignored, not fatal', () => {
  for (const text of ['not json', '{"a":1}', '[1,2,3]', 'null', '']) {
    const store = createStore(fake({ 'dfy.projects.v1': text }));
    assert.deepEqual(store.list(), [], text);
    assert.equal(store.create({ name: 'A', rooms: ['living'] }).ok, true);
  }
  const good = { id: 'abc', name: 'Good', rooms: ['living'], createdAt: 'x', scenes: {} };
  const junk = [good, { id: 'sample-living', name: 'Sneaky', rooms: ['living'] }, { id: 'ok2', name: '', rooms: ['living'] }, { id: 'ok3', name: 'N', rooms: ['kitchen'] }, { id: '<b>', name: 'N', rooms: ['living'] }, 7];
  const store = createStore(fake({ 'dfy.projects.v1': JSON.stringify(junk) }));
  assert.deepEqual(store.list().map((p) => p.id), ['abc'], 'only well-formed projects that do not use a reserved id are kept');
});

test('only the one key is touched', () => {
  const storage = fake();
  const store = createStore(storage);
  const p = store.create({ name: 'A', rooms: ['living'] }).project;
  store.get(p.id); store.remove(p.id);
  assert.ok(storage.calls.every(([, key]) => key === 'dfy.projects.v1'));
});
