// M6 (C10) Part C: the Create form has "Start from": Blank or a template. A template makes a project with that one room, its size and its scene.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C16';
import { saveTemplate } from '../docs/app/template-store.js?v=C16';
import { sampleScene } from '../docs/app/data.js?v=C16';

const seed = () => saveTemplate({ name: 'Dark bedroom', room: 'bedroom', size: { w: 5, l: 4.5, h: 2.8 }, scene: sampleScene('villa', 'bedroom') }).template;

test('the_form_offers_blank_first_then_each_template', async () => {
  store.resetAll();
  const t = seed();
  const app = await loadApp({ hash: '#/projects?new' });
  assert.equal(app.$('label[for="start-from"]').textContent, 'Start from');
  assert.deepEqual(app.$$('#start-from option').map((o) => [o.attrs.value, o.textContent]), [['', 'Blank'], [t.id, 'Dark bedroom (Bedroom)']]);
  store.resetAll();
});

test('blank_still_works_as_before', async () => {
  store.resetAll();
  seed();
  const app = await loadApp({ hash: '#/projects?new' });
  app.type('#project-name', 'Plain');
  app.$('#create-form input[value="living"]').checked = true;
  app.$('#create-form input[value="bedroom"]').checked = true;
  app.submit('#create-form');
  const [p] = store.list();
  assert.equal(p.name, 'Plain');
  assert.deepEqual(p.rooms, ['living', 'bedroom']);
  assert.deepEqual(p.roomSizes, {});
  store.resetAll();
});

test('a_template_makes_a_project_with_that_one_room_its_size_and_its_scene', async () => {
  store.resetAll();
  const t = seed();
  const app = await loadApp({ hash: '#/projects?new' });
  app.type('#project-name', 'From template');
  app.type('#start-from', t.id);
  app.submit('#create-form');
  const [p] = store.list();
  assert.equal(p.name, 'From template');
  assert.deepEqual(p.rooms, ['bedroom'], 'one room only, whatever the boxes say');
  assert.deepEqual(store.getRoomSize(p.id, 'bedroom'), { w: 5, l: 4.5, h: 2.8 });
  assert.deepEqual(store.getScene(p.id, 'bedroom'), sampleScene('villa', 'bedroom'));
  assert.equal(app.location.hash, `#/project/${p.id}`);
  assert.equal(store.canUndo(p.id, 'bedroom'), false, 'a new project starts with no history');
  store.resetAll();
});

test('the_name_is_still_required_and_the_form_keeps_the_choice', async () => {
  store.resetAll();
  const t = seed();
  const app = await loadApp({ hash: '#/projects?new' });
  app.type('#start-from', t.id);
  app.submit('#create-form');
  assert.match(app.$('#name-error').textContent, /Enter a project name/);
  assert.deepEqual(store.list(), []);
  assert.equal(app.$('#start-from option[selected]').attrs.value, t.id);
  store.resetAll();
});

test('the_project_is_independent_of_the_template_and_not_a_sample', async () => {
  store.resetAll();
  const t = seed();
  const made = store.create({ name: 'Own', rooms: [], template: t.id });
  assert.equal(made.ok, true);
  const id = made.project.id;
  store.updateScene(id, 'bedroom', (s) => ({ ...s, finishes: { floor: 'walnut' } }));
  assert.deepEqual(store.getScene(id, 'bedroom').finishes, { floor: 'walnut' });
  assert.deepEqual((await import('../docs/app/template-store.js?v=C16')).getTemplate(t.id).scene.finishes, { floor: 'dark-stone', wall: 'charcoal' });
  const app = await loadApp({ hash: `#/workspace/${id}/bedroom` });
  assert.equal(app.$('#topbar-sample'), null);
  assert.equal(app.$('#size-w').disabled, false);
  store.resetAll();
});

test('an_unknown_template_is_refused_with_an_inline_error', async () => {
  store.resetAll();
  assert.equal(store.create({ name: 'X', rooms: ['living'], template: 'ghost' }).errors.start, 'Template not found.');
  assert.deepEqual(store.list(), []);
});
