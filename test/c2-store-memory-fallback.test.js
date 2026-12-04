// C2: when storage is missing or refuses, the store keeps the list in memory and never throws.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from '../docs/app/project-store.js?v=C18';

const refuses = () => ({ getItem() { throw new Error('denied'); }, setItem() { throw new Error('quota'); } });
const writeOnlyFails = () => ({ getItem: () => null, setItem() { throw new Error('quota'); } });

function exercise(store) {
  assert.deepEqual(store.list(), []);
  const a = store.create({ name: 'A', rooms: ['living'] });
  assert.equal(a.ok, true);
  const b = store.create({ name: 'B', rooms: ['bedroom'] });
  assert.deepEqual(store.list().map((p) => p.name), ['A', 'B']);
  assert.equal(store.get(a.project.id).name, 'A');
  assert.equal(store.remove(a.project.id), true);
  assert.deepEqual(store.list().map((p) => p.id), [b.project.id]);
  assert.equal(store.inMemory, true);
}

test('no storage at all: works in memory', () => {
  exercise(createStore(null));
});

test('storage that throws on every call: works in memory, no crash', () => {
  exercise(createStore(refuses()));
});

test('storage that only refuses writes: works in memory, no crash', () => {
  exercise(createStore(writeOnlyFails()));
});

test('the default store does not crash when there is no localStorage', async () => {
  const mod = await import('../docs/app/project-store.js?v=C18&fallback');
  assert.deepEqual(mod.list(), []);
  const r = mod.create({ name: 'Mem', rooms: ['living'] });
  assert.equal(r.ok, true);
  assert.equal(mod.get(r.project.id).name, 'Mem');
  assert.equal(mod.remove(r.project.id), true);
});
