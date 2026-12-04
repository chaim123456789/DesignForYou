// M5 (C9) Part A: Display name is optional, trimmed, max 40. Preferred style is one of three. Errors show inline and nothing is saved.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import { validateProfile, NAME_MAX, getProfile } from '../docs/app/profile-store.js?v=C13';
import { resetAll } from '../docs/app/project-store.js?v=C13';

test('validateProfile_rules', () => {
  assert.equal(NAME_MAX, 40);
  assert.equal(validateProfile({ name: '', style: 'not-sure' }).ok, true, 'the name is optional');
  assert.equal(validateProfile({ name: 'x'.repeat(40), style: 'not-sure' }).ok, true);
  assert.equal(validateProfile({ name: 'x'.repeat(41), style: 'not-sure' }).ok, false);
  assert.equal(validateProfile({ name: `  ${'x'.repeat(40)}  `, style: 'not-sure' }).ok, true, 'the limit counts the trimmed name');
  assert.equal(validateProfile({ name: '  Sam ', style: 'not-sure' }).value.name, 'Sam');
  assert.equal(validateProfile({ name: 'A', style: 'gothic' }).ok, false);
  assert.match(validateProfile({ name: 'x'.repeat(41) }).errors.name, /40/);
  assert.equal(validateProfile(null).ok, true);
});

test('the_three_radios_are_there_with_the_agreed_labels_and_not_sure_is_the_start', async () => {
  const app = await loadApp({ hash: '#/profile' });
  const radios = app.$$('#profile-form input[name="style"]');
  assert.deepEqual(radios.map((r) => r.attrs.value), ['warm-timeless', 'dark-luxury', 'not-sure']);
  assert.deepEqual(app.$$('#profile-form label').filter((l) => l.querySelector('input')).map((l) => l.textContent.trim()), ['Warm timeless', 'Dark luxury', 'Not sure yet']);
  assert.deepEqual(radios.filter((r) => r.checked).map((r) => r.attrs.value), ['not-sure']);
  assert.equal(app.$('#profile-name').attrs.maxlength, undefined, 'the limit is an inline error, not a silent cut');
});

test('a_name_over_40_characters_shows_an_inline_error_keeps_the_text_and_saves_nothing', async () => {
  resetAll();
  const app = await loadApp({ hash: '#/profile' });
  app.type('#profile-name', 'x'.repeat(41));
  app.submit('#profile-form');
  assert.match(app.$('#profile-name-error').textContent, /40/);
  assert.equal(app.$('#profile-name').attrs['aria-invalid'], 'true');
  assert.equal(app.$('#profile-name').attrs.value, 'x'.repeat(41));
  assert.equal(app.$('#profile-status').textContent, '');
  assert.equal(getProfile(), null);
});

test('a_name_with_spaces_is_saved_trimmed', async () => {
  resetAll();
  const app = await loadApp({ hash: '#/profile' });
  app.type('#profile-name', '   Mia  ');
  app.submit('#profile-form');
  assert.deepEqual(getProfile(), { name: 'Mia', style: 'not-sure' });
  assert.equal(app.$('#profile-name').attrs.value, 'Mia');
  resetAll();
});
