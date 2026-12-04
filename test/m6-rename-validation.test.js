// M6 (C10) Part A: the name is trimmed, 1 to 60 characters, with an inline error. A sample has no Rename.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C18';

const mk = () => store.create({ name: 'Flat', rooms: ['living'] }).project;

test('the_store_rules', () => {
  const p = mk();
  assert.equal(store.rename(p.id, '').ok, false);
  assert.equal(store.rename(p.id, '    ').ok, false);
  assert.equal(store.rename(p.id, null).ok, false);
  assert.equal(store.rename(p.id, 'x'.repeat(61)).ok, false);
  assert.equal(store.rename(p.id, 'x'.repeat(60)).ok, true);
  assert.equal(store.rename(p.id, `  ${'y'.repeat(60)}  `).ok, true, 'the limit counts the trimmed name');
  assert.equal(store.rename(p.id, 'a').ok, true);
  assert.equal(store.rename('nope', 'a').ok, false);
  assert.equal(store.get(p.id).name, 'a');
  store.remove(p.id);
});

test('an_empty_name_shows_an_inline_error_keeps_the_box_open_and_changes_nothing', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('#rename-open'); app.type('#rename-input', '   ');
  app.submit('#rename-form');
  assert.match(app.$('#rename-error').textContent, /Enter a project name/);
  assert.equal(app.$('#rename-input').attrs['aria-invalid'], 'true');
  assert.ok(app.$('#rename-form'));
  assert.equal(app.doc.activeElement.id, 'rename-input');
  assert.equal(store.get(p.id).name, 'Flat');
  assert.equal(app.$('#screen-heading').textContent, 'Flat: Living');
  store.remove(p.id);
});

test('a_61_character_name_shows_the_limit_error_and_the_typed_text_stays', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('#rename-open'); app.type('#rename-input', 'z'.repeat(61));
  app.submit('#rename-form');
  assert.match(app.$('#rename-error').textContent, /60/);
  assert.equal(app.$('#rename-input').attrs.value, 'z'.repeat(61));
  assert.equal(store.get(p.id).name, 'Flat');
  app.type('#rename-input', 'ok');
  app.submit('#rename-form');
  assert.equal(store.get(p.id).name, 'ok');
  store.remove(p.id);
});

test('samples_show_their_name_and_sample_project_and_have_no_rename', async () => {
  for (const [hash, name] of [['#/workspace/apartment/living', 'Apartment'], ['#/workspace/villa/bedroom', 'Villa'], ['#/workspace/sample-living/living', 'Sample Living project']]) {
    const app = await loadApp({ hash });
    assert.equal(app.$('#topbar-name').textContent, name);
    assert.equal(app.$('#topbar-sample').textContent, 'Sample project');
    assert.equal(app.$('#rename-open'), null);
    assert.equal(app.$('#rename-form'), null);
  }
  assert.equal(store.rename('villa', 'Mine').ok, false);
});
