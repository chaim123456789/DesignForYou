// M2: #/projects has two labelled sections: Your projects (stored only) and Sample projects (Apartment, Villa), each sample with a "Sample" label and an Open button.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as store from '../docs/app/project-store.js?v=C14';
import { screenHtml } from '../docs/app/views.js?v=C14';

const section = (html, id) => new RegExp(`<section id="${id}"[\\s\\S]*?</section>`).exec(html)[0];

test('three_labelled_sections_in_order', () => {
  const html = screenHtml({ name: 'projects' });
  assert.deepEqual([...html.matchAll(/<h2>([^<]*)<\/h2>/g)].map((m) => m[1]), ['Your projects', 'Sample projects', 'My templates']); // M6: My templates is the third section
  assert.ok(html.indexOf('id="your-projects"') < html.indexOf('id="sample-projects"'));
});

test('sample_section_has_apartment_and_villa_each_labelled_sample_with_open', () => {
  const samples = section(screenHtml({ name: 'projects' }), 'sample-projects');
  const items = samples.match(/<li data-sample="[^"]+">[\s\S]*?<\/li>/g);
  assert.deepEqual(items.map((i) => /data-sample="([^"]+)"/.exec(i)[1]), ['apartment', 'villa']);
  assert.match(items[0], /<strong>Apartment<\/strong><span>warm timeless<\/span>/);
  assert.match(items[1], /<strong>Villa<\/strong><span>dark luxury<\/span>/);
  for (const [i, id] of [[0, 'apartment'], [1, 'villa']]) {
    assert.match(items[i], /<span class="sample-label">Sample<\/span>/);
    assert.ok(items[i].includes(`href="#/project/${id}"`) && />Open<\/a>/.test(items[i]), `${id}: Open`);
  }
});

test('your_projects_holds_only_stored_projects', () => {
  const made = store.create({ name: 'Mine', rooms: ['living'] }).project;
  const html = screenHtml({ name: 'projects' });
  const mine = section(html, 'your-projects');
  assert.match(mine, /<strong>Mine<\/strong>/);
  assert.doesNotMatch(mine, /Apartment|Villa|Sample/);
  assert.doesNotMatch(section(html, 'sample-projects'), /Mine/);
  store.remove(made.id);
});
