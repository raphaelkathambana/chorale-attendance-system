# Front-end handover — 27 Dec 2026: course & year check (Phase 7)

For the dark-mode session. Backend conversation's drop; branch `course-updates` (on top of
`readme-static`). Please run the usual review: `lint.cjs --since origin/main`, renders with
`--contrast`, and a look at the new screens in dark.

## What it is

On the first Monday of January, April, July and November (config block), members get an email asking
them to check their course and year of study. In the app, a one-line reminder sits under the
subscription line on **My attendance** (and on the **hiatus** and **paused** sign-in screens). "Check"
opens a panel (faculty, course, year) that saves straight to Member Details, once a round, with no
approval. Busy → outcome in the panel → on close the line folds away (same pattern as §15a).

## New markup and CSS (Page.html)

- `#myCourseNudge` (after `#mySubsNudge` in `renderMyAttendance`) and `#rejoinCourseNudge` (after
  `#rejoinDesc` on the rejoin screen).
- The line reuses `.subs-nudge` (with `.cu-nudge`); the panel reuses `.subs-dialog`, `.form-group`,
  `.subs-err`, `.subs-done-mark`. No new colours: `lint --since origin/main` reports 0 literals and
  0 judgment calls.
- New rules (spacing only): `.cu-nudge { margin-top: 12px }`, `#mySubsNudge:empty + #myCourseNudge
  .cu-nudge { margin-top: 16px }`, `.rejoin-screen #rejoinCourseNudge { text-align: left; margin: 18px 0 6px }`.

## One intentional light change on an existing screen

`#mySubsNudge:not(:empty) ~ .myatt-top-grid, #myCourseNudge:not(:empty) ~ .myatt-top-grid
{ margin-top: 16px }`. The subscription line used to sit flush on the term cards (0 px gap). Now
there's a 16 px gap. So `myatt-subs-line` (member and admin) is 16 px taller than on main. If you
accept it, a suggested entry for `accepted-light-changes.css`:

```css
/* accept: Dec 27 course check · 16px gap between the My attendance lines and the term cards
   match: #mySubsNudge:not\(:empty\) ~ \.myatt-top-grid */
#mySubsNudge:not(:empty) ~ .myatt-top-grid { margin-top: 16px !important; }
```

Every other existing screen I rendered (`myatt`, `profile`, `paused-screen`) is light-identical to main.

## Fixtures and screens (tools/theme)

- `fixtures.cjs`: `courseFixtures(state)` adds `getMyCourseUpdate` / `saveMyCourseUpdate`, off by default
  (`getMyCourseUpdate` returns null, so there's no line on any other screen). `state.course: "due"`,
  `state.courseSave: "hold" | "already"`. Also `state.removed: "hiatus"` (the hiatus sign-in screen
  had no fixture before).
- `render.cjs` member screens: `myatt-course-line`, `myatt-course-and-subs`, `course-panel`,
  `course-panel-changed`, `course-saving` (waiting), `course-saved`, `course-refused`,
  `hiatus-screen-course`, `paused-screen-course`.
- Note: before this, an unknown `get…` call returned `[]` in the renderer. The front end now treats
  only a reply with a `round` as a check, so a missing fixture can't paint a broken line.

## Contrast run (`--contrast`, member scenario, those screens plus myatt/profile/paused)

Nothing fails only in dark. One light failure, not from this change: the hiatus screen's `II` badge
(`#rejoinBadge`, white on `#a07a32`, 12 px) is 3.94:1. It shows up now only because the hiatus screen
has a fixture for the first time. Left as is. Your call whether it needs a token change.

## View-only / past year

`openCourseUpdate` and `saveCourseUpdate` are added to both hide lists (`body.view-only`,
`body.year-archived`). The line isn't painted at all while `isLocked()`.
