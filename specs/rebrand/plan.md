# Rebrand to Khatwa: integration plan

Status: **approved by the owner on 16 Dec 2026 (D82), in progress.** All four decisions below went as recommended: D82, the flat tab bar on both platforms (b), display name now with the IDs kept, rebrand before Phase 3. Status colours: use the tint + icon + words approach for now. Arabic logo and typeface: being made by the brand owner.

The app becomes **Khatwa** ("Every interest starts with a step."). Its look comes only from the Khatwa brand book (24 pages, received 12 Dec 2026) and the design system built from it: https://claude.ai/artifact/LKFWK9qBEfa6A788b2XJEd. This plan covers how that reaches the app, in what order, and what is blocked on the brand owner.

## The rule change

- **The brand book replaces `docs/DESIGN_HANDOFF.md` as the design source of truth.** This supersedes D23 (handoff wins) and the "Departures board" look (D55, D58). The handoff stays the source for layout, flows and behaviour (what each screen does); every visual value (colour, type, shape, logo, icons, depth) comes from the Khatwa design system.
- Where the book is silent, values are derived only from its three colours, two typefaces and shapes, and each says so (the design system's token notes).
- To log as **D82** on approval.

## What the brand book gives, and what it changes

| Area         | Today                                                    | Khatwa                                                                 |
| ------------ | -------------------------------------------------------- | ---------------------------------------------------------------------- |
| Name         | Coach For All                                            | Khatwa (خطوة)                                                          |
| Colours      | Aubergine #3b0a6b, gold #c9a96e, red/green/orange status | White #ffffff, Process Blue #0082cb, navy #001e43. No other hue        |
| Display type | Playfair Display (serif)                                 | Boldye, but **only** for the logo: the app never types in it           |
| UI type      | System font (SF Pro)                                     | All Round Gothic Demi (headlines) and All Round Gothic (body)          |
| Logo         | Text wordmark                                            | Stepping-figure icon + KHATWA wordmark, as image files                 |
| Shapes       | Mixed radii, glass                                       | Pills for controls, 20 px cards, 28 px sheets: the rounded letterforms |
| Depth        | Shadows and Liquid Glass                                 | No shadows or effects: surfaces and hairlines                          |
| Status       | Red, green, orange                                       | Tinted notice + icon + words (book has no status colours)              |
| Dark mode    | Aubergine dark                                           | Navy ground (the book's navy pages)                                    |

## Owner decisions needed before starting

1. **Approve this plan and D82** (the brand book as design source of truth).
2. **Liquid Glass.** The native iOS tab bar and our glass controls (D47) are a platform effect, not in the book. Options: (a) keep the native iOS tab bar (iOS draws it as glass; everything else goes flat), or (b) replace it with the flat Khatwa tab bar on both platforms. Recommendation: (b), so iOS and Android match the book.
3. **When to change the technical IDs.** Recommendation: change the display name now. Keep `com.coachforall.app` and the `coachforall://` link scheme until the store accounts exist, then switch to `com.khatwa.app` and `khatwa://` in one change, because the payment return link and the CI test depend on them.
4. **Rebrand before Phase 3.** Recommendation: do this first as its own short phase, so Phase 3's instructor screens are built once, in Khatwa.

## Brand files (received 15 Dec 2026)

The owner's `Branding files/` folder (kept outside git) has vector PDFs of all 16 logo versions and the 3 brand patterns, large PNGs of each, and the fonts. The vector files use Pantone Process Blue C and 282 C, which confirms #0082cb and #001e43.

**Fonts, the owner's call (16 Dec):** use the All Round Gothic trial (Fontspring demo) files until the app licence is bought (Dharma Type or Fontspring, Book and Demi). The trial files draw a "DEMO" stamp for every character except the letters, the digits 0–3 and 5–9, and `, . : ; ?`. Those stamps are stripped from the files, so the system font (SF Pro / Roboto) draws the missing characters: `4`, `-`, `'`, `( )`, `/`, `@`, `&`, `%`, `·`, `–`, curly quotes, `…`, accents. **The licensed files must replace the trial files before any store release.** Boldye isn't needed (the logo is a file), and Clash Display isn't in the book, so it isn't used.

## Still open with the brand owner

| Need                                                     | Why                                      | Until it arrives                             |
| -------------------------------------------------------- | ---------------------------------------- | -------------------------------------------- |
| App-embedding licence for All Round Gothic (Book, Demi)  | The trial files can't ship to the stores | Trial files, with the system font filling in |
| Status colours, or OK to keep the tinted-notice approach | The book has no error or success colours | Notices use the brand tint + icon + words    |
| Arabic logo and Arabic typeface                          | Arabic app (last phase, D63)             | No change: Arabic stays deferred             |

## The work, in order

Each task ends with `npm run check`, CI green and the owner's iPhone check, like every phase.

1. **K1 Tokens.** Write the design system's tokens as `docs/BRAND.md` (same table format as the handoff's §3), generate `generated.ts` from it instead of the handoff, and map the app's existing token names (`bg`, `surface`, `label`, `brand`, `gold`…) onto Khatwa values so screens change colour without code edits. Remove gold, the "Departures board" band colours, shadows and blur tokens.
   - Verify: token tests updated; every text/background pair the app uses meets 4.5:1 (3:1 for large text) in both themes, checked by a test.
2. **K2 Type.** Load All Round Gothic with `expo-font` (already installed), remap the `T` variants (`largeTitle` … `caption1`) to Demi and Book, and remove Playfair Display and the `brand*` serif styles. Uses the cleaned trial files (see Brand files) in `apps/mobile/assets/fonts/`; the licensed files drop in later with no code change.
3. **K3 Name, logo and copy.** App name "Khatwa" in `app.json`; a `Logo` component (icon, wordmark, full logo, with slogan) using the image files and the book's clear-space rule; the four strings that say "Coach For All" in `en.json` (wordmark, share text, calendar note); the payment descriptions in the Edge Functions; Welcome rewritten with "What's your next Khatwa?" on a blue brand panel; the step language in empty states.
4. **K4 Components.** Restyle the 17 shared components to match the design system one to one (Button, IconButton, Chip, StatusPill, TextField, SearchField, SegmentedControl, Switch, ListRow, InstructorCard, SessionRow, TimeSlot, Notice, Sheet, TabBar, ChatBubble, EmptyState): pills, no shadows, no glass, `action` for small interactive colour. Remove what has no place in the book (glass lens, gold accents).
5. **K5 Status without colour.** Replace the 18 files that paint red, green or orange (cancel, errors, payment due, pills) with the Notice and StatusPill patterns: tint, icon, words.
6. **K6 Screens.** Walk every screen in light and dark against the design system: Welcome, onboarding, Home (the "Departures board" bands become navy and blue brand panels), Explore and map, instructor profile, Group page, Book, Review & pay, Confirmed, Bookings, Booking detail, the sheets, Chat, Messages, Profile, Favourites, App credit. The component gallery (`/gallery`) is updated to show every Khatwa component.
7. **K7 App icon and splash.** The book's blue icon (white figure on Process Blue) as the app icon on iOS and Android (adaptive icon: the figure on blue), and a navy splash with the white full logo. Built from the vector icon PDFs in the brand files.
8. **K8 Tests and CI.** Update tests that check colours or names (chrome, glass, gallery, checkout share text) and the end-to-end flows' visible text. Record a new end-to-end video as the visual check.
9. **K9 Docs and map.** DECISIONS (D82 and the answers above), CLAUDE.md (name, design source), a superseded note on `DESIGN_HANDOFF.md`'s visual sections, the graph and the Project Map.

## Out of scope

- New features or flow changes: the UX roast's fixes are separate decisions.
- Arabic (deferred, D63) and kids (descoped, D80).
- Store listings, which need the new bundle IDs (decision 3).

## Risks

1. **The trial fonts must not ship.** The app licence has to be bought before any store build; until then the app uses the trial files. The fallback `4` and `-` are drawn in the system font, which is slightly heavier, so prices and times look a little mixed until the licensed files arrive.
2. **Brand blue is weak for small text** (4.15:1 on white). The design system uses a deeper mix of the brand's blue and navy for buttons and links; the brand owner should approve it.
3. **Removing glass changes how the app feels on iOS 26.** Decision 2 above.
4. **Size:** about 70 component files and 30 screens. Mapping old token names onto new values (K1) keeps the first visible change small and safe; the per-screen pass (K6) is the bulk.

## Progress (16 Dec 2026)

| Task                | State                            | Evidence                                                                                                                                                                                  |
| ------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| K1 Tokens           | Done                             | `docs/BRAND.md` → `generated.ts`; token tests incl. a WCAG 4.5:1 check of 13 text/background pairs in both themes                                                                         |
| K2 Type             | Done                             | All Round Gothic Book/Demi via `T` and the text fields; trial files git-ignored, system font without them                                                                                 |
| K3 Name, logo, copy | Done                             | "Khatwa" display name; `Logo` component on Welcome and Home; share, calendar and Paymob strings                                                                                           |
| K4 Components       | Done for colour, depth and shape | Flat `Glass`, flat tab bar on iOS, no shadows, hairlines on tray and map pins                                                                                                             |
| K5 Status           | Done                             | Alert icon + words on Banner, `ErrorText` (8 screens), failed chat messages; tick on confirmed pills; blue badges                                                                         |
| K6 Screens          | Code pass done                   | Contrast fixes (departures board, Filters badge); visual check from the CI screenshots and the owner's iPhone                                                                             |
| K7 Icon and splash  | Icon done                        | Splash image made; showing it needs `expo-splash-screen` (new dependency, owner's OK)                                                                                                     |
| K8 Tests and CI     | Done                             | 174 jest tests; CI run 49782318494 green (checks, database, Edge Functions, Android journey); the journey now saves a screenshot of every step and a dark-mode pass to `e2e-output/shots` |
| K9 Docs             | Done                             | D82, CLAUDE.md, PRODUCT.md, DESIGN.md note, this table, `manual-test.md`                                                                                                                  |

### Owner's iPhone check (Expo Go)

Needs the hosted Supabase project restored (it was paused on 16 Dec) and Metro restarted with `--clear`. The trial fonts must be in `apps/mobile/assets/fonts/` (run `apps/mobile/scripts/strip-demo-glyphs.py`, already done on this Mac).

1. Welcome: blue panel with the white Khatwa logo and slogan; "What's your next Khatwa?" in All Round Gothic; "Sign in" is a white pill.
2. Onboarding (Get started → Hobbies → Pottery → level → area): blue chips and buttons, no purple or gold anywhere.
3. Sign in with +20 100 234 5678 / 111111. A wrong code shows the alert icon and the message, no red.
4. Home: navy band with the white KHATWA wordmark; the board's times are white; the tab bar is flat white with the selected tab in blue.
5. Explore: Filters square is blue; with a filter on, its count badge is white with blue digits. Map pins are white with a hairline.
6. Book and pay a session: Review & pay, then Confirmed: no glass, no shadows.
7. Bookings: the Confirmed pill has a tick; a "Payment due" or "Pending" pill has an alert icon.
8. Messages: the unread badge is blue (tab bar and thread row).
9. Profile → Appearance → Dark: navy ground everywhere, white text, light blue actions.
10. Numbers: the digit 4, dashes and brackets are drawn in the system font (trial-font limit, expected).
