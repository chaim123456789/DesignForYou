// M4 (C8) Part C: the Materials step has a library with exactly four tabs, a read-only preview and Applied finishes. The route does not change.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C17';
import { parseHash } from '../docs/app/routes.js?v=C17';

const mk = (size = true) => { const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project; if (size) store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' }); return p; };

test('exactly_four_tabs_in_order_and_inspiration_is_open_first', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="materials"]');
  const tabs = app.$$('[data-step="materials"] [data-action="materials-tab"]');
  assert.deepEqual(tabs.map((t) => t.textContent), ['Inspiration', 'Furniture', 'Materials', 'Ready Prompts']);
  assert.equal(app.$('[data-action="materials-tab"][data-id="inspiration"]').attrs['aria-pressed'], 'true');
  assert.equal(app.$('#materials-tab-body').attrs['data-tab'], 'inspiration');
  store.remove(p.id);
});

test('each_tab_shows_its_own_content', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="materials"]');
  assert.equal(app.$$('#inspiration-list li').length, 8);
  app.click('[data-action="materials-tab"][data-id="furniture"]');
  assert.equal(app.$$('#furniture-list li').length, 7);
  assert.equal(app.$('#inspiration-list'), null);
  app.click('[data-action="materials-tab"][data-id="materials"]');
  assert.equal(app.$$('.swatch').length, 13);
  app.click('[data-action="materials-tab"][data-id="prompts"]');
  assert.equal(app.$$('#prompt-list li').length, 8);
  assert.equal(app.$('[data-action="materials-tab"][data-id="prompts"]').attrs['aria-pressed'], 'true');
  store.remove(p.id);
});

test('three_regions_and_a_read_only_preview_and_the_applied_finishes_title', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="materials"]');
  assert.deepEqual(app.$('#materials-regions').children.map((r) => r.attrs['data-region']), ['library', 'preview', 'applied']);
  assert.equal(app.$('[data-region="applied"] h4').textContent, 'Applied finishes');
  assert.ok(app.$('#preview-svg'));
  assert.equal(app.$$('[data-region="preview"] [data-item]').length, 0, 'nothing in the preview can be picked up');
  assert.equal(app.$$('[data-region="preview"] button').length, 0);
  store.remove(p.id);
});

test('the_route_and_the_three_steps_stay_the_same', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  const hash = app.location.hash;
  app.click('[data-action="select-step"][data-id="materials"]');
  app.click('[data-action="materials-tab"][data-id="prompts"]');
  assert.equal(app.location.hash, hash);
  assert.deepEqual(parseHash(hash), { name: 'workspace', project: p.id, room: 'living' });
  assert.deepEqual(app.$$('.steps button').map((b) => b.textContent), ['Plan', 'Build', 'Materials']);
  store.remove(p.id);
});

test('a_sample_says_make_my_own_copy_and_a_room_without_size_says_set_the_size', async () => {
  const sample = await loadApp({ hash: '#/workspace/apartment/living' });
  sample.click('[data-action="select-step"][data-id="materials"]');
  assert.equal(sample.$('#materials-note').textContent, 'Sample project. Make my own copy to edit.');
  const p = mk(false);
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="materials"]');
  assert.equal(app.$('#materials-note').textContent, 'Set the room size in Plan first');
  assert.equal(app.$('#preview-waiting').textContent, 'Waiting for size');
  store.remove(p.id);
});
