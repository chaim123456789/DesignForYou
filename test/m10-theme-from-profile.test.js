// M10 (C14) Part F: the app root (the html element) gets data-theme from the saved profile style:
// Warm timeless gives warm, Dark luxury gives dark, anything else gives warm.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import { themeForProfile, THEMES, DEFAULT_THEME } from '../docs/app/theme.js?v=C18';
import { saveProfile } from '../docs/app/profile-store.js?v=C18';
import { resetAll } from '../docs/app/project-store.js?v=C18';
import * as store from '../docs/app/project-store.js?v=C18';

const theme = (app) => app.doc.documentElement.getAttribute('data-theme');
const choose = (app, value) => { for (const r of app.$$('#profile-form input[name="style"]')) r.checked = r.attrs.value === value; };

test('the_pure_mapping', () => {
  assert.deepEqual(THEMES, ['warm', 'dark']);
  assert.equal(DEFAULT_THEME, 'warm');
  assert.equal(themeForProfile({ name: '', style: 'warm-timeless' }), 'warm');
  assert.equal(themeForProfile({ name: '', style: 'dark-luxury' }), 'dark');
  assert.equal(themeForProfile({ name: 'A', style: 'not-sure' }), 'warm');
  for (const odd of [null, undefined, {}, { style: 'gothic' }, { style: 7 }, 'dark-luxury', [], { style: '__proto__' }, { style: 'toString' }]) assert.equal(themeForProfile(odd), 'warm', String(odd));
});

test('no_profile_gives_warm_when_the_app_starts', async () => {
  resetAll();
  const app = await loadApp({ hash: '#/home' });
  assert.equal(theme(app), 'warm');
});

test('a_saved_dark_luxury_profile_gives_dark_on_the_next_start_and_warm_timeless_gives_warm', async () => {
  resetAll();
  saveProfile({ name: '', style: 'dark-luxury' });
  assert.equal(theme(await loadApp({ hash: '#/home' })), 'dark');
  saveProfile({ name: '', style: 'warm-timeless' });
  assert.equal(theme(await loadApp({ hash: '#/projects' })), 'warm');
  saveProfile({ name: 'A', style: 'not-sure' });
  assert.equal(theme(await loadApp({ hash: '#/settings' })), 'warm');
  resetAll();
});

test('saving_the_profile_changes_the_theme_at_once_without_a_reload', async () => {
  resetAll();
  const app = await loadApp({ hash: '#/profile' });
  assert.equal(theme(app), 'warm');
  choose(app, 'dark-luxury'); app.submit('#profile-form');
  assert.equal(theme(app), 'dark');
  assert.equal(app.$('#profile-status').textContent, 'Profile saved');
  choose(app, 'warm-timeless'); app.submit('#profile-form');
  assert.equal(theme(app), 'warm');
  choose(app, 'dark-luxury'); app.submit('#profile-form');
  choose(app, 'not-sure'); app.submit('#profile-form');
  assert.equal(theme(app), 'warm');
  resetAll();
});

test('the_theme_follows_the_route_and_reset_demo_data_goes_back_to_warm', async () => {
  resetAll();
  saveProfile({ name: '', style: 'dark-luxury' });
  const own = store.create({ name: 'Mine', rooms: ['living'] }).project; // M11: a sample workspace has its own theme, so a project of your own is used here
  const app = await loadApp({ hash: `#/workspace/${own.id}/living` });
  assert.equal(theme(app), 'dark');
  app.go('#/settings');
  app.click('#reset-demo'); app.click('[data-act="reset-yes"]');
  assert.equal(app.location.hash, '#/home');
  assert.equal(theme(app), 'warm');
});

test('a_failed_save_does_not_change_the_theme_and_only_known_theme_names_are_ever_set', async () => {
  resetAll();
  saveProfile({ name: '', style: 'dark-luxury' });
  const app = await loadApp({ hash: '#/profile' });
  app.type('#profile-name', 'x'.repeat(41));
  choose(app, 'warm-timeless');
  app.submit('#profile-form');
  assert.equal(theme(app), 'dark', 'the saved profile is still dark luxury');
  assert.ok(THEMES.includes(theme(app)));
  resetAll();
});
