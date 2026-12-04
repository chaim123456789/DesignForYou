// M6 (C10) Part C: the Projects page gets a third section, "My templates".
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C10';
import { saveTemplate } from '../docs/app/template-store.js?v=C10';
import { emptyScene } from '../docs/app/scene.js?v=C10';

test('the_third_section_comes_after_your_projects_and_sample_projects', async () => {
  store.resetAll();
  const app = await loadApp({ hash: '#/projects' });
  assert.deepEqual(app.$$('#app-screen h2').map((h) => h.textContent), ['Your projects', 'Sample projects', 'My templates']);
  assert.deepEqual(app.screen.children.filter((c) => c.tagName === 'section').map((c) => c.attrs.id), ['your-projects', 'sample-projects', 'my-templates']);
  assert.equal(app.$('#no-templates').textContent, 'No templates yet.');
});

test('each_template_shows_its_name_room_size_and_a_delete_button', async () => {
  store.resetAll();
  saveTemplate({ name: 'Cosy', room: 'living', size: { w: 5, l: 4.25, h: 2.6 }, scene: emptyScene('living') });
  saveTemplate({ name: 'Quiet', room: 'bedroom', size: { w: 4, l: 3.5, h: 2.6 }, scene: emptyScene('bedroom') });
  const app = await loadApp({ hash: '#/projects' });
  const rows = app.$$('#template-list li');
  assert.deepEqual(rows.map((r) => r.querySelector('strong').textContent), ['Cosy', 'Quiet']);
  assert.match(rows[0].textContent, /Living, 5 × 4\.25 m/);
  assert.match(rows[1].textContent, /Bedroom, 4 × 3\.5 m/);
  for (const r of rows) assert.equal(r.querySelector('button').textContent, 'Delete');
  store.resetAll();
});

test('the_other_two_sections_are_unchanged_and_the_name_is_escaped', async () => {
  store.resetAll();
  saveTemplate({ name: '<i>x</i>', room: 'living', size: { w: 5, l: 4, h: 2.6 }, scene: emptyScene('living') });
  const app = await loadApp({ hash: '#/projects' });
  assert.equal(app.$$('#sample-list li').length, 2);
  assert.ok(app.$('#no-projects'));
  assert.equal(app.$('#template-list li strong').textContent, '<i>x</i>');
  assert.equal(app.$('#template-list i'), null);
  store.resetAll();
});

test('resetting_demo_data_clears_the_templates_too', async () => {
  store.resetAll();
  saveTemplate({ name: 'Gone', room: 'living', size: { w: 5, l: 4, h: 2.6 }, scene: emptyScene('living') });
  const app = await loadApp({ hash: '#/settings' });
  app.click('#reset-demo'); app.click('[data-act="reset-yes"]');
  app.go('#/projects');
  assert.equal(app.$('#no-templates').textContent, 'No templates yet.');
  assert.equal(app.storage.getItem('dfy.templates.v1'), null);
});
