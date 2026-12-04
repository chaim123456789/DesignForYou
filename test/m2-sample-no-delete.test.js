// M2: a sample has no Delete button, cannot be asked "Delete?", and cannot be removed from the store.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as store from '../docs/app/project-store.js?v=C18';
import { screenHtml } from '../docs/app/views.js?v=C18';

const samples = (html) => /<section id="sample-projects"[\s\S]*?<\/section>/.exec(html)[0];

test('no_delete_button_in_the_sample_section', () => {
  const p = store.create({ name: 'Mine', rooms: ['living'] }).project;
  const html = screenHtml({ name: 'projects' });
  assert.doesNotMatch(samples(html), /Delete|data-act="delete/);
  assert.equal((html.match(/data-act="delete"/g) || []).length, 1, 'only the stored project has Delete');
  store.remove(p.id);
});

test('asking_to_delete_a_sample_shows_nothing_and_removes_nothing', () => {
  for (const id of ['apartment', 'villa']) {
    assert.equal(screenHtml({ name: 'projects' }, { confirmDelete: id }).includes('Delete?'), false, id);
    assert.equal(store.remove(id), false, id);
  }
});
