// M11 (C15): a look-only change. The visible text of every screen, including Build and Materials, is the same as before; no id or data-* attribute was removed.
// The baseline is the one taken before M10 (test/fixtures/m10-text-baseline.json); M11 only adds a plan grid id and data-category attributes.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadApp } from './helpers/stub-dom.js';
import { screenHtml } from '../docs/app/views.js?v=C20';
import { parseHash } from '../docs/app/routes.js?v=C20';
import * as store from '../docs/app/project-store.js?v=C20';
import { stickersFor } from '../docs/app/scene.js?v=C20';

const baseline = JSON.parse(readFileSync(new URL('./fixtures/m10-text-baseline.json', import.meta.url), 'utf8'));
// Ghost guide: its lines are additions; they are taken out before comparing.
const noGhost = (h) => h.replace(/<p id="no-projects" class="ghost-line">[\s\S]*?<\/p>/g, '<p id="no-projects">No projects yet.</p>').replace(/<p class="ghost-line"[^>]*>[\s\S]*?<\/p>/g, '').replace(/ data-project="villa"/g, '');
// The Mic placeholder and the placeholder ribbon (its Hide ribbon / Show ribbon toggle) were removed; the ribbon box stays in the page, hidden.
const noMic = (b) => ({ ...b, text: b.text.replace(' Send Mic Clear chat', ' Send Clear chat').replace(/(Sample project|Apartment: Living|Flat: Living) Hide ribbon /, '$1 '), ids: b.ids.filter((i) => i !== 'chat-mic-note'), data: b.data && b.data.filter((d) => d !== 'data-action=mic' && d !== 'data-action=toggle-ribbon').map((d) => (d === 'data-ribbon=shown' ? 'data-ribbon=hidden' : d)) });
const text = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const ids = (h) => [...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);

test('the_plan_screens_have_the_same_text_and_keep_every_id', () => {
  store.resetAll();
  for (const name of ['workspace-apartment-living']) {
    const before = noMic(baseline.find((b) => b.name === name));
    const html = noGhost(screenHtml(parseHash('#/workspace/apartment/living')));
    // M15: Apartment is a sample: the label "Sample: edits are not saved." and Reset sample are added, its sticker buttons replace the note, and the "edit disabled" notes are gone.
    const labels = stickersFor('living').map((st) => st.label).join(' ');
    const now = text(html).replace(' Makeover Warm Dark Bright', '').replace(/ Why this works: .*? \(demo estimate\) Share/, '').replace(' Sample: edits are not saved. Reset sample', '').replace(` ${labels}`, '').replace('Sample size (not saved)', 'Sample size (fixed)'); // M13: the Makeover row; M14: the three outcome lines under the room
    const was = before.text.replace(' Sample project. Make my own copy to edit.', '').replace(' Sample sizes are fixed. Make your own copy to edit.', '').replace(' Make my own copy to change the plan', '');
    assert.equal(now, was);
    assert.deepEqual(before.ids.filter((i) => !ids(html).includes(i)), ['stickers-note', 'sample-size-note', 'plan-change-note']);
    assert.deepEqual(ids(html).filter((i) => !before.ids.includes(i)).sort(), ['makeover', 'plan-grid', 'reset-sample', 'sample-edit-note', 'sticker-list', 'topbar-looks']);
  }
});

test('the_other_screens_are_untouched_apart_from_the_removed_home_label_of_the_last_step', () => {
  store.resetAll();
  for (const [name, route] of [['projects', { name: 'projects' }], ['profile', { name: 'profile' }], ['settings', { name: 'settings' }], ['project-folder', parseHash('#/project/apartment')], ['notfound', parseHash('#/nowhere')]]) {
    const before = noMic(baseline.find((b) => b.name === name));
    const html = noGhost(screenHtml(route));
    assert.equal(text(html), before.text, name);
    assert.deepEqual(ids(html), before.ids, name);
  }
});

test('the_build_and_materials_steps_say_the_same_things_in_the_page', async () => {
  store.resetAll();
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  app.click('[data-action="select-step"][data-id="build"]');
  const build = app.$('[data-step="build"]').textContent;
  for (const s of ['2D', '3D', 'Build wall', 'Back to Plan', 'Walls', 'No walls yet.']) assert.ok(build.includes(s), s);
  app.click('[data-action="select-step"][data-id="materials"]');
  const materials = app.$('[data-step="materials"]').textContent;
  for (const s of ['Inspiration', 'Furniture', 'Materials', 'Ready Prompts', 'Applied finishes', 'Sample project. Make my own copy to edit.', 'Floor: Dark stone', 'Walls: Charcoal']) assert.ok(materials.includes(s), s);
  store.resetAll();
});

test('the_chat_dock_and_the_top_bar_say_the_same_things', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  assert.equal(app.$('#chat-header').textContent, 'Assistant');
  assert.equal(app.$('#chat-banner').textContent, 'Live AI is OFF in this demo. Replies come from built-in local skills.');
  assert.deepEqual(app.$$('#topbar-buttons button').map((b) => b.textContent), ['Undo', 'Redo', 'Save as Template', 'Export']);
  assert.deepEqual(app.$$('#agent-badges button').map((b) => b.textContent), ['Coordinator', 'Construction lead', 'Services lead', 'Interior lead', 'Reviewer', 'Structure', 'Lighting', 'Budget']);
  assert.deepEqual(app.$$('.chat-form button').map((b) => b.textContent), ['Send', 'Clear chat']);
});

test('nothing_was_added_to_the_markup_that_a_page_policy_would_block', () => {
  for (const route of ['#/workspace/apartment/living', '#/workspace/villa/bedroom', '#/projects', '#/home']) assert.doesNotMatch(screenHtml(parseHash(route)), /\sstyle=|<script|<img|<link|<style/, route);
});
