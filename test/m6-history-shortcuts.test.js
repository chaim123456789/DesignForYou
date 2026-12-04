// M6 (C10) Part B: Ctrl or Cmd + Z is Undo, Shift + Ctrl or Cmd + Z is Redo, ignored while typing in a box.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C15';

const mk = () => { const p = store.create({ name: 'Flat', rooms: ['living'] }).project; store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' }); return p; };
const count = (id) => store.getScene(id, 'living').items.length;

test('ctrl_z_undoes_and_shift_ctrl_z_redoes', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  assert.equal(count(p.id), 1);
  const e = app.key('z', { ctrlKey: true });
  assert.equal(e.defaultPrevented, true);
  assert.equal(count(p.id), 0);
  app.key('z', { ctrlKey: true, shiftKey: true });
  assert.equal(count(p.id), 1);
  app.key('Z', { ctrlKey: true, shiftKey: true });
  assert.equal(count(p.id), 1, 'nothing to redo: nothing happens');
  store.remove(p.id);
});

test('cmd_z_works_the_same_as_ctrl_z', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  app.key('z', { metaKey: true });
  assert.equal(count(p.id), 0);
  app.key('z', { metaKey: true, shiftKey: true });
  assert.equal(count(p.id), 1);
  store.remove(p.id);
});

test('plain_z_and_other_modifiers_do_nothing', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  app.key('z'); app.key('z', { shiftKey: true }); app.key('y', { ctrlKey: true }); app.key('z', { ctrlKey: true, altKey: true });
  assert.equal(count(p.id), 1);
  store.remove(p.id);
});

test('it_is_ignored_while_typing_in_a_box', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  app.fire(app.$('#chat-input'), 'keydown', { key: 'z', ctrlKey: true });
  app.fire(app.$('#size-w'), 'keydown', { key: 'z', ctrlKey: true, shiftKey: true });
  assert.equal(count(p.id), 1);
  store.remove(p.id);
});

test('it_works_on_any_step_and_not_outside_the_workspace', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  app.click('[data-action="select-step"][data-id="materials"]');
  app.click('[data-action="materials-tab"][data-id="materials"]');
  app.click('[data-action="apply-finish"][data-id="oak"]');
  app.key('z', { ctrlKey: true });
  assert.equal('finishes' in store.getScene(p.id, 'living'), false);
  assert.equal(count(p.id), 1);
  app.go('#/projects');
  app.key('z', { ctrlKey: true });
  assert.equal(count(p.id), 1, 'on the Projects page the shortcut does nothing');
  store.remove(p.id);
});
