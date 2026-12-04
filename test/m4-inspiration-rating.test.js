// M4 (C8) Part C: each inspiration card has Love / Like / Not for me. One choice per card; the same click again clears it. Saved per project.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C16';
import { INSPIRATION } from '../docs/app/config.js?v=C16';

const mk = () => { const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project; store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' }); return p; };
const open = async (p, room = 'living') => { const app = await loadApp({ hash: `#/workspace/${p.id}/${room}` }); app.click('[data-action="select-step"][data-id="materials"]'); return app; };
const pressed = (app, card) => app.$$(`[data-card="${card}"] button`).filter((b) => b.attrs['aria-pressed'] === 'true').map((b) => b.textContent);

test('every_card_has_the_three_choices_with_these_labels', async () => {
  const p = mk();
  const app = await open(p);
  for (const c of INSPIRATION) assert.deepEqual(app.$$(`li[data-card="${c.id}"] button`).map((b) => b.textContent), ['Love', 'Like', 'Not for me'], c.id);
  store.remove(p.id);
});

test('one_choice_per_card_a_new_choice_replaces_the_old_and_the_same_click_clears', async () => {
  const p = mk();
  const app = await open(p);
  const card = INSPIRATION[0].id;
  app.click(`[data-action="rate"][data-card="${card}"][data-rating="love"]`);
  assert.deepEqual(pressed(app, card), ['Love']);
  app.click(`[data-action="rate"][data-card="${card}"][data-rating="not-for-me"]`);
  assert.deepEqual(pressed(app, card), ['Not for me']);
  assert.deepEqual(store.getInspiration(p.id), { [card]: 'not-for-me' });
  app.click(`[data-action="rate"][data-card="${card}"][data-rating="not-for-me"]`);
  assert.deepEqual(pressed(app, card), []);
  assert.deepEqual(store.getInspiration(p.id), {});
  store.remove(p.id);
});

test('cards_are_independent_and_the_choices_are_saved_in_the_project_inspiration_field_and_survive_a_reload', async () => {
  const p = mk();
  const app = await open(p);
  app.click(`[data-action="rate"][data-card="${INSPIRATION[0].id}"][data-rating="love"]`);
  app.click(`[data-action="rate"][data-card="${INSPIRATION[1].id}"][data-rating="like"]`);
  assert.deepEqual(store.get(p.id).inspiration, { [INSPIRATION[0].id]: 'love', [INSPIRATION[1].id]: 'like' });
  const again = await open(p);
  assert.deepEqual(pressed(again, INSPIRATION[0].id), ['Love']);
  assert.deepEqual(pressed(again, INSPIRATION[1].id), ['Like']);
  store.remove(p.id);
});

test('the_choices_are_per_project_and_shared_by_the_rooms_of_one_project', async () => {
  const a = mk(); const b = mk();
  store.setRoomSize(a.id, 'bedroom', { w: '4', l: '4', h: '2.6' });
  const app = await open(a);
  app.click(`[data-action="rate"][data-card="${INSPIRATION[2].id}"][data-rating="like"]`);
  assert.deepEqual(store.getInspiration(b.id), {});
  const bedroom = await open(a, 'bedroom');
  assert.deepEqual(pressed(bedroom, INSPIRATION[2].id), ['Like']);
  store.remove(a.id); store.remove(b.id);
});

test('the_store_refuses_unknown_cards_unknown_choices_and_samples_and_drops_bad_saved_values', () => {
  const p = store.create({ name: 'X', rooms: ['living'] }).project;
  assert.equal(store.rateInspiration(p.id, 'nope', 'love').ok, false);
  assert.equal(store.rateInspiration(p.id, INSPIRATION[0].id, 'adore').ok, false);
  assert.equal(store.rateInspiration('apartment', INSPIRATION[0].id, 'love').ok, false);
  assert.deepEqual(store.getInspiration('apartment'), {});
  const data = {};
  const storage = { getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = v; } };
  const st = store.createStore(storage);
  const q = st.create({ name: 'Y', rooms: ['living'] }).project;
  st.rateInspiration(q.id, INSPIRATION[0].id, 'love');
  const key = Object.keys(data)[0];
  const raw = JSON.parse(data[key]);
  raw[0].inspiration = { [INSPIRATION[0].id]: 'love', [INSPIRATION[1].id]: 'adore', ghost: 'like' };
  data[key] = JSON.stringify(raw);
  assert.deepEqual(store.createStore(storage).getInspiration(q.id), { [INSPIRATION[0].id]: 'love' });
  store.remove(p.id);
});
