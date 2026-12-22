# PRD: Dojo (working name)

## Problem
My learning is spread across too many tabs, and I lose track of what to do next.

## Goal
One dashboard to learn, play with and practice seven tracks. Opening it should answer: "What do I do today?"

## User
Me, an IT student. One user, no accounts in V1.

## Tracks
| Track | First full topic | Interactive part |
|---|---|---|
| DSA | I choose: two pointers, sliding window or binary search | Step through the pointers |
| Math for ML | Algebra: linear equations and functions | Change slope and intercept, watch the line move |
| SE Foundations | Separation of concerns | Sort duties into router, service, repository |
| Backend | Request lifecycle (login) | Step through each layer |
| Databases | SELECT and WHERE | Run SQL, see the result rows |
| Science (DOST JLSS) | Cell cycle | Put the phases in order |
| English | Vocabulary in context | Flashcards that bring back missed words |

## Math path (foundations first)
1. **Algebra:** expressions, equations, inequalities, functions, exponents and logarithms.
2. **Trigonometry:** angles, unit circle, sine, cosine, tangent, identities.
3. **Analytic geometry:** distance formula, lines, circles, parabolas, ellipses.
4. **Calculus:** limits, derivatives, chain rule, basic integrals.
5. **Linear algebra:** vectors, matrices, matrix multiplication, systems of equations.
6. **Probability and statistics:** counting, probability, conditional probability, mean, variance, distributions.

The path is the suggested order. No advanced ML math in V1.

## Science (DOST JLSS)
- **Biology:** cell, cell cycle, cell transport, energy transformation, organisms, genetics, evolution.
- **Chemistry:** matter, atomic structure, bonding, periodic table, reactions, stoichiometry, solutions, acids and bases, thermodynamics.
- **Physics:** motion, energy, thermodynamics, electricity and magnetism, waves, optics.
- **Earth science:** rocks, minerals, plate tectonics, earthquakes, volcanoes, water cycle, Philippine geology.
- **Environmental science:** natural resources, human impact, environmental management.
- Each topic: short notes, quiz, and a timed mixed quiz across topics.
- Topic list comes from third-party reviewers. Verify against official DOST-SEI material.

## English
- **Vocabulary:** word, meaning, example sentence, synonyms. Missed words return after 1 day, correct ones after 3, then 7, then 14.
- **Grammar and syntax:** short rule, then fix-the-sentence items.
- **Reading:** short original passages with main idea and inference questions.
- **Use it:** write a sentence with the new word and compare with a model answer. No automatic grading in V1.

## DSA: choose and drill
- I pick any pattern from a list: arrays and hashing, two pointers, sliding window, stack, binary search, linked list, trees, graphs, heap, backtracking, dynamic programming. Prerequisites are shown, not enforced.
- Each pattern page has: **Concept** (the idea and invariant), **Recognize** (clues in a problem), **Drill** (3 to 5 LeetCode links, easy to medium).
- Each problem has: a hidden pattern clue, hints revealed one at a time, time and space cost, my status (not tried, needed help, solved) and my own note.
- **Spot the pattern** drill: read a short original scenario and pick the pattern, then see why.
- Problems marked "needed help" return to the review list after 3 days.
- V1 fills three patterns. The others show "coming soon".

## Screens
1. Home: "Continue" card, seven track cards with progress, review list.
2. Track: ordered topics with status (new, learning, done).
3. Topic: Learn, Play, Practice.

## Practice types
Multiple choice, predict the output, and external problem links (LeetCode) with a status I set myself. No code runner in V1.

## Rules
- A topic is **done** when its latest quiz score is 80% or higher. A DSA pattern is done when I score 80% on its quiz and solve 3 of its problems.
- **Review list:** done topics not practiced for 7 days, oldest first.
- **Continue:** the last opened unfinished topic, else the first new one.

## Stack
React, TypeScript (strict), Vite, Tailwind, React Router, Zod, sql.js, Vitest. No backend in V1. Progress is saved in localStorage.

## How it works inside
1. Topic files in `src/content/<track>/<topic>.json` load at build time.
2. Zod validates each one. A bad file fails the tests.
3. One topic page renders any topic. Play widgets are chosen by a `widget` key.
4. Quiz results go through one `progressStore` module, the only code that touches storage.
5. Pure functions compute Continue and the review list from that data.

## Topic fields
DSA patterns also have: clues, invariant, problems (title, url, difficulty, hints, complexity).

id, track, title, order, prerequisites, explanation, widget, questions (prompt, options, answer, why), links (title, url, type), checkedOn.

## Quality bar
- Works on phone and desktop, keyboard usable, light and dark.
- Corrupt or empty storage must not crash the app.
- Stored data has a version number for later migration.
- Clear visuals: one main idea per screen.

## Milestones
| # | Deliverable | Done when |
|---|---|---|
| M1 | Dashboard: Continue card, five track cards, progress bars, review list, using sample data | Works on phone and desktop, light and dark; `npm run check` passes |
| M2 | Track and topic pages, content schema | One JSON topic renders; invalid file fails a test |
| M3 | Quiz and progress | Score survives a refresh |
| M4 | Real data on the dashboard | Continue and review rules have unit tests |
| M5 | DSA pattern picker, drill page, binary search widget | I can choose a pattern, save a problem status, and step through a search including "not found" |
| M6 | Other widgets and the two other DSA patterns, one per session | Each matches the table above |
| M7 | Polish | Quality bar passes |
| V2 | FastAPI + PostgreSQL for accounts and sync | I write the backend myself |

## Not in V1
Login, code execution, AI chat, leaderboards.

## How to work (for the agent)
- First, set up everything yourself: the project, tests, and an `npm run check` command. Create `AGENTS.md` with these rules, plus `docs/PROGRESS.md`.
- Build one milestone at a time, starting with M1. Show a short plan, then build.
- Run the checks and report real results, including failures.
- Explain what you built in short, easy English.
- When I give you links, check them and use them in the right topic. Do not invent links or copy lesson or problem text.
- Fact-check Science and English answers before adding them. Write original questions.
- For the future FastAPI backend, I write the code. You explain and review.
