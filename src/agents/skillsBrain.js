// Skills Brain: the shared, read-only knowledge layer for the Interior Design, Architecture and Reviewer agents.
// It reads local files only. No network call and no AI call. It gives no building rules or numbers.
// Not for users. See agents/skills-brain.md.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = fileURLToPath(new URL('../..', import.meta.url));

export const KNOWLEDGE_FOLDER = 'Knowledge';
export const AREAS = Object.freeze(['1-Psychology', '2-Preferences', '3-quizzes', '4-categories', '5-visual-library', '6-courses']);
export const TEMPLATE_FILE = 'quiz-template.json';
const TEXT_FILE = /\.(md|txt)$/i;
const QUIZ_ID = /^[a-z0-9][a-z0-9-]*$/;

export const NOT_LOADED = () => ({ status: 'not_loaded' });

const knowledgeDir = (root) => path.join(root || REPO_ROOT, KNOWLEDGE_FOLDER);

// Only the six known areas are allowed. Anything else (including a rules folder) is not an area.
const areaName = (area) => (typeof area === 'string' ? AREAS.find((a) => a.toLowerCase() === area.toLowerCase()) : undefined);

// Text files (.md, .txt) under a folder, sorted. Folders named "rules" are never entered.
function textFiles(dir) {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (entry.isDirectory()) {
      if (entry.name.toLowerCase() === 'rules') continue;
      found.push(...textFiles(path.join(dir, entry.name)));
    } else if (entry.isFile() && TEXT_FILE.test(entry.name)) {
      found.push(path.join(dir, entry.name));
    }
  }
  return found;
}

// loadKnowledge(area): the text of the area's .md and .txt files, joined, or { status: 'not_loaded' }.
// loadKnowledge(area, { file }): the text of one file inside the area (a path under the area folder).
// options.root: the repo root to read from (tests use it; the default is this repo).
export function loadKnowledge(area, options = {}) {
  const name = areaName(area);
  if (!name) return NOT_LOADED();
  const dir = path.join(knowledgeDir(options.root), name);
  try {
    if (!existsSync(dir) || !statSync(dir).isDirectory()) return NOT_LOADED();
    if (options.file !== undefined) {
      const target = path.resolve(dir, String(options.file));
      const inside = path.relative(dir, target);
      const parts = inside.split(path.sep);
      if (inside === '' || inside.startsWith('..') || path.isAbsolute(inside) || parts.some((p) => p.toLowerCase() === 'rules')) return NOT_LOADED();
      if (!TEXT_FILE.test(target) || !existsSync(target) || !statSync(target).isFile()) return NOT_LOADED();
      return readFileSync(target, 'utf8');
    }
    const files = textFiles(dir);
    if (files.length === 0) return NOT_LOADED();
    return files.map((f) => readFileSync(f, 'utf8')).join('\n\n');
  } catch {
    return NOT_LOADED();
  }
}

const quizDir = (root) => path.join(knowledgeDir(root), '3-quizzes');

// listQuizzes(): the static quizzes, as { id, scope, category, title, questions } (questions is a count).
export function listQuizzes(options = {}) {
  const dir = quizDir(options.root);
  if (!existsSync(dir)) return [];
  const list = [];
  for (const file of readdirSync(dir).sort()) {
    if (!file.endsWith('.json') || file === TEMPLATE_FILE) continue;
    try {
      const q = JSON.parse(readFileSync(path.join(dir, file), 'utf8'));
      list.push({ id: q.id, scope: q.scope, category: q.category, title: q.title, questions: Array.isArray(q.questions) ? q.questions.length : 0 });
    } catch {
      // A file that is not valid JSON is not a quiz. It is skipped, not guessed at.
    }
  }
  return list;
}

// loadQuiz(id): the quiz object, or { status: 'not_loaded' }.
export function loadQuiz(id, options = {}) {
  if (typeof id !== 'string' || !QUIZ_ID.test(id) || `${id}.json` === TEMPLATE_FILE) return NOT_LOADED();
  const file = path.join(quizDir(options.root), `${id}.json`);
  try {
    if (!existsSync(file)) return NOT_LOADED();
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    return NOT_LOADED();
  }
}
