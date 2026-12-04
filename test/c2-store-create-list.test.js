// C2: the project store creates and lists projects with the agreed shape.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createStore, RESERVED_IDS } from '../docs/app/project-store.js?v=C14';

const fake = () => { const data = new Map(); return { getItem: (k) => (data.has(k) ? data.get(k) : null), setItem: (k, v) => { data.set(k, String(v)); }, data }; };

test('create_returns_the_agreed_shape_and_list_returns_it', () => {
  const store = createStore(fake(), { now: () => '2026-12-03T10:00:00.000Z' });
  assert.deepEqual(store.list(), []);
  const made = store.create({ name: '  My flat  ', rooms: ['bedroom', 'living'] });
  assert.equal(made.ok, true);
  const p = made.project;
  assert.deepEqual(Object.keys(p).sort(), ['createdAt', 'id', 'inspiration', 'name', 'roomSizes', 'rooms', 'scenes']);
  assert.equal(p.name, 'My flat', 'the name is trimmed');
  assert.deepEqual(p.rooms, ['living', 'bedroom'], 'rooms come back in a fixed order');
  assert.equal(p.createdAt, '2026-12-03T10:00:00.000Z');
  assert.deepEqual(p.scenes, {}, 'scenes is an empty object; no scene schema is defined here');
  assert.deepEqual(store.list(), [p]);
  assert.deepEqual(store.get(p.id), p);
  assert.equal(store.get('nope'), null);
});

test('create_keeps_several_projects_with_distinct_safe_ids', () => {
  const store = createStore(fake());
  const a = store.create({ name: 'A', rooms: ['living'] }).project;
  const b = store.create({ name: 'B', rooms: ['bedroom'] }).project;
  const c = store.create({ name: 'C', rooms: ['living', 'bedroom'] }).project;
  assert.equal(new Set([a.id, b.id, c.id]).size, 3);
  for (const p of [a, b, c]) assert.match(p.id, /^[a-z0-9-]{1,40}$/);
  assert.deepEqual(store.list().map((p) => p.name), ['A', 'B', 'C']);
});

test('create_refuses_bad_input_and_stores_nothing', () => {
  const store = createStore(fake());
  for (const bad of [undefined, null, {}, { name: '', rooms: ['living'] }, { name: '   ', rooms: ['living'] }, { name: 'x', rooms: [] }, { name: 'x', rooms: ['kitchen'] }, { name: 'x'.repeat(61), rooms: ['living'] }]) {
    const r = store.create(bad);
    assert.equal(r.ok, false);
    assert.ok(Object.keys(r.errors).length > 0);
  }
  assert.deepEqual(store.list(), []);
});

test('a returned project is a copy: changing it does not change the store', () => {
  const store = createStore(fake());
  const p = store.create({ name: 'A', rooms: ['living'] }).project;
  p.name = 'changed'; p.rooms.push('bedroom'); p.scenes.x = 1;
  assert.deepEqual(store.get(p.id), { ...store.get(p.id), name: 'A', rooms: ['living'], scenes: {} });
});

test('an id that is reserved is never handed out', () => {
  const ids = [...RESERVED_IDS, 'fresh'];
  const store = createStore(fake(), { newId: () => ids.shift() });
  assert.equal(store.create({ name: 'A', rooms: ['living'] }).project.id, 'fresh');
});
