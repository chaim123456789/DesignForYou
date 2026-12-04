// C1: the Home top nav shows exactly Profile, Projects, Settings, and each goes to a placeholder page with a title.
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseHash } from '../docs/app/routes.js?v=B4';
import { screenHtml, breadcrumbHtml } from '../docs/app/views.js?v=B4';

const nav = (html) => /<nav id="top-nav"[^>]*>[\s\S]*?<\/nav>/.exec(html)[0];

test('home_nav_shows_exactly_profile_projects_settings', () => {
  const links = [...nav(screenHtml({ name: 'home' })).matchAll(/<a href="([^"]*)">([^<]*)<\/a>/g)].map((m) => [m[2], m[1]]);
  assert.deepEqual(links, [['Profile', '#/profile'], ['Projects', '#/projects'], ['Settings', '#/settings']]);
  // Still the same three when there are saved projects.
  const again = [...nav(screenHtml({ name: 'home' }, { savedProjects: [{ id: 'apartment', name: 'Apartment' }] })).matchAll(/<a [^>]*>([^<]*)<\/a>/g)].map((m) => m[1]);
  assert.deepEqual(again, ['Profile', 'Projects', 'Settings']);
});

test('home_nav_targets_are_pages_with_a_title', () => {
  for (const [hash, title] of [['#/profile', 'Profile'], ['#/projects', 'Projects'], ['#/settings', 'Settings']]) {
    const route = parseHash(hash);
    assert.notEqual(route.name, 'notfound', hash);
    const html = screenHtml(route);
    assert.match(html, new RegExp(`<h1[^>]*>${title}</h1>`));
    assert.match(breadcrumbHtml(route), new RegExp(`<li aria-current="page">${title}</li>`));
  }
  // M5: Profile and Settings are real pages now (form, Live AI line, reset), no longer placeholders.
  assert.match(screenHtml(parseHash('#/profile')), /<form id="profile-form"/);
  assert.match(screenHtml(parseHash('#/settings')), /Live AI: OFF in this demo/);
  assert.equal(parseHash('#/profile/x').name, 'notfound');
});
