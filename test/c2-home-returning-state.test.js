// C2: with one or more stored projects, Home shows "Create a project" and a "Your projects" list that links to each project.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as store from '../docs/app/project-store.js?v=C20';
import { screenHtml } from '../docs/app/views.js?v=C20';

test('returning_home_follows_the_store', () => {
  assert.doesNotMatch(screenHtml({ name: 'home' }), /Your projects/);
  const a = store.create({ name: 'Flat <b>one</b>', rooms: ['living'] }).project;
  const html = screenHtml({ name: 'home' });
  assert.match(html, /<strong>Create a project<\/strong>/);
  assert.doesNotMatch(html, /Create your first project/);
  const list = /<section id="your-projects"[^>]*>[\s\S]*?<\/section>/.exec(html)[0];
  assert.match(list, /<h2>Your projects<\/h2>/);
  assert.ok(list.includes(`href="#/project/${a.id}"`));
  assert.ok(list.includes('Flat &lt;b&gt;one&lt;/b&gt;'), 'names are escaped');
  assert.doesNotMatch(list, /<b>/);
  const b = store.create({ name: 'Second', rooms: ['bedroom'] }).project;
  const two = /<section id="your-projects"[^>]*>[\s\S]*?<\/section>/.exec(screenHtml({ name: 'home' }))[0];
  assert.ok(two.includes(`#/project/${a.id}`) && two.includes(`#/project/${b.id}`));
  store.remove(a.id); store.remove(b.id);
  assert.match(screenHtml({ name: 'home' }), /Create your first project/, 'back to first-time once the store is empty');
});
