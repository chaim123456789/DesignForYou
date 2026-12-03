// C1: Home has two cards. First-time (no saved projects): "Create your first project". Returning: "Create a project" and a "Your projects" list.
import test from 'node:test';
import assert from 'node:assert/strict';
import { screenHtml } from '../docs/app/views.js?v=B4';

const cardTitles = (html) => [...html.matchAll(/<a class="app-card" id="card-[a-z]+" href="[^"]*"><strong>([^<]*)<\/strong>/g)].map((m) => m[1]);

test('first_time_home_has_two_cards_and_no_projects_list', () => {
  for (const ctx of [undefined, {}, { savedProjects: [] }, { savedProjects: 'x' }]) {
    const html = screenHtml({ name: 'home' }, ctx);
    assert.deepEqual(cardTitles(html), ['Start your profile', 'Create your first project']);
    assert.doesNotMatch(html, /Your projects/);
  }
});

test('returning_home_has_two_cards_and_a_your_projects_list', () => {
  const html = screenHtml({ name: 'home' }, { savedProjects: [{ id: 'apartment', name: 'Apartment' }, { id: 'villa', name: 'Villa' }] });
  assert.deepEqual(cardTitles(html), ['Start your profile', 'Create a project']);
  assert.doesNotMatch(html, /Create your first project/);
  const list = /<section id="your-projects"[^>]*>[\s\S]*?<\/section>/.exec(html)[0];
  assert.match(list, /<h2>Your projects<\/h2>/);
  assert.deepEqual([...list.matchAll(/<strong>([^<]*)<\/strong>/g)].map((m) => m[1]), ['Apartment', 'Villa']);
  // The list comes after the cards.
  assert.ok(html.indexOf('id="your-projects"') > html.indexOf('id="card-create"'));
});
