---
name: skillforge-design
description: Design or critique SkillForge's study desk interface, from dashboard hierarchy and mobile layouts to visual review of implemented screens. Use for SkillForge UI proposals, components and screenshot reviews.
---

# SkillForge design

Read PRD.md and any existing UI conventions before proposing changes. “Dojo” in older copy means SkillForge. Use the current request to determine the milestone. During design discussion, propose the layout in words and stop before editing app files. If implementation is requested, keep changes within the requested milestone.

## Begin with a study decision

Use a real example to test the hierarchy. Can a learner tell what to do after opening the dashboard for five seconds?

- Give one Continue card the most weight. Put the exact topic and next action in the first phone view. For example, “Two pointers” with “Practice · Pair sum in a sorted array” and a single “Resume practice” action. Keep the track name secondary. Use only states the data supports.
- Continue shows the last opened unfinished topic. If none exists, show the first new one with a “Start” action. Avoid inventing history. M1 uses illustrative data only. Leave progress logic for its own milestone.
- Lead each review row with the topic or drill and a short reason it is due. For example, “SELECT and WHERE · Last practiced 8 days ago”. Keep the oldest due topics first. Let the list share a horizontal row with Continue on wide screens and follow it on phones.
- Use seven tracks as specified in the current project brief and the PRD's Screens section. The older five-card count in the M1 table is stale.
- Keep all seven track cards compact. Give each a name, next topic and consistent progress measure, such as “4 of 12 topics”. Use the same denominator for the visible count and bar. Let “Software engineering foundations” wrap cleanly. Avoid adding an eighth filler card.

## Make it feel like a study desk

Use warm paper, dark ink, one bold accent and compact track cards. If no palette exists, try paper #F8F5ED, ink #24231F and rust #A4391E. Treat these as starting values. Reuse Tailwind theme tokens when present.

For dark mode, keep the same visual hierarchy with warm charcoal surfaces, light paper text and a lighter accent. Check text, focus indicators and progress bars in both themes at phone and desktop sizes. When implementing M1, run the project's npm run check and report its actual result.

Try a book-like serif for the active topic and a readable sans for controls. Use a small editorial detail, such as a short rust rule beside the active exercise. Give secondary content quieter type and thin dividers. Reserve the strongest color for the current action. Skip decorative statistics, rainbow track tiles, oversized greetings and repetitive badges. Avoid literal notebook textures that compete with text.

## Review the result

For a proposal, show a concrete first screen in reading order, explain one tradeoff, and ask about the most consequential unresolved choice. For an implemented screen, inspect the running UI at phone and laptop widths when possible. Check long titles, visible focus, keyboard order, contrast, tap targets, and progress without color. Check that the primary action fits without horizontal scrolling and nothing looks clickable without a working destination. Use available fixtures for empty and populated states. Do not build new features to satisfy a review.

Report what was inspected, the most distracting element, and a specific fix if needed. State which checks were unavailable. Never describe a design prediction as a browser test.
