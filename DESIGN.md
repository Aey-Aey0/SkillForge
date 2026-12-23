# SkillForge dashboard design

## Design principles and references

Use the [prototype](docs/design/SkillForge-tracks%20%281%29.html) and [desktop screenshot](docs/design/SkillForge-dashboard.png) to judge the dashboard’s composition, hierarchy and motion. Keep surfaces neutral so the pixel sky draws attention to the next lesson and the illustrations distinguish the seven tracks.

Only the dashboard has visual approval. Use the installed `frontend-design` skill as supplementary guidance. Build independently in React with semantic HTML and reserve SVG for artwork and icons. Follow the [PRD](PRD.md) for navigation.

## Design foundations

Prefer Tailwind’s built-in utilities. Keep the browser’s root font size so text and spacing scale with user preferences. Reserve `px` for thin borders, focus outlines and crisp pixel artwork.

### Spacing

Use Tailwind’s 4-point scale. One step is `0.25rem` (4px at the default 16px root). Choose whole steps for gaps, padding and margins.

| Steps | Size in rem | Typical use |
| --- | --- | --- |
| 1, 2 | 0.25, 0.5 | Related labels, icons and chips |
| 3, 4, 5 | 0.75, 1, 1.25 | Illustration inset, grid gaps and card padding |
| 6, 8 | 1.5, 2 | Gutters and banner padding |
| 10, 12, 16 | 2.5, 3, 4 | Section spacing and generous page margins |

### Typography

Use Inter, Arial, sans-serif and sentence case. Let readability guide type sizes independently of the spacing grid. Use normal body weight, medium controls, semibold headings and a bold brand. Prefer unitless line heights of 1.5 for body text and 1.25 for headings. Use `tracking-tight` for large titles and `1em` for inline icons that follow their label.

| Role | Tailwind size | Font size |
| --- | --- | --- |
| Chips, counts and metadata | `text-xs` | 0.75rem |
| Navigation, date, Continue and secondary text | `text-sm` | 0.875rem |
| Body and daily message | `text-base` | 1rem |
| Supporting headings | `text-lg` | 1.125rem |
| Brand and section headings | `text-xl` | 1.25rem |
| Track titles | `text-2xl` | 1.5rem |
| Greeting | Fluid | `clamp(1.75rem, 1.25rem + 2vw, 3rem)` |

### Corner radius

| Utility | Radius | Use |
| --- | --- | --- |
| `rounded-lg` | 0.5rem | Chips and badges |
| `rounded-xl` | 0.75rem | Buttons and illustration panels |
| `rounded-2xl` | 1rem | Track cards |
| `rounded-3xl` | 1.5rem | Greeting banner |
| `rounded-full` | Pill | Streak, switches and progress bars |

### Color tokens

Start with the system preference. The Dark mode switch updates the interface, artwork and browser color scheme together. Reuse the following colors by role. Each track’s accent is shared by its illustration, progress fill and hover border.

| Token | Light | Dark |
| --- | --- | --- |
| Page | `#f8f9fb` | `#111215` |
| Surface | `#ffffff` | `#1b1d21` |
| Primary text | `#181a20` | `#f4f5f7` |
| Muted text | `#555b66` | `#b8bdc6` |
| Border | `#dfe1e6` | `#35383e` |
| Chip and active navigation | `#f2f3f5` | `#2a2d33` |
| Progress track and inactive switch | `#e8eaee` | `#34383f` |
| Sky gradient, left to right | `#edf7ff` → `#b8ddff` | `#18263b` → `#1e4272` |
| Sky secondary text | `#42536b` | `#c5d9f1` |
| Robot outline / face / eyes | `#235ba4` / `#174883` / `#a5f7ff` | `#9ecbff` / `#091e3a` / `#71e5ff` |

