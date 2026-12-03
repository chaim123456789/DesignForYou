// C1: only Living and Bedroom are offered as rooms.
import test from 'node:test';
import assert from 'node:assert/strict';
import { ROOMS } from '../docs/app/data.js?v=B4';
import { parseHash } from '../docs/app/routes.js?v=B4';
import { screenHtml } from '../docs/app/views.js?v=B4';

test('only_living_and_bedroom_are_offered', () => {
  assert.deepEqual(ROOMS.map((r) => r.name), ['Living', 'Bedroom']);
  for (const id of ['apartment', 'villa']) {
    const html = screenHtml({ name: 'project', project: id });
    assert.deepEqual([...html.matchAll(/<strong>([^<]*)<\/strong>/g)].map((m) => m[1]), ['Living', 'Bedroom']);
    assert.equal((html.match(/data-room=/g) || []).length, 2);
  }
});

test('other_room_types_do_not_resolve', () => {
  for (const room of ['kitchen', 'bathroom', 'study', 'hall', 'dining']) {
    assert.equal(parseHash(`#/workspace/apartment/${room}`).name, 'notfound', room);
  }
  assert.equal(parseHash('#/workspace/apartment/living').name, 'workspace');
  assert.equal(parseHash('#/workspace/apartment/bedroom').name, 'workspace');
});
