// M13 (C17): on a sample the look is an in-memory view override. It is never stored and never written to the scene.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C19';
import { sampleScene, PROJECTS } from '../docs/app/data.js?v=C19';
import { exportFor } from '../docs/app/export.js?v=C19';
import { LOOKS } from '../docs/app/looks.js?v=C19';
import { resetSampleLooks } from '../docs/app/workspace-state.js?v=C19';

const chip = (id) => `[data-action="look"][data-id="${id}"]`;

test('a_sample_look_is_drawn_but_never_stored_or_written_to_the_scene', async () => {
  for (const sample of PROJECTS) {
    resetSampleLooks();
    const before = JSON.stringify(sampleScene(sample.id, 'living'));
    const storeBefore = JSON.stringify(globalThis.localStorage.length === undefined ? null : [...Array(globalThis.localStorage.length)].map((_, i) => globalThis.localStorage.key(i)));
    const app = await loadApp({ hash: `#/workspace/${sample.id}/living` });
    for (const l of LOOKS) {
      app.click(chip(l.id));
      assert.equal(app.$(chip(l.id)).attrs['aria-pressed'], 'true');
      assert.equal(app.$('#plan-svg').attrs['data-look-tint'], l.tint, 'Plan shows the tint');
    }
    assert.equal(JSON.stringify(sampleScene(sample.id, 'living')), before, 'sample scene unchanged');
    assert.equal(JSON.stringify(store.getScene(sample.id, 'living')), before, 'the store reads the original');
    assert.equal(store.list().length, 0, 'nothing was stored');
    const keys = JSON.stringify([...Array(globalThis.localStorage.length)].map((_, i) => globalThis.localStorage.key(i)));
    assert.equal(keys, storeBefore, 'no browser storage key was added');
    assert.deepEqual(JSON.parse(exportFor(sample.id).text).project.scenes.living, JSON.parse(before), 'Export has the original');
    assert.equal(store.updateScene(sample.id, 'living', (s) => s).ok, false, 'samples stay read-only');
  }
});

test('a_sample_look_shows_in_build_2d_and_build_3d_and_materials', async () => {
  resetSampleLooks();
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  app.click(chip('dark'));
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$('#plan-svg').attrs['data-look-tint'], LOOKS.find((l) => l.id === 'dark').tint);
  assert.ok(app.$('#plan-svg').querySelectorAll('.look-bg').length === 1);
  app.click('[data-action="build-view"][data-id="3d"]');
  assert.equal(app.$('#build-3d-svg').attrs['data-look-tint'], LOOKS.find((l) => l.id === 'dark').tint);
  assert.ok(app.$('#build-3d-svg').querySelectorAll('.look-bg').length === 1);
  assert.equal(app.$('#b3-floor').attrs.fill, '#4a4a4d');
  app.click('[data-action="select-step"][data-id="materials"]');
  assert.equal(app.$(chip('dark')).attrs['aria-pressed'], 'true', 'the chips are on Materials too');
  assert.ok(app.$('#preview-body').querySelectorAll('.look-bg').length === 1);
});

test('reset_restores_the_original_look_of_the_sample', async () => {
  const sample = 'apartment';
  const original = sampleScene(sample, 'living').finishes;
  const app = await loadApp({ hash: `#/workspace/${sample}/living` });
  const floorBefore = app.$('#plan-rect').attrs.fill;
  app.click(chip('dark'));
  assert.notEqual(app.$('#plan-rect').attrs.fill, floorBefore);
  resetSampleLooks(); // what a page reload does: the memory is empty again
  const again = await loadApp({ hash: `#/workspace/${sample}/living` });
  assert.equal(again.$('#plan-rect').attrs.fill, floorBefore);
  assert.deepEqual(sampleScene(sample, 'living').finishes, original);
});
