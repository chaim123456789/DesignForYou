// C2: #/projects lists the stored projects, each with a link to its page and Delete with an inline "Delete? Yes / No". A Create button is always there.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as store from '../docs/app/project-store.js?v=C10';
import { screenHtml } from '../docs/app/views.js?v=C10';

test('empty_store_shows_no_list_and_a_create_button', () => {
  const html = screenHtml({ name: 'projects' });
  assert.match(html, /<h1[^>]*>Projects<\/h1>/);
  assert.match(html, /<a class="app-button" id="create-project" href="#\/projects\?new">Create<\/a>/);
  assert.doesNotMatch(html, /data-project=/);
  assert.match(html, /No projects yet\./);
  const mine = /<section id="your-projects"[\s\S]*?<\/section>/.exec(html)[0];
  assert.doesNotMatch(mine, /Apartment|Villa|Sample/, 'M2: the samples are in their own section, not under Your projects');
});

test('stored_projects_are_listed_with_links_and_delete', () => {
  const a = store.create({ name: 'Alpha', rooms: ['living'] }).project;
  const b = store.create({ name: 'Beta', rooms: ['living', 'bedroom'] }).project;
  const html = screenHtml({ name: 'projects' });
  assert.equal((html.match(/data-project=/g) || []).length, 2);
  assert.ok(html.includes(`data-project="${a.id}" href="#/project/${a.id}"><strong>Alpha</strong>`));
  assert.ok(html.includes(`data-project="${b.id}" href="#/project/${b.id}"><strong>Beta</strong>`));
  assert.equal((html.match(/data-act="delete"/g) || []).length, 2);
  assert.doesNotMatch(html, /Delete\? /);
  assert.match(html, /id="create-project"/);
  // The question is inline, for one project only, and offers Yes and No.
  const ask = screenHtml({ name: 'projects' }, { confirmDelete: a.id });
  assert.equal((ask.match(/Delete\? /g) || []).length, 1);
  assert.ok(ask.includes(`data-act="delete-yes" data-id="${a.id}">Yes</button>`));
  assert.ok(ask.includes(`data-act="delete-no" data-id="${a.id}">No</button>`));
  assert.equal((ask.match(/data-act="delete"/g) || []).length, 1, 'the other project still shows Delete');
  // Yes removes it; No (nothing removed) leaves it.
  assert.equal(store.list().length, 2);
  assert.equal(store.remove(a.id), true);
  const after = screenHtml({ name: 'projects' });
  assert.doesNotMatch(after, /Alpha/);
  assert.match(after, /Beta/);
  store.remove(b.id);
});

test('delete_uses_no_window_confirm', () => {
  for (const f of ['app.js', 'views.js', 'project-store.js']) assert.doesNotMatch(readFileSync(new URL(`../docs/app/${f}`, import.meta.url), 'utf8').replace(/\/\/.*$/gm, ''), /\bconfirm\s*\(/, f);
});

test('the_create_form_shows_on_the_projects_page_when_asked', () => {
  assert.doesNotMatch(screenHtml({ name: 'projects' }), /<form/);
  assert.match(screenHtml({ name: 'projects', create: true }), /<form id="create-form"/);
});
