// M7 (C11) Part D, changed in M14 (C18): clicking a badge shows one local line worked out from the scene (outcome.js). There is no agent logic and no live AI.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C18';
import { AGENT_BADGES } from '../docs/app/config.js?v=C18';
import { sampleScene } from '../docs/app/data.js?v=C18';
import { badgeLine, BADGE_PANEL_LABEL } from '../docs/app/outcome.js?v=C18';

const line = (app) => app.$('#badge-note .badge-line').textContent;

test('every_badge_shows_its_one_local_line_and_the_panel_label', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  const project = { id: 'apartment', roomSizes: { living: { w: 5, l: 4, h: 2.6 } } };
  for (const b of AGENT_BADGES) {
    app.click(`[data-action="badge"][data-id="${b.id}"]`);
    assert.equal(line(app), badgeLine(b.id, project, 'living', sampleScene('apartment', 'living')));
    assert.equal(app.$('#badge-note .badge-panel-label').textContent, BADGE_PANEL_LABEL);
  }
  assert.match(line(app), /^Placed \d+ items, total £[\d,]+\.$/, 'the last badge is Budget');
});

test('the_line_is_replaced_by_the_next_click_and_the_focus_stays_on_the_badge', async () => {
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  app.click('[data-action="badge"][data-id="reviewer"]');
  assert.equal(line(app), 'No problems found.');
  assert.equal(app.doc.activeElement.attrs['data-id'], 'reviewer');
  app.click('[data-action="badge"][data-id="lighting"]');
  assert.equal(line(app), 'Light tint follows the Dark Luxury look.');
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

test('there_is_no_agent_logic_the_badge_code_only_remembers_which_badge', () => {
  const state = readFileSync(new URL('../docs/app/workspace-state.js', import.meta.url), 'utf8');
  const part = /case 'badge': \{[\s\S]*?\n    \}/.exec(state)[0];
  assert.doesNotMatch(part, /fetch|updateScene|projects\.|replyTo|skills|brain/i);
  assert.doesNotMatch(part, /is not active in this demo/);
  assert.match(part, /state\.badgeId = badge\.id/);
});

test('the_page_reads_nothing_from_the_badge_ids_apart_from_the_click', () => {
  const views = readFileSync(new URL('../docs/app/views.js', import.meta.url), 'utf8');
  assert.match(views, /data-action="badge"/);
  assert.doesNotMatch(views.replace(/\/\/.*$/gm, ''), /Skills Brain|agentRun|runAgent/);
});
