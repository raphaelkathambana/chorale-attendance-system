<div align="center">

# 🎼 Strathmore Chorale — Attendance & Membership System

**One voice from many. One system for all of it.**

A full-featured attendance, membership, and celebrations platform for a 100+ member
performing-arts organization — built entirely on Google Apps Script + Google Sheets,
with zero hosting costs and enterprise-grade features.

![Platform](https://img.shields.io/badge/platform-Google%20Apps%20Script-4285F4?logo=google&logoColor=white)
![Backend](https://img.shields.io/badge/backend-Sheets%20as%20DB-34A853?logo=googlesheets&logoColor=white)
![UI](https://img.shields.io/badge/frontend-Vanilla%20JS%20%2B%20HTML-F7DF1E?logo=javascript&logoColor=black)
![Members](https://img.shields.io/badge/members-100%2B-B08538)
![Sections](https://img.shields.io/badge/sections-Choir%20·%20Band%20·%20Orchestra-14110F)
![License](https://img.shields.io/badge/license-Private-8C8478)

</div>

---

## ✨ What it does

| | Feature | Highlights |
| --- | --- | --- |
| 🗓️ | **Attendance recording** | Five-status model (Present · Late Excused · Late Unexcused · Absent Excused · Absent Unexcused), multi-section sessions, meetings, overwrite-safe re-recording, edit-conflict detection |
| 📊 | **Group Dashboard** | Attendance rate and trend with hover analytics, per-session averages, momentum, absenteeism, apology analytics, part / section breakdowns |
| 🧾 | **Sessions hub** | Every practice and meeting with stats, editable registers, CSV and print-to-PDF exports |
| ⚖️ | **Points, rewards & scoreboard** | Attendance points, offenses and automatic 3-strike penalties, rewards (including automatic perfect-attendance awards), ranking modes |
| 🚨 | **Early-warning system** | Flags members at 2+ consecutive unexcused absences *before* the automatic 3-strike offense fires |
| 🎓 | **Probation pipeline** | Evaluation window with per-session progress bars, automatic pass / conditional / fail outcomes with templated emails, correction flags when attendance is fixed after the result |
| 📝 | **Apologies & requests** | Per-session apologies with a deadline, emergency apologies, long-term (date-range) apologies; name-change, section-transfer, course-details, rejoin and hiatus / leave requests with admin approval |
| 🪪 | **Membership** | Self-service onboarding, member profiles, hiatus and removal states, reinstatement and rejoining, a tidy-up panel for records edited by hand in the sheets |
| 🎓 | **Course & year check** | Each set month, members are emailed to check their course and year of study; a line on My attendance opens a panel that saves straight to their record, once a round; later changes go through the profile with admin approval. Each member's year moves up by itself in the month they say their new year starts, and they confirm it; final-year members are asked whether they've finished, and "yes" asks an admin to mark them Alumnus |
| 💳 | **Subscriptions** | A Treasurer role: yearly fee, members submit their M-Pesa confirmation, statuses (Due · Paid · Part paid · Committed · Unpaid), reminders, pausing unpaid members, balances carried into the next year |
| 🎂 | **Birthdays** | Auto-detected from member records, in-app banner, email cards in rotating colourways, posters from a Google Slides template, coordinator digests |
| 📣 | **Communiqué** | Letterhead-branded email to all / sections / individuals: name tokens, rich text, signatures, attachments, drafts, reusable templates, scheduled sending |
| 📅 | **Chorale years** | A new year is started from the app (from 1 November): records start fresh while members carry over; past years stay viewable, read-only |
| 🧑‍💼 | **Role-based access** | Admin → Section Admin → Elevated Member → Member, plus a view-only Super Admin and the Treasurer post |
| 🗒️ | **Activity log** | Who recorded, approved, awarded, sent or changed what, and when, searchable in the app |
| 🌗 | **Light & dark mode** | Per-user Light / Dark / System, built on one set of colour tokens |

## 🏛️ Architecture

```mermaid
flowchart LR
    subgraph Client["🖥️ Web App (iframe sandbox)"]
        P[Page.html<br/>structure + CSS]
        S[Scripts.html<br/>client logic]
    end
    subgraph Server["⚙️ Apps Script backend"]
        C[Code.gs<br/>Code.js in this repo]
        T[Email templates<br/>letterhead system]
    end
    subgraph Data["📊 Google Sheets (database)"]
        M[(Members)]
        MD[(Member Details)]
        A[(Attendance)]
        O[(Offenses · Rewards)]
        AP[(Apologies / Requests)]
        MT[(Meetings · Schedule · Config · Signatures · Admins · Activity Log · Subscriptions · …)]
    end
    G[Gmail] ; D[Drive photos and attachments] ; SL[Slides posters]

    P <--> S
    S <-->|google.script.run| C
    C <--> M & MD & A & O & AP & MT
    C --> G
    C <--> D
    C <--> SL
```

A daily time-driven job (`dailyTasks_`) runs the automation: a sheet-schema check, subscription
warnings, the course & year check (move-ups, then emails), apology clean-up, the 3-strike sweep, rewards, birthdays,
the year check, and on Sundays a clean-up of old communiqué attachments.

**Design principles**

- 🗃️ **Sheets as the database** — transparent, auditable, editable by non-engineers
- ⚙️ **Settings at the top** — everything an installation changes lives in the config block at the top of `Code.gs`, above the `END OF CONFIG` marker; code below it can be replaced wholesale
- 🛡️ **Idempotent automation** — the 3-strike detector, rewards, birthday sends and probation evaluation can re-run safely without double-writing
- ✉️ **One letterhead, many emails** — every email flows through a single master layout with token-based templates
- 🎨 **Colour only through tokens** — every colour is a design token with a light and a dark value ([`docs/THEMING.md`](docs/THEMING.md)); each front-end change gets a dark-mode review before it's deployed

## 🎭 Role model

| Role | Scope | Powers |
| --- | --- | --- |
| **Admin** | All sections | Everything |
| **Super Admin** | All sections | View and export everything; changes nothing |
| **Section Admin** | One section (e.g. Choir) | Full management, scoped |
| **Elevated Member** | One rep-group (e.g. Tenors, Strings) | Record attendance + dashboards for their people |
| **Member** | Own data | Attendance, apologies, requests, profile, subscription |
| **Treasurer** *(a post, on top of any role)* | Subscriptions | Confirms payments, approves commitments, sends reminders, pauses unpaid members |

Rep-groups map 1:1 to choir parts in Choir, and to **instrument families** in Band & Orchestra —
configured in the Config sheet. The Treasurer is appointed in the app by a full admin.

## 🚀 Setup

1. **Create the spreadsheet** with the core sheets (`Members`, `Admins`, `Schedule`, `Config`, `Signatures`) — the rest auto-create.
2. **Apps Script project** → add this repo's files (`Code.js` becomes `Code.gs`; the `.html` files keep their names), or `clasp push` them. Set `SPREADSHEET_ID` and the other settings in the config block at the top of `Code.gs`.
3. The **Google Slides API** advanced service (poster export) is declared in `appsscript.json`.
4. **Deploy** → Web app → execute as *Me*, access *within the organization's domain*.
5. Set `APP_URL` (config block) to the **Workspace** deployment URL (`/a/macros/<domain>/...`).
6. From the editor, run `setupBirthdayTrigger()` once: it creates the daily `dailyTasks_` job (6 AM hour).
7. From the editor, run `validateSheetSchemas()` to check every sheet's columns, and `setupMembershipStatusValidation()` after editing the Config sheet's member statuses.
8. Optional: from the editor, run `previewCourseCheck()` to see who the next course & year check covers, when it starts and who it would move up (`COURSE_UPDATE_*` and `COURSE_MOVEUP_STATUSES` in the config block set the months, the weekday, the statuses it skips and the statuses that move up). `undoCourseMoveUps()` puts back the current check's move-ups that members haven't confirmed yet.
9. Optional: a Google Slides poster template with each photo placeholder's alt-text set to `PHOTO`; put its file ID in `BIRTHDAY_POSTER_TEMPLATE_ID`.

## 📁 Repository structure

```text
chorale-attendance-system/
├── appsscript.json           # manifest (advanced services, web-app access)
├── Code.js                   # backend — data, auth, scoring, automation (Code.gs in Apps Script)
├── Page.html                 # app shell — structure, CSS, colour tokens
├── Scripts.html              # client logic and rendering
├── EmailLayout.html          # master email letterhead
├── EmailSignature.html, SignatureFooter.html
├── *.html                    # token-based email templates (welcome-invite, onboarding-complete,
│                             #   probation-{pass,conditional,failed}, rehearsal-reminder,
│                             #   longterm-apology, birthday-card)
├── tools/theme/              # colour lint, screen renders, contrast audit (node)
├── docs/
│   ├── THEMING.md            # colour tokens, light / dark rules, sync log
│   └── handoff/              # notes that travel with each front-end drop
└── .claude/skills/           # the dark-mode sync routine
```

## 🔧 Development workflow

```bash
npm i -g @google/clasp
clasp login
npm run pull      # Apps Script → repo   (clasp pull)
npm run push      # repo → Apps Script   (clasp push)
npm run deploy    # new version          (clasp deploy)
```

Branch per feature → PR → push to Apps Script from `main` only. Front-end changes
(`Page.html`, `Scripts.html`) get a dark-mode sync review (`docs/THEMING.md`, the
`dark-mode-sync` skill) before they're deployed; `node tools/theme/lint.cjs` and
`node tools/theme/render.cjs` are the checks it uses. The Sheets data never lives in the
repo — the code is stateless against whatever spreadsheet `SPREADSHEET_ID` points at, so a
**staging copy of the sheet + a second script project** gives you a full staging environment.

## 🗺️ Phases

What each phase of the build covers. This describes scope, not progress: open tasks and test
status are tracked outside the repo. Update this section when a phase or a major feature is added.

- **Phases 1–3 — Foundations:** attendance recording, points and scoring, probation, the email letterhead, birthdays, communiqué
- **Phase 4 — Insight & access:** the Sessions hub, the Group Dashboard, offense automation, probation bars, and the role model (Section Admins, Elevated Members, the Super Admin)
- **Phase 5 — Hardening:** the activity log, the apology lifecycle (backfill and auto-close), rewards, keeping requests apart from apologies, reading sheets by column name, and identifying members by email / ID rather than by name
- **Phase 6 — Year rollover & handover:** starting a new chorale year from the app with past years kept viewable, and moving the remaining editor- and sheet-only jobs into the app so a new committee can run the system
- **Phase 7 — Membership upkeep:** the Treasurer role and subscriptions, and keeping members' course and year of study current (reminders and the yearly transition)
- **Alongside — Dark mode:** colour tokens, per-user Light / Dark / System, and a sync review for every front-end change

---
