# Membership records, hiatus requests and transition states: the 18 Nov drop

**Date:** 18 Nov 2026 · **From:** the backend conversation (Claude), for the dark-mode session and Raph

Fifth patch in the series. Apply on `subscriptions-stage1` after `subs-stage2-3.patch`
(or on `main` @ `694a205` after all four earlier patches): `membership-transitions.patch`.

## What's in this drop

1. **Hiatus never goes to probation, and hand-edited records are settled in the app.**
   - Both status columns are read through one set of words: "on hiatus", "Hiatus ", "Removed",
     "inactive" and so on now mean what they say. In the Members sheet, a word that means "not
     here" (Hiatus, Left, Removed...) keeps the member off the register, as "Inactive" always did.
   - `getMemberList` now sends `status`, `detailStatus` and `membershipState`, so the roster shows
     ON HIATUS, PAUSED · SUBSCRIPTION or RECORD UNCLEAR, and offers the right way back: Reactivate
     for a hiatus; Reinstate · probation and Reinstate · active for a removal. Before this the
     roster never knew who was on hiatus and its only button sent everyone to probation.
   - A record where the Members sheet says Inactive but Member Details says Active (a hand edit of
     one sheet) is "unclear". Requests has a new panel for full admins, **Membership records to
     tidy**, listing these and other disagreements with buttons to settle each one; Edit Profile
     offers the same buttons. Approving a rejoin request from an unclear record is held until it's
     settled, and a rejoin request from someone on hiatus brings them back with no probation.
   - The reinstatement board only lists members removed by the 3-AU rule (read from the Activity
     Log). People made inactive in the sheets or by an admin no longer sit there, and a new
     **Keep removed** button takes a flag away.
2. **Members ask for a hiatus or to leave from their profile** (a Membership card). An admin
   approves or declines in Requests (Changes); the member is emailed either way.
3. **Transition states** (the Subscriptions pattern, Scripts §15a): busy → outcome where the
   action happened → the row folds away → the fresh list paints.
   - Requests: every Approve / Reject / Decline / Revoke. The list item, the mobile card and the
     detail pane show "Approving…", then the outcome (the badge changes too); the row folds; the
     next request is selected and fades in.
   - Reinstatement board, probation corrections, records to tidy: the row's buttons turn into the
     busy line, then the outcome, then the row folds (the whole panel when it was the last row).
   - Members pane and Edit Profile membership actions: busy, outcome, then the pane repaints.
4. **Loading states**: the conduct log and rewards log (spinner on first open, "Updating…" after),
   Drafts (spinner until the list has been read once, so "No drafts" only ever means none),
   opening a draft ("Opening…", all Open buttons locked), and every CSV/PDF export button
   ("Preparing…" with a spinner until the file is ready, instead of a toast).
5. **Offline**: a crimson bar at the top while the browser reports no connection; failures caused
   by the connection say so in plain words (`serverError`).
6. **Apology page copy**: the custom-date note no longer says "4 PM"; a late submission is
   described as going to an admin rather than "points are still deducted".
7. Small fix: the mobile Requests cards no longer show Approve / Reject to view-only accounts
   (the desktop detail pane already hid them).
8. Requests on desktop: the detail pane is sticky, so a very long reason pushed Approve / Reject
   below the bottom of the screen with no way to reach them. From 1024px up the pane now scrolls
   on its own (`max-height: calc(100vh - 56px)`, thin paper-300 scrollbar), so the buttons are
   always reachable. Phones and tablets are unchanged (the pane isn't sticky there).
9. View-only accounts and past years: every new action is on both hide lists in `Page.html`
   (`body.view-only` and `body.year-archived`): `keepRemovedFlagged`, `rosterMemberAct`,
   `approveMembershipRequestNow`, `tidyResolve`, `tidyFixAllSpellings`, `epTidy`, `epMsRun`,
   `openMembershipDialog`, `withdrawMyMembershipRequest`. The panes also leave them out when
   `isLocked()`, and the reinstatement board drops "Reinstating stays your call…" for accounts
   that can't act. Add any new action's onclick name to both lists.

## For the theme review

No new colour tokens. One rule sits beside the apology queue rules (the desktop scroll for
`.apology-detail-pane`, item 8). The rest are in the new "TRANSITIONS · MEMBERSHIP (Scripts §15)"
block at the end of `Page.html`'s style:

- `.ux-busyline` (paper-100), `.ux-done.ok` (present-bg / present), `.ux-done.bad` (crimson-100 /
  crimson-600), `.ux-done.muted` (paper-200 / ink-600), `.ux-spin` (paper-300 + gold, as
  `.subs-spin`), `.ux-sync`.
- `.apq-badge.is-ok / .is-bad / .is-muted`: the detail badge after a decision.
- `.tidy-*` (the records-to-tidy panel), `.md-state-note` (paper-100, paper-200 border),
  `.mship-*` (the Membership card), `.btn-export.is-busy::before` (spinner),
  `.offline-bar` (crimson-fill / on-accent).

## Fixtures and screens added

- `fixtures.cjs`, all off by default: `tidy`, `reqHold: "approve"`, `reqHiatus`, `roster:
  "removed" | "unclear"`, `memberEdit: "unclear"`, `mship: "active" | "waiting"`, `logHold`.
  `apologyQueue()` and `memberList()` take the state.
- `render.cjs`: 11 admin screens: `requests-tidy`, `requests-approving`, `requests-hiatus`,
  `requests-rejoin-unclear`, `member-detail-removed`, `member-detail-unclear`,
  `member-edit-unclear`, `offense-loading`, `profile-membership`, `profile-membership-waiting`,
  `membership-dialog`.

## Checks run

- `lint.cjs --summary`: 0 literals, 0 judgment calls.
- `render.cjs`, all four scenarios, light mode against the 11 Nov commit (`--base HEAD` on the
  branch). `member` and `member-failed`: identical. `admin` and `superadmin`: differences only
  where this drop changes a screen on purpose:
  - `requests` (both): the reinstatement board's copy, plus Keep removed for admins; and the
    request open on the right is now also shown as selected in the list (the list used to paint
    before the first request was picked, so nothing looked selected).
  - The 11 new admin screens (the base has no such state, so it renders something else).
  - Dark: every new screen looked over on phone and desktop.
- The first full run caught Keep removed showing to the Super Admin (item 9); fixed and re-rendered.
- End to end, the real page against the real `Code.js` in a test harness: 29 checks covering each
  transition above, the records to tidy, the roster routes and the member's request and withdrawal;
  7 more on the phone layout of Requests (cards, busy line, status label, view-only accounts); 2 on
  a very long apology reason (the pane scrolls and Approve can be reached); 16 as the Super Admin
  on desktop and phone (the board, records to tidy, requests and roster panes show no buttons).
- Backend: 53 checks (status words, roster states, the board, tidy choices, hiatus never to
  probation, hiatus / leave requests, apology dates).

## Backend notes

- No new settings above the `END OF CONFIG` marker. The two new request types ("Hiatus Request",
  "Leave Request") are added to `REQUEST_TYPES` from below the marker as the script loads.
- New public calls: `getMembershipIssues()`, `resolveMembershipIssue(name, choice)`,
  `fixMembershipSpellings()` (full admins); `dismissReinstatementFlag(name, note)` (management);
  `requestMembershipChange(kind, reason, returnBy)`, `withdrawMembershipRequest(rowIndex)`
  (members); `approveMembershipRequest(rowIndex, name, note)` (management).
- `submitApology` now refuses a date before today on the server too (the page already did).
