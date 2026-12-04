// M3 (C5): Make my own copy now also copies the sample's scenes. The copy is editable and independent.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C18';
import { sampleScene, PROJECTS } from '../docs/app/data.js?v=C18';
import { validateScene } from '../docs/app/scene.js?v=C18';

test('the_copy_has_the_same_scene_in_every_room', () => {
  for (const sample of PROJECTS) {
    const p = store.copySample(sample.id).project;
    for (const room of ['living', 'bedroom']) {
      assert.deepEqual(store.getScene(p.id, room), sampleScene(sample.id, room), `${sample.id} ${room}`);
      assert.equal(validateScene(store.getScene(p.id, room), store.getRoomSize(p.id, room)).ok, true);
    }
    store.remove(p.id);
  }
});

test('editing_the_copy_leaves_the_sample_alone', () => {
  const p = store.copySample('apartment').project;
  const size = store.getRoomSize(p.id, 'living');
  store.updateScene(p.id, 'living', (s) => ({ ...s, items: s.items.slice(1) }));
  assert.equal(store.getScene(p.id, 'living').items.length, sampleScene('apartment', 'living').items.length - 1);
  assert.equal(store.getScene('apartment', 'living').items.length, sampleScene('apartment', 'living').items.length);
  assert.deepEqual(size, { w: 5, l: 4, h: 2.6 });
  store.remove(p.id);
});

test('the_copy_survives_a_reload_with_its_scenes', () => {
  const data = {};
  const st = store.createStore({ getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = v; } });
  const p = st.copySample('villa').project;
  const again = store.createStore({ getItem: (k) => data[k] ?? null, setItem() {} });
  assert.deepEqual(again.getScene(p.id, 'bedroom'), sampleScene('villa', 'bedroom'));
});

test('the_button_in_the_page_opens_an_editable_copy_with_the_items', async () => {
  const app = await loadApp({ hash: '#/projects' });
  app.click('[data-act="copy-sample"][data-id="villa"]');
  const id = store.list()[0].id;
  app.go(`#/workspace/${id}/living`);
  assert.equal(app.$$('.plan-item').length, sampleScene('villa', 'living').items.length);
  assert.equal(app.$$('[data-item]').length, sampleScene('villa', 'living').items.length, 'items can be picked now');
  assert.equal(app.$$('[data-sticker]').length, 7);
  assert.equal(app.$('#stickers-note'), null);
  app.click('[data-sticker="armchair"]');
  assert.equal(store.getScene(id, 'living').items.length, sampleScene('villa', 'living').items.length + 1);
  store.remove(id);
});
