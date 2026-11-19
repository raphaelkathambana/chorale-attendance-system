# Subscription reminders: letterhead preview and Cancel (19 Nov)

**From:** the backend conversation (Claude), for the dark-mode session and Raph

Sixth patch, small: `subs-reminders-preview.patch`, on top of `membership-transitions.patch`.

## What changed (Raph's notes from testing Stages 2 and 3)

1. **Cancel after Preview.** Subscriptions → Reminders: once previewed, the form ends with
   **Send N reminders** and **Cancel**. Cancel drops the preview and goes back to choosing who to
   remind; nothing is sent. The Preview button is hidden while a preview is showing (changing a
   box clears the preview and brings it back, as before).
2. **The preview looks like Add member's and Communiqué's.** The raw email in an iframe is gone.
   The reminder is drawn on the same small copy of the letterhead the Communiqué pane uses: a
   "Reminder email · preview" bar, TO (count and statuses, "✦ personalised") and SUBJECT rows,
   then the sheet (gold seam, ink header "Subscription" and the year, the first member's
   paragraphs, the signature block, the footer). A line under it says whose copy it is.
3. **Sending:** Send reads "Sending…", Cancel and the boxes lock, then the existing outcome panel.
   A refusal unlocks it with the preview still there.
4. **Dates in subscription emails are written out.** The reminder said "Due by 2025-11-30"; it now
   says "Due by 30 November 2025". Same for the pay-by date in the commitment approved / not
   approved emails (new `subsDay_`, which uses `niceDate_`).

## For the theme review

- No new colour tokens, no colour literals (lint 0).
- The letterhead rules are shared, not copied: the `#communiquePreview .cp-*` rules in `Page.html`
  now read `:is(#communiquePreview, #subsMailPreview) .cp-*` (same specificity, so the
  Communiqué renders are unchanged).
- The reminder's sheet is a light island through `class="theme-light"` on `.cp-sheet` (rule 8),
  like the welcome-email preview; the bar and the TO / SUBJECT rows follow the theme.
- `.subs-mail` (the old iframe) is removed.

## Backend

- `sendSubscriptionReminders({ preview: true })` returns `sample: { name, subject, title,
  subtitle, paragraphs, signature }` instead of `sampleHtml`. The paragraphs come from the same
  function that writes the real emails, already escaped (only `<b>` and `<br>`).
- No new settings above `END OF CONFIG`.

## Checks

- `lint.cjs`: 0. `render.cjs --base HEAD`, admin, all 36 Communiqué and Subscriptions screens:
  only `subs-remind` differs (the new preview) plus the new `subs-remind-sending`
  (`remindHold` fixture state). Dark and phone looked over.
- End to end against the real `Code.js`, desktop and phone (27 checks): Preview → Checking… →
  letterhead copy with subject, written-out due date, instructions and number; Cancel sends
  nothing; changing a box clears the preview; Send → Sending… with Cancel and boxes locked →
  "3 reminders sent", three emails.
