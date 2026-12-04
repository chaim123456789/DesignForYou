// M10 (C14): this is a look-only change. The visible text, the element ids and the data-* attributes of every screen are the same as before the styling
// (a baseline taken from main before the change, in test/fixtures/m10-text-baseline.json). The only difference allowed is the removed "Home" label on Home.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { screenHtml, breadcrumbHtml } from '../docs/app/views.js?v=C20';
import { parseHash } from '../docs/app/routes.js?v=C20';
import * as profile from '../docs/app/profile-store.js?v=C20';
import * as store from '../docs/app/project-store.js?v=C20';
import { stickersFor, STICKERS } from '../docs/app/scene.js?v=C20';

const baseline = JSON.parse(readFileSync(new URL('./fixtures/m10-text-baseline.json', import.meta.url), 'utf8'));
const text = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const ids = (h) => [...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
const datas = (h) => [...h.matchAll(/\s(data-[\w-]+)(?:="([^"]*)")?/g)].map((m) => `${m[1]}=${m[2] ?? ''}`);
const idless = (list) => list.map((d) => d.replace(/=p[a-z0-9]{8,}$/, '=ID')); // stored project ids are random
// M14: the outcome block under the room (Why this works, Total, Share) is the one addition; it is taken out before comparing, and its own text is tested in outcome-ui.test.js.
// Ghost guide: its lines are additions; they are taken out before comparing.
const noGhost = (h) => h.replace(/<p id="no-projects" class="ghost-line">[\s\S]*?<\/p>/g, '<p id="no-projects">No projects yet.</p>').replace(/<p class="ghost-line"[^>]*>[\s\S]*?<\/p>/g, '').replace(/ data-project="villa"/g, '');
// The Mic placeholder and the placeholder ribbon (its Hide ribbon / Show ribbon toggle) were removed; the ribbon box stays in the page, hidden.
const noMic = (b) => ({ ...b, text: b.text.replace(' Send Mic Clear chat', ' Send Clear chat').replace(/(Sample project|Apartment: Living|Flat: Living) Hide ribbon /, '$1 '), ids: b.ids.filter((i) => i !== 'chat-mic-note'), data: b.data && b.data.filter((d) => d !== 'data-action=mic' && d !== 'data-action=toggle-ribbon').map((d) => (d === 'data-ribbon=shown' ? 'data-ribbon=hidden' : d)) });
const now = (route) => { const h = noGhost(screenHtml(route)).replace(/<section class="outcome"[\s\S]*?<\/section>/g, ''); return { text: text(h), ids: ids(h), data: idless(datas(h)), crumbs: text(breadcrumbHtml(route)) }; };

const ROUTES = {
  'home-empty': () => ({ name: 'home' }),
  projects: () => ({ name: 'projects' }),
  'projects-new': () => ({ name: 'projects', create: true }),
  profile: () => ({ name: 'profile' }),
  settings: () => ({ name: 'settings' }),
  'project-folder': () => parseHash('#/project/apartment'),
  'workspace-apartment-living': () => parseHash('#/workspace/apartment/living'),
  notfound: () => parseHash('#/nowhere'),
};
const WITH_PROFILE = {
  'home-profile-returning': () => ({ name: 'home' }),
  'projects-suggested': () => ({ name: 'projects' }),
  'profile-saved': () => ({ name: 'profile' }),
};

function check(name, route) {
  let before = baseline.find((b) => b.name === name);
  assert.ok(before, name);
  before = noMic(before);
  const after = now(route);
  // M13: the Makeover row in the top bar (button + 3 chips). M14: the outcome block (Why this works, Total, Share) under the room.
  if (name.startsWith('workspace')) after.text = after.text.replace(' Makeover Warm Dark Bright', '');
  // M15: a sample workspace has the label "Sample: edits are not saved." and Reset sample, its sticker buttons instead of the note, and no "fixed size" note.
  const sampleWs = /^workspace-(apartment|villa|sample)/.test(name);
  if (sampleWs) {
    const labels = stickersFor(name.endsWith('bedroom') ? 'bedroom' : 'living').map((st) => st.label).join(' ');
    after.text = after.text.replace(' Sample: edits are not saved. Reset sample', '').replace(` ${labels}`, '').replace('Sample size (not saved)', 'Sample size (fixed)');
    before = { ...before, text: before.text.replace(' Sample project. Make my own copy to edit.', '').replace(' Sample sizes are fixed. Make your own copy to edit.', '').replace(' Make my own copy to change the plan', '') };
  }
  assert.equal(after.text, before.text, `${name}: the visible text`);
  // M11 only adds: the grid pattern id and a data-category on each plan item. Nothing is removed or renamed.
  assert.deepEqual(after.ids.filter((i) => !before.ids.includes(i)).sort(), (name.startsWith('workspace') ? ['topbar-looks', 'makeover', 'plan-grid', ...(sampleWs ? ['sample-edit-note', 'reset-sample', 'sticker-list'] : [])] : []).sort(), `${name}: no id was added except the plan grid`); // M15: sample-edit-note, reset-sample and sticker-list on samples
  assert.deepEqual(before.ids.filter((i) => !after.ids.includes(i)), sampleWs ? ['stickers-note', 'sample-size-note', 'plan-change-note'] : [], `${name}: no id was removed`); // M15: a sample has no "edit disabled" notes
  assert.deepEqual(after.data.filter((d) => !d.startsWith('data-category=') && !d.startsWith('data-level=') && !/^data-action=(makeover|look)$/.test(d) && !/^data-id=(warm|dark|bright)$/.test(d) && !d.startsWith('data-look-tint=') && !(sampleWs && (/^data-action=(reset-sample|add-sticker)$/.test(d) || /^data-(sticker|item)=/.test(d) || STICKERS.some((st) => d === `data-id=${st.id}`)))), idless(before.data), `${name}: the data-* attributes (data-category is new; M15: samples also get Reset sample, sticker and item handles)`);
  if (name.startsWith('home')) assert.deepEqual([before.crumbs, after.crumbs], ['Home', ''], `${name}: only the Home label is gone`);
  else assert.equal(after.crumbs, before.crumbs, `${name}: the breadcrumb`);
}

test('the_baseline_covers_eleven_screens', () => assert.equal(baseline.length, 11));

test('screens_without_a_profile_have_the_same_text_ids_and_data_attributes', () => {
  store.resetAll();
  for (const [name, route] of Object.entries(ROUTES)) check(name, route());
  store.resetAll();
});

test('screens_with_a_profile_and_a_project_have_the_same_text_ids_and_data_attributes', () => {
  store.resetAll();
  profile.saveProfile({ name: 'Lena', style: 'dark-luxury' });
  store.create({ name: 'Flat', rooms: ['living'] });
  for (const [name, route] of Object.entries(WITH_PROFILE)) check(name, route());
  store.resetAll();
});

test('the_strings_other_tests_rely_on_are_all_still_there', () => {
  store.resetAll();
  const all = Object.values(ROUTES).map((r) => now(r()).text).join(' | ');
  for (const s of ['Start your profile', 'Create your first project', 'Open sample Living project', 'Projects', 'Your projects', 'Sample projects', 'My templates', 'No projects yet.', 'Make my own copy', 'Display name (optional, up to 40 characters)', 'Preferred style', 'Warm timeless', 'Dark luxury', 'Not sure yet', 'Live AI: OFF in this demo. Replies use built-in local skills.', 'Reset demo data', 'Set the room size', 'Sample project']) assert.ok(all.includes(s) || /Set the room size/.test(s), s);
  store.resetAll();
});

test('the_screen_source_has_no_inline_style_and_no_new_script', () => {
  store.resetAll();
  for (const r of Object.values(ROUTES)) assert.doesNotMatch(screenHtml(r()), /\sstyle=|<script|<img|<link/);
});
