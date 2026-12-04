// M5 (C9) Part B: Home shows "Welcome, <name>" and "Edit your profile" when a name is saved. The project states stay as they were.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import { saveProfile } from '../docs/app/profile-store.js?v=C14';
import * as store from '../docs/app/project-store.js?v=C14';
import { screenHtml } from '../docs/app/views.js?v=C14';

test('no_profile_shows_start_your_profile_and_no_welcome', () => {
  store.resetAll();
  const html = screenHtml({ name: 'home' });
  assert.match(html, /id="card-profile"[^>]*><strong>Start your profile<\/strong>/);
  assert.doesNotMatch(html, /Welcome,|Edit your profile/);
});

test('a_saved_name_gives_welcome_name_and_edit_your_profile', () => {
  store.resetAll();
  saveProfile({ name: 'Lena', style: 'not-sure' });
  const html = screenHtml({ name: 'home' });
  assert.match(html, /<p id="welcome">Welcome, Lena<\/p>/);
  assert.match(html, /id="card-profile"[^>]*><strong>Edit your profile<\/strong>/);
  assert.doesNotMatch(html, /Start your profile/);
  store.resetAll();
});

test('a_profile_with_no_name_keeps_start_your_profile', () => {
  store.resetAll();
  saveProfile({ name: '', style: 'dark-luxury' });
  const html = screenHtml({ name: 'home' });
  assert.match(html, /Start your profile/);
  assert.doesNotMatch(html, /Welcome,/);
  store.resetAll();
});

test('the_name_is_escaped', () => {
  store.resetAll();
  saveProfile({ name: '<b>"x"</b>', style: 'not-sure' });
  const html = screenHtml({ name: 'home' });
  assert.doesNotMatch(html, /<b>/);
  assert.match(html, /Welcome, &lt;b&gt;&quot;x&quot;&lt;\/b&gt;/);
  store.resetAll();
});

test('first_time_and_returning_project_states_are_unchanged_with_a_profile', () => {
  store.resetAll();
  saveProfile({ name: 'Lena', style: 'not-sure' });
  const first = screenHtml({ name: 'home' });
  assert.match(first, /<strong>Create your first project<\/strong>/);
  assert.doesNotMatch(first, /Your projects/);
  store.create({ name: 'Flat', rooms: ['living'] });
  const back = screenHtml({ name: 'home' });
  assert.match(back, /<strong>Create a project<\/strong>/);
  assert.match(back, /id="your-projects"/);
  assert.match(back, /Open sample Living project/);
  store.resetAll();
});

test('saving_in_the_page_then_going_home_shows_the_welcome', async () => {
  store.resetAll();
  const app = await loadApp({ hash: '#/profile' });
  app.type('#profile-name', 'Zed');
  app.submit('#profile-form');
  app.go('#/home');
  assert.equal(app.$('#welcome').textContent, 'Welcome, Zed');
  assert.equal(app.$('#card-profile strong').textContent, 'Edit your profile');
  assert.equal(app.$('#card-profile').attrs.href, '#/profile');
  store.resetAll();
});
