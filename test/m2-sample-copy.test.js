// M2: "Make my own copy" makes a stored project "Copy of <sample name>" with the same rooms and sizes and empty scenes, then app.js goes to #/project/<id>.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as store from '../docs/app/project-store.js?v=C11';
import { PROJECTS, sampleScene } from '../docs/app/data.js?v=C11';
import { screenHtml } from '../docs/app/views.js?v=C11';

test('each_sample_has_a_copy_button', () => {
  const html = screenHtml({ name: 'projects' });
  for (const id of ['apartment', 'villa']) assert.ok(html.includes(`data-act="copy-sample" data-id="${id}"`) && html.includes('>Make my own copy</button>'), id);
});

test('copy_has_the_new_name_rooms_sizes_and_the_sample_scenes', () => {
  for (const sample of PROJECTS) {
    const made = store.copySample(sample.id);
    assert.equal(made.ok, true);
    const p = made.project;
    assert.equal(p.name, `Copy of ${sample.name}`);
    assert.deepEqual(p.rooms, sample.rooms);
    assert.deepEqual(p.roomSizes, sample.roomSizes);
    // M3: the copy also gets the sample's scenes (this assertion used to expect empty scenes).
    assert.deepEqual(Object.keys(p.scenes), sample.rooms);
    for (const room of sample.rooms) assert.deepEqual(p.scenes[room], sampleScene(sample.id, room));
    assert.ok(!['apartment', 'villa', 'sample-living'].includes(p.id));
    assert.deepEqual(store.get(p.id), p);
    store.remove(p.id);
  }
});

test('the_copy_is_independent_of_the_sample', () => {
  const p = store.copySample('villa').project;
  assert.equal(store.setRoomSize(p.id, 'living', { w: '9', l: '8', h: '3' }).ok, true);
  assert.deepEqual(store.getRoomSize('villa', 'living'), { w: 7.5, l: 5.5, h: 3 });
  assert.deepEqual(store.getRoomSize(p.id, 'living'), { w: 9, l: 8, h: 3 });
  store.remove(p.id);
});

test('an_unknown_sample_makes_nothing', () => {
  assert.equal(store.copySample('sample-living').ok, false);
  assert.equal(store.copySample('castle').ok, false);
  assert.deepEqual(store.list(), []);
});

test('the_click_goes_to_the_new_project', () => {
  const app = readFileSync(new URL('../docs/app/app.js', import.meta.url), 'utf8');
  assert.match(app, /projects\.copySample\(id\)/);
  assert.match(app, /location\.hash = toHash\(\{ name: 'project', project: made\.project\.id \}\)/);
  assert.match(app, /'copy-sample'/);
});
