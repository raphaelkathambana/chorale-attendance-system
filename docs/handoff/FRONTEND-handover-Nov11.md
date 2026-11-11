# Subscriptions, Stages 2 and 3: the 11 Nov drop

**Date:** 11 Nov 2026 · **From:** the backend conversation (Claude), for the dark-mode session and Raph

Fourth patch in the series. Apply in order on `main` @ `694a205`:
`frontend-stage1.patch` (9 Nov), `mpesa-name-only.patch` (10 Nov), `subs-ui-states.patch` (10 Nov),
`subs-stage2-3.patch` (this one). Ownership is as in `FRONTEND-handover-Nov09.md`.

## What's in this drop

1. **Raph's three test notes (11 Nov).**
   - A member's own message dated before the chorale year began is refused, unless they carry a
     balance from last year (then the code is checked against last year's archive as well).
   - Amounts are never rounded. Nothing rounded an amount before either; the one thing that did
     round was the progress bar and "percent paid", which rounded to the nearest whole and could
     read full at 399 of 400. Both now round down and only read 100% when every shilling is in.
   - "I've paid": a pasted message is checked at once, and the wait is a gold panel with a spinner
     ("Reading the message…"). The Send button reads "Reading…" while it waits, and a line under
     it always says what it's waiting for. A refused message gets a crimson panel.
2. **Stage 2: pausing for an unpaid subscription.**
   - Treasurer: a seventh view, **Unpaid**. It lists who is past their deadline with nothing paid
     (tick, then "Pause N memberships"; nothing is paused automatically) and who is paused
     ("Bring back").
   - Member: a paused member signs in to their own screen (`#rejoinUnpaidState`, subrole
     `unpaid`) with the Subscription card, "I've paid", "Commit to pay" and "Check again".
     Once the pause has lifted, "Check again" opens the app in place. For that, the sign-in
     handler (Scripts §3, Auth & tab nav) is now a named function, `bootWithRole(r)`. Its body
     is unchanged.
   - A paused member is back to Active, with no probation, as soon as the Treasurer confirms a
     payment or part payment, or approves a commitment. The toast and the outcome say so.
   - Edit Profile shows "PAUSED · SUBSCRIPTION" with no actions; a paused full admin gets the
     membership notice with a link to their card.
   - Daily job: one warning email the day before a member's deadline (or their commitment's
     pay-by date), and one email to the Treasurer listing who has just gone past it. Anyone the
     run on the eve didn't reach is warned on the day itself instead.
3. **Stage 3: the year rollover.**
   - Each unpaid balance becomes one "carried over" line in the new year; payments clear it first.
   - Both subscription sheets are copied into the year's archive. The Subscriptions tab now opens
     for a past year, read-only (`YEAR_VIEW_TABS` includes it). An archive from before
     subscriptions existed says so.
   - The New Year preview lists the balances it will carry.

## For the theme review

No new colour tokens. New rules, all in the "SUBSCRIPTIONS (Scripts §14)" block of `Page.html`:

- `.subs-reading` (gold-100 fill, gold-500 line) and `.subs-readerr` (crimson-100 fill,
  crimson-500 line, crimson-600 text): the reading and refused panels.
- `.subs-pick` rows, with `accent-color: var(--ink)` on the checkboxes and the amount in
  crimson-600.
- `.subs-tab .n.is-bad` (crimson-fill): the count on the Unpaid tab.
- `.rejoin-screen.is-unpaid .mark .rejoin-badge` (crimson-fill) and `.rejoin-back`
  (present-bg / present-line / present): the paused screen's mark and its "active again" note.
- Phones: the seven tabs wrap onto two rows, and "Record payment" shortens to "Record"
  (`.subs-tab .lg` / `.sm`).

## Fixtures and screens added

- `fixtures.cjs`: new state keys, all off by default: `subsPast: "tracked"`, `subsCarry: true`,
  `removed: "unpaid"`, `payRead: "slow" | "old"`, `memberEdit: "unpaid"`, `adminPaused: true`.
  Overview members carry `owes, owed, arrears, paused, pausedOn`; the summary carries `carried,
  paused, pastDeadline`. One paused member (Kevin Mutiso) exists only in the subscription
  fixtures, so no other screen changes. New `mySubs` keys: `carried`, `paused`.
- `render.cjs`: 11 admin screens (`subs-unpaid`, `subs-unpaid-picked`, `subs-unpaid-done`,
  `subs-past-year`, `subs-past-year-untracked`, `profile-subs-carried`, `subs-pay-reading`,
  `subs-pay-old`, `year-carry`, `member-edit-unpaid`, `admin-paused-notice`) and 2 member screens
  (`paused-screen`, `paused-screen-pay`). The Super Admin's `subs-past-year` now shows a tracked
  past year instead of the old "live year only" gate.

## Checks run

- `lint.cjs --summary`: 0 literals, 0 judgment calls.
- `render.cjs`, all four scenarios against `origin/main` @ `694a205`: every screen that exists on
  `main` is light-identical (admin 44 screens, member 17, member-failed 3, superadmin 13, each on
  phone and desktop). The only differences are the screens `main` doesn't have: Subscriptions,
  `year-carry`, `member-edit-unpaid` and `admin-paused-notice`.
- End to end, the real page against the real `Code.js` in the backend test harness: 42 checks for
  Stage 1 and 34 for Stages 2 and 3 (the reading state, the date rule, pausing, the paused screen,
  paying from it, coming back, "Check again" opening the app, carried balances, a past year).
- Backend suites: all pass, including a new one for Stages 2 and 3 (65 checks).

## Backend notes

- `Code.js` has no new settings above the `END OF CONFIG` marker.
- New status value "Unpaid Subscription" in Member Details. Add it to the Config sheet's
  "Member Statuses" column, then run `setupMembershipStatusValidation()` and
  `validateStatusConfig()`.
- New public calls: `pauseUnpaidMembers(names)`, `restorePausedMember(name)` (Treasurer only), and
  `runSubscriptionsDailyNow()` for the editor (it sends real emails).
- `dailyTasks_` now calls `subsDailyTasks_`, which stops itself after 150 seconds.
