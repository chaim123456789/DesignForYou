// M5 (C9) Part D: resetAll removes only keys that start with "dfy." Every other key survives.
import test from 'node:test';
import assert from 'node:assert/strict';
import { resetAll, RESET_PREFIX } from '../docs/app/project-store.js?v=C16';
import { loadApp } from './helpers/stub-dom.js';

const fakeStorage = (initial) => {
  const d = { ...initial };
  return { d, get length() { return Object.keys(d).length; }, key: (i) => Object.keys(d)[i] ?? null, getItem: (k) => (k in d ? d[k] : null), setItem: (k, v) => { d[k] = String(v); }, removeItem: (k) => { delete d[k]; } };
};

test('only_dfy_dot_keys_are_removed', () => {
  assert.equal(RESET_PREFIX, 'dfy.');
  const st = fakeStorage({ 'dfy.projects.v1': '[]', 'dfy.profile.v1': '{}', 'dfy.anything.else': '1', 'designforyou.theme': 'light', 'designforyou.preferences': '{}', other: 'x', dfy: 'no dot', 'my.dfy.key': 'y', DFY_x: 'z' });
  const removed = resetAll(st);
  assert.deepEqual(removed.sort(), ['dfy.anything.else', 'dfy.profile.v1', 'dfy.projects.v1']);
  assert.deepEqual(Object.keys(st.d).sort(), ['DFY_x', 'designforyou.preferences', 'designforyou.theme', 'dfy', 'my.dfy.key', 'other']);
});

test('removing_while_looping_does_not_skip_neighbouring_dfy_keys', () => {
  const st = fakeStorage({ 'dfy.a': '1', 'dfy.b': '2', 'dfy.c': '3', 'dfy.d': '4' });
  assert.equal(resetAll(st).length, 4);
  assert.equal(st.length, 0);
});

test('a_key_that_refuses_to_go_does_not_stop_the_others', () => {
  const st = fakeStorage({ 'dfy.a': '1', 'dfy.b': '2', keep: '3' });
  const original = st.removeItem;
  st.removeItem = (k) => { if (k === 'dfy.a') throw new Error('locked'); original(k); };
  assert.deepEqual(resetAll(st), ['dfy.b']);
  assert.deepEqual(Object.keys(st.d).sort(), ['dfy.a', 'keep']);
});

test('in_the_page_the_yes_button_leaves_non_dfy_keys_and_the_theme_alone', async () => {
  const app = await loadApp({ hash: '#/settings' });
  app.storage.setItem('dfy.projects.v1', '[]');
  app.storage.setItem('dfy.profile.v1', '{"name":"A","style":"not-sure"}');
  app.storage.setItem('designforyou.theme', 'light');
  app.storage.setItem('someone.else', 'keep me');
  app.click('#reset-demo');
  app.click('[data-act="reset-yes"]');
  assert.equal(app.storage.getItem('dfy.projects.v1'), null);
  assert.equal(app.storage.getItem('dfy.profile.v1'), null);
  assert.equal(app.storage.getItem('designforyou.theme'), 'light');
  assert.equal(app.storage.getItem('someone.else'), 'keep me');
  app.storage.removeItem('designforyou.theme'); app.storage.removeItem('someone.else');
});
