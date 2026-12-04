// M7 (C11) Part D: clicking a badge shows "<label> is not active in this demo." There is no agent logic.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C12';
import { AGENT_BADGES } from '../docs/app/config.js?v=C12';
import { sampleScene } from '../docs/app/data.js?v=C12';

test('every_badge_says_it_is_not_active', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  for (const b of AGENT_BADGES) {
    app.click(`[data-action="badge"][data-id="${b.id}"]`);
    assert.equal(app.$('#badge-note').textContent, `${b.label} is not active in this demo.`);
  }
  assert.equal(app.$('#badge-note').textContent, 'Budget is not active in this demo.');
});

test('the_message_is_replaced_by_the_next_click_and_the_focus_stays_on_the_badge', async () => {
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  app.click('[data-action="badge"][data-id="reviewer"]');
  assert.equal(app.$('#badge-note').textContent, 'Reviewer is not active in this demo.');
  assert.equal(app.doc.activeElement.attrs['data-id'], 'reviewer');
  app.click('[data-action="badge"][data-id="lighting"]');
  assert.equal(app.$('#badge-note').textContent, 'Lighting is not active in this demo.');
});

test('a_click_changes_nothing_in_the_project_the_scene_the_chat_or_the_step', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-sticker="sofa"]');
  const before = JSON.stringify(store.list());
  const hash = app.location.hash;
  for (const b of AGENT_BADGES) app.click(`[data-action="badge"][data-id="${b.id}"]`);
  assert.equal(JSON.stringify(store.list()), before);
  assert.equal(app.location.hash, hash);
  assert.equal(app.$$('#chat-list li').length, 0);
  assert.equal(app.$('[data-step="plan"]').hidden, false);
  assert.equal(app.$('#undo').disabled, false, 'no history entry was added or removed');
  store.resetAll();
});

test('samples_stay_untouched', async () => {
  const before = JSON.stringify(sampleScene('apartment', 'living'));
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  app.click('[data-action="badge"][data-id="coordinator"]');
  assert.equal(JSON.stringify(sampleScene('apartment', 'living')), before);
  assert.deepEqual(store.list(), []);
});

test('there_is_no_agent_logic_the_badge_code_only_sets_a_note', () => {
  const state = readFileSync(new URL('../docs/app/workspace-state.js', import.meta.url), 'utf8');
  const part = /case 'badge': \{[\s\S]*?\n    \}/.exec(state)[0];
  assert.doesNotMatch(part, /fetch|updateScene|projects\.|replyTo|skills|brain/i);
  assert.match(part, /is not active in this demo\./);
});

test('the_page_reads_nothing_from_the_badge_ids_apart_from_the_click', () => {
  const views = readFileSync(new URL('../docs/app/views.js', import.meta.url), 'utf8');
  assert.match(views, /data-action="badge"/);
  assert.doesNotMatch(views.replace(/\/\/.*$/gm, ''), /Skills Brain|agentRun|runAgent/);
});
