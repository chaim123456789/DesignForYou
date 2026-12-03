// Category B, Skills Brain: knowledge index, shared knowledge layer, one quiz template and the static quizzes.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, mkdtempSync, mkdirSync, writeFileSync, rmSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadKnowledge, listQuizzes, loadQuiz, AREAS } from '../src/agents/skillsBrain.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const quizDir = path.join(root, 'Knowledge', '3-quizzes');
const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const SCALE = ['love', 'like', 'not_for_me'];
const SCOPES = ['general', 'category', 'particular'];
const CATEGORIES = ['colours', 'lighting', 'walls', 'layout', 'furniture', 'decor'];
const quizFiles = () => readdirSync(quizDir).filter((f) => f.endsWith('.json') && f !== 'quiz-template.json').sort();
const isText = (v) => typeof v === 'string' && v.trim().length > 0;

// Returns a list of problems with a quiz object. Empty list means it matches the template.
function templateProblems(q, { minQuestions = 1, maxQuestions = Infinity } = {}) {
  const bad = [];
  const keys = (o) => Object.keys(o).sort().join(',');
  if (keys(q) !== 'category,id,questions,scope,title') bad.push(`top-level keys are ${keys(q)}`);
  if (!isText(q.id)) bad.push('id');
  if (!SCOPES.includes(q.scope)) bad.push('scope');
  if (!isText(q.category)) bad.push('category');
  if (!isText(q.title)) bad.push('title');
  if (!Array.isArray(q.questions) || q.questions.length < minQuestions || q.questions.length > maxQuestions) { bad.push('questions count'); return bad; }
  const qids = new Set();
  for (const question of q.questions) {
    if (keys(question) !== 'id,options,prompt,scale,source') bad.push(`question keys are ${keys(question)}`);
    if (!isText(question.id) || qids.has(question.id)) bad.push(`question id ${question.id}`);
    qids.add(question.id);
    if (!isText(question.prompt)) bad.push(`prompt of ${question.id}`);
    if (!Array.isArray(question.options) || question.options.length < 2) bad.push(`options of ${question.id}`);
    else {
      const oids = new Set();
      for (const o of question.options) {
        if (keys(o) !== 'id,label' || !isText(o.id) || !isText(o.label) || oids.has(o.id)) bad.push(`option in ${question.id}`);
        oids.add(o.id);
      }
    }
    if (JSON.stringify(question.scale) !== JSON.stringify(SCALE)) bad.push(`scale of ${question.id}`);
    if (!isText(question.source)) bad.push(`source of ${question.id}`);
  }
  return bad;
}

function fakeRepo(areas) {
  const dir = mkdtempSync(path.join(tmpdir(), 'dfy-skills-'));
  for (const a of areas) {
    mkdirSync(path.join(dir, 'Knowledge', a), { recursive: true });
    writeFileSync(path.join(dir, 'Knowledge', a, 'note.md'), `text of ${a}`);
  }
  return dir;
}

