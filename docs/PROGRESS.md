# SkillForge progress

## Current milestone

M1 is in progress. The greeting banner on `feature/header` was built on 2026-12-23 after the merge of PR #3 (`4c4a852`). Header animation was added on 2026-12-24.

## Theme switch

- On 2026-12-25, Dark mode was added below Settings in the sidebar and mobile drawer. In the compact sidebar, the moon fills when dark mode is on. The switch keeps its accessible name and checked state in all layouts.
- The app follows the system theme until the first manual choice. That choice applies to the page, artwork and browser controls, survives layout changes and resets on reload. No preference is written to storage.
- Enter and Space toggle the switch without closing the drawer. Reduced motion disables the sliding transition. On short screens the drawer explicitly focuses Close so Shift+Tab can reach Dark mode even when the navigation scrolls.
- `npm.cmd run check` passed lint, strict type checking, all ten tests and the production build. Headless Edge verified the system preference, manual changes and keyboard controls. The switch passed 56 combinations of seven widths from 320px to 1280px, both themes, 100% and 200% text and both motion preferences. A separate 320×480 check confirmed Shift+Tab brings the switch into view at 200% text.

## Responsive navigation

- On 2026-12-25, the sidebar was added at `lg` (64rem) and above. It stays visible when collapsed to icons and keeps the Review badge and accessible labels.
- Below `lg`, the menu button opens a modal drawer. Escape, Close and outside clicks return focus to the opener. Dashboard closes the drawer and focuses the greeting. Reduced motion disables the drawer and backdrop transitions.
- Dashboard is the only live link. Review shows three sample items due. Review, Progress and Settings remain disabled until their pages are built.
- `npm.cmd run check` passed lint, strict type checking, all nine tests and the production build. Three new tests cover the compact sidebar, drawer clicks, Tab order and focus across layout changes.
- Headless Edge verified keyboard navigation, dismissal, focus restoration and resizing with the drawer open. Layout checks covered 320, 375, 639, 640, 900, 1023, 1024 and 1280px in both themes, with 100% and 200% text and both motion preferences. At 320px with 200% text, the drawer now shows the logo without the wordmark and keeps the navigation labels readable.

## Header animation

- CSS moves the robot sideways over eight seconds. It floats, blinks and the stars twinkle on four-second cycles. Only the eyes blink. Reduced motion keeps all artwork still.
- The robot travels 30px left and 10px up on wide banners, 15px and 5px below 52rem, and 6px and 2px below 40rem. At large text sizes on narrow phones, extra space keeps the robot inside the rounded corner.
- On 2026-12-24, `npm.cmd run check` passed lint, strict type checking, all six tests and the production build.
- A temporary headless Edge check sampled the animation at six points in 80 combinations of ten widths from 305px to 1440px, both themes, 100% and 200% text sizes and both motion preferences. The robot stayed clear of the text, button and rounded edge. Tab skipped the artwork and disabled button.

## Static greeting banner

- The local date, greeting and weekday message update at noon, 6 pm and midnight as needed. The timer pauses while the tab is hidden. Returning refreshes the banner, and unmounting clears the timer and listener.
- The banner uses the system theme, static SVG artwork, AA, a sample five-day streak and Two pointers. Continue is disabled and skips keyboard focus. The visible “Lesson coming soon” note describes the button.
- Vitest runs in `Asia/Manila`. The app still uses the device clock. At 7 am on December 23 in Manila, the new test checks that the visible date and HTML date both show December 23 while UTC is still on December 22.
- On 2026-12-23, `npm run check` passed lint, strict type checking, six tests and the production build on Windows with the parent shell set to UTC. Fake timers also covered 11:59 am, noon, 5:59 pm, 6 pm, midnight, tab visibility and cleanup.
- Checked the banner in Edge at phone, tablet and desktop widths, including 320px, and with 200% text sizing. The preview forced the compiled dark palette without changing the system setting. At 320px the date wraps beside the streak. Edge exposed Continue as disabled and the component test confirmed it cannot receive focus.

## Completed setup

- Verified the GitHub origin `Aey-Aey0/SkillForge` and matching local and remote tips on `ui/dashboard-cards` before setup.
- Installed React, Vite and Tailwind CSS with a locked npm dependency tree. Added strict TypeScript, ESLint, Vitest, React Testing Library and jsdom.
- Added a smoke test that renders the app and checks the level-one heading inside the main landmark.
- Updated [project guidance](../AGENTS.md) and the [PRD](../PRD.md). Documented the approved dashboard in [DESIGN.md](../DESIGN.md).
- Added the [HTML prototype](design/SkillForge-tracks%20%281%29.html) and [dashboard screenshot](design/SkillForge-dashboard.png) to version control.

## Decisions

- Use the prototype and screenshot for dashboard visuals, with the installed frontend-design skill as supplementary guidance. Keep both references and installed skills intact.
- Build the dashboard independently. Use one TrackCard and one data file for all seven tracks.
- Track cards lead to a workspace, then topic selection and Learn, Play, Practice or Training. Continue goes directly to the target topic. Other screens await separate design approval.
- Defer routing, content validation, storage and SQL dependencies until their features need them. The user owns the future backend.

## Setup validation

Ran on Windows with Node.js 24.21.0 and npm 11.19.0 on 2026-12-22.

| Check | Result |
| --- | --- |
| npm install | Passed. npm reported zero vulnerabilities. |
| npm run lint | Passed with zero errors or warnings. |
| npm run typecheck | Passed for app, tests and Vite config. |
| npm run test | Passed 1 test in 1 file. |
| npm run build | Passed. Vite emitted HTML, CSS and JavaScript in `dist/`. The expected Tailwind utilities were present. |
| npm run check | Passed all four stages in order. |
| npm run dev | Vite started on 127.0.0.1:5173. The page, entry module, App module and CSS returned HTTP 200. The server was stopped afterward. |
| Reference integrity | SHA-256 hashes matched before and after setup for both design files, the frontend-design skill and license, and skills-lock.json. |

## Known issues and limits

At 320px with 200% text, the greeting and Continue label wrap mid-word. All text remains visible.

No setup failures remain. The original prototype shows “+2” for Math for ML. The PRD and design guide specify “+3” because three of the six topics are hidden. Calculate the count from the track data.

## Pending work

- M1 still needs seven illustrated track cards, placeholder pages, sample destinations and the working Continue shortcut.
- Validate the dashboard in both themes, at the grid and navigation breakpoints, with keyboard input and reduced motion once it exists.

## Next logical task

Wait for a separate request before starting another part of M1.
