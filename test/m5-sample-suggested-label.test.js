// M5 (C9) Part C: the sample that matches the preferred style shows "Suggested for your style" on the Projects page.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import { saveProfile } from '../docs/app/profile-store.js?v=C19';
import { resetAll } from '../docs/app/project-store.js?v=C19';

const labels = (app) => app.$$('#sample-list li').map((li) => [li.attrs['data-sample'], li.querySelectorAll('.suggested-label').map((l) => l.textContent)]);

test('warm_timeless_marks_apartment_only', async () => {
  resetAll(); saveProfile({ name: '', style: 'warm-timeless' });
  const app = await loadApp({ hash: '#/projects' });
  assert.deepEqual(labels(app), [['apartment', ['Suggested for your style']], ['villa', []]]);
  resetAll();
});

test('dark_luxury_marks_villa_only', async () => {
  resetAll(); saveProfile({ name: '', style: 'dark-luxury' });
  const app = await loadApp({ hash: '#/projects' });
  assert.deepEqual(labels(app), [['apartment', []], ['villa', ['Suggested for your style']]]);
  resetAll();
});

test('not_sure_yet_and_no_profile_mark_nothing', async () => {
  resetAll();
  const none = await loadApp({ hash: '#/projects' });
  assert.deepEqual(labels(none), [['apartment', []], ['villa', []]]);
  saveProfile({ name: 'A', style: 'not-sure' });
  const unsure = await loadApp({ hash: '#/projects' });
  assert.deepEqual(labels(unsure), [['apartment', []], ['villa', []]]);
  resetAll();
});

test('the_label_is_text_only_and_the_sample_buttons_are_unchanged', async () => {
  resetAll(); saveProfile({ name: '', style: 'dark-luxury' });
  const app = await loadApp({ hash: '#/projects' });
  const li = app.$('[data-sample="villa"]');
  assert.deepEqual(li.querySelectorAll('button, a').map((b) => b.textContent), ['Open', 'Make my own copy']);
  assert.equal(app.$$('#sample-list [data-act="delete"]').length, 0);
  resetAll();
});

test('changing_the_profile_changes_the_label', async () => {
  resetAll();
  const app = await loadApp({ hash: '#/profile' });
  for (const r of app.$$('#profile-form input[name="style"]')) r.checked = r.attrs.value === 'warm-timeless';
  app.submit('#profile-form');
  app.go('#/projects');
  assert.deepEqual(labels(app), [['apartment', ['Suggested for your style']], ['villa', []]]);
  resetAll();
});
