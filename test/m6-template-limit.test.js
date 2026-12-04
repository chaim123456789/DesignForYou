// M6 (C10) Part C: at most 20 templates. At the limit a clear message is shown and nothing is saved.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C19';
import { createTemplateStore, TEMPLATE_MAX, listTemplates, saveTemplate } from '../docs/app/template-store.js?v=C19';
import { emptyScene } from '../docs/app/scene.js?v=C19';

const input = (n) => ({ name: `T${n}`, room: 'living', size: { w: 5, l: 4, h: 2.6 }, scene: emptyScene('living') });

test('the_limit_is_20_and_the_21st_is_refused_with_a_message', () => {
  assert.equal(TEMPLATE_MAX, 20);
  const d = {};
  const t = createTemplateStore({ getItem: (k) => d[k] ?? null, setItem: (k, v) => { d[k] = v; } });
  for (let i = 1; i <= 20; i += 1) assert.equal(t.save(input(i)).ok, true, `template ${i}`);
  const over = t.save(input(21));
  assert.equal(over.ok, false);
  assert.equal(over.errors.limit, 'You have 20 templates. Delete one to save another.');
  assert.equal(t.list().length, 20);
});

test('after_a_delete_one_more_can_be_saved', () => {
  const t = createTemplateStore(null);
  for (let i = 1; i <= 20; i += 1) t.save(input(i));
  assert.equal(t.remove(t.list()[0].id), true);
  assert.equal(t.save(input(99)).ok, true);
  assert.equal(t.list().length, 20);
});

test('the_top_bar_shows_the_message_at_the_limit_and_keeps_the_typed_name', async () => {
  store.resetAll();
  for (let i = 1; i <= 20; i += 1) saveTemplate(input(i));
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  app.click('#template-open');
  app.type('#template-name', 'One too many');
  app.submit('#template-form');
  assert.equal(app.$('#template-error').textContent, 'You have 20 templates. Delete one to save another.');
  assert.equal(app.$('#template-name').attrs.value, 'One too many');
  assert.equal(listTemplates().length, 20);
  store.resetAll();
});

test('a_saved_list_longer_than_20_is_cut_to_20_on_load', () => {
  const d = {};
  const t = createTemplateStore({ getItem: (k) => d[k] ?? null, setItem: (k, v) => { d[k] = v; } });
  t.save(input(1));
  const one = JSON.parse(d['dfy.templates.v1'])[0];
  d['dfy.templates.v1'] = JSON.stringify(Array.from({ length: 25 }, (_, i) => ({ ...one, id: `t${i}` })));
  assert.equal(createTemplateStore({ getItem: (k) => d[k] ?? null, setItem() {} }).list().length, 20);
});
