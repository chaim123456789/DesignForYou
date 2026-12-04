// M14 (C18): under the room on Plan, Build and Materials: Why this works, Total, Share. The total follows the scene and the look.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C18';
import { resetSampleLooks } from '../docs/app/workspace-state.js?v=C18';
import { roomTotal, BADGE_PANEL_LABEL } from '../docs/app/outcome.js?v=C18';
import { AGENT_BADGES } from '../docs/app/config.js?v=C18';
import { sampleScene } from '../docs/app/data.js?v=C18';

const original = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
const setNavigator = (value) => Object.defineProperty(globalThis, 'navigator', { value, configurable: true, writable: true });
const restore = () => { if (original) Object.defineProperty(globalThis, 'navigator', original); else delete globalThis.navigator; };
const tick = () => new Promise((r) => setTimeout(r, 0));
const STEPS = ['plan', 'build', 'materials'];
const block = (app, step) => app.$(`[data-step="${step}"] [data-outcome="${step}"]`);
const total = (app, step) => block(app, step).querySelector('.outcome-total').textContent;
const money = (n) => `£${n.toLocaleString('en-GB')}`;

test('the_three_lines_show_on_plan_build_and_materials_for_both_samples', async () => {
  for (const hash of ['#/workspace/apartment/living', '#/workspace/villa/living', '#/workspace/villa/bedroom']) {
    resetSampleLooks();
    const app = await loadApp({ hash });
    for (const step of STEPS) {
      app.click(`[data-action="select-step"][data-id="${step}"]`);
      const b = block(app, step);
      assert.ok(b, `${hash} ${step}`);
      assert.match(b.querySelector('.outcome-why').textContent, /^Why this works: .+\.$/);
      assert.match(b.querySelector('.outcome-total').textContent, /^Total: £[\d,]+ \(demo estimate\)$/);
      assert.equal(b.querySelector('[data-action="share"]').textContent, 'Share');
    }
  }
});

test('the_why_follows_each_look_and_the_total_does_not_change_with_a_look', async () => {
  resetSampleLooks();
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  const t = money(roomTotal(sampleScene('apartment', 'living')));
  assert.match(block(app, 'plan').querySelector('.outcome-why').textContent, /Warm wood and soft light/);
  const seen = { dark: /Dark stone and charcoal/, bright: /Pale floors and white walls/, warm: /Warm wood/ };
  for (const id of ['dark', 'bright', 'warm']) {
    app.click(`[data-action="look"][data-id="${id}"]`);
    assert.match(block(app, 'plan').querySelector('.outcome-why').textContent, seen[id], id);
    assert.equal(total(app, 'plan'), `Total: ${t} (demo estimate)`);
  }
  resetSampleLooks();
  const villa = await loadApp({ hash: '#/workspace/villa/living' });
  assert.match(block(villa, 'plan').querySelector('.outcome-why').textContent, /Dark stone and charcoal/);
});

test('the_total_updates_when_items_are_added_moved_and_deleted', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(total(app, 'plan'), 'Total: £0 (demo estimate)');
  app.click('[data-sticker="sofa"]');
  const sofa = roomTotal(store.getScene(p.id, 'living'));
  assert.ok(sofa > 0);
  assert.equal(total(app, 'plan'), `Total: ${money(sofa)} (demo estimate)`);
  app.click('[data-sticker="armchair"]');
  const both = roomTotal(store.getScene(p.id, 'living'));
  assert.ok(both > sofa);
  assert.equal(total(app, 'plan'), `Total: ${money(both)} (demo estimate)`);
  for (const step of ['build', 'materials']) { app.click(`[data-action="select-step"][data-id="${step}"]`); assert.equal(total(app, step), `Total: ${money(both)} (demo estimate)`); }
  app.click('[data-action="select-step"][data-id="plan"]');
  app.click('[data-item]');
  app.click('#item-delete');
  assert.ok(roomTotal(store.getScene(p.id, 'living')) < both);
  assert.equal(total(app, 'plan'), `Total: ${money(roomTotal(store.getScene(p.id, 'living')))} (demo estimate)`);
  store.resetAll();
});

