// M2 (C4): sample sizes are fixed demo values. The form is disabled with a note, "Sample project" is shown, and a sample never waits for size.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as store from '../docs/app/project-store.js?v=C19';
import { screenHtml } from '../docs/app/views.js?v=C19';
import { parseHash } from '../docs/app/routes.js?v=C19';

const FIXED = {
  apartment: { living: [5, 4, 2.6], bedroom: [4, 3.5, 2.6] },
  villa: { living: [7.5, 5.5, 3], bedroom: [5, 4.5, 2.8] },
};

test('the_fixed_demo_sizes', () => {
  for (const [id, rooms] of Object.entries(FIXED)) for (const [room, [w, l, h]] of Object.entries(rooms)) assert.deepEqual(store.getRoomSize(id, room), { w, l, h }, `${id} ${room}`);
});

test('a_sample_never_shows_waiting_for_size_and_draws_its_rectangle', () => {
  for (const [id, rooms] of Object.entries(FIXED)) for (const [room, [w, l]] of Object.entries(rooms)) {
    const html = screenHtml(parseHash(`#/workspace/${id}/${room}`));
    assert.doesNotMatch(html, /Waiting for size/, `${id} ${room}`);
    assert.match(html, /<svg id="plan-svg"/);
    assert.ok(html.includes(`${w} × ${l} m`), `${id} ${room} label`);
  }
});

test('the_form_is_enabled_on_a_sample_and_shows_the_sample_size', () => { // M15: was the_form_is_disabled_with_the_note
  const html = screenHtml(parseHash('#/workspace/villa/bedroom'));
  for (const key of ['w', 'l', 'h']) assert.doesNotMatch(html, new RegExp(`id="size-${key}"[^>]*disabled`));
  assert.match(html, /<button type="submit" id="size-save">Save size<\/button>/);
  assert.doesNotMatch(html, /sample-size-note|Sample sizes are fixed/);
  assert.match(html, /id="size-w"[^>]*value="5"/);
  assert.match(html, /id="size-h"[^>]*value="2.8"/);
});

test('the_store_itself_still_refuses_a_sample_size', () => { // M15: the page saves a sample size in memory (sample-session); the store never does
  const r = store.setRoomSize('apartment', 'living', { w: '9', l: '9', h: '3' });
  assert.equal(r.ok, false);
  assert.equal(r.errors.project, 'Sample sizes are fixed. Make your own copy to edit.');
  assert.deepEqual(store.getRoomSize('apartment', 'living'), { w: 5, l: 4, h: 2.6 });
  assert.deepEqual(store.list(), []);
});

test('the_workspace_says_sample_project_for_samples_only', () => {
  for (const hash of ['#/workspace/apartment/living', '#/workspace/villa/bedroom', '#/workspace/sample-living/living']) {
    const html = screenHtml(parseHash(hash));
    assert.match(html, /<\/h1><p id="sample-note" class="sample-label">Sample project<\/p>/, hash);
    assert.doesNotMatch(html, /Waiting for size/, hash);
  }
  const p = store.create({ name: 'Mine', rooms: ['living'] }).project;
  const mine = screenHtml(parseHash(`#/workspace/${p.id}/living`));
  assert.doesNotMatch(mine, /Sample project|sample-size-note|<input[^>]*id="size-[^>]*disabled|id="size-save"[^>]*disabled/); // M6: Undo and Redo are disabled with nothing to undo, so the check is on the size form
  store.remove(p.id);
});

test('a_copy_is_editable_and_not_a_sample', () => {
  const p = store.copySample('villa').project;
  const html = screenHtml(parseHash(`#/workspace/${p.id}/living`));
  assert.doesNotMatch(html, /Sample project|<input[^>]*id="size-[^>]*disabled|id="size-save"[^>]*disabled/); // M6: Undo and Redo may be disabled
  assert.match(html, /Size saved/);
  assert.match(html, /7\.5 × 5\.5 m/);
  store.remove(p.id);
});
