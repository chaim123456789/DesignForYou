// M2: nothing changed in Knowledge/, src/construction/, Language, Maths or the Skills Brain, and no scene schema file exists.
// The changed-file check compares with main (or origin/main). If git or both refs are missing, that part says so and is skipped, not passed silently.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();

function changedFiles() {
  for (const ref of ['main', 'origin/main']) {
    try {
      const base = git('merge-base', 'HEAD', ref);
      const committed = git('diff', '--name-only', base, 'HEAD');
      const working = git('status', '--porcelain', '--untracked-files=all').split('\n').filter(Boolean).map((l) => l.slice(3).replace(/^.* -> /, ''));
      return [...committed.split('\n'), ...working].filter(Boolean);
    } catch { /* try the next ref */ }
  }
  return null;
}
function allFiles() {
  try { return git('ls-files', '--cached', '--others', '--exclude-standard').split('\n').filter(Boolean); } catch { return null; }
}

test('nothing_changed_under_the_protected_paths', (t) => {
  const files = changedFiles();
  if (!files) { t.skip('git or the main ref is not available here'); return; }
  const protectedPath = (p) => {
    const parts = p.split('/').map((s) => s.toLowerCase());
    return p.startsWith('Knowledge/') || p.startsWith('src/construction/') || p === 'src/agents/skillsBrain.js' || p === 'agents/skills-brain.md'
      || parts.some((s) => /^(language|maths)([-_ .]|$)/.test(s));
  };
  assert.deepEqual(files.filter(protectedPath), []);
});

test('the_scene_files_and_src_ui_are_untouched', (t) => {
  const files = changedFiles();
  if (!files) { t.skip('git or the main ref is not available here'); return; }
  assert.deepEqual(files.filter((p) => p === 'docs/scene-data.js' || p === 'docs/sample-run.json' || p.startsWith('src/ui/')), []);
});

test('no_scene_schema_file_exists', (t) => {
  const files = allFiles();
  if (!files) { t.skip('git is not available here'); return; }
  assert.deepEqual(files.filter((p) => /scene[-_. ]?(?:model[-_. ]?)?schema|schema[-_. ]?scene/i.test(p)), []);
  assert.deepEqual(files.filter((p) => /\.schema\.json$/i.test(p) && /scene/i.test(p)), []);
});

test('the_scenes_field_is_still_an_empty_object_and_no_schema_is_defined_in_the_store', () => {
  const src = readFileSync(new URL('docs/app/project-store.js', root), 'utf8');
  assert.match(src, /scenes: \{\}, roomSizes: \{\}/);
  assert.doesNotMatch(src.replace(/\/\/.*$/gm, ''), /\$schema|jsonschema|sceneSchema/i);
});
