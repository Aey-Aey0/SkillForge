# PRD: SkillForge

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

### Navigation

- Put the SkillForge logo at the top of the left sidebar. Show Dashboard, Review with a due count, and Progress. Keep Settings and the light/dark toggle at the bottom.
- Highlight the current page. On desktop, collapse the sidebar to icons with accessible labels. On phones, open it as a slide-out menu. Support closing it with Escape, the close button, or a tap outside.
- In M1, Review, Progress, and Settings can show “Coming soon” with a way back to Dashboard. The theme toggle works from M1.

### Dashboard

The first screen should make the next lesson easy to find. Keep this reading order:

1. **Header.** Show today’s local date, a large time-based greeting such as “Good evening, AA”, and a small study streak on the right. Use a rounded blue pixel-sky background with halftone dots, clouds, and a small floating robot. Keep the text clear in both themes. Reduce the robot’s travel on phones and stop the animation when reduced motion is enabled.
2. **Daily message and Continue.** Under the greeting, show one short message for the day, then a prominent button labeled `Continue: <lesson>`. The prototype uses “Continue: Two pointers”. The button opens that lesson directly.
3. **Your tracks.** Show all seven track cards in a grid with three columns on desktop, two on tablet, and one on phone. The Review badge in the sidebar shows how many items are due. The list lives on the Review page.

M1 uses sample lessons, progress, a five-day streak, and three reviews due. The greeting and date use the device clock.

### Track cards

Use equal-size cards with rounded corners, subtle borders, and neutral backgrounds. Make the entire card clickable and keyboard accessible, with gentle hover feedback and a visible focus ring. Use color as an accent in the illustration and progress bar. Draw the small visuals with inline SVG or CSS.

Each card shows, from top to bottom:

1. A subject illustration.
2. The track name as the largest text.
3. Three or four chips generated from track data. When topics are hidden, reserve the last chip for `+N`. Calculate `N` by subtracting the number of visible topic labels from the total number of topics in the track. Omit the overflow chip when all topics are visible. For Math for ML, show Algebra, Trigonometry, Calculus, and “+3” for Analytic geometry, Linear algebra, and Probability and statistics.
4. A small `Next: <current lesson>` line.
5. A progress bar and matching text such as “4 of 12 topics”.

| Track | Visual | Topic chip examples | Accent |
|---|---|---|---|
| DSA | Array with L and R pointers | Two pointers, Sliding window, Binary search, Trees | Blue |
| Math for ML | Graph with axes and a line | Algebra, Trigonometry, Calculus, Linear algebra, Probability | Violet |
| SE Foundations | Stacked layers | Clean code, Design, Testing, Git | Teal |
| Backend | Client → API → database | HTTP, Auth, APIs | Orange |
| Databases | Small table with rows | SQL, Joins, Indexing, Transactions | Green |
| Science (DOST JLSS) | Atom | Biology, Chemistry, Physics, Earth science | Pink |
| English | Flashcard with a word and meaning | Vocabulary, Grammar, Reading | Amber |

### Track workspaces and learning activities

**Dashboard → Track workspace → Topic selection → Learning activities**

Selecting a track card opens a dedicated workspace for that track. Let the learner choose a topic before showing a lesson or question. The prototype's lesson modal is outside the approved navigation flow. The dashboard **Continue** button remains a shortcut straight to the target topic.

Each workspace presents selectable topic cards in the suggested order, with each topic's status (new, learning, done). For **Math for ML**, show Algebra, Trigonometry, Analytic geometry, Calculus, Linear algebra, and Probability and statistics. The dashboard chips preview selected subjects. The workspace lists the full path.

All seven tracks share this structure. Adapt the activities to the subject and keep the track-specific requirements above.

| Activity | What the learner can do |
| --- | --- |
| Learn | Follow structured lessons and subtopics, use resources they provide, and study worked examples. |
| Play | Explore interactive demonstrations, visualizations and simulations. |
| Practice | Try exercises and quizzes for the selected topic, request hints and read explanations. |
| Training | Repeat drills by category, choose a difficulty, mix problem sets and revisit weak topics. |

Only the dashboard visual design is approved. Workspaces, topic selection, learning activities and other screens need separate design and approval.

### Review and learning pages

- **Review** has its own page. List due items oldest first, show when each was last practiced, and let the learner open an item. Show a clear empty state when nothing is due. The sidebar count matches the number of due items.
- **Track and topic pages** follow the workspace flow above. Keep the direct Continue shortcut available.

## Practice types
Multiple choice, predict the output, and external problem links (LeetCode) with a status I set myself. No code runner in V1.

## Rules
- A topic is **done** when its latest quiz score is 80% or higher. A DSA pattern is done when I score 80% on its quiz and solve 3 of its problems.
- **Review page:** include completed topics after 7 days without practice and DSA problems marked “needed help” after 3 days. Use the same due items for the list and the sidebar badge.
- **Continue:** the last opened unfinished topic, else the first new one.

## Stack
React, TypeScript (strict), Vite, Tailwind, React Router, Zod, sql.js, Vitest. No backend in V1. Progress is saved in localStorage.

## How it works inside
1. Topic files in `src/content/<track>/<topic>.json` load at build time.
2. Zod validates each one. A bad file fails the tests.
3. One topic page renders any topic. Play widgets are chosen by a `widget` key.
4. Quiz results go through one `progressStore` module, the only code that touches storage.
5. Pure functions compute the Continue target and due items for the Review page and sidebar badge from that data.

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
| M1 | Dashboard with sample data, responsive sidebar, animated greeting header, daily message, Continue button, and seven illustrated track cards | Check the 3/2/1-column grid, both themes, keyboard access, reduced motion, and mobile menu. Use sample destinations for track workspaces and the direct Continue shortcut. Review opens a separate placeholder page. `npm run check` passes. |
| M2 | Track and topic pages, routing, and content schema | Each card opens its track. Continue opens a topic directly. One JSON topic renders and invalid content fails a test. |
| M3 | Quiz and saved progress | Quiz scores, last opened topic, and practice dates survive a refresh. |
| M4 | Connect Dashboard and the dedicated Review page to saved progress | Continue and track progress reflect saved activity. Test the Continue fallback, due dates, oldest-first order, empty state, and badge count. |
| M5 | DSA pattern picker, drill page, binary search widget | I can choose a pattern, save a problem status, and step through a search including “not found”. Problems marked “needed help” appear on Review after 3 days. |
| M6 | Other widgets and the two other DSA patterns, one per session | Each widget matches the interactive activity in the Tracks section. |
| M7 | Polish Dashboard, navigation, Review, and learning pages | Check phone, tablet, and desktop layouts, both themes, keyboard navigation, and reduced motion against the quality bar. |
| V2 | FastAPI + PostgreSQL for accounts and sync | I write the backend myself |

## Not in V1
Login, code execution, AI chat, leaderboards.

## How to work (for the agent)
- First, set up everything yourself: the project, tests, and an `npm run check` command. Create `AGENTS.md` with these rules, plus `docs/PROGRESS.md`.
- Build one milestone at a time, starting with M1. Execute small, clearly defined tasks directly. Reserve planning and approval for significant architectural decisions, new dependencies, or unclear requirements.
- Run the checks and report real results, including failures.
- Explain what you built in short, easy English.
- When I give you links, check them and use them in the right topic. Do not invent links or copy lesson or problem text.
- Fact-check Science and English answers before adding them. Write original questions.
- For the future FastAPI backend, I write the code. You explain and review.
