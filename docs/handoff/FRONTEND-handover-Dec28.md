# Front-end handover — 28 Dec 2026: course check, moving up a year (Phase 7)

For the dark-mode session. Backend conversation's drop, branch `course-moveup` (on `main` 77fe59a).
It builds on the 27 Dec course check (`FRONTEND-handover-Dec27.md`). Please run the usual review:
`lint.cjs --since origin/main`, renders with `--contrast`, and a look at the new screens in dark.

## What changed for members

- **The check panel** (`#cuDlg`) has two new fields:
  - "New year starts in": the check months plus "Not sure".
  - A "This is my final year" tick.
- **Moved up:** in the month a member gave, the backend moves them up one year before the check's emails go out. The line and the panel then say so: "We've moved you up to 3rd year." / "You're now in 3rd year.".
- **Finishing:** a final-year (or 6th-year) member isn't moved up. Instead:
  - The line and panel ask "Have you finished your course?", with two radios.
  - "Yes" turns the button into "Send to an admin". Saving sends an **Alumnus Request** to Requests.
  - The outcome is "Sent to an admin.".

## What changed for admins

- **Requests:** the new type "Alumnus Request" uses the hiatus/leave request layout:
  - label `PENDING · ALUMNUS REQUEST`
  - consequence `MEMBER → ALUMNUS · INACTIVE`
  - buttons Decline / "Mark as alumnus"
  - New helpers `isMshipReq`, `mshipKind`, `mshipApproveLabel` replace the hiatus/leave ternaries.
- **Edit Profile** (detailed info, Academic): a new row with "New year starts in" and "Final year" (two selects).
- **Member info panel:** a new Academic row, `MOVES UP` ("In April · final year").

## CSS (Page.html, under the course check block)

The new rules are all `#cuDlg`-scoped:
- `.cu-row` puts year and month side by side.
- `.cu-hint`.
- `.cu-final` / `.cu-finish` make the labels full width.
- The radio treatment is copied from the communiqué's `#tab-communique .checkbox-label input[type="radio"]` rules.

`lint --since origin/main` reports **0 colour literals and 1 judgment call**: the checked radio's dot, `background: var(--ink)`. It's the same pattern as the communiqué radios, and I read it as rule 3 (selected state that should invert: keep).

## Light changes on existing screens (intended)

- **Course check screens** (`course-panel` and the others): the panel has the new fields.
- **Edit Profile:** a new row in the detailed section. On the screens rendered here (`member-edit-*`), the row sits outside the captured area on desktop. Mobile `member-edit-moveup` is 75 px taller.
- **Member info panel:** one more row, so screens that open a member's info grow by one row.

## Fixtures and screens (tools/theme)

**fixtures.cjs**
- `state.course` takes two new values: `"moved"` (April round, 2nd → 3rd) and `"finishing"` (April round, final year).
- `COURSE_UPDATE` now carries `months`, `roundMonth`, `moveUp`, `finishing`, and `current.yearStartsIn` / `current.finalYear`.
- `saveMyCourseUpdate` returns `alumnusRequested`.
- `state.reqAlumnus` adds an Alumnus Request to the Requests queue (row 13, Ian Mwangi).
- `getMemberForEdit` returns `moveUpMonths` and the two detail fields. `DETAILS_FULL` has `yearStartsIn: "April"`.

**render.cjs**
- New member screens: `myatt-course-moved`, `course-panel-moved`, `course-saved-moved`, `myatt-course-finishing`, `course-panel-finishing`, `course-finishing-yes`, `course-sent`.
- New admin screens: `requests-alumnus`, `member-edit-moveup`.

## Contrast run

Member and admin scenarios, those screens plus `myatt`, `members`, `requests`, `requests-hiatus` and `member-edit-unpaid`: **nothing fails only in dark**.

The only failures are the year switch's `·` separator (`span.yr-sep`, 2.08:1 on the dark sidebar). That fails in light too and isn't from this change.

## View-only / past year

- No new onclick names in the panel: the new fields use `onchange`.
- "Mark as alumnus" calls `approveMembershipRequestNow`, which is already on both hide lists.
