// M11 (C15) Part A: a copy of a sample keeps the theme of that sample, stored as a `theme` field on the copy.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C20';
import { saveProfile } from '../docs/app/profile-store.js?v=C20';

const theme = (app) => app.doc.documentElement.getAttribute('data-theme');

test('a_copy_of_villa_is_dark_and_a_copy_of_apartment_is_warm_stored_in_the_theme_field', () => {
  store.resetAll();
  const v = store.copySample('villa').project;
  const a = store.copySample('apartment').project;
  assert.equal(v.theme, 'dark');
  assert.equal(a.theme, 'warm');
  assert.equal(store.get(v.id).theme, 'dark');
  assert.equal(JSON.parse(globalThis.localStorage.getItem('dfy.projects.v1')).find((p) => p.id === v.id).theme, 'dark');
  store.resetAll();
});

test('a_new_project_and_a_template_project_have_no_theme_field_so_the_old_shape_is_unchanged', () => {
  store.resetAll();
  const p = store.create({ name: 'Plain', rooms: ['living'] }).project;
  assert.deepEqual(Object.keys(p).sort(), ['createdAt', 'id', 'inspiration', 'name', 'roomSizes', 'rooms', 'scenes']);
  store.resetAll();
});

test('the_workspace_of_a_copy_uses_the_copied_theme_not_the_profile', async () => {
  store.resetAll();
  const v = store.copySample('villa').project;
  const a = store.copySample('apartment').project;
  saveProfile({ name: '', style: 'warm-timeless' });
  assert.equal(theme(await loadApp({ hash: `#/workspace/${v.id}/living` })), 'dark');
  saveProfile({ name: '', style: 'dark-luxury' });
  assert.equal(theme(await loadApp({ hash: `#/workspace/${a.id}/bedroom` })), 'warm');
  store.resetAll();
});

test('the_copy_keeps_its_theme_after_a_reload_a_rename_and_a_change_of_scene', async () => {
  store.resetAll();
  const v = store.copySample('villa').project;
  const app = await loadApp({ hash: `#/workspace/${v.id}/living` });
  app.click('#rename-open'); app.type('#rename-input', 'Dark flat'); app.submit('#rename-form');
  app.click('[data-sticker="armchair"]');
  const again = await loadApp({ hash: `#/workspace/${v.id}/living` });
  assert.equal(theme(again), 'dark');
  assert.equal(store.get(v.id).theme, 'dark');
  store.resetAll();
});

test('a_stored_theme_that_is_not_warm_or_dark_is_dropped_on_load_and_a_copy_through_the_page_works', async () => {
  const d = {};
  const storage = { getItem: (k) => d[k] ?? null, setItem: (k, v) => { d[k] = v; } };
  const st = store.createStore(storage);
  const p = st.copySample('villa').project;
  const key = Object.keys(d)[0];
  const raw = JSON.parse(d[key]);
  raw[0].theme = 'neon';
  d[key] = JSON.stringify(raw);
  assert.equal('theme' in store.createStore(storage).get(p.id), false);
  store.resetAll();
  const app = await loadApp({ hash: '#/projects' });
  app.click('[data-act="copy-sample"][data-id="villa"]');
  const id = store.list()[0].id;
  assert.equal(store.get(id).theme, 'dark');
  app.go(`#/workspace/${id}/living`);
  assert.equal(theme(app), 'dark');
  store.resetAll();
});
