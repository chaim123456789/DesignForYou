// C2: an unknown project id shows "Project not found" with a link to #/home, and does not crash.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as store from '../docs/app/project-store.js?v=C19';
import { parseHash } from '../docs/app/routes.js?v=C19';
import { screenHtml, breadcrumbHtml } from '../docs/app/views.js?v=C19';

test('unknown_project_ids_show_project_not_found_with_a_home_link', () => {
  for (const hash of ['#/project/nope', '#/project/p-gone', '#/workspace/nope/living', '#/project/%3Cb%3E', '#/project/__proto__', '#/project/constructor']) {
    const route = parseHash(hash);
    assert.equal(route.name, 'notfound', hash);
    const html = screenHtml(route);
    assert.match(html, /<h1[^>]*>Project not found<\/h1>/, hash);
    assert.match(html, /<a class="app-button" href="#\/home">Go to Home<\/a>/, hash);
    assert.doesNotThrow(() => breadcrumbHtml(route));
  }
});

test('a_deleted_project_becomes_not_found', () => {
  const p = store.create({ name: 'Short lived', rooms: ['living'] }).project;
  assert.equal(parseHash(`#/project/${p.id}`).name, 'project');
  store.remove(p.id);
  assert.equal(screenHtml(parseHash(`#/project/${p.id}`)).includes('Project not found'), true);
  assert.equal(screenHtml(parseHash(`#/workspace/${p.id}/living`)).includes('Project not found'), true);
});

test('other_unknown_pages_keep_the_page_not_found_text', () => {
  assert.match(screenHtml(parseHash('#/nope')), /Page not found/);
});
