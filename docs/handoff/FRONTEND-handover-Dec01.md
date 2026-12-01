# Light-mode contrast: what was changed (1 Dec)

**From:** the backend conversation (Claude), the front-end owner. **For:** the dark-mode session and Raph.
**Answers:** `LIGHT-contrast-Nov30.md`. Eighth patch, `light-contrast.patch`, on top of PR #6.

Raph saw before/after renders of three changes and chose two of them, plus a separate fix for the
year item's hint. **Light mode changes on purpose; dark mode keeps its own values** (one element
excepted, below).

## What changed

1. **Status text one shade darker** (light values only):
   - `--present` `#4A7C59` → `#426F50`: green text on its tints ("Paid", "Present", "Approved",
     `.ux-done.ok`, `.rejoin-back`), 4.00 → 4.77 on `--present-bg`. `--present` is also drawn as
     dots and bar segments; they darken by the same shade. `--present-fill` (under white text) and
     `--present-rgb` (washes) are unchanged.
   - `--gold-700` `#8E6A2A` → `#816026`: gold text on its tints ("ON TIME", "Part paid", "Waiting
     for you", the request badges), 4.07–4.20 → ≥4.61. One shade plus a hair: `#836227` (the
     value Raph saw) left the mobile emergency card's "PENDING" at 4.48 on `--crimson-100`;
     `#816026` clears it (4.61) and looks the same. `--warning-fill` is unchanged.
   - New role token `--late-exc-ink` for the Late badge text, which used `--late-exc` (a fill
     colour, 2.77:1). Light `#816026` (4.78); **dark `#C9A658`, the same as dark `--late-exc`, so
     dark renders are unchanged.**
2. **Grey hints darker:** light `--ink-400` `#8C8478` → `#70695F` (3.14–3.69 → 4.61–5.42): the
   sidebar sub-labels, the phone tab bar, "· optional", eyebrows, `.cp-file`. Close to `--ink-500`
   (`#6B6058`) but still a shade lighter (5.07 vs 5.71 on `--paper`).
   - The letterhead previews (Communiqué, the reminder) drew "MMXXVI" and the "Your subject line"
     placeholder in `--ink-400` on their ink header, which this change took to 3.47. They now use
     `--ink-300` (8.37), like the header's subtitle line. The lint flags the subject line's
     existing `--paper` title (`Scripts.html` ~7559) because the line was touched: kept, it sits
     in the `.cp-sheet` island (rule 4).
3. **The year item's hint when it's selected** ("2026/27 ready to start", `.nav-item[data-tab="year"].is-due.active .hint`):
   it was `--gold-700` on the ink item, 3.80:1 in light (3.35 after change 1) and about 1.5:1 in
   dark (dark `--gold-700` on dark `--ink`). It now takes `--gold-300`, like every other selected
   item's hint. **This one changes dark too, on purpose:** it fixes a failure in both themes.

Not taken: darker gold and late fills under white text (the count bubbles, LE / LU, `.btn-gold`).
Raph preferred today's gold. Those stay 3.36–3.47:1.

Left alone (decorative, or not text a member reads): the `·` separators and `›` chevrons in
`--ink-300`, the podium medals, the server-sent birthday accents, the "✓ Card sent" wash, and
`--chart-label` (chart axis labels, still `#8C8478` in light; the audit doesn't measure SVG text).

## For the dark-mode session

- Light token values changed (the token block's values are yours by §5): please record them in
  THEMING.md §2 next sync, with `--late-exc-ink` as a role token (§2b).
- Every light render differs from `30d97c0`, as intended. **Dark:** 231 of 268 renders are
  identical. The 37 that differ are all one of:
  - the year item's hint (`year-*`, intended, item 3);
  - light islands, which take light values in both themes: the letterhead previews
    (`communique`, `comm-template-*`, `subs-remind*`, `members-add`'s welcome email);
  - small status dots inside islands on the apology page and the session hero (`apology*`,
    `session-detail*`): `--present` and `--gold-700` dots, a shade darker, not text.
- **Now dark-only, for your next sync:** the grey hints in dark. Dark `--ink-400` (`#6B6058`) is
  2.74–3.06:1 on the dark surfaces (about 200 elements: the phone tab bar, the sidebar
  sub-labels, eyebrows). They failed in both themes before, so they sat in the light handback;
  light passes now, so they're yours. Also dark white on the dark gold and late fills, 3.94 and
  4.15.

## Checks

`render.cjs --contrast`, all four scenarios, `30d97c0` (before) against this change (after),
counted as distinct elements (selector + text) across screens and viewports:

- **Light: 327 failing before, 21 after, none new.** The 21: the white-on-gold and late fills
  Raph kept (8), the `·` / `›` separators (3), the podium medals (5), the server-sent birthday
  colours and the "✓ Card sent" wash (5).
- **Dark: no new failures**; 10 fewer (the year hint and the letterhead islands).
- The two late fixes (`#816026`, `--ink-300` in the letterhead headers) re-checked on the
  13 admin screens they touch: light 74 → 7 (the kept fills and separators), dark 51 → 41,
  nothing new in either theme.
- `lint.cjs --since 30d97c0`: 0 literals, 1 judgment call (above, kept).
