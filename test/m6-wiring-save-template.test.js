// M6 (C10): the real app.js: save a template from the top bar, see it on the Projects page, create a project from it, delete it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C20';
import { listTemplates } from '../docs/app/template-store.js?v=C20';

test('save_then_projects_then_create_from_it_then_delete_it', async () => {
  store.resetAll();
  const p = store.create({ name: 'Source', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '6', l: '4.5', h: '2.7' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  app.click('[data-action="select-step"][data-id="materials"]');
  app.click('[data-action="materials-tab"][data-id="materials"]');
  app.click('[data-action="apply-finish"][data-id="sage"]');

  app.click('#template-open');
  assert.ok(app.$('#template-form'));
  assert.equal(app.doc.activeElement.id, 'template-name');
  app.type('#template-name', 'Sage living');
  const event = app.submit('#template-form');
  assert.equal(event.defaultPrevented, true);
  assert.equal(listTemplates().length, 1);
  assert.equal(app.$('#topbar-status').textContent, 'Template saved: Sage living');
  assert.equal(app.location.hash, `#/workspace/${p.id}/living`, 'the route does not change');

  app.go('#/projects');
  assert.equal(app.$('#template-list li strong').textContent, 'Sage living');
  app.go('#/projects?new');
  const tid = listTemplates()[0].id;
  app.type('#project-name', 'Second flat');
  app.type('#start-from', tid);
  app.submit('#create-form');
  const second = store.list().find((x) => x.name === 'Second flat');
  assert.deepEqual(second.rooms, ['living']);
  assert.deepEqual(store.getRoomSize(second.id, 'living'), { w: 6, l: 4.5, h: 2.7 });
  assert.equal(store.getScene(second.id, 'living').items.length, 1);
  assert.deepEqual(store.getScene(second.id, 'living').finishes, { wall: 'sage' });

  app.go('#/projects');
  app.click(`[data-act="tpl-delete"][data-id="${tid}"]`);
  app.click(`[data-act="tpl-delete-yes"][data-id="${tid}"]`);
  assert.deepEqual(listTemplates(), []);
  assert.equal(store.get(second.id).name, 'Second flat');
  store.resetAll();
});

test('cancel_closes_the_form_and_saves_nothing_and_the_status_clears_on_the_next_open', async () => {
  store.resetAll();
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  app.click('#template-open'); app.type('#template-name', 'x'); app.click('#template-cancel');
  assert.equal(app.$('#template-form'), null);
  assert.deepEqual(listTemplates(), []);
  app.click('#template-open'); app.type('#template-name', 'Kept'); app.submit('#template-form');
  assert.equal(app.$('#topbar-status').textContent, 'Template saved: Kept');
  app.click('#template-open');
  assert.equal(app.$('#topbar-status').textContent, '');
  store.resetAll();
});

test('the_typed_name_survives_a_redraw_of_the_workspace', async () => {
  store.resetAll();
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  app.click('#template-open'); app.type('#template-name', 'Half');
  app.click('[data-action="toggle-chat"]'); // any control that redraws the workspace
  assert.equal(app.$('#template-name').value, 'Half');
  store.resetAll();
});
