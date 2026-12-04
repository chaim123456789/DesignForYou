// M15 (C19): a sample is edited in an in-memory working copy. Nothing is stored. Reset sample and a reload bring the original back. Undo and Redo work through the same history.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C19';
import * as session from '../docs/app/sample-session.js?v=C19';
import { sampleScene } from '../docs/app/data.js?v=C19';
import { resetSampleLooks } from '../docs/app/workspace-state.js?v=C19';

const keys = (app) => JSON.stringify([...Array(app.storage.length)].map((_, i) => app.storage.key(i)).sort());
const count = (app) => app.$$('.plan-item').length;
const fresh = () => { session.resetAllSamples(); resetSampleLooks(); };

test('an_edit_on_a_sample_is_not_stored_counted_or_listed', async () => {
  fresh(); store.resetAll();
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  const before = keys(app);
  const original = JSON.stringify(sampleScene('apartment', 'living'));
  const n = count(app);
  app.click('[data-sticker="bookshelf"]');
  assert.equal(count(app), n + 1, 'the room shows the new item');
  assert.equal(JSON.stringify(store.getScene('apartment', 'living')), original, 'the store still reads the original');
  assert.deepEqual(store.list(), [], 'not counted');
  assert.equal(keys(app), before, 'no storage key was added');
  assert.deepEqual(JSON.parse(app.storage.getItem('dfy.projects.v1') || '[]'), []);
  app.go('#/projects');
  assert.equal(app.$$('#your-projects li').length, 0, 'not listed in Your projects');
  assert.equal(app.$('#no-projects') !== null || app.$('#your-projects') === null || app.$$('#your-projects li').length === 0, true);
  assert.equal(store.updateScene('apartment', 'living', (s) => s).ok, false, 'the store itself still refuses a sample');
  fresh();
});

test('the_session_code_never_touches_storage_or_the_network', () => {
  const src = readFileSync(new URL('../docs/app/sample-session.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /localStorage|sessionStorage|setItem|fetch\(|XMLHttpRequest|WebSocket|indexedDB/);
});

test('the_label_and_the_reset_button_show_on_a_sample_and_not_on_an_own_project', async () => {
  fresh(); store.resetAll();
  for (const hash of ['#/workspace/apartment/living', '#/workspace/villa/bedroom', '#/workspace/sample-living/living']) {
    const app = await loadApp({ hash });
    assert.match(app.$('#sample-edit-note').textContent, /^Sample: edits are not saved\./, hash);
    assert.equal(app.$('#reset-sample').textContent, 'Reset sample');
    assert.equal(app.$('#sample-note').textContent, 'Sample project', 'the old label stays');
  }
  const p = store.create({ name: 'Mine', rooms: ['living'] }).project;
  const own = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(own.$('#sample-edit-note'), null);
  assert.equal(own.$('#reset-sample'), null);
  store.remove(p.id);
});

test('reset_sample_restores_the_original_scene_size_and_look', async () => {
  fresh(); store.resetAll();
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  const n = count(app);
  const tint = app.$('#plan-svg').attrs['data-look-tint'];
  app.click('[data-sticker="bookshelf"]');
  app.click('[data-action="look"][data-id="dark"]');
  app.type('#size-w', '6'); app.type('#size-l', '4.5'); app.type('#size-h', '2.6'); app.submit('#room-form');
  assert.equal(app.$('#plan-label').textContent, '6 × 4.5 m');
  assert.notEqual(app.$('#plan-svg').attrs['data-look-tint'], tint);
  app.click('#reset-sample');
  assert.equal(count(app), n);
  assert.equal(app.$('#plan-label').textContent, '5 × 4 m');
  assert.equal(app.$('#plan-svg').attrs['data-look-tint'], tint);
  assert.equal(session.isEdited('apartment', 'living'), false);
  assert.equal(app.$('#undo').disabled, true, 'the history went with the copy');
  fresh();
});

test('undo_and_redo_work_on_a_sample_through_the_same_history', async () => {
  fresh(); store.resetAll();
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  const n = count(app);
  assert.equal(app.$('#undo').disabled, true, 'nothing to undo before the first edit');
  app.click('[data-sticker="bookshelf"]');
  assert.equal(app.$('#undo').disabled, false);
  app.click('[data-sticker="armchair"]');
  assert.equal(count(app), n + 2);
  app.click('#undo');
  assert.equal(count(app), n + 1);
  assert.equal(app.$('#redo').disabled, false);
  app.click('#undo');
  assert.equal(count(app), n);
  app.click('#redo');
  assert.equal(count(app), n + 1);
  assert.deepEqual(store.list(), []);
  fresh();
});

test('a_reload_gives_the_original_back_because_the_copy_lives_only_in_memory', async () => {
  fresh(); store.resetAll();
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  const n = count(app);
  app.click('[data-sticker="bookshelf"]');
  assert.equal(count(app), n + 1);
  session.resetAllSamples(); // a reload starts with an empty module state: the same as this
  const again = await loadApp({ hash: '#/workspace/apartment/living' });
  assert.equal(count(again), n);
  assert.equal(JSON.stringify(session.getSceneOf('apartment', 'living')), JSON.stringify(sampleScene('apartment', 'living')));
  fresh();
});

test('the_two_rooms_and_the_two_samples_have_their_own_copies', () => {
  fresh();
  const add = (s) => ({ ...s, items: [...s.items, { id: 'x-1', type: s.room === 'living' ? 'bookshelf' : 'desk', x: 0.5, y: 0.5, rotation: 0, w: 0.4, d: 0.4, h: 1 }] });
  assert.equal(session.updateScene('apartment', 'living', add).ok, true);
  assert.equal(session.isEdited('apartment', 'living'), true);
  assert.equal(session.isEdited('apartment', 'bedroom'), false);
  assert.equal(session.isEdited('villa', 'living'), false);
  assert.equal(session.updateScene('apartment', 'living', (s) => ({ ...s, items: [{ junk: true }] })).ok, false, 'a scene that is not valid is not kept');
  assert.equal(session.getSceneOf('apartment', 'living').items.length, sampleScene('apartment', 'living').items.length + 1);
  fresh();
});
