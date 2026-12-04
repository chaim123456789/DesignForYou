# Skills Brain

The shared knowledge layer for the Interior Design agent, the Architecture agent and the Reviewer agent. It is not user-facing: the user never talks to it.

## What it does
- Gives the three agents the text in the six knowledge areas listed in `Knowledge/INDEX.md`.
- Gives them the static quizzes in `Knowledge/3-quizzes/` (one template, many quizzes).
- Code: `src/agents/skillsBrain.js` with `loadKnowledge(area)`, `listQuizzes()` and `loadQuiz(id)`.

## What it never does
- It never gives building rules or numbers. Anything like that belongs to another place, not here.
- It never reads `Knowledge/rules/` (or any folder named `rules`). A request for that folder, or for any area that is not one of the six, returns `{ status: 'not_loaded' }`.
- It makes no network call and no live AI call. It only reads local files.
- It never makes a quiz at run time. Quizzes are files that were made once.
- It never invents content. If an area or a quiz is missing it returns `{ status: 'not_loaded' }`, and the agent says so.

## How an agent uses it
1. Ask for an area by its folder name, for example `4-categories`. Optionally ask for one file inside it.
2. If the answer is `{ status: 'not_loaded' }`, report that the knowledge is not loaded. Do not fill the gap.
3. Quote ideas as ideas, with the file they came from. Do not turn them into rules or numbers.

## The six areas
See `Knowledge/INDEX.md`. The quiz answer scale is Love / Like / Not for me.
