// M5 (C9) Part A: the profile store. Key dfy.profile.v1, try/catch around storage, in-memory fallback.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createProfileStore, PROFILE_KEY, DEFAULT_STYLE } from '../docs/app/profile-store.js?v=C19';

const fake = () => { const d = {}; return { d, getItem: (k) => (k in d ? d[k] : null), setItem: (k, v) => { d[k] = String(v); } }; };

test('nothing_is_saved_at_first_and_save_returns_the_profile', () => {
  const s = createProfileStore(fake());
  assert.equal(PROFILE_KEY, 'dfy.profile.v1');
  assert.equal(s.get(), null);
  const made = s.save({ name: '  Sam  ', style: 'dark-luxury' });
  assert.deepEqual(made, { ok: true, profile: { name: 'Sam', style: 'dark-luxury' } });
  assert.deepEqual(s.get(), { name: 'Sam', style: 'dark-luxury' });
});

test('it_writes_one_json_record_under_the_key_and_a_second_store_reads_it', () => {
  const st = fake();
  createProfileStore(st).save({ name: 'Ana', style: 'warm-timeless' });
  assert.deepEqual(Object.keys(st.d), ['dfy.profile.v1']);
  assert.deepEqual(JSON.parse(st.d[PROFILE_KEY]), { name: 'Ana', style: 'warm-timeless' });
  assert.deepEqual(createProfileStore(st).get(), { name: 'Ana', style: 'warm-timeless' });
});

test('an_empty_name_and_no_style_are_fine_and_the_style_defaults_to_not_sure', () => {
  const s = createProfileStore(fake());
  assert.deepEqual(s.save({}).profile, { name: '', style: DEFAULT_STYLE });
  assert.equal(DEFAULT_STYLE, 'not-sure');
});

test('a_get_returns_a_copy', () => {
  const s = createProfileStore(fake());
  s.save({ name: 'A', style: 'not-sure' });
  s.get().name = 'changed';
  assert.equal(s.get().name, 'A');
});

test('damaged_or_unknown_saved_data_reads_as_no_profile', () => {
  for (const text of ['{not json', '[]', '"x"', JSON.stringify({ name: 'x'.repeat(41), style: 'not-sure' }), JSON.stringify({ name: 'A', style: 'gothic' })]) {
    const st = fake(); st.d[PROFILE_KEY] = text;
    assert.equal(createProfileStore(st).get(), null, text);
  }
});

test('without_storage_or_when_storage_refuses_the_profile_is_kept_in_memory', () => {
  const none = createProfileStore(null);
  assert.equal(none.save({ name: 'M', style: 'not-sure' }).ok, true);
  assert.equal(none.get().name, 'M');
  assert.equal(none.inMemory, true);
  const refuses = createProfileStore({ getItem: () => null, setItem: () => { throw new Error('full'); } });
  assert.equal(refuses.save({ name: 'R', style: 'dark-luxury' }).ok, true);
  assert.deepEqual(refuses.get(), { name: 'R', style: 'dark-luxury' });
  assert.equal(refuses.inMemory, true);
  const broken = createProfileStore({ getItem: () => { throw new Error('no'); }, setItem() {} });
  assert.equal(broken.get(), null);
});
