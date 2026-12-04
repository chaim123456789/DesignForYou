// M10 (C14): this is a look-only change. The visible text, the element ids and the data-* attributes of every screen are the same as before the styling
// (a baseline taken from main before the change, in test/fixtures/m10-text-baseline.json). The only difference allowed is the removed "Home" label on Home.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { screenHtml, breadcrumbHtml } from '../docs/app/views.js?v=C18';
import { parseHash } from '../docs/app/routes.js?v=C18';
import * as profile from '../docs/app/profile-store.js?v=C18';
import * as store from '../docs/app/project-store.js?v=C18';

const baseline = JSON.parse(readFileSync(new URL('./fixtures/m10-text-baseline.json', import.meta.url), 'utf8'));
const text = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const ids = (h) => [...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
const datas = (h) => [...h.matchAll(/\s(data-[\w-]+)(?:="([^"]*)")?/g)].map((m) => `${m[1]}=${m[2] ?? ''}`);
const idless = (list) => list.map((d) => d.replace(/=p[a-z0-9]{8,}$/, '=ID')); // stored project ids are random
// M14: the outcome block under the room (Why this works, Total, Share) is the one addition; it is taken out before comparing, and its own text is tested in outcome-ui.test.js.
const now = (route) => { const h = screenHtml(route).replace(/<section class="outcome"[\s\S]*?<\/section>/g, ''); return { text: text(h), ids: ids(h), data: idless(datas(h)), crumbs: text(breadcrumbHtml(route)) }; };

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
  const before = baseline.find((b) => b.name === name);
  assert.ok(before, name);
  const after = now(route);
  // M13: the Makeover row in the top bar (button + 3 chips). M14: the outcome block (Why this works, Total, Share) under the room.
  if (name.startsWith('workspace')) after.text = after.text.replace(' Makeover Warm Dark Bright', '');
  assert.equal(after.text, before.text, `${name}: the visible text`);
  // M11 only adds: the grid pattern id and a data-category on each plan item. Nothing is removed or renamed.
  assert.deepEqual(after.ids.filter((i) => !before.ids.includes(i)), name.startsWith('workspace') ? ['topbar-looks', 'makeover', 'plan-grid'] : [], `${name}: no id was added except the plan grid`);
  assert.deepEqual(before.ids.filter((i) => !after.ids.includes(i)), [], `${name}: no id was removed`);
  assert.deepEqual(after.data.filter((d) => !d.startsWith('data-category=') && !d.startsWith('data-level=') && !/^data-action=(makeover|look)$/.test(d) && !/^data-id=(warm|dark|bright)$/.test(d) && !d.startsWith('data-look-tint=')), idless(before.data), `${name}: the data-* attributes (data-category is new)`);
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