test('index_lists_all_six_knowledge_areas', () => {
  const indexPath = path.join(root, 'Knowledge', 'INDEX.md');
  assert.ok(existsSync(indexPath), 'Knowledge/INDEX.md exists');
  const text = readFileSync(indexPath, 'utf8');
  assert.deepEqual([...AREAS], ['1-Psychology', '2-Preferences', '3-quizzes', '4-categories', '5-visual-library', '6-courses']);
  for (const area of AREAS) {
    assert.ok(text.includes(`\`Knowledge/${area}/\``), `INDEX.md lists ${area}`);
    assert.ok(existsSync(path.join(root, 'Knowledge', area)), `${area} exists on disk`);
    assert.notEqual(loadKnowledge(area).status, 'not_loaded', `${area} has text files`);
  }
  // Every path written in backticks in the index points at a real file or folder.
  const paths = [...text.matchAll(/`(Knowledge\/[^`]+)`/g)].map((m) => m[1]);
  assert.ok(paths.length >= 6);
  for (const p of paths) assert.ok(existsSync(path.join(root, p)), `${p} exists`);
});

test('missing_knowledge_area_reports_not_loaded', () => {
  const repo = fakeRepo(['1-Psychology', '2-Preferences']);
  try {
    assert.equal(loadKnowledge('1-Psychology', { root: repo }), 'text of 1-Psychology');
    assert.deepEqual(loadKnowledge('4-categories', { root: repo }), { status: 'not_loaded' });
    assert.deepEqual(loadKnowledge('not-an-area', { root: repo }), { status: 'not_loaded' });
    assert.deepEqual(loadKnowledge(undefined, { root: repo }), { status: 'not_loaded' });
    assert.deepEqual(loadKnowledge('1-Psychology', { root: repo, file: 'missing.md' }), { status: 'not_loaded' });
    assert.deepEqual(loadQuiz('general', { root: repo }), { status: 'not_loaded' });
    assert.deepEqual(listQuizzes({ root: repo }), []);
    // A whole missing Knowledge folder.
    const empty = mkdtempSync(path.join(tmpdir(), 'dfy-skills-empty-'));
    try { assert.deepEqual(loadKnowledge('1-Psychology', { root: empty }), { status: 'not_loaded' }); } finally { rmSync(empty, { recursive: true, force: true }); }
    // An area that exists but has no text file.
    mkdirSync(path.join(repo, 'Knowledge', '6-courses'), { recursive: true });
    assert.deepEqual(loadKnowledge('6-courses', { root: repo }), { status: 'not_loaded' });
  } finally { rmSync(repo, { recursive: true, force: true }); }
});

test('skills_brain_never_reads_rules_folder', () => {
  const repo = fakeRepo(['1-Psychology']);
  try {
    mkdirSync(path.join(repo, 'Knowledge', 'rules'), { recursive: true });
    writeFileSync(path.join(repo, 'Knowledge', 'rules', 'secret.md'), 'RULES-SECRET');
    mkdirSync(path.join(repo, 'Knowledge', '1-Psychology', 'rules'), { recursive: true });
    writeFileSync(path.join(repo, 'Knowledge', '1-Psychology', 'rules', 'inner.md'), 'RULES-INNER');
    for (const ask of ['rules', 'Rules', '../rules', 'rules/secret.md', '1-Psychology/rules']) {
      assert.deepEqual(loadKnowledge(ask, { root: repo }), { status: 'not_loaded' }, `area "${ask}"`);
    }
    assert.deepEqual(loadKnowledge('1-Psychology', { root: repo, file: 'rules/inner.md' }), { status: 'not_loaded' });
    assert.deepEqual(loadKnowledge('1-Psychology', { root: repo, file: '../rules/secret.md' }), { status: 'not_loaded' });
    const text = loadKnowledge('1-Psychology', { root: repo });
    assert.equal(text, 'text of 1-Psychology');
    assert.ok(!String(text).includes('RULES-'));
  } finally { rmSync(repo, { recursive: true, force: true }); }
  // The real repo: nothing the brain returns for any area comes from a rules folder.
  const realRules = path.join(root, 'Knowledge', 'rules');
  assert.equal(existsSync(realRules), false, 'there is no Knowledge/rules folder to read');
  assert.match(readFileSync(path.join(root, 'agents', 'skills-brain.md'), 'utf8'), /never reads `Knowledge\/rules\/`/);
});

test('quiz_template_schema_valid', () => {
  const t = readJson(path.join(quizDir, 'quiz-template.json'));
  assert.deepEqual(templateProblems(t), []);
  // The checker itself rejects a broken quiz.
  assert.notDeepEqual(templateProblems({ ...t, scope: 'room' }), []);
  assert.notDeepEqual(templateProblems({ ...t, extra: 1 }), []);
  assert.notDeepEqual(templateProblems({ ...t, questions: [{ ...t.questions[0], scale: ['love', 'like'] }] }), []);
  assert.notDeepEqual(templateProblems({ ...t, questions: [{ ...t.questions[0], source: '' }] }), []);
});

test('every_quiz_matches_template', () => {
  const files = quizFiles();
  assert.equal(files.length, 9);
  for (const f of files) {
    const q = readJson(path.join(quizDir, f));
    assert.deepEqual(templateProblems(q, { minQuestions: 5, maxQuestions: 6 }), [], f);
    assert.equal(f, `${q.id}.json`, `${f} has the same name as its id`);
  }
});

test('every_quiz_question_cites_source_file', () => {
  for (const f of quizFiles()) {
    const q = readJson(path.join(quizDir, f));
    for (const question of q.questions) {
      assert.ok(isText(question.source), `${question.id} has a source`);
      assert.ok(question.source.startsWith('Knowledge/'), `${question.id} source is under Knowledge/`);
      assert.ok(!question.source.split('/').some((p) => p.toLowerCase() === 'rules'), `${question.id} source is not in a rules folder`);
      assert.ok(existsSync(path.join(root, question.source)), `${question.id} source file exists: ${question.source}`);
    }
  }
});

test('quiz_library_has_general_plus_six_categories', () => {
  const list = listQuizzes();
  const by = (scope) => list.filter((q) => q.scope === scope);
  assert.equal(list.length, 9);
  assert.equal(by('general').length, 1);
  assert.deepEqual(by('category').map((q) => q.category).sort(), [...CATEGORIES].sort());
  assert.deepEqual(by('particular').map((q) => q.category).sort(), ['bedroom', 'living']);
  assert.ok(list.every((q) => q.questions >= 5 && q.questions <= 6));
  assert.ok(!list.some((q) => q.id === 'example-quiz'), 'the template is not listed as a quiz');
  assert.deepEqual(loadQuiz('quiz-template'), { status: 'not_loaded' });
  assert.deepEqual(loadQuiz('no-such-quiz'), { status: 'not_loaded' });
  assert.deepEqual(loadQuiz('../package'), { status: 'not_loaded' });
});

test('quizzes_load_without_network', async () => {
  const calls = [];
  const saved = {};
  const names = ['fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource'];
  for (const n of names) {
    saved[n] = globalThis[n];
    globalThis[n] = function recorder() { calls.push(n); throw new Error(`network call: ${n}`); };
  }
  try {
    const list = listQuizzes();
    assert.equal(list.length, 9);
    for (const item of list) {
      const q = loadQuiz(item.id);
      assert.equal(q.id, item.id);
      assert.equal(q.questions.length, item.questions);
    }
    assert.notEqual(loadKnowledge('3-quizzes').status, 'not_loaded');
  } finally {
    for (const n of names) { if (saved[n] === undefined) delete globalThis[n]; else globalThis[n] = saved[n]; }
  }
  assert.deepEqual(calls, []);
  // The module only imports local file helpers.
  const src = readFileSync(path.join(root, 'src', 'agents', 'skillsBrain.js'), 'utf8');
  const imports = [...src.matchAll(/^import .* from '([^']+)'/gm)].map((m) => m[1]);
  assert.deepEqual(imports.sort(), ['node:fs', 'node:path', 'node:url']);
  assert.ok(!/\bfetch\s*\(|XMLHttpRequest|WebSocket|https?:\/\//.test(src));
});
