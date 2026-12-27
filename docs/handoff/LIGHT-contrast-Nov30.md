# Light-mode text contrast: handback to the front-end owner (30 Nov 2026)

**From:** the dark-mode session, with the `c354932` sync (THEMING.md §8). **For:** the backend conversation, which owns `Page.html` and `Scripts.html`.

This is text under WCAG 2 AA **in light mode**, and so in dark mode too: none of it is dark mode's doing, and the sync changed none of it. It's yours to fix.

**How it was measured.** `node tools/theme/render.cjs --contrast` (the check is `tools/theme/contrast.cjs`) on `main` @ `c354932` with the sync's dark-only token lift, all four scenarios, phone and desktop. Each element's computed text colour is measured against its composited background. The minimum is 4.5:1, or 3:1 for large text (24px, or 18.66px bold). Not measured: text over a gradient or image, text dimmed on purpose (opacity under 0.9) and disabled controls. An element drawn over something that isn't its DOM ancestor is measured against its ancestors. To re-check after a fix, run the same command; `contrast.json` in the output folder has every result.

Also by computation, on no screen yet: `.rejoin-back` (the paused screen's "active again" note) and `.apq-badge.is-muted` (no caller today) use `--present` on `--present-bg` (4.00:1) and `--ink-600` on `--paper-200` (7.37:1: passes).

**197 elements**, grouped by the colour pair behind them: changing the token (or the token an element uses) fixes everything under that pair. An element is named by its selector path (tag, id, first classes, and up to two named ancestors); screens are `render.cjs` screen ids, merged across phone and desktop.

| Text on background | Ratio | Elements |
| --- | --- | --- |
| `--ink-400` (#8c8478) on `--paper` (#fbf7ee) | 3.45 | 72 |
| `--present` / `--present-fill` (#4a7c59) on `--present-bg` / `--tint-bass` / `--tint-orchestra` (#e1ecdf) | 4 | 33 |
| `--ink-400` (#8c8478) on `--paper-100` (#f4ecd9) | 3.14 | 24 |
| `--gold-700` / `--warning-fill` (#8e6a2a) on `--gold-100` / `--late-exc-bg` / `--tint-soprano` (#f3e9ce) | 4.09 | 22 |
| `--ink-400` (#8c8478) on `--on-accent` / `--surface` (#ffffff) | 3.69 | 11 |
| `--gold-700` / `--warning-fill` (#8e6a2a) on `--present-bg` / `--tint-bass` / `--tint-orchestra` (#e1ecdf) | 4.07 | 10 |
| `--on-accent` / `--surface` (#ffffff) on `--gold` / `--late-exc` / `--gold-fill` (#b08538) | 3.36 | 7 |
| `--gold` / `--late-exc` / `--gold-fill` (#b08538) on `--gold-100` / `--late-exc-bg` / `--tint-soprano` (#f3e9ce) | 2.77 | 3 |
| `--ink-300` (#b5ac9d) on `--paper` (#fbf7ee) | 2.1 | 2 |
| `--ink-300` (#b5ac9d) on `--paper-100` (#f4ecd9) | 1.91 | 1 |
| `--gold` / `--late-exc` / `--gold-fill` (#b08538) on `--paper-100` (#f4ecd9) | 2.85 | 1 |
| a server-sent birthday accent (#1d9e75) on #dff1ec (a `color-mix` wash or opacity, no single token) | 2.9 | 1 |
| `--gold` / `--late-exc` / `--gold-fill` (#b08538) on `--paper` (#fbf7ee) | 3.14 | 1 |
| a server-sent birthday accent (#1d9e75) on `--on-accent` / `--surface` (#ffffff) | 3.39 | 1 |
| `--on-accent` / `--surface` (#ffffff) on `--late-unexc` / `--late-unexc-fill` (#c57730) | 3.47 | 1 |
| `--medal-silver-ink` (#7e7972) on `--paper-100` (#f4ecd9) | 3.67 | 1 |
| `--medal-bronze` (#a56a3a) on `--paper-100` (#f4ecd9) | 3.78 | 1 |
| `--gold-700` / `--warning-fill` (#8e6a2a) on `--ink` / `--inverse` (#14110f) | 3.8 | 1 |
| `--present` / `--present-fill` (#4a7c59) on `--crimson-100` / `--absent-unexc-bg` (#f6e1de) | 3.88 | 1 |
| `--gold-700` / `--warning-fill` (#8e6a2a) on `--paper-100` (#f4ecd9) | 4.2 | 1 |
| `--medal-bronze` (#a56a3a) on `--ink` / `--inverse` (#14110f) | 4.23 | 1 |
| `--switch-on` / `--success` (#2a7d52) on #e8f1ec (a `color-mix` wash or opacity, no single token) | 4.38 | 1 |

## `--ink-400` (#8c8478) on `--paper` (#fbf7ee)

- `main#main > nav#tabNav.tab-nav > span`: "Sessions" / "Members" (+3 more). 10.5px, 3.45:1 (needs 4.5). Screens: every admin screen (94 of 94); member: profile, profile-subs-paid, profile-system, subs-treasurer-member; member-failed: profile; every superadmin screen (15 of 15).
- `main#main > nav#tabNav.tab-nav > span.glyph`: "❏" / "◐" (+3 more). 18px, 3.45:1 (needs 4.5). Screens: every admin screen (94 of 94); member: profile, profile-subs-paid, profile-system, subs-treasurer-member; member-failed: profile; every superadmin screen (15 of 15).
- `nav#sidebarNav > div.nav-item > div.hint`: "Recorded sessions" / "Roster & standings" (+7 more). 9.5px, 3.45:1 (needs 4.5). Screens: every admin screen (94 of 94); every superadmin screen (15 of 15).
- `nav#sidebarNavPersonal > div.nav-item > div.hint`: "This term". 9.5px, 3.45:1 (needs 4.5). Screens: every admin screen (91 of 94); member: profile, profile-subs-paid, profile-system, subs-treasurer-member; member-failed: profile.
- `nav#tabNav.tab-nav > button#moreNavBtn > span`: "More". 10.5px, 3.45:1 (needs 4.5). Screens: admin: admin-paused-notice, birthday-banner, meeting-edit, member-detail, member-detail-removed, member-detail-unclear, member-edit-unclear, member-edit-unpaid, member-history, member-info, member-info-sectionadmin, members, members-add, membership-dialog, offense-loading, offline, past-year-sessions, post-save, profile, profile-membership, profile-membership-waiting, profile-subs-carried, profile-subs-committed, profile-subs-notdue, profile-subs-notready, profile-subs-part, profile-subs-unpaid, profile-system, record, scoreboard, session-detail, session-detail-sectionadmin, sessions, subs-commit-dialog, subs-pay-dialog, subs-pay-error, subs-pay-old, subs-pay-reading, toast-info, toast-warning, year-before; superadmin: dashboard, member-detail, member-info, members, past-year-dashboard, profile, scoreboard, session-detail, sessions, year.
- `nav#tabNav.tab-nav > button#moreNavBtn > span.glyph`: "⋯". 18px, 3.45:1 (needs 4.5). Screens: admin: admin-paused-notice, birthday-banner, meeting-edit, member-detail, member-detail-removed, member-detail-unclear, member-edit-unclear, member-edit-unpaid, member-history, member-info, member-info-sectionadmin, members, members-add, membership-dialog, offense-loading, offline, past-year-sessions, post-save, profile, profile-membership, profile-membership-waiting, profile-subs-carried, profile-subs-committed, profile-subs-notdue, profile-subs-notready, profile-subs-part, profile-subs-unpaid, profile-system, record, scoreboard, session-detail, session-detail-sectionadmin, sessions, subs-commit-dialog, subs-pay-dialog, subs-pay-error, subs-pay-old, subs-pay-reading, toast-info, toast-warning, year-before; superadmin: dashboard, member-detail, member-info, members, past-year-dashboard, profile, scoreboard, session-detail, sessions, year.
- `div#profileContent > div#appearanceRow > div`: "Following your device · Light". 11px, 3.45:1 (needs 4.5). Screens: admin: membership-dialog, profile, profile-membership, profile-membership-waiting, profile-subs-carried, profile-subs-committed, profile-subs-notdue, profile-subs-notready, profile-subs-part, profile-subs-unpaid, profile-system, subs-commit-dialog, subs-pay-dialog, subs-pay-error, subs-pay-old, subs-pay-reading; member: profile, profile-subs-paid, profile-system; member-failed: profile; superadmin: profile.
- `section#tab-profile.tab-page.active > div#profileContent > div`: "Tap ✎ on your photo to change it. Phone updates " / "Opens Google sign-out in a new tab." (+1 more). 10.5px, 3.45:1 (needs 4.5). Screens: admin: membership-dialog, profile, profile-membership, profile-membership-waiting, profile-subs-carried, profile-subs-committed, profile-subs-notdue, profile-subs-notready, profile-subs-part, profile-subs-unpaid, profile-system, subs-commit-dialog, subs-pay-dialog, subs-pay-error, subs-pay-old, subs-pay-reading; member: profile, profile-subs-paid, profile-system; member-failed: profile; superadmin: profile.
- `div.mfilter-bar > button#mfilterToggle.mfilter-toggle > span#mfilterCaret.caret`: "▸". 10.5px, 3.45:1 (needs 4.5). Screens: admin: member-detail, member-detail-removed, member-detail-unclear, member-edit-unclear, member-edit-unpaid, member-info, member-info-sectionadmin, members; superadmin: member-detail, member-info, members.
- `div.form-group > label.form-label > span`: "· optional". 10px, 3.45:1 (needs 4.5). Screens: admin: membership-dialog, subs-commit-dialog, subs-pay-dialog, subs-pay-error, subs-pay-old, subs-pay-reading, subs-record, subs-record-cash; member: paused-screen-pay.
- `div.roster-table > div.roster-table-row > div`: "140000" / "140037" (+8 more). 10px, 3.45:1 (needs 4.5). Screens: admin: member-detail, member-detail-removed, member-detail-unclear, member-edit-unclear, member-edit-unpaid, member-info, member-info-sectionadmin; superadmin: member-detail, member-info.
- `section#tab-requests.tab-page.active > div#requestsRoot > span`: "STATUS". 9px, 3.45:1 (needs 4.5). Screens: admin: requests, requests-approved, requests-approving, requests-hiatus, requests-kept-removed, requests-rejected, requests-rejoin-unclear, requests-tidy; superadmin: requests.
- `details#meetingPanel.meeting-panel > summary.meeting-summary > span.meeting-summary-hint`: "One-off sessions". 9.5px, 3.45:1 (needs 4.5). Screens: admin: admin-paused-notice, birthday-banner, meeting-edit, offline, post-save, record, toast-info, toast-warning.
- `div#apologyDetailPane.two-pane-detail.apology-detail-pane > div.consequence-preview > span.consequence-arrow`: "→". 20px, 3.45:1 (needs 4.5). Screens: admin: requests, requests-approved, requests-approving, requests-hiatus, requests-kept-removed, requests-rejected, requests-tidy; superadmin: requests.
- `div.cp-frame > div.cp-sheet > div`: "STRATH LOGO" / "Theme of the Year banner · 2026" (+1 more). 8px, 3.45:1 (needs 4.5). Screens: admin: comm-template-dialog, comm-template-edit, comm-template-refused, comm-template-use, communique.
- `div.ny-table > div.ny-tr.ny-th > span`: "Archived" / "Stay live" (+1 more). 9px, 3.45:1 (needs 4.5). Screens: admin: year-available, year-carry, year-pending, year-start-again, year-starting.
- `div#dashAverages > div.dash-stat > div.dash-stat-sub`: "AVG / SESSION · 9 ATTENDED" / "AVG / SESSION" (+1 more). 9px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#dashBehaviour.dash-card.span2 > div.dash-card-head > span.dash-card-note`: "PATTERN IN THIS RANGE". 9px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#dashComparison.dash-card > div.dash-card-head > span.dash-card-note`: "DECLINING · PREVIOUS · 19 JUL → 31 AUG". 9px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#dashCompliance.dash-card > div.dash-card-head > span.dash-card-note`: "OF ALL ABSENCES". 9px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#dashDistribution.dash-card.span2 > div.dash-card-head > span.dash-card-note`: "11 MEMBERS WITH RECORDS". 9px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#dashParts.dash-card > div.dash-card-head > span.dash-card-note`: "4 PARTS · % PRESENT + LATE". 9px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#dashParts.dash-card > div.pb-row > div.pb-sec`: "CHOIR · 16 RECORDS" / "BAND · 8 RECORDS". 9px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#dashProbation.dash-panel.dash-panel-pad > div.prob-fall-row > div`: "CHOIR". 9px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#dashSections.dash-card > div.dash-card-head > span.dash-card-note`: "RATE · RECORDS". 9px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#dashSections.dash-card > div.mbar-key > span.k`: "75% and above" / "Below 75%". 8.5px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#dashSections.dash-card > div.mbar-row > span.mbar-sub`: "16 REC" / "24 REC" (+1 more). 9px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#dashTop.dash-card > div.beh-item > span.beh-rate`: "8/8" / "7/8". 10.5px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#dashTop.dash-card > div.dash-card-head > span.dash-card-note`: "MIN 4 SESSIONS". 9px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div.atrisk-row > div.atrisk-info > div.atrisk-meta`: "CHOIR". 9.5px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div.bday-section > div.bday-section__head > span.bday-section__count`: "3 people" / "2 people". 10px, 3.45:1 (needs 4.5). Screens: admin: birthdays, birthdays-edit, birthdays-hover, birthdays-month.
- `div.beh-cols > div.beh-item > span.beh-rate`: "100%" / "13%" (+1 more). 10.5px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div.dash-group-body.g2 > div#dashParts.dash-card > div.dash-card-foot`: "Rate is present + late over every record in rang". 11px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div.dash-group-body.g3 > div#dashBehaviour.dash-card.span2 > div.dash-card-foot`: "Counted from this range only, and only where the". 11px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div.dash-group-body.g3 > div#dashCompliance.dash-card > div.dash-card-foot`: "Absences that were excused. Separately, 6 apolog". 11px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div.dash-group-body.g3 > div#dashCompliance.dash-card > div.dash-stat-sub`: "6 AE · 12 AU". 9px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div.dash-group-body.g3 > div#dashDistribution.dash-card.span2 > div.dash-card-foot`: "Each column counts members whose own rate falls ". 11px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div.dash-panels > div#dashProbation.dash-panel.dash-panel-pad > div`: "FALLING BEHIND". 9.5px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div.hist > div.hist-col > span.hist-lab`: "0-25%" / "26-50%" (+2 more). 8.5px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div.pb-row > div.pb-meta > span`: "8 P · 1 L · 1 AE · 6 AU" / "14% OF MISSES WERE LATENESS" (+5 more). 9px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div.trend-card > div.trend-head > span`: "% PRESENT + LATE · PER SESSION". 9.5px, 3.45:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#sessionDetail > div.xp-wrap > span.sess-who-hint`: "EXPORTS THIS VIEW". 9.5px, 3.45:1 (needs 4.5). Screens: admin: session-detail, session-detail-sectionadmin; superadmin: session-detail.
- `div.act-field.xw-field > button.act-by-btn.is-empty > span`: "Everyone · 11". 12.5px, 3.45:1 (needs 4.5). Screens: admin: session-detail, session-detail-sectionadmin; superadmin: session-detail.
- `div.ministat-legend > span.ministat-leg > span.ct`: "8" / "1" (+3 more). 10.5px, 3.45:1 (needs 4.5). Screens: admin: past-year-sessions, sessions; superadmin: sessions.
- `div.role-group > div.role-group-header > span.role-group-count`: "1" / "2". 9.5px, 3.45:1 (needs 4.5). Screens: admin: session-detail, session-detail-sectionadmin; superadmin: session-detail.
- `div.sess-body > div.sess-recmeta > span`: "REC · TEST ADMIN". 9.5px, 3.45:1 (needs 4.5). Screens: admin: past-year-sessions, sessions; superadmin: sessions.
- `div.sess-who > div.act-field.xw-field > span.filter-label`: "Include". 9px, 3.45:1 (needs 4.5). Screens: admin: session-detail, session-detail-sectionadmin; superadmin: session-detail.
- `div.session-card > div.sess-datebox > div.sess-dow`: "SAT" / "WED". 9.5px, 3.45:1 (needs 4.5). Screens: admin: past-year-sessions, sessions; superadmin: sessions.
- `div.session-card > div.sess-rateblock > div.sess-rate-label`: "9/11 HERE" / "8/11 HERE" (+1 more). 9px, 3.45:1 (needs 4.5). Screens: admin: past-year-sessions, sessions; superadmin: sessions.
- `section#tab-sessions.tab-page.active.sess-detail-open > div#sessionDetail > span`: "TAP A STATUS TO CORRECT" / "READ-ONLY · RECORD ACCESS". 9.5px, 3.45:1 (needs 4.5). Screens: admin: session-detail, session-detail-sectionadmin; superadmin: session-detail.
- `div#activityList > div.act-head > span.act-head-r`: "Newest first". 9.5px, 3.45:1 (needs 4.5). Screens: admin: activity; superadmin: activity.
- `div#rejoinScreen > div.access-screen.rejoin-screen.is-unpaid > div.denied-footer`: "STRATHMORE · NAIROBI". 9px, 3.45:1 (needs 4.5). Screens: member: paused-screen, paused-screen-pay.
- `div#scoreboardContent > div.sb-row > span.sb-rank`: "V" / "VI" (+5 more). 22px, 3.45:1 (needs 4.5). Screens: admin: scoreboard; superadmin: scoreboard.
- `div#scoreboardContent > div.sb-table-row > div`: "CHOIR" / "ORCHESTRA" (+1 more). 9.5px, 3.45:1 (needs 4.5). Screens: admin: scoreboard; superadmin: scoreboard.
- `div#scoreboardContent > div.sb-table-row > span`: "—". 11px, 3.45:1 (needs 4.5). Screens: admin: scoreboard; superadmin: scoreboard.
- `div#scoreboardContent > div.sb-table-row > span.sb-rank`: "V" / "VI" (+5 more). 18px, 3.45:1 (needs 4.5). Screens: admin: scoreboard; superadmin: scoreboard.
- `div.act-cardhead > button.act-by > span`: "By" / "Automatic". 9.5px, 3.45:1 (needs 4.5). Screens: admin: activity; superadmin: activity.
- `div.act-cardhead > button.act-by > span.act-by-name`: "Test Admin" / "Dennis Ouma". 9.5px, 3.45:1 (needs 4.5). Screens: admin: activity; superadmin: activity.
- `div.act-field > button#actActionBtn.act-by-btn.is-empty > span#actActionLabel`: "All actions". 12.5px, 3.45:1 (needs 4.5). Screens: admin: activity; superadmin: activity.
- `div.act-field.act-field-by > button#actByBtn.act-by-btn.is-empty > span#actByLabel`: "Anyone". 12.5px, 3.45:1 (needs 4.5). Screens: admin: activity; superadmin: activity.
- `div.cp-frame > div.cp-sheet.theme-light > div`: "STRATH LOGO" / "Theme of the Year banner · 2026" (+1 more). 8px, 3.45:1 (needs 4.5). Screens: admin: subs-remind, subs-remind-sending.
- `div.filter-group.act-fields > div.act-field > span.filter-label`: "Action". 9px, 3.45:1 (needs 4.5). Screens: admin: activity; superadmin: activity.
- `div.filter-group.act-fields > div.act-field.act-field-by > span.filter-label`: "By". 9px, 3.45:1 (needs 4.5). Screens: admin: activity; superadmin: activity.
- `div.filter-group.act-fields > label.act-field.act-field-grow > span.filter-label`: "Find". 9px, 3.45:1 (needs 4.5). Screens: admin: activity; superadmin: activity.
- `div.podium-hero > div.podium-col.bronze > div.podium-pts-label`: "PTS". 8.5px, 3.45:1 (needs 4.5). Screens: admin: scoreboard; superadmin: scoreboard.
- `div.podium-hero > div.podium-col.bronze > div.podium-section`: "CHOIR". 9px, 3.45:1 (needs 4.5). Screens: admin: scoreboard; superadmin: scoreboard.
- `div.podium-hero > div.podium-col.gold > div.podium-pts-label`: "PTS". 8.5px, 3.45:1 (needs 4.5). Screens: admin: scoreboard; superadmin: scoreboard.
- `div.podium-hero > div.podium-col.gold > div.podium-section`: "CHOIR". 9px, 3.45:1 (needs 4.5). Screens: admin: scoreboard; superadmin: scoreboard.
- `div.podium-hero > div.podium-col.silver > div.podium-pts-label`: "PTS". 8.5px, 3.45:1 (needs 4.5). Screens: admin: scoreboard; superadmin: scoreboard.
- `div.podium-hero > div.podium-col.silver > div.podium-section`: "ORCHESTRA". 9px, 3.45:1 (needs 4.5). Screens: admin: scoreboard; superadmin: scoreboard.
- `div.sess-toolbar.act-toolbar > div.filter-group > span.filter-label`: "When". 9px, 3.45:1 (needs 4.5). Screens: admin: activity; superadmin: activity.
- `div.two-pane > div#apologyDetailPane.two-pane-detail.apology-detail-pane > div`: "VIEW ONLY · NO DECISION FROM THIS ACCOUNT". 9.5px, 3.45:1 (needs 4.5). Screens: superadmin: requests.

## `--present` / `--present-fill` (#4a7c59) on `--present-bg` / `--tint-bass` / `--tint-orchestra` (#e1ecdf)

- `div.subs-kpis > div.subs-kpi.t-ok > div.eyebrow`: "Collected". 9.5px, 4:1 (needs 4.5). Screens: admin: subs-admin, subs-appoint, subs-filtered, subs-history, subs-past-year, subs-paused, subs-queue, subs-record, subs-record-cash, subs-reject, subs-remind, subs-remind-sending, subs-section, subs-settings, subs-split, subs-unpaid, subs-unpaid-done, subs-unpaid-picked; member: subs-treasurer-member; superadmin: subs, subs-past-year.
- `div#myAttContent > div.myatt-lower-grid > span.status-badge.Present`: "Present". 11px, 4:1 (needs 4.5). Screens: admin: myatt, myatt-subs-line; member: birthday-banner, myatt, myatt-apology-applied, myatt-apology-approved, myatt-apology-longterm-approved, myatt-apology-longterm-pending, myatt-apology-not-needed, myatt-apology-pending, myatt-apology-pending-emergency, myatt-apology-rejected, myatt-apology-revoked, myatt-emergency-door, myatt-subs-line; member-failed: myatt.
- `div.myatt-apologies > div#myApologiesContent > span`: "PENDING" / "APPROVED". 9px, 4:1 (needs 4.5). Screens: admin: myatt, myatt-subs-line; member: birthday-banner, myatt, myatt-apology-applied, myatt-apology-approved, myatt-apology-longterm-approved, myatt-apology-longterm-pending, myatt-apology-not-needed, myatt-apology-pending, myatt-apology-pending-emergency, myatt-apology-rejected, myatt-apology-revoked, myatt-emergency-door, myatt-subs-line; member-failed: myatt.
- `div.roster-table > div.roster-table-row > span.prob-tag`: "ACTIVE" / "PROBATION". 8.5px, 4:1 (needs 4.5). Screens: admin: member-detail, member-detail-removed, member-detail-unclear, member-edit-unclear, member-edit-unpaid, member-info, member-info-sectionadmin; superadmin: member-detail, member-info.
- `div#apologyDetailPane.two-pane-detail.apology-detail-pane > div.consequence-preview > span.status-badge.Present`: "Excused" / "Absent Excused". 11px, 4:1 (needs 4.5). Screens: admin: requests, requests-approved, requests-approving, requests-kept-removed, requests-rejected, requests-tidy; superadmin: requests.
- `div#apologyQueueContent > div#apqm_3.stat-card > span.prob-tag`: "ON TIME". 8.5px, 4:1 (needs 4.5). Screens: admin: requests, requests-approved, requests-approving, requests-kept-removed, requests-rejected, requests-tidy; superadmin: requests.
- `div.subs-tr > div.c-status > span.subs-chip.t-ok`: "Paid". 9.5px, 4:1 (needs 4.5). Screens: admin: subs-admin, subs-appoint, subs-past-year, subs-paused, subs-section; superadmin: subs, subs-past-year.
- `div.mobile-only-history > div#myApologiesContentMobile.apol-history > span`: "PENDING" / "APPROVED". 9px, 4:1 (needs 4.5). Screens: admin: apology; member: apology, apology-emergency-hint, apology-on-file; member-failed: apology.
- `div.subs-hist-row > div.end > span.subs-chip.t-ok`: "Confirmed" / "Approved". 9.5px, 4:1 (needs 4.5). Screens: admin: profile-subs-carried, profile-subs-committed, profile-subs-part, profile-subs-unpaid; member: profile-subs-paid.
- `div.two-pane-detail > div#myApologiesContentApol.apol-history.desktop-only-rules > span`: "PENDING" / "APPROVED". 9px, 4:1 (needs 4.5). Screens: admin: apology; member: apology, apology-emergency-hint, apology-on-file; member-failed: apology.
- `div#apologySingleForm.card.apol-card > div#apolConfirm.apol-confirm > div#apolConfirmTitle.apol-confirm-title`: "You’re submitting in time.". 13px, 4:1 (needs 4.5). Screens: admin: apology; member: apology, apology-emergency-hint; member-failed: apology.
- `div#apologySingleForm.card.apol-card > div#apolConfirm.apol-confirm > span#apolConfirmMark.apol-confirm-mark`: "✓". 15px, 4:1 (needs 4.5). Screens: admin: apology; member: apology, apology-emergency-hint; member-failed: apology.
- `div#dashTop.dash-card > div.beh-item > span.beh-count.ok`: "100%" / "88%". 9.5px, 4:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div.cmp-grid > div.cmp-cell > span.cmp-delta.up`: "▲ +1". 9.5px, 4:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div.pb-row > div.pb-meta > span.skew-tag.clean`: "clean". 8.5px, 4:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div.prob-summary > div.prob-mini.ok > div.lab`: "On track". 8.5px, 4:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#myAttNextSession.next-session-card > div.na-st.na-ok > div.na-st-s`: "ABSENT" / "LATE" (+1 more). 9.5px, 4:1 (needs 4.5). Screens: member: myatt-apology-applied, myatt-apology-approved, myatt-apology-longterm-approved.
- `div.card.mship-card > div.mship-head > span.prob-tag`: "ACTIVE" / "WAITING FOR AN ADMIN". 8.5px, 4:1 (needs 4.5). Screens: admin: membership-dialog, profile-membership, profile-membership-waiting.
- `div#probationRoot > div#probationContent > div.eyebrow`: "On probation" / "On track". 9.5px, 4:1 (needs 4.5). Screens: admin: probation; superadmin: probation.
- `div.act-body > div.act-cardhead > span.act-badge.t-green`: "Apology approved" / "Reward awarded". 8.5px, 4:1 (needs 4.5). Screens: admin: activity; superadmin: activity.
- `div#apologyDetailPane.two-pane-detail.apology-detail-pane > div#apqActs > div.ux-done.ok`: "Approved". 12.5px, 4:1 (needs 4.5). Screens: admin: requests-approved.
- `div#apologyDetailPane.two-pane-detail.apology-detail-pane > div.consequence-preview > span.prob-tag`: "ACTIVE" / "ON HIATUS". 11px, 4:1 (needs 4.5). Screens: admin: requests-hiatus.
- `div#apqActs > div.ux-done.ok > span`: "✓". 12.5px, 4:1 (needs 4.5). Screens: admin: requests-approved.
- `div#apq_2.apology-queue-item.selected.emergency > div.apq-state > div.ux-done.ok`: "Approved". 11.5px, 4:1 (needs 4.5). Screens: admin: requests-approved.
- `div#apqm_2.stat-card > div.apq-acts > div.ux-done.ok`: "Approved". 12.5px, 4:1 (needs 4.5). Screens: admin: requests-approved.
- `div#memberHistoryContent > div.hist-table-row > span.status-badge.Present`: "Present". 11px, 4:1 (needs 4.5). Screens: admin: member-history.
- `div#memberHistoryContent > div.history-row > span.status-badge.Present`: "Present". 11px, 4:1 (needs 4.5). Screens: admin: member-history.
- `div#postSubmitDialog.overlay > div.dialog > div`: "✓". 22px, 4:1 (needs 4.5). Screens: admin: post-save.
- `div.apq-acts > div.ux-done.ok > span`: "✓". 12.5px, 4:1 (needs 4.5). Screens: admin: requests-approved.
- `div.apq-state > div.ux-done.ok > span`: "✓". 11.5px, 4:1 (needs 4.5). Screens: admin: requests-approved.
- `div.card > div.subs-recent-row > span.subs-chip.t-ok`: "Approved" / "Confirmed". 9.5px, 4:1 (needs 4.5). Screens: admin: subs-history.
- `div.subs-card-head > div.subs-card-end > span.subs-chip.t-ok`: "Paid". 9.5px, 4:1 (needs 4.5). Screens: member: profile-subs-paid.
- `div.two-pane > div#apologyDetailPane.two-pane-detail.apology-detail-pane > span#apqBadge.apq-badge.is-ok`: "APPROVED". 10px, 4:1 (needs 4.5). Screens: admin: requests-approved.

## `--ink-400` (#8c8478) on `--paper-100` (#f4ecd9)

- `div.roster-table > div.roster-table-row.selected > div`: "140370". 10px, 3.14:1 (needs 4.5). Screens: admin: member-detail, member-detail-removed, member-detail-unclear, member-edit-unclear, member-edit-unpaid, member-info, member-info-sectionadmin; superadmin: member-detail, member-info.
- `div.cp-frame > div.cp-bar > span.cp-file`: "EmailLayout.html". 9px, 3.14:1 (needs 4.5). Screens: admin: comm-template-dialog, comm-template-edit, comm-template-refused, comm-template-use, communique, subs-remind, subs-remind-sending.
- `div.comm-editor-wrap > div.comm-toolbar > span.comm-merge-label`: "Name". 9px, 3.14:1 (needs 4.5). Screens: admin: comm-template-dialog, comm-template-edit, comm-template-refused, comm-template-use, communique.
- `div#dashGroupChange.dash-group > button.dash-group-bar > span.chev`: "▾". 10px, 3.14:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#dashGroupChange.dash-group > button.dash-group-bar > span.dash-group-hint`: "against the previous period". 11.5px, 3.14:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#dashGroupOrg.dash-group.collapsed > button.dash-group-bar > span.chev`: "▾". 10px, 3.14:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#dashGroupOrg.dash-group.collapsed > button.dash-group-bar > span.dash-group-hint`: "roster and probation outcomes". 11.5px, 3.14:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#dashGroupShape.dash-group > button.dash-group-bar > span.chev`: "▾". 10px, 3.14:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#dashGroupShape.dash-group > button.dash-group-bar > span.dash-group-hint`: "how the average is made up". 11.5px, 3.14:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#dashGroupWhen.dash-group.collapsed > button.dash-group-bar > span.chev`: "▾". 10px, 3.14:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#dashGroupWhen.dash-group.collapsed > button.dash-group-bar > span.dash-group-hint`: "day and session type". 11.5px, 3.14:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#dashGroupWhere.dash-group > button.dash-group-bar > span.chev`: "▾". 10px, 3.14:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#dashGroupWhere.dash-group > button.dash-group-bar > span.dash-group-hint`: "which part is slipping". 11.5px, 3.14:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div.beh-mix > div.cell > div.sub`: "Hit 3+ of each — neither dominant" / "Missed something, under 3" (+1 more). 10px, 3.14:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div.cmp-grid > div.cmp-cell > div.cmp-prev`: "WAS 81%" / "WAS 7" (+2 more). 9px, 3.14:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div.sess-toolbar > div#dashSectionChips.filter-group > span.filter-label`: "Section". 9px, 3.14:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div.filter-group > div#sessTypeChips.filter-group > span.filter-label`: "Type". 9px, 3.14:1 (needs 4.5). Screens: admin: past-year-sessions, sessions; superadmin: sessions.
- `div.sess-toolbar > div#sessSectionChips.filter-group > span.filter-label`: "Section". 9px, 3.14:1 (needs 4.5). Screens: admin: past-year-sessions, sessions; superadmin: sessions.
- `section#tab-sessions.tab-page.active > div#sessionsList > span`: "NEWEST FIRST". 9.5px, 3.14:1 (needs 4.5). Screens: admin: past-year-sessions, sessions; superadmin: sessions.
- `div.act-day > div.act-datebox > div.act-daycount`: "3 changes" / "2 changes" (+1 more). 9.5px, 3.14:1 (needs 4.5). Screens: admin: activity; superadmin: activity.
- `div.act-day > div.act-datebox > div.sess-dow`: "WED" / "TUE" (+2 more). 9.5px, 3.14:1 (needs 4.5). Screens: admin: activity; superadmin: activity.
- `div.two-pane-detail > div#memberDetailPane > div.empty-pane`: "Select a member to see their profile.". 22px, 3.14:1 (needs 4.5). Screens: admin: members; superadmin: members.
- `div.two-pane-detail > div#addMemberPreview > span`: "WelcomeEmail.html". 9px, 3.14:1 (needs 4.5). Screens: admin: members-add.
- `section#tab-subscriptions.tab-page.active > div#subsContent > div.empty-pane`: "Subscriptions weren’t tracked in 2024/25.". 22px, 3.14:1 (needs 4.5). Screens: admin: subs-past-year-untracked.

## `--gold-700` / `--warning-fill` (#8e6a2a) on `--gold-100` / `--late-exc-bg` / `--tint-soprano` (#f3e9ce)

- `div.who > div.meta > span#sideRole.role-badge`: "ADMIN" / "SECTION ADMIN · CHOIR" (+2 more). 8.5px, 4.09:1 (needs 4.5). Screens: every admin screen (94 of 94); every member screen (20 of 22); member-failed: apology, myatt, profile; every superadmin screen (15 of 15).
- `div.card > div.subs-meta > span.subs-chip.t-warn`: "Part paid". 9.5px, 4.09:1 (needs 4.5). Screens: admin: subs-admin, subs-appoint, subs-filtered, subs-history, subs-past-year, subs-paused, subs-queue, subs-record, subs-record-cash, subs-reject, subs-remind, subs-remind-sending, subs-section, subs-settings, subs-setup, subs-split, subs-unpaid, subs-unpaid-done, subs-unpaid-picked; member: subs-treasurer-member; superadmin: subs, subs-past-year.
- `div.subs-kpis > button.subs-kpi.is-link.t-warn > div.eyebrow`: "Waiting for you". 9.5px, 4.09:1 (needs 4.5). Screens: admin: subs-history, subs-queue, subs-record, subs-record-cash, subs-reject, subs-remind, subs-remind-sending, subs-settings, subs-split, subs-unpaid, subs-unpaid-done, subs-unpaid-picked; member: subs-treasurer-member.
- `div.roster-table > div.roster-table-row.selected > span.prob-tag`: "ON HIATUS". 8.5px, 4.09:1 (needs 4.5). Screens: admin: member-detail, member-edit-unclear, member-edit-unpaid, member-info, member-info-sectionadmin; superadmin: member-detail, member-info.
- `div.subs-tr > div.c-status > span.subs-chip.t-warn`: "Part paid". 9.5px, 4.09:1 (needs 4.5). Screens: admin: subs-admin, subs-appoint, subs-past-year, subs-paused, subs-section; superadmin: subs, subs-past-year.
- `div#memberDetailPane > div.card > span.prob-tag`: "ON HIATUS". 9.5px, 4.09:1 (needs 4.5). Screens: admin: member-detail, member-info, member-info-sectionadmin; superadmin: member-detail, member-info.
- `div.comm-editor-wrap > div.comm-toolbar > button.comm-merge-chip`: "First" / "Last" (+1 more). 9.5px, 4.09:1 (needs 4.5). Screens: admin: comm-template-dialog, comm-template-edit, comm-template-refused, comm-template-use, communique.
- `div.cp-frame > div.cp-recipients > span.cp-merge`: "✦ personalised". 9.5px, 4.09:1 (needs 4.5). Screens: admin: comm-template-edit, comm-template-refused, comm-template-use, subs-remind, subs-remind-sending.
- `div.form-group > p.comm-merge-hint > code`: "{first name}" / "{last name}" (+1 more). 10.5px, 4.09:1 (needs 4.5). Screens: admin: comm-template-dialog, comm-template-edit, comm-template-refused, comm-template-use, communique.
- `div.beh-cols > div.beh-item > span.beh-count.late`: "5 LATE". 9.5px, 4.09:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div.pb-row > div.pb-meta > span.skew-tag.late-leaning`: "late-leaning". 8.5px, 4.09:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div.prob-summary > div.prob-mini.gold > div.lab`: "On probation". 8.5px, 4.09:1 (needs 4.5). Screens: admin: dashboard, past-year-dashboard; superadmin: dashboard, past-year-dashboard.
- `div#myAttNextSession.next-session-card > div.na-st.na-pending > div.na-st-s`: "ABSENT" / "EMERGENCY" (+1 more). 9.5px, 4.09:1 (needs 4.5). Screens: member: myatt-apology-longterm-pending, myatt-apology-pending, myatt-apology-pending-emergency.
- `div.cp-frame > div.cp-sheet > span.cp-merge`: "Amani". 11.5px, 4.09:1 (needs 4.5). Screens: admin: comm-template-edit, comm-template-refused, comm-template-use.
- `div.sess-body > div.sess-cardhead > span.type-badge`: "PRACTICE". 9px, 4.09:1 (needs 4.5). Screens: admin: past-year-sessions, sessions; superadmin: sessions.
- `div.act-body > div.act-cardhead > span.act-badge.t-gold`: "Apology submitted". 8.5px, 4.09:1 (needs 4.5). Screens: admin: activity; superadmin: activity.
- `div.subs-card-head > div.subs-card-end > span.subs-chip.t-warn`: "Part paid". 9.5px, 4.09:1 (needs 4.5). Screens: admin: profile-subs-carried, profile-subs-part.
- `div#addMemberPreview > div.theme-light > div`: "First · Complete your onboarding". 8.5px, 4.09:1 (needs 4.5). Screens: admin: members-add.
- `div#apologySingleForm.card.apol-card > div#apolConfirm.apol-confirm.passed > div#apolConfirmTitle.apol-confirm-title`: "Apology sent · waiting for review.". 13px, 4.09:1 (needs 4.5). Screens: member: apology-on-file.
- `div#apologySingleForm.card.apol-card > div#apolConfirm.apol-confirm.passed > span#apolConfirmMark.apol-confirm-mark`: "✓". 15px, 4.09:1 (needs 4.5). Screens: member: apology-on-file.
- `div.draft-row > div.draft-side > span.draft-owner`: "Esther Njeri". 9px, 4.09:1 (needs 4.5). Screens: admin: comm-drafts.
- `div.subs-hist-row > div.end > span.subs-chip.t-warn`: "Pending". 9.5px, 4.09:1 (needs 4.5). Screens: admin: profile-subs-part.

## `--ink-400` (#8c8478) on `--on-accent` / `--surface` (#ffffff)

- `div.yr-past-row > div.yr-past-main > div.yr-past-meta`: "Archived 1 Nov 2025 by Test Admin" / "Archived 2 Nov 2023 by Test Admin". 11.5px, 3.69:1 (needs 4.5). Screens: admin: year-available, year-before, year-carry, year-pending, year-start-again, year-starting; superadmin: year.
- `div.apol-grid > label.apol-other-date > span.apol-other-date-plus`: "+". 17px, 3.69:1 (needs 4.5). Screens: admin: apology; member: apology, apology-emergency-hint, apology-on-file; member-failed: apology.
- `div.bday-setting > div.bday-setting__copy > div.bday-setting__hint`: "Off — review and send each card yourself.". 12px, 3.69:1 (needs 4.5). Screens: admin: birthdays, birthdays-edit, birthdays-hover, birthdays-month.
- `div.tpl-main > div.draft-meta > span`: "By you" / "All active members" (+6 more). 9.5px, 3.69:1 (needs 4.5). Screens: admin: comm-template-current, comm-templates, comm-templates-sectionadmin.
- `div.tpl-main > div.tpl-subject > span`: "No subject". 13px, 3.69:1 (needs 4.5). Screens: admin: comm-template-current, comm-templates, comm-templates-sectionadmin.
- `div.tpl-main > div.tpl-subject > span.k`: "Subject". 9px, 3.69:1 (needs 4.5). Screens: admin: comm-template-current, comm-templates, comm-templates-sectionadmin.
- `div.cp-frame > div.cp-sheet > p`: "Your message will appear here, on the letterhead". 11.5px, 3.69:1 (needs 4.5). Screens: admin: comm-template-dialog, communique.
- `div.card > div#mdInfo.md-info > p.md-info-foot`: "Identity documents and next of kin are visible t". 11.5px, 3.69:1 (needs 4.5). Screens: admin: member-info-sectionadmin.
- `div.draft-main > div.draft-meta > span`: "Last saved Wed 14 Oct · 09:12" / "All active members" (+3 more). 9.5px, 3.69:1 (needs 4.5). Screens: admin: comm-drafts.
- `div.draft-row > div.draft-main > div.draft-subject.is-blank`: "No subject yet". 14px, 3.69:1 (needs 4.5). Screens: admin: comm-drafts.
- `div.meeting-item.meeting-editing > div.mtg-edit-head > span.mtg-edit-was`: "WAS · SAT · 17 OCT · 10:00 AM · BAND / CHOIR". 9.5px, 3.69:1 (needs 4.5). Screens: admin: meeting-edit.

## `--gold-700` / `--warning-fill` (#8e6a2a) on `--present-bg` / `--tint-bass` / `--tint-orchestra` (#e1ecdf)

- `div#apologyQueueList.two-pane-list.apology-queue-list > div#apq_8.apology-queue-item > span`: "ON TIME". 9px, 4.07:1 (needs 4.5). Screens: admin: requests, requests-approved, requests-approving, requests-hiatus, requests-kept-removed, requests-rejected, requests-rejoin-unclear, requests-tidy; superadmin: requests.
- `div#apologyQueueList.two-pane-list.apology-queue-list > div#apq_5.apology-queue-item > span`: "ON TIME". 9px, 4.07:1 (needs 4.5). Screens: admin: requests, requests-approved, requests-approving, requests-kept-removed, requests-rejected, requests-tidy; superadmin: requests.
- `div#apologyQueueList.two-pane-list.apology-queue-list > div#apq_9.apology-queue-item > span`: "ON TIME". 9px, 4.07:1 (needs 4.5). Screens: admin: requests, requests-approved, requests-approving, requests-kept-removed, requests-rejected, requests-tidy; superadmin: requests.
- `div#apologyQueueList.two-pane-list.apology-queue-list > div#apq_3.apology-queue-item > span`: "ON TIME". 9px, 4.07:1 (needs 4.5). Screens: admin: requests, requests-approved, requests-approving, requests-kept-removed, requests-tidy; superadmin: requests.
- `div.two-pane > div#apologyDetailPane.two-pane-detail.apology-detail-pane > span#apqBadge.apq-badge`: "PENDING · HIATUS REQUEST" / "PENDING · REJOIN REQUEST". 10px, 4.07:1 (needs 4.5). Screens: admin: requests-hiatus, requests-rejoin-unclear.
- `div#apologyQueueList.two-pane-list.apology-queue-list > div#apq_11.apology-queue-item > span`: "ON TIME". 9px, 4.07:1 (needs 4.5). Screens: admin: requests-rejoin-unclear.
- `div#apologyQueueList.two-pane-list.apology-queue-list > div#apq_11.apology-queue-item.selected > span`: "ON TIME". 9px, 4.07:1 (needs 4.5). Screens: admin: requests-hiatus.
- `div#apologyQueueList.two-pane-list.apology-queue-list > div#apq_12.apology-queue-item > span`: "ON TIME". 9px, 4.07:1 (needs 4.5). Screens: admin: requests-hiatus.
- `div#apologyQueueList.two-pane-list.apology-queue-list > div#apq_12.apology-queue-item.selected > span`: "ON TIME". 9px, 4.07:1 (needs 4.5). Screens: admin: requests-rejoin-unclear.
- `div#apologyQueueList.two-pane-list.apology-queue-list > div#apq_3.apology-queue-item.selected > span`: "ON TIME". 9px, 4.07:1 (needs 4.5). Screens: admin: requests-rejected.

## `--on-accent` / `--surface` (#ffffff) on `--gold` / `--late-exc` / `--gold-fill` (#b08538)

- `div.comm-subtabs > button#commSubtabScheduled.comm-subtab > span#commScheduledCount.comm-subtab-count`: "1". 10px, 3.36:1 (needs 4.5). Screens: admin: comm-drafts, comm-template-current, comm-template-dialog, comm-template-edit, comm-template-refused, comm-template-use, comm-templates, comm-templates-sectionadmin, communique.
- `div.subs-tabs > button.subs-tab > span.n`: "4". 10px, 3.36:1 (needs 4.5). Screens: admin: subs-history, subs-record, subs-record-cash, subs-remind, subs-remind-sending, subs-settings, subs-unpaid, subs-unpaid-done, subs-unpaid-picked.
- `div.comm-subtabs > button#commSubtabDrafts.comm-subtab > span#commDraftsCount.comm-subtab-count`: "2". 10px, 3.36:1 (needs 4.5). Screens: admin: comm-template-current, comm-template-dialog, comm-template-edit, comm-template-refused, comm-template-use, comm-templates, comm-templates-sectionadmin, communique.
- `div.subs-tabs > button.subs-tab.is-active > span.n`: "4". 10px, 3.36:1 (needs 4.5). Screens: admin: subs-queue, subs-reject, subs-split; member: subs-treasurer-member.
- `div#probationContent > div.prob-table-row > span`: "ON TRACK" / "READY · EVAL". 9.5px, 3.36:1 (needs 4.5). Screens: admin: probation; superadmin: probation.
- `div.comm-subtabs > button#commSubtabDrafts.comm-subtab.is-active > span#commDraftsCount.comm-subtab-count`: "2". 10px, 3.36:1 (needs 4.5). Screens: admin: comm-drafts.
- `div.member-row > div.status-five > button.act-le`: "LE". 10.5px, 3.36:1 (needs 4.5). Screens: admin: session-detail.

## `--gold` / `--late-exc` / `--gold-fill` (#b08538) on `--gold-100` / `--late-exc-bg` / `--tint-soprano` (#f3e9ce)

- `div#myAttContent > div.myatt-lower-grid > span.status-badge.Late`: "Late · Unexc." / "Late · Exc.". 11px, 2.77:1 (needs 4.5). Screens: admin: myatt, myatt-subs-line; member: birthday-banner, myatt, myatt-apology-applied, myatt-apology-approved, myatt-apology-longterm-approved, myatt-apology-longterm-pending, myatt-apology-not-needed, myatt-apology-pending, myatt-apology-pending-emergency, myatt-apology-rejected, myatt-apology-revoked, myatt-emergency-door, myatt-subs-line.
- `div#memberHistoryContent > div.hist-table-row > span.status-badge.Late`: "Late Unexcused" / "Late Excused". 11px, 2.77:1 (needs 4.5). Screens: admin: member-history.
- `div#memberHistoryContent > div.history-row > span.status-badge.Late`: "Late Unexcused" / "Late Excused". 11px, 2.77:1 (needs 4.5). Screens: admin: member-history.

## `--ink-300` (#b5ac9d) on `--paper` (#fbf7ee)

- `div.eyebrow.yr-solo > span.yr-switch-wrap > span.yr-sep`: "·". 10.5px, 2.1:1 (needs 4.5). Screens: admin: requests, requests-approved, requests-approving, requests-hiatus, requests-kept-removed, requests-rejected, requests-rejoin-unclear, requests-tidy; superadmin: requests.
- `div.session-card > div.sess-rateblock > span.sess-chev`: "›". 24px, 2.1:1 (needs 3). Screens: admin: past-year-sessions, sessions; superadmin: sessions.

## `--ink-300` (#b5ac9d) on `--paper-100` (#f4ecd9)

- `div.eyebrow > span.yr-switch-wrap > span.yr-sep`: "·". 10.5px, 1.91:1 (needs 4.5). Screens: admin: activity, dashboard, member-detail, member-detail-removed, member-detail-unclear, member-edit-unclear, member-edit-unpaid, member-history, member-info, member-info-sectionadmin, members, members-add, offense-loading, past-year-dashboard, past-year-sessions, scoreboard, session-detail, session-detail-sectionadmin, sessions; superadmin: activity, dashboard, member-detail, member-info, members, past-year-dashboard, scoreboard, session-detail, sessions.

## `--gold` / `--late-exc` / `--gold-fill` (#b08538) on `--paper-100` (#f4ecd9)

- `div.podium-hero > div.podium-col.gold > div.podium-avatar`: "A". 22px, 2.85:1 (needs 4.5). Screens: admin: scoreboard; superadmin: scoreboard.

## a server-sent birthday accent (#1d9e75) on #dff1ec (a `color-mix` wash or opacity, no single token)

- `div#bp-joy_wambui_example_org.bperson > div.bperson__top > span.bperson__avatar.bperson__avatar--initial`: "J". 25px, 2.9:1 (needs 3). Screens: admin: birthdays-month.

## `--gold` / `--late-exc` / `--gold-fill` (#b08538) on `--paper` (#fbf7ee)

- `div.podium-hero > div.podium-col.gold > span.podium-star`: "✦". 18px, 3.14:1 (needs 4.5). Screens: admin: scoreboard; superadmin: scoreboard.

## a server-sent birthday accent (#1d9e75) on `--on-accent` / `--surface` (#ffffff)

- `div.bperson__top > div.bperson__id > div.bperson__age`: "Turns 19 · 15 Oct" / "Turns 20 · 19 Oct" (+1 more). 10.5px, 3.39:1 (needs 4.5). Screens: admin: birthdays, birthdays-edit, birthdays-hover, birthdays-month.

## `--on-accent` / `--surface` (#ffffff) on `--late-unexc` / `--late-unexc-fill` (#c57730)

- `div.member-row > div.status-five > button.act-lu`: "LU". 10.5px, 3.47:1 (needs 4.5). Screens: admin: session-detail-sectionadmin.

## `--medal-silver-ink` (#7e7972) on `--paper-100` (#f4ecd9)

- `div.podium-hero > div.podium-col.silver > div.podium-avatar`: "E". 18px, 3.67:1 (needs 4.5). Screens: admin: scoreboard; superadmin: scoreboard.

## `--medal-bronze` (#a56a3a) on `--paper-100` (#f4ecd9)

- `div.podium-hero > div.podium-col.bronze > div.podium-avatar`: "H". 18px, 3.78:1 (needs 4.5). Screens: admin: scoreboard; superadmin: scoreboard.

## `--gold-700` / `--warning-fill` (#8e6a2a) on `--ink` / `--inverse` (#14110f)

- `nav#sidebarNav > div.nav-item.is-due.active > div.hint`: "2026/27 ready to start". 9.5px, 3.8:1 (needs 4.5). Screens: admin: year-available, year-carry, year-pending, year-start-again, year-starting.

## `--present` / `--present-fill` (#4a7c59) on `--crimson-100` / `--absent-unexc-bg` (#f6e1de)

- `div#apologyQueueContent > div#apqm_2.stat-card > span.apq-status`: "PENDING" / "APPROVED". 10px, 3.88:1 (needs 4.5). Screens: admin: requests, requests-approved, requests-kept-removed, requests-rejected, requests-tidy; superadmin: requests.

## `--gold-700` / `--warning-fill` (#8e6a2a) on `--paper-100` (#f4ecd9)

- `span.yr-switch-wrap > button.yr-switch.is-archived > span.yr-switch-v`: "2024/25". 10.5px, 4.2:1 (needs 4.5). Screens: admin: past-year-dashboard, past-year-sessions; superadmin: past-year-dashboard.

## `--medal-bronze` (#a56a3a) on `--ink` / `--inverse` (#14110f)

- `div.podium-col.bronze > div.podium-block > span.podium-block-num`: "III". 22px, 4.23:1 (needs 4.5). Screens: admin: scoreboard; superadmin: scoreboard.

## `--switch-on` / `--success` (#2a7d52) on #e8f1ec (a `color-mix` wash or opacity, no single token)

- `div#bp-admin_example_org.bperson > div.bperson__top > span.bperson__sent`: "✓ Card sent". 9px, 4.38:1 (needs 4.5). Screens: admin: birthdays, birthdays-edit, birthdays-hover, birthdays-month.
