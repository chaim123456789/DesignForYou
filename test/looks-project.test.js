// M13 (C17): on your own project the look is saved through updateScene, so Undo and Redo work and Export includes it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C18';
import { exportFor } from '../docs/app/export.js?v=C18';
import { lookOf, LOOKS } from '../docs/app/looks.js?v=C18';
import { addItem, roomCentre } from '../docs/app/scene.js?v=C18';

const mk = () => {
  const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  return p;
};
const look = (p) => lookOf(store.getScene(p.id, 'living'));

test('the_look_is_saved_in_the_project_and_survives_a_new_page_load', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="look"][data-id="dark"]');
  assert.equal(look(p), 'dark');
  assert.deepEqual(store.getScene(p.id, 'living').finishes, { floor: 'dark-stone', wall: 'charcoal' });
  const again = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(again.$('[data-action="look"][data-id="dark"]').attrs['aria-pressed'], 'true');
  assert.equal(again.$('#plan-svg').attrs['data-look-tint'], LOOKS.find((l) => l.id === 'dark').tint);
});

test('undo_restores_the_previous_look_and_redo_brings_it_back', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="look"][data-id="warm"]');
  app.click('[data-action="look"][data-id="bright"]');
  assert.equal(look(p), 'bright');
  app.click('#undo');
  assert.equal(look(p), 'warm');
  app.click('#undo');
  assert.equal(look(p), null, 'back to no look');
  assert.equal(store.getScene(p.id, 'living').finishes, undefined);
  app.click('#redo');
  assert.equal(look(p), 'warm');
  assert.equal(app.$('[data-action="look"][data-id="warm"]').attrs['aria-pressed'], 'true');
});

test('choosing_the_look_already_shown_makes_no_history_entry', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="look"][data-id="warm"]');
  app.click('[data-action="look"][data-id="warm"]');
  app.click('#undo');
  assert.equal(look(p), null);
  assert.equal(store.canUndo(p.id, 'living'), false);
});

test('the_look_never_moves_items_and_export_contains_it', async () => {
  const p = mk();
  store.updateScene(p.id, 'living', (s) => addItem(s, 'sofa', roomCentre({ w: 5, l: 4, h: 2.6 }), { w: 5, l: 4, h: 2.6 }));
  const items = JSON.stringify(store.getScene(p.id, 'living').items);
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('#makeover');
  app.click('#makeover');
  assert.equal(JSON.stringify(store.getScene(p.id, 'living').items), items);
  const file = JSON.parse(exportFor(p.id).text);
  assert.deepEqual(file.project.scenes.living.finishes, { floor: 'dark-stone', wall: 'charcoal' });
});

test('a_room_without_a_size_cannot_take_a_look', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.ok(app.$('#makeover').disabled);
  assert.equal(store.getScene(p.id, 'living').finishes, undefined);
});