test('an_own_project_with_a_look_shows_that_look_and_without_one_a_plain_line', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.match(block(app, 'plan').querySelector('.outcome-why').textContent, /No look is applied yet/);
  app.click('[data-action="look"][data-id="bright"]');
  assert.match(block(app, 'plan').querySelector('.outcome-why').textContent, /Pale floors and white walls/);
  store.resetAll();
});

test('share_shows_Shared_Copied_or_the_selected_text', async (t) => {
  t.after(restore);
  resetSampleLooks();
  setNavigator({ share: async () => {} });
  let app = await loadApp({ hash: '#/workspace/villa/living' });
  app.click('[data-action="share"]');
  await tick();
  assert.equal(app.$('[data-step="plan"] .share-note').textContent, 'Shared');

  setNavigator({ clipboard: { writeText: async () => {} } });
  app = await loadApp({ hash: '#/workspace/villa/living' });
  app.click('[data-action="share"]');
  await tick();
  assert.equal(app.$('[data-step="plan"] .share-note').textContent, 'Copied');

  setNavigator({});
  app = await loadApp({ hash: '#/workspace/villa/living' });
  app.click('[data-action="share"]');
  await tick();
  assert.equal(app.$('[data-step="plan"] .share-note').textContent, 'Select and copy');
  const box = app.$('[data-step="plan"] .share-manual');
  assert.ok(box && 'readonly' in box.attrs);
  assert.match(box.textContent, /^Villa, Living\nLook: Dark Luxury\n/);
  assert.equal(app.doc.activeElement, box);
});

test('share_sends_the_tidy_text_and_changes_no_stored_data', async (t) => {
  t.after(restore);
  const sent = [];
  setNavigator({ share: async (d) => { sent.push(d); } });
  const before = JSON.stringify(store.list());
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  app.click('[data-action="select-step"][data-id="materials"]');
  app.click('[data-step="materials"] [data-action="share"]');
  await tick();
  assert.equal(sent.length, 1);
  assert.match(sent[0].text, /^Apartment, Living\nLook: Warm\nWarm wood and soft light make a cosy room\.\nItems: \d+\nTotal: £[\d,]+ \(demo estimate\)$/);
  assert.equal(app.$('[data-step="materials"] .share-note').textContent, 'Shared');
  assert.equal(JSON.stringify(store.list()), before);
});

test('every_badge_shows_one_local_line_with_the_label_and_no_not_active_text', async () => {
  resetSampleLooks();
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  assert.equal(app.$('#badge-note').textContent, '');
  assert.equal(app.$('.badge-panel-label'), null);
  for (const b of AGENT_BADGES) {
    app.click(`[data-action="badge"][data-id="${b.id}"]`);
    assert.ok(app.$('#badge-note .badge-line').textContent.length > 0, b.id);
    assert.equal(app.$('.badge-panel-label').textContent, BADGE_PANEL_LABEL);
    assert.doesNotMatch(app.screen.textContent, /is not active in this demo/);
  }
  assert.equal(BADGE_PANEL_LABEL, 'Local summary, not live AI');
});

test('the_badge_line_follows_the_scene_after_a_change', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="badge"][data-id="budget"]');
  assert.equal(app.$('#badge-note .badge-line').textContent, 'Placed 0 items, total £0.');
  app.click('[data-sticker="sofa"]');
  assert.match(app.$('#badge-note .badge-line').textContent, /^Placed 1 item, total £650\.$/);
  store.resetAll();
});

test('the_new_code_uses_no_network_and_no_live_ai_claim', () => {
  for (const f of ['outcome.js']) {
    const src = readFileSync(new URL(`../docs/app/${f}`, import.meta.url), 'utf8').replace(/\/\/.*$/gm, '');
    assert.doesNotMatch(src, /fetch\(|XMLHttpRequest|WebSocket|sendBeacon|import\(|https?:\/\//);
  }
});
