// M6 (C10) Part C: Save as Template stores { id, name, room, size, scene, createdAt } under dfy.templates.v1. It works on samples too.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C17';
import { createTemplateStore, listTemplates, TEMPLATES_KEY } from '../docs/app/template-store.js?v=C17';
import { emptyScene } from '../docs/app/scene.js?v=C17';
import { sampleScene } from '../docs/app/data.js?v=C17';

const SIZE = { w: 5, l: 4, h: 2.6 };
const fake = () => { const d = {}; return { d, getItem: (k) => d[k] ?? null, setItem: (k, v) => { d[k] = v; } }; };

test('the_store_writes_the_agreed_record_under_the_agreed_key', () => {
  const st = fake();
  const t = createTemplateStore(st, { now: () => '2026-12-04T10:00:00.000Z' });
  const made = t.save({ name: '  Cosy  ', room: 'living', size: SIZE, scene: emptyScene('living') });
  assert.equal(TEMPLATES_KEY, 'dfy.templates.v1');
  assert.equal(made.ok, true);
  assert.deepEqual(Object.keys(made.template).sort(), ['createdAt', 'id', 'name', 'room', 'scene', 'size']);
  assert.equal(made.template.name, 'Cosy');
  assert.equal(made.template.createdAt, '2026-12-04T10:00:00.000Z');
  assert.deepEqual(Object.keys(st.d), ['dfy.templates.v1']);
  assert.deepEqual(createTemplateStore(st).list(), [made.template]);
});

test('name_rules_and_a_missing_size_are_refused_and_nothing_is_written', () => {
  const st = fake();
  const t = createTemplateStore(st);
  assert.match(t.save({ name: '', room: 'living', size: SIZE, scene: emptyScene('living') }).errors.name, /Enter a template name/);
  assert.match(t.save({ name: 'x'.repeat(61), room: 'living', size: SIZE, scene: emptyScene('living') }).errors.name, /60/);
  assert.equal(t.save({ name: 'ok', room: 'living', size: null, scene: emptyScene('living') }).errors.size, 'Set the room size in Plan first');
  assert.equal(t.save({ name: 'ok', room: 'bedroom', size: SIZE, scene: emptyScene('living') }).ok, false, 'the scene is for another room');
  assert.deepEqual(st.d, {});
});

test('a_damaged_saved_template_is_left_out_not_crashed_on', () => {
  const st = fake();
  const t = createTemplateStore(st);
  t.save({ name: 'good', room: 'living', size: SIZE, scene: emptyScene('living') });
  const raw = JSON.parse(st.d[TEMPLATES_KEY]);
  raw.push({ id: 'bad', name: 'bad', room: 'living', size: { w: 1 }, scene: {} });
  st.d[TEMPLATES_KEY] = JSON.stringify(raw);
  assert.deepEqual(createTemplateStore(st).list().map((x) => x.name), ['good']);
  st.d[TEMPLATES_KEY] = '{oops';
  assert.deepEqual(createTemplateStore(st).list(), []);
});

test('without_storage_the_templates_stay_in_memory', () => {
  const t = createTemplateStore(null);
  assert.equal(t.save({ name: 'm', room: 'living', size: SIZE, scene: emptyScene('living') }).ok, true);
  assert.equal(t.list().length, 1);
  const refuses = createTemplateStore({ getItem: () => null, setItem: () => { throw new Error('full'); } });
  refuses.save({ name: 'r', room: 'living', size: SIZE, scene: emptyScene('living') });
  assert.equal(refuses.list().length, 1);
});

test('the_top_bar_form_saves_the_room_of_a_stored_project', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  app.click('#template-open');
  app.type('#template-name', 'My living');
  app.submit('#template-form');
  const [t] = listTemplates();
  assert.equal(t.name, 'My living');
  assert.equal(t.room, 'living');
  assert.deepEqual(t.size, SIZE);
  assert.equal(t.scene.items.length, 1);
  assert.equal(app.$('#topbar-status').textContent, 'Template saved: My living');
  assert.equal(app.$('#template-form'), null);
  store.resetAll(); store.remove(p.id);
});

test('it_works_on_a_sample_and_the_template_is_a_copy_of_the_preset', async () => {
  store.resetAll();
  const app = await loadApp({ hash: '#/workspace/villa/bedroom' });
  app.click('#template-open');
  app.type('#template-name', 'Dark bedroom');
  app.submit('#template-form');
  const [t] = listTemplates();
  assert.equal(t.room, 'bedroom');
  assert.deepEqual(t.size, { w: 5, l: 4.5, h: 2.8 });
  assert.deepEqual(t.scene, sampleScene('villa', 'bedroom'));
  assert.deepEqual(t.scene.finishes, { floor: 'dark-stone', wall: 'charcoal' });
  store.resetAll();
});

test('errors_show_inline_and_a_room_without_size_cannot_be_saved', async () => {
  store.resetAll();
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('#template-open');
  app.type('#template-name', 'x');
  app.submit('#template-form');
  assert.equal(app.$('#template-error').textContent, 'Set the room size in Plan first');
  app.type('#template-name', '');
  app.submit('#template-form');
  assert.match(app.$('#template-error').textContent, /Enter a template name|Set the room size/);
  assert.deepEqual(listTemplates(), []);
  app.click('#template-cancel');
  assert.equal(app.$('#template-form'), null);
  store.remove(p.id);
});