| Track | Illustration | Light accent | Dark accent |
| --- | --- | --- | --- |
| DSA | Sorted array with L and R pointers | `#2563dc` | `#76aaff` |
| Math for ML | Rising line and points on coordinate axes | `#7851dd` | `#b598ff` |
| SE Foundations | Three stacked layers with a code mark | `#008476` | `#48d5c1` |
| Backend | Client → API → database | `#cb5511` | `#ffa56d` |
| Databases | Table with id, name and score columns | `#168341` | `#68d68e` |
| Science (DOST JLSS) | Atom with three intersecting orbits | `#cf397c` | `#ff87ba` |
| English | Overlapping flashcards with a word and meaning | `#ac6900` | `#ffc151` |

## Responsive layout

Center the content beside the sidebar with `w-full max-w-6xl`. Use `px-4 sm:px-6 lg:px-8` for gutters. Align the banner, “Your tracks” heading and grid on the same left edge.

| Viewport | Track grid | Navigation |
| --- | --- | --- |
| Below `sm` | `grid-cols-1` | Top bar and drawer |
| `sm` from 40rem | `grid-cols-2` | Top bar and drawer |
| `lg` from 64rem | `grid-cols-3` | Collapsible sidebar |

Use `gap-4` and equal columns with `minmax(0, 1fr)`, as in Tailwind’s grid utilities. Let cards stretch to match their row and grow with wrapped text. Use a flex column to align progress sections at the bottom. Keep the last card left aligned.

## Dashboard components

### Navigation

Place the brand and collapse control above Dashboard, Review with its due count, and Progress. Anchor Settings and Dark mode below a divider at the bottom. Highlight the current page with a filled background, stronger text and `aria-current="page"`. Keep the count visible when collapsed.

### Greeting banner

- Show the local date and a left-aligned greeting. Use morning before noon, afternoon until 6 pm and evening thereafter. Follow with one daily message and a prominent Continue action naming the lesson. Use primary text as its background and surface as its foreground.
- Keep the streak and orange flame at the upper right. On phones, share the first row with the date. Scale padding with `p-4 sm:p-6 lg:p-8`.
- Keep the sky quiet behind the text. Fade halftone dots toward the right into stepped clouds, sparkles and a white and blue pixel robot about 75% across the banner. In narrow banners, shrink the robot, move it to the lower right and simplify the clouds so the text and action stay clear.

### Track cards

Use one `TrackCard` and one data file. Follow the track order in the color table. Each neutral card has a thin border and one link covering the entire card.

1. Center the illustration in a lightly tinted panel with a faint dot grid.
2. Pair the title with a small diagonal arrow. Allow long titles to wrap.
3. Generate topic chips from each track’s data. Show up to four neutral chips. If any topics are hidden, reserve the last chip for `+N`, where `N` is the total number of topics minus the number of visible topic labels. Omit the overflow chip when all topics are visible. Never hardcode topic counts. For example, Math for ML shows Algebra, Trigonometry, Calculus and “+3” for its six topics.
4. Show the next lesson, a slim progress bar and a count such as “4 of 12 topics”. Derive the fill percentage and count from the same data.

## Motion and interactions

- A track opens its workspace for topic selection. Continue opens the target topic directly. Omit the prototype’s lesson dialog.
- Lift cards slightly with a soft shadow on hover or keyboard focus. Add the accent border on hover and settle the card on press.
- Sway the robot gently over 8s, with a shorter 4s float, occasional blinks and subtle twinkling. Reduce travel on phones.
- With `prefers-reduced-motion: reduce`, freeze the robot and sparkles, remove card movement and disable drawer, backdrop and switch transitions. Keep focus and state changes visible.

## Accessibility

- Use links for navigation, buttons for actions and a labeled theme switch. Expose expanded and checked states. Keep accessible names and the Review count when collapsed. Avoid nested controls in cards. Use `min-h-11 min-w-11` for menu touch targets.
- Open the drawer as a modal with a dimmed backdrop. Focus Close, contain Tab and Shift+Tab, and prevent background interaction and scrolling. Escape, Close or a backdrop tap dismisses it and restores focus to the opener. After navigation, focus the destination heading.
- Give keyboard focus a distinct, offset outline with sufficient contrast in both themes. Label progress with its value, pair color with text and hide decorative artwork from assistive technology.
- Check both themes at each breakpoint and on narrow phones. Verify keyboard order, drawer dismissal, focus restoration, reduced motion and text zoom without clipping.
