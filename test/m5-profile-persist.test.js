// M5 (C9) Part A: Save shows "Profile saved" and a reload keeps the profile.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import { resetAll } from '../docs/app/project-store.js?v=C19';

const checkedValue = (app) => app.$$('#profile-form input[name="style"]').filter((r) => r.checked).map((r) => r.attrs.value);
const choose = (app, value) => { for (const r of app.$$('#profile-form input[name="style"]')) r.checked = r.attrs.value === value; };

test('save_shows_profile_saved_and_writes_dfy_profile_v1', async () => {
  resetAll();
  const app = await loadApp({ hash: '#/profile' });
  assert.equal(app.$('#profile-status').textContent, '');
  app.type('#profile-name', 'Lena');
  choose(app, 'dark-luxury');
  app.submit('#profile-form');
  assert.equal(app.$('#profile-status').textContent, 'Profile saved');
  assert.deepEqual(JSON.parse(app.storage.getItem('dfy.profile.v1')), { name: 'Lena', style: 'dark-luxury' });
  resetAll();
});

test('a_reload_keeps_the_name_and_the_style', async () => {
  resetAll();
  const first = await loadApp({ hash: '#/profile' });
  first.type('#profile-name', 'Lena');
  choose(first, 'warm-timeless');
  first.submit('#profile-form');
  const again = await loadApp({ hash: '#/profile' });
  assert.equal(again.$('#profile-name').attrs.value, 'Lena');
  assert.deepEqual(checkedValue(again), ['warm-timeless']);
  assert.equal(again.$('#profile-status').textContent, '', 'the saved message is for the save, not the reload');
  resetAll();
});

test('saving_again_changes_the_profile_and_the_message_goes_when_you_leave_the_page', async () => {
  resetAll();
  const app = await loadApp({ hash: '#/profile' });
  app.type('#profile-name', 'A');
  app.submit('#profile-form');
  app.type('#profile-name', 'B');
  choose(app, 'dark-luxury');
  app.submit('#profile-form');
  assert.deepEqual(JSON.parse(app.storage.getItem('dfy.profile.v1')), { name: 'B', style: 'dark-luxury' });
  app.go('#/settings'); app.go('#/profile');
  assert.equal(app.$('#profile-status').textContent, '');
  resetAll();
});
