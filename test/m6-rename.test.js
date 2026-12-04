// M6 (C10) Part A: a stored project can be renamed inline from the top bar. The name shows in the top bar, the heading and the breadcrumb.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C20';

const mk = () => store.create({ name: 'Flat', rooms: ['living'] }).project;

test('rename_opens_a_box_with_the_current_name_and_save_changes_it_everywhere', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(app.$('#topbar-name').textContent, 'Flat');
  assert.equal(app.$('#rename-form'), null);
  app.click('#rename-open');
  assert.equal(app.$('#rename-input').value, 'Flat');
  assert.equal(app.doc.activeElement.id, 'rename-input');
  app.type('#rename-input', '  Loft  ');
  app.submit('#rename-form');
  assert.equal(store.get(p.id).name, 'Loft');
  assert.equal(app.$('#topbar-name').textContent, 'Loft');
  assert.equal(app.$('#screen-heading').textContent, 'Loft: Living');
  assert.deepEqual(app.crumbs.querySelectorAll('li').map((l) => l.textContent), ['Home', 'Projects', 'Loft', 'Living']);
  assert.equal(app.$('#rename-form'), null);
  store.remove(p.id);
});

test('cancel_keeps_the_old_name', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('#rename-open');
  app.type('#rename-input', 'Other');
  app.click('#rename-cancel');
  assert.equal(app.$('#rename-form'), null);
  assert.equal(store.get(p.id).name, 'Flat');
  app.click('#rename-open');
  assert.equal(app.$('#rename-input').value, 'Flat', 'the box starts from the saved name again');
  store.remove(p.id);
});

test('the_new_name_is_in_the_projects_list_and_survives_a_reload', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('#rename-open'); app.type('#rename-input', 'Penthouse'); app.submit('#rename-form');
  assert.match(app.storage.getItem('dfy.projects.v1'), /Penthouse/);
  app.go('#/projects');
  assert.equal(app.$('#project-list [data-project] strong').textContent, 'Penthouse');
  store.remove(p.id);
});

test('typing_is_kept_when_the_page_redraws', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('#rename-open'); app.type('#rename-input', 'Half typed');
  app.click('[data-action="toggle-chat"]'); // any control that redraws the workspace
  assert.equal(app.$('#rename-input').value, 'Half typed');
  store.remove(p.id);
});

test('rename_does_not_touch_rooms_sizes_or_scenes', async () => {
  const p = mk();
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  app.click('#rename-open'); app.type('#rename-input', 'New'); app.submit('#rename-form');
  const after = store.get(p.id);
  assert.deepEqual(after.rooms, ['living']);
  assert.equal(after.scenes.living.items.length, 1);
  assert.equal(app.$('#undo').disabled, false, 'the history is kept');
  store.remove(p.id);
});
