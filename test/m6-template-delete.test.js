// M6 (C10) Part C: My templates lists the templates with Delete and an inline Yes / No.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C19';
import { saveTemplate, listTemplates, removeTemplate } from '../docs/app/template-store.js?v=C19';
import { emptyScene } from '../docs/app/scene.js?v=C19';

const seed = (name) => saveTemplate({ name, room: 'living', size: { w: 5, l: 4, h: 2.6 }, scene: emptyScene('living') }).template;

test('delete_asks_in_place_and_no_keeps_the_template', async () => {
  store.resetAll();
  const t = seed('Cosy');
  const app = await loadApp({ hash: '#/projects' });
  app.click(`[data-act="tpl-delete"][data-id="${t.id}"]`);
  assert.match(app.$('[data-template] .delete-confirm').textContent, /^Delete\? Yes No$/);
  assert.equal(listTemplates().length, 1);
  app.click(`[data-act="tpl-delete-no"][data-id="${t.id}"]`);
  assert.equal(app.$('[data-template] .delete-confirm'), null);
  assert.equal(listTemplates().length, 1);
  store.resetAll();
});

test('yes_removes_only_that_template_and_the_saved_list_follows', async () => {
  store.resetAll();
  const a = seed('A'); const b = seed('B');
  const app = await loadApp({ hash: '#/projects' });
  app.click(`[data-act="tpl-delete"][data-id="${a.id}"]`);
  app.click(`[data-act="tpl-delete-yes"][data-id="${a.id}"]`);
  assert.deepEqual(listTemplates().map((t) => t.id), [b.id]);
  assert.deepEqual(app.$$('#template-list li').map((li) => li.attrs['data-template']), [b.id]);
  assert.equal(JSON.parse(app.storage.getItem('dfy.templates.v1')).length, 1);
  app.click(`[data-act="tpl-delete"][data-id="${b.id}"]`);
  app.click(`[data-act="tpl-delete-yes"][data-id="${b.id}"]`);
  assert.equal(app.$('#no-templates').textContent, 'No templates yet.');
  store.resetAll();
});

test('deleting_a_template_does_not_touch_projects_made_from_it', async () => {
  store.resetAll();
  const t = seed('Base');
  const made = store.create({ name: 'From base', rooms: ['living'], template: t.id });
  assert.equal(made.ok, true);
  assert.equal(removeTemplate(t.id), true);
  assert.equal(store.get(made.project.id).name, 'From base');
  assert.equal(removeTemplate(t.id), false);
  store.resetAll();
});

test('the_buttons_have_no_effect_for_an_unknown_id', async () => {
  store.resetAll();
  seed('Keep');
  const app = await loadApp({ hash: '#/projects' });
  assert.equal(removeTemplate('nope'), false);
  assert.equal(listTemplates().length, 1);
  assert.equal(app.$$('[data-act="tpl-delete"]').length, 1);
  store.resetAll();
});
