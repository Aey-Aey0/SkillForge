# Project guidance

- Project: SkillForge. Read `PRD.md` for the full specification before making project changes.
- Stack: React, TypeScript, Vite, and Tailwind. Ask before adding any library.
- Use strict TypeScript and do not use `any`.
- Put one component in each file.
- Reuse a single `TrackCard` component for all cards.
- Keep card data in one data file.
- Make one small change at a time.
- Keep `npm run check` working and run it before saying a task is done.
- Explain each change in 3-5 easy sentences.

## Workflow

1. Handle one logical task per request. Inspect the branch, working tree and relevant files first. Share a short plan and respect any requested approval step.
2. Keep changes focused and reviewable. Preserve working behavior, user edits, installed skills and design references. Leave unrelated features for separate requests.
3. Validate the change and update `docs/PROGRESS.md` when the milestone, decisions, results or known issues change.
4. Report actual results, failures and uncertainties in easy English. Say which checks were skipped. Never claim verification you did not perform.
5. Stop after the requested task. Wait for a new request before starting the next task.

Do not switch branches, commit, push or create a pull request without explicit permission. Never discard user changes.

## Engineering conventions

- Keep components small and give each one a single responsibility. Separate UI, application logic and data. Keep sample data outside presentation components.
- Use meaningful names and strict types. Reuse shared logic and design tokens. Add abstractions, dependencies and folders only when the current task needs them.
- Prefer semantic HTML and keyboard accessible controls. Use SVG for illustrations and icons. Keep text, controls and progress indicators in HTML.
- Follow the PRD for content, practice and review rules. Verify user links and Science and English answers. Write original questions and explanations.
- The user owns the future FastAPI and PostgreSQL backend. Keep V1 frontend work independent of backend infrastructure.

## Design references

Read `DESIGN.md` before dashboard work. The approved dashboard references are
[`SkillForge-tracks (1).html`](docs/design/SkillForge-tracks%20%281%29.html) and
[`SkillForge-dashboard.png`](docs/design/SkillForge-dashboard.png).
Use the installed `frontend-design` skill for supplementary guidance. The approved references take priority for dashboard visuals.

Implement the dashboard independently in React and TypeScript. Do not copy the HTML, convert the prototype to JSX or reuse its JavaScript architecture. Follow the PRD for navigation. Track cards open a workspace and Continue opens the target topic directly. Other screens require separate design approval.

## Commands and validation

Use `npm ci` to install from the lockfile on a fresh checkout.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run lint` | Run ESLint with zero warnings allowed. |
| `npm run typecheck` | Check app, tests and Vite configuration with strict TypeScript. |
| `npm run test` | Run Vitest once without watch mode. |
| `npm run build` | Build production files in `dist/`. |
| `npm run check` | Run lint, typecheck, test and build in order. Stop at the first failure. |

Write meaningful tests for important behavior and regressions. Run focused checks as appropriate, then the full check before reporting completion. For dashboard changes, also review the affected layouts, themes, keyboard interactions and reduced motion against `DESIGN.md`.
