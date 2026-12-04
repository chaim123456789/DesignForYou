// M5 (C9): the real app.js against the real app.html: Home to Profile, fill the form, save, go back Home, then Projects.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import { resetAll } from '../docs/app/project-store.js?v=C15';

test('home_card_opens_profile_save_goes_back_home_and_projects_shows_the_suggestion', async () => {
  resetAll();
  const app = await loadApp({ hash: '#/home' });
  assert.equal(app.$('#card-profile strong').textContent, 'Start your profile');
  app.go(app.$('#card-profile').attrs.href);
  assert.equal(app.location.hash, '#/profile');
  assert.equal(app.$('#screen-heading').textContent, 'Profile');
  app.type('#profile-name', ' Ivy ');
  for (const r of app.$$('#profile-form input[name="style"]')) r.checked = r.attrs.value === 'dark-luxury';
  const event = app.submit('#profile-form');
  assert.equal(event.defaultPrevented, true);
  assert.equal(app.$('#profile-status').textContent, 'Profile saved');
  assert.equal(app.location.hash, '#/profile', 'the route does not change');
  app.go('#/home');
  assert.equal(app.$('#welcome').textContent, 'Welcome, Ivy');
  assert.equal(app.$('#card-profile strong').textContent, 'Edit your profile');
  app.go('#/projects');
  assert.equal(app.$('[data-sample="villa"] .suggested-label').textContent, 'Suggested for your style');
  assert.equal(app.$('[data-sample="apartment"] .suggested-label'), null);
  resetAll();
});

test('the_nav_links_still_reach_profile_projects_and_settings_and_the_breadcrumb_is_right', async () => {
  const app = await loadApp({ hash: '#/home' });
  assert.deepEqual(app.$$('#top-nav a').map((a) => [a.textContent, a.attrs.href]), [['Profile', '#/profile'], ['Projects', '#/projects'], ['Settings', '#/settings']]);
  app.go('#/profile');
  assert.deepEqual(app.crumbs.querySelectorAll('li').map((l) => l.textContent), ['Home', 'Profile']);
  app.go('#/settings');
  assert.deepEqual(app.crumbs.querySelectorAll('li').map((l) => l.textContent), ['Home', 'Settings']);
});

test('a_failed_save_puts_the_focus_on_the_name_box', async () => {
  resetAll();
  const app = await loadApp({ hash: '#/profile' });
  app.type('#profile-name', 'y'.repeat(50));
  app.submit('#profile-form');
  assert.equal(app.doc.activeElement.id, 'profile-name');
  resetAll();
});
