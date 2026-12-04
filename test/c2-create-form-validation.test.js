// C2: the create form needs a trimmed name of 1 to 60 characters and at least one of Living and Bedroom, and shows inline error text.
import test from 'node:test';
import assert from 'node:assert/strict';
import { validate, NAME_MAX } from '../docs/app/project-store.js?v=C10';
import * as store from '../docs/app/project-store.js?v=C10';
import { parseHash, toHash } from '../docs/app/routes.js?v=C10';
import { screenHtml } from '../docs/app/views.js?v=C10';

test('name_rules', () => {
  assert.equal(NAME_MAX, 60);
  assert.equal(validate({ name: '', rooms: ['living'] }).errors.name, 'Enter a project name.');
  assert.equal(validate({ name: '   \t ', rooms: ['living'] }).errors.name, 'Enter a project name.');
  assert.equal(validate({ name: 'x'.repeat(61), rooms: ['living'] }).errors.name, 'Use 60 characters or fewer.');
  assert.equal(validate({ name: 'x'.repeat(60), rooms: ['living'] }).ok, true);
  assert.equal(validate({ name: ` ${'x'.repeat(60)} `, rooms: ['living'] }).ok, true, 'the limit counts the trimmed name');
  assert.equal(validate({ name: '  Hi  ', rooms: ['living'] }).value.name, 'Hi');
});

test('room_rules', () => {
  assert.equal(validate({ name: 'A', rooms: [] }).errors.rooms, 'Choose at least one room.');
  assert.equal(validate({ name: 'A', rooms: ['kitchen'] }).errors.rooms, 'Choose at least one room.');
  assert.equal(validate({ name: 'A', rooms: ['bedroom'] }).ok, true);
  assert.deepEqual(validate({ name: 'A', rooms: ['bedroom', 'living', 'living'] }).value.rooms, ['living', 'bedroom']);
  const both = validate({ name: '', rooms: [] });
  assert.deepEqual(Object.keys(both.errors).sort(), ['name', 'rooms']);
});

test('the_form_has_a_name_box_two_checkboxes_and_inline_errors', () => {
  const route = parseHash('#/projects?new');
  assert.deepEqual(route, { name: 'projects', create: true });
  assert.equal(toHash(route), '#/projects?new');
  assert.deepEqual(parseHash('#/projects'), { name: 'projects' });
  const html = screenHtml(route);
  assert.match(html, /<form id="create-form"/);
  assert.match(html, /<label for="project-name">Project name<\/label>/);
  assert.match(html, /<input type="text" id="project-name" name="name"/);
  assert.deepEqual([...html.matchAll(/<input type="checkbox" name="rooms" value="(\w+)"[^>]*> (\w+)<\/label>/g)].map((m) => [m[1], m[2]]), [['living', 'Living'], ['bedroom', 'Bedroom']]);
  assert.match(html, /<p class="form-error" id="name-error" role="alert"><\/p>/, 'no error text before a try');
  const bad = screenHtml(route, { form: { name: '', rooms: [], errors: validate({ name: '', rooms: [] }).errors } });
  assert.match(bad, /<p class="form-error" id="name-error" role="alert">Enter a project name\.<\/p>/);
  assert.match(bad, /<p class="form-error" id="rooms-error" role="alert">Choose at least one room\.<\/p>/);
  assert.match(bad, /aria-invalid="true"/);
  const keep = screenHtml(route, { form: { name: 'Typed "name"', rooms: ['bedroom'], errors: {} } });
  assert.ok(keep.includes('value="Typed &quot;name&quot;"'));
  assert.match(keep, /value="bedroom" checked/);
  assert.doesNotMatch(keep, /value="living" checked/);
});

test('a_good_form_creates_a_project_that_the_folder_route_can_open', () => {
  const made = store.create({ name: ' Mine ', rooms: ['living'] });
  assert.equal(made.ok, true);
  assert.deepEqual(parseHash(toHash({ name: 'project', project: made.project.id })), { name: 'project', project: made.project.id });
  store.remove(made.project.id);
});
