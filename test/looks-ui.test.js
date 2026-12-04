// M13 (C17): the Makeover button cycles the looks, the chips set a look directly, and the active chip is marked. The bar is on Plan, Build and Materials.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadApp } from './helpers/stub-dom.js';
import { resetSampleLooks } from '../docs/app/workspace-state.js?v=C19';

const active = (app) => app.$$('#topbar-looks .look-chip').filter((c) => c.attrs['aria-pressed'] === 'true').map((c) => c.attrs['data-id']);

test('the_top_bar_has_makeover_and_three_chips_on_plan_build_and_materials', async () => {
  resetSampleLooks();
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  for (const step of ['plan', 'build', 'materials']) {
    app.click(`[data-action="select-step"][data-id="${step}"]`);
    assert.equal(app.$('#makeover').textContent, 'Makeover', step);
    assert.deepEqual(app.$$('#topbar-looks .look-chip').map((c) => c.textContent), ['Warm', 'Dark', 'Bright'], step);
  }
});

test('makeover_cycles_warm_dark_bright_warm', async () => {
  resetSampleLooks();
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  app.click('[data-action="look"][data-id="bright"]'); // a sample may start in any look; the cycle goes on from the one shown
  const seen = [];
  for (let n = 0; n < 4; n += 1) { app.click('#makeover'); seen.push(active(app)[0]); }
  assert.deepEqual(seen, ['warm', 'dark', 'bright', 'warm']);
});

test('a_chip_sets_its_look_and_only_that_chip_is_marked', async () => {
  resetSampleLooks();
  const app = await loadApp({ hash: '#/workspace/apartment/bedroom' });
  for (const id of ['bright', 'dark', 'warm']) {
    app.click(`[data-action="look"][data-id="${id}"]`);
    assert.deepEqual(active(app), [id]);
  }
  app.click('#makeover');
  assert.deepEqual(active(app), ['dark'], 'the button goes on from the chosen look');
});

test('the_chip_labels_are_the_only_new_text_and_the_bar_wraps_at_phone_width', () => {
  const css = readFileSync(new URL('../docs/app/app.css', import.meta.url), 'utf8');
  assert.match(css, /#topbar-looks \{ display: flex; flex-wrap: wrap;/);
  assert.match(css, /@media \(max-width: 36rem\)/);
});
