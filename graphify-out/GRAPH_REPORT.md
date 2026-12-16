# Graph Report - Coaching app  (2026-12-16)

## Corpus Check
- 73 files · ~156,036 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1751 nodes · 5734 edges · 86 communities (83 shown, 3 thin omitted)
- Extraction: 92% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 430 edges (avg confidence: 0.85)
- Token cost: 60,000 input · 9,000 output

## Community Hubs (Navigation)
- Icon · Card
- Accessibility & Glass Lens
- Interests Screen & Tests
- CI Jobs & Checks
- Button · Logo
- Chat Requirements & Screens
- Bookings Filter & Types
- Starrating · Stepper
- Phone Sign-up & Verify
- Paymob
- Decisions Log & Expo Docs Rule
- Bookings · [Ref]
- Design Tokens Pipeline
- Project Guide & Design Sources
- Checkout · Credit
- Mobile Runtime Dependencies
- Decisions · Product
- Gallery Screen & Theme
- Root Layout & Query Client
- Onboarding Screens
- Testing Strategy & Monorepo
- Explore, Map & Calendar Specs
- Expo App Config
- Working Agreement & Phase 1 Design
- Payment Settlement & Reminders
- Mobile Package Manifest
- Phase 1 Design: Auth, Payments & Boundaries
- Product Record & Agent Guides
- Workshop Seats
- Home Data & Time Rules
- Date Formatting & Time Slots
- Root Package & Scripts
- Instructor Profile Data
- Realtime
- Explore, Instructor & Workshop Tasks
- E2E Journey & Arabic Strings
- Auth · Account
- Product Overview (Handoff)
- Engagement Schema & CI Database Job
- Phase 1 Requirements & Decisions
- Rules · Workshop Test
- Home Data & Time Rules 2
- Time Slots
- Ar App Strings · Tasks
- Weekly Series & Phase 2 Functions
- Seed Instructors & Workshops
- Brand Tokens (Purple & Gold)
- Working Agreement
- Report · Decisions
- Confirmed & Checkout Tests
- Token Generator Script
- Gallery E2E & Dev Setup
- Reminders · Reminders Test
- Explore Tests
- Phase Boundaries & Skills
- Phase 1 Design Notes
- Concurrency
- Explore · Rules
- Mobile TypeScript Config
- Phase 0 Report & Requirements
- Tokens Test · Generate
- Favourites · Home
- Instructor Sign-in & Tabs
- Arabic Copy & Dev Machine
- Mobile Dev Dependencies
-  Layout · Gallery
- Tokens Package Manifest
- Base TypeScript Config
- Decisions · Requirements
- Review, Pay & Confirmed
- Payments & Open Questions
- Design Handoff
- Ratings
- Payments Deploy & Edge CI
- Glass Chrome Specs (Tabs, Sheets)
- Category Tray & Hand-set Tokens
- CI Jobs & Race Test
- Category Tray & Explore Specs
- Theme Tokens & Basics Tests
- Mobile npm Scripts
- Lint Config
- Liquid Glass Materials
- Jest Config
- Deno Config

## God Nodes (most connected - your core abstractions)
1. `T()` - 114 edges
2. `react-native` - 108 edges
3. `useTheme()` - 91 edges
4. `Decisions log (DECISIONS.md)` - 87 edges
5. `react` - 53 edges
6. `Arabic app strings to translate` - 52 edges
7. `react-i18next` - 50 edges
8. `Icon()` - 50 edges
9. `useLang()` - 46 edges
10. `Button()` - 45 edges

## Surprising Connections (you probably didn't know these)
- `BookingDetail()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/app/booking/[ref].tsx → docs/DECISIONS.md
- `R1.9 Message entry points Phase 1 hid` --references--> `BookingDetail()`  [INFERRED]
  specs/phase-2/requirements.md → apps/mobile/src/app/booking/[ref].tsx
- `R6 calendar (Add to calendar)` --references--> `Confirmed()`  [INFERRED]
  specs/phase-2/requirements.md → apps/mobile/src/app/confirmed/[ref].tsx
- `D81: Sign out sheet fits content; chat field sits on the keyboard` --references--> `RateSheet()`  [INFERRED]
  docs/DECISIONS.md → apps/mobile/src/app/rate/[ref].tsx
- `Bookings()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/app/(tabs)/bookings.tsx → docs/DECISIONS.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Booking and payment pipeline** — specs_phase_1_design_book, specs_phase_1_design_apply_promo, specs_phase_1_design_create_checkout, specs_phase_1_design_payment_webhook, specs_phase_1_design_payment_provider, specs_phase_1_design_cancel_booking, specs_phase_1_design_refund, specs_phase_1_design_release_expired_holds, specs_phase_1_requirements_r6, specs_phase_1_requirements_r7, specs_phase_1_requirements_r8 [EXTRACTED 1.00]
- **Chat RLS model (membership, own markers, server time)** — supabase_migrations_20261106120000_engagement_threads, supabase_migrations_20261106120000_engagement_messages, supabase_migrations_20261106120000_engagement_thread_reads, supabase_migrations_20261106120000_engagement_is_thread_member, supabase_migrations_20261106120000_engagement_my_instructor_id, supabase_migrations_20261106120000_engagement_my_threads [EXTRACTED 1.00]
- **Khatwa rebrand (D82, plan, BRAND.md tokens, design system)** — docs_decisions_d82, specs_rebrand_plan, docs_brand, claude_khatwa_design_system, docs_brand_khatwa_brand_book, docs_design_handoff_khatwa_note [EXTRACTED 1.00]
- **Owner revision: D54 specified as R11 items** — docs_decisions_d54, specs_phase_1_requirements_r11, specs_phase_1_requirements_r11_1, specs_phase_1_requirements_r11_5, specs_phase_1_requirements_r11_9, specs_phase_1_requirements_r11_12 [EXTRACTED 1.00]
- **Weekly series functions (book_series, cancel every week, reschedule leaves series)** — supabase_migrations_20261106130000_engagement_functions_book_series, supabase_migrations_20261106130000_engagement_functions_cancel_booking, supabase_migrations_20261106130000_engagement_functions_reschedule_booking, supabase_migrations_20261106130000_engagement_functions_my_bookings, supabase_tests_database_08_series_test [EXTRACTED 1.00]
- **Product record: who, why, how** — apps_mobile_product_users, apps_mobile_product_purpose, apps_mobile_product_positioning, apps_mobile_product_principles [INFERRED 0.75]
- **Glass material spec to implementation** — docs_design_handoff_liquid_glass, docs_design_handoff_glass_fallbacks, specs_phase_0_design_glass_decision_table, specs_phase_0_tasks_t11, docs_decisions_d16, docs_decisions_d17 [INFERRED 0.85]
- **Khatwa flat look (no glass, shadows or status colours)** — docs_brand_no_effects, docs_brand_status_without_colour, docs_decisions_khatwa_flat_tab_bar, specs_rebrand_plan_k4, specs_rebrand_plan_k5 [INFERRED 0.85]
- **New look: purple and gold with departures board** — specs_phase_1_tasks_t23, apps_mobile_design, docs_decisions_d55, docs_decisions_d58, apps_mobile_design_departures_board [INFERRED 0.85]
- **Live chat stack (tables, Realtime, CI test, e2e)** — specs_phase_2_design_messages_table, specs_phase_2_design_realtime_channels, _github_workflows_ci_realtime_step, apps_mobile_e2e_phase2_message_live_reply, docs_decisions_d72 [INFERRED 0.85]
- **Weekly series flow (book, pay, cancel every week)** — specs_phase_2_requirements_r5, specs_phase_2_design_book_series, specs_phase_2_design_series_payments, specs_phase_2_design_cancel_booking_every_week, apps_mobile_e2e_phase2_book_two_weeks, apps_mobile_e2e_phase2_cancel_every_week [INFERRED 0.85]

## Communities (86 total, 3 thin omitted)

### Community 0 - "Icon · Card"
Cohesion: 0.06
Nodes (60): styles, DEMO_BASE, FLAGS, SLOTS, styles, THEMES, WEEK, A11yFlag (+52 more)

### Community 1 - "Accessibility & Glass Lens"
Cohesion: 0.06
Nodes (48): useSettings, off, A11y, isContrast(), mergeA11y(), useA11y(), CATEGORIES, CategoryTray() (+40 more)

### Community 2 - "Interests Screen & Tests"
Cohesion: 0.10
Nodes (34): styles, styles, Categories(), styles, styles, styles, styles, styles (+26 more)

### Community 3 - "CI Jobs & Checks"
Cohesion: 0.07
Nodes (38): Local Supabase with fake provider and fixture, e2e job (Maestro Phase 1 + Phase 2 journey on Android emulator), e2e screen recording artifact upload, Emulator: API 34, swangle_indirect GPU, 4 GB, Edge Function log and bookings on failure, Free disk space step, ci.sh script, helper.sh script (+30 more)

### Community 4 - "Button · Logo"
Cohesion: 0.09
Nodes (40): styles, Welcome(), Chat(), DemoCheckout(), styles, GallerySheet(), styles, Levels() (+32 more)

### Community 5 - "Chat Requirements & Screens"
Cohesion: 0.07
Nodes (45): styles, INSTRUCTOR_TABS, ORDER, ROUTE, TabsLayout(), Messages(), useMyInstructorId(), byActivity() (+37 more)

### Community 6 - "Bookings Filter & Types"
Cohesion: 0.10
Nodes (33): BookingsFilter(), KINDS, styles, TIMES, CancelSheet(), REASONS, styles, ACTIVE (+25 more)

### Community 7 - "Starrating · Stepper"
Cohesion: 0.10
Nodes (24): resolveScheme(), Scheme, useTheme(), Props, styles, DateButton(), Props, styles (+16 more)

### Community 8 - "Phone Sign-up & Verify"
Cohesion: 0.08
Nodes (24): SignUp(), styles, clock(), styles, Verify(), authErrorKey(), formatEgMobile(), isValidEgMobile() (+16 more)

### Community 9 - "Paymob"
Cohesion: 0.11
Nodes (20): demo, fake, sample, at(), env(), HMAC_FIELDS, hmacSha512(), hmacString() (+12 more)

### Community 10 - "Decisions Log & Expo Docs Rule"
Cohesion: 0.10
Nodes (32): Playfair Display display font, Step screenshots saved to e2e-output/shots (p1-01..p1-20), 18. Dark mode (navy ground): every tab photographed, Khatwa Design System artifact (visual source of truth), All Round Gothic trial fonts (git-ignored, made by strip-demo-glyphs.py), Khatwa brand tokens (docs/BRAND.md), All Round Gothic (Demi headlines, Book body), Boldye typeface, logo only (ships as picture) (+24 more)

### Community 11 - "Bookings · [Ref]"
Cohesion: 0.16
Nodes (28): BookingDetail(), styles, Confirmed(), styles, RateSheet(), styles, Bookings(), styles (+20 more)

### Community 12 - "Design Tokens Pipeline"
Cohesion: 0.10
Nodes (26): Home surface brief (app-wide look, T23), Design System: Coach For All (DESIGN.md, superseded by Khatwa D82), Aubergine (#3b0a6b) action colour, Buttons (primary, secondary, plain), Cards, Chips, The Class First Rule, Departures board (signature) (+18 more)

### Community 13 - "Project Guide & Design Sources"
Cohesion: 0.09
Nodes (28): 4. Book two workshop seats, Book screen, Migration 20261114120000_descope_kids (unpublishes kids sessions), Explore Filters sheet, family_members table and book() kids rules kept dormant, Group page, MonthCalendar, Reschedule screen (+20 more)

### Community 14 - "Checkout · Credit"
Cohesion: 0.10
Nodes (26): CreditHistory(), creditSubtitle(), creditTitle(), styles, TFn, RemindSheet(), styles, applyPromo() (+18 more)

### Community 15 - "Mobile Runtime Dependencies"
Cohesion: 0.07
Nodes (30): dependencies, @cfa/tokens, expo, expo-blur, expo-calendar, expo-constants, expo-font, expo-glass-effect (+22 more)

### Community 16 - "Decisions · Product"
Cohesion: 0.10
Nodes (4): Brand commitments: Khatwa (formerly Coach For All), slogan "Every interest starts with a step.", Old design canvas artifact (layout reference only, not colour/type/effects), Decisions log (DECISIONS.md), GlassGroup (GlassEffectContainer)

### Community 17 - "Gallery Screen & Theme"
Cohesion: 0.11
Nodes (21): AppearanceSheet(), styles, THEMES, LANGS, LanguageSheet(), styles, SORTS, SortSheet() (+13 more)

### Community 18 - "Root Layout & Query Client"
Cohesion: 0.10
Nodes (20): AppToast(), BRAND_FONTS, RootLayout(), RootNavigator(), styles, queryClient, useIsRTL(), useApplyThemeOverride() (+12 more)

### Community 19 - "Onboarding Screens"
Cohesion: 0.11
Nodes (22): AREA_ORDER, Pref, PREFS, styles, Level, Profile, Area, Discipline (+14 more)

### Community 20 - "Testing Strategy & Monorepo"
Cohesion: 0.14
Nodes (24): react-native-maps, Review & pay "Use my app credit" switch, Testing and CI, Phase 2 technical design, bookings.series_id column, Chat client (idempotent send, typing broadcast, mark read), data/chat.ts (threads, messages, send, realtime hooks), Engagement migration (2026111xxxxxxx_engagement.sql) (+16 more)

### Community 21 - "Explore, Map & Calendar Specs"
Cohesion: 0.14
Nodes (24): Add to calendar strings (3), Explore map strings (7), Canvas side-by-sides (R5 AC) not made, Not done, or done differently, G1: GitHub push and CI green (PR into main waits for owner), expo-calendar (createEventInCalendarAsync), Floating map/list IconButton on Explore (D68), What Phase 2 built (chat, ratings, favourites, map, series, calendar, credit history) (+16 more)

### Community 22 - "Expo App Config"
Cohesion: 0.08
Nodes (24): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, predictiveBackGestureEnabled, typedRoutes (+16 more)

### Community 23 - "Working Agreement & Phase 1 Design"
Cohesion: 0.17
Nodes (23): cancel-confirm test ID, 8. Cancel with refund as app credit, 9. Cancel without refund (within 24 h), 10. Refund shows as app credit on Profile, Migration 20261105120000_app_credit.sql, Cancel sheet credit wording ("Cancel and get N EGP credit"), Profile app credit row, SQL tests 04_app_credit (+15 more)

### Community 24 - "Payment Settlement & Reminders"
Cohesion: 0.12
Nodes (18): 1. Onboarding: Categories, Interests, Levels, Where (no "who for" since D80), Operating context: categories, journey, rules, useReminderSync, Demo payment strings (5), Interests and levels strings (3), Onboarding levels strings (1), Onboarding strings (29), Remind me sheet strings (6) (+10 more)

### Community 25 - "Mobile Package Manifest"
Cohesion: 0.08
Nodes (23): expo, main, name, private, version, @cfa/tokens, expo-blur, expo-calendar (+15 more)

### Community 26 - "Phase 1 Design: Auth, Payments & Boundaries"
Cohesion: 0.14
Nodes (23): Phase 1 technical design, App shape and routes, apply_promo() SQL function, Auth (Supabase phone OTP), book() SQL function, Booking ref CFA-#####, Component library, create-checkout Edge Function (+15 more)

### Community 27 - "Product Record & Agent Guides"
Cohesion: 0.10
Nodes (13): Mobile AGENTS.md (Expo agent guide), EAS build/submit/update, PRODUCT.md (product record), Accessibility & inclusion, Platform: iPhone-first, adaptive, Positioning, Product principles, Product purpose: directory and booking (+5 more)

### Community 28 - "Workshop Seats"
Cohesion: 0.17
Nodes (18): Book(), styles, Reschedule(), styles, repeatTexts(), days, mockData, mockParams (+10 more)

### Community 29 - "Home Data & Time Rules"
Cohesion: 0.16
Nodes (21): FiltersSheet(), styles, WHEN, Availability, byKey(), DEFAULT_FILTERS, DISTANCES, ExploreState (+13 more)

### Community 30 - "Date Formatting & Time Slots"
Cohesion: 0.19
Nodes (19): dateFormat(), formatDayMonth(), formatDayOfMonth(), formatDistance(), formatFullDate(), formatMonth(), formatMonthYear(), formatNumber() (+11 more)

### Community 31 - "Root Package & Scripts"
Cohesion: 0.09
Nodes (21): dependencies, expo, devDependencies, supabase, engines, node, expo, name (+13 more)

### Community 32 - "Instructor Profile Data"
Cohesion: 0.13
Nodes (15): BookDraft, BookOffering, bookableAfter(), InstructorExtras, nextAvailable(), Offering, OpenSlot, mockParams (+7 more)

### Community 33 - "Realtime"
Cohesion: 0.10
Nodes (13): admin, arrived, coachMsgs, got, [learner, coach, outsider], learnerMsgs, learnerReads, outsiderMsgs (+5 more)

### Community 34 - "Explore, Instructor & Workshop Tasks"
Cohesion: 0.15
Nodes (17): 7. Both in Bookings, 2. Sign up and verify, land on Home, Buttons and messages strings (5), Messages tab strings (7), Sign-in and sign out strings (27), Phase 1 ordered tasks, G2: Supabase keys and link, R11: Owner revision (25 Oct) (+9 more)

### Community 35 - "E2E Journey & Arabic Strings"
Cohesion: 0.14
Nodes (16): Capabilities and constraints, Arabic app strings to translate, App credit strings (review, cancel, profile), Appearance sheet strings (3), Buttons (mostly screen-reader labels) strings (6), Cancel sheet strings (15), Egyptian Arabic drafts (await owner; Arabic in last phase), Instructor and workshop cards strings (6) (+8 more)

### Community 36 - "Auth · Account"
Cohesion: 0.20
Nodes (13): styles, Interest, useArea(), useInterests(), e164(), useProfile(), useSession(), verifyCode() (+5 more)

### Community 37 - "Product Overview (Handoff)"
Cohesion: 0.14
Nodes (17): Coach For All design handoff (behaviour source; visuals superseded by Khatwa D82), 12. Accessibility, 6.1 App map, Four categories (Hobbies, Sports, Education, Languages), 6.3 Category icons, 11. Content style, 10. Data model, Hobbies-first (+9 more)

### Community 38 - "Engagement Schema & CI Database Job"
Cohesion: 0.33
Nodes (18): R1.1 One thread per learner and instructor (RLS), T1: Engagement migration (done, CI green), 20261106120000_engagement.sql (engagement migration), bookings.series_id column + partial index, favourites table (user_id, instructor_id), is_thread_member() (RLS membership check), messages table (text 1-2000 chars, sender_id default auth.uid()), my_instructor_id() (caller's instructor row or null) (+10 more)

### Community 39 - "Phase 1 Requirements & Decisions"
Cohesion: 0.22
Nodes (14): 12. Message Nour; reply arrives live, InstructorProfile(), R1 chat (text, realtime, unread, typing, read receipts), R1.10 New-message phone notifications like reminders (revised D74), R1.11 Swipe to reply (quote, reply bar, VoiceOver Reply), R1.3 Messages tab thread list, R1.4 Messages tab unread badge, R1.5 Chat screen (bubbles, next-booking card) (+6 more)

### Community 40 - "Rules · Workshop Test"
Cohesion: 0.15
Nodes (14): Workshop(), cairoDay(), cairoOffset(), clampSeats(), fromCairo(), MapPin, maxWorkshopSeats(), monthGrid() (+6 more)

### Community 41 - "Home Data & Time Rules 2"
Cohesion: 0.19
Nodes (14): cairo(), cairoDaysUntil(), Departure, distanceKm(), greetingPeriod(), GroupSessionRow, MyBookingRow, startingSoon() (+6 more)

### Community 42 - "Time Slots"
Cohesion: 0.17
Nodes (14): sat, slots, Day, DayPicker(), Props, styles, groupSlots(), PartOfDay (+6 more)

### Community 43 - "Ar App Strings · Tasks"
Cohesion: 0.18
Nodes (12): 5. Book soonest 1:1 oud time, 3. Category tray, Category tray and its button strings (8), Date strip strings (5), Explore strings (4), Instructor profile strings (24), Workshop strings (16), T10: Home x4 + tray (+4 more)

### Community 44 - "Weekly Series & Phase 2 Functions"
Cohesion: 0.20
Nodes (16): 13. Book her 1:1 for two weeks (Repeat weekly), Weekly series strings (Repeat weekly, Cancel every week) (14), my_bookings view, reschedule_booking() SQL function, book_series() SQL function (calls book() once per week), my_bookings gains series_id, reschedule_booking() wrapper (moved week leaves the series), R5 recurring weekly bookings (2-8 weeks, paid up front) (+8 more)

### Community 45 - "Seed Instructors & Workshops"
Cohesion: 0.17
Nodes (12): ar, en, galleryCopy, nour, photoWalk, seedFor(), text, wheelTaster (+4 more)

### Community 46 - "Brand Tokens (Purple & Gold)"
Cohesion: 0.22
Nodes (15): brand #0064a2 (blue 70% + navy 30%) for solid fills and text, 3.1 Colour (Khatwa values under the old token names), band / band-label / band-control tokens, board / board-line tokens, brand / brand-text / brand-tint tokens, 3.1 Colour, 3. Design tokens (superseded by docs/BRAND.md, D82), glass-* tokens (+7 more)

### Community 47 - "Working Agreement"
Cohesion: 0.18
Nodes (10): The Glass Is Apple's Rule, Navigation (native tabs, glass), Android tab bar returns on landing on a tab, GlassLens / useGlassLens, Flat Khatwa tab bar on iOS too (replaces native iOS tabs), com.coachforall.app and coachforall:// kept until store accounts exist, NativeTabs (Apple tab bar), Floating TabBar (+2 more)

### Community 48 - "Report · Decisions"
Cohesion: 0.19
Nodes (11): Evidence on hand, Neutral photo placeholders (no real photos yet), Phase 0 report, Phase 0 [OPEN] items (Arabic copy, final copy, provisional values), Phase 1 report, How to run and demo it (done-when tap path), Test results (CI, four jobs green), R10 e2e (+3 more)

### Community 49 - "Confirmed & Checkout Tests"
Cohesion: 0.15
Nodes (14): booking(), inDays(), mockAddEvent, mockCheckout, mockDemoPay, mockInvalidate, mockParams, mockPlace (+6 more)

### Community 50 - "Token Generator Script"
Cohesion: 0.24
Nodes (14): brandPath, build(), camel(), cssShadow(), glassShadow(), leadingNumber(), outPath, render() (+6 more)

### Community 51 - "Gallery E2E & Dev Setup"
Cohesion: 0.20
Nodes (14): Maestro gallery E2E flow, Gallery flow: Reduce Transparency / Increase Contrast screenshots, Gallery flow: Arabic/RTL screenshots, 7.15 Arabic / RTL, Phase 0 technical design, Mac dev environment and toolchain, Monorepo layout (apps/mobile, packages/tokens, supabase), Zustand settings store (theme, category, devForce) (+6 more)

### Community 52 - "Reminders · Reminders Test"
Cohesion: 0.20
Nodes (10): MyBooking, ReminderChoice, askReminderPermission(), REMINDED, syncReminders(), N, useReminderSync(), reminderAt() (+2 more)

### Community 53 - "Explore Tests"
Cohesion: 0.15
Nodes (12): Filters, OfferingPrice, at(), base, card(), dina, hany, mockRows (+4 more)

### Community 54 - "Phase Boundaries & Skills"
Cohesion: 0.16
Nodes (7): Khatwa app (formerly Coach For All), Phase 2 waiting at the Phase 3 gate (draft specs/phase-3 on approval), Project Map page (build-data.mjs, republished artifact), Khatwa rebrand before Phase 3 (D82, tasks K1-K9), Working agreement, DESIGN_HANDOFF.md (source of truth), Required skills: spec-driven-development, graphify, ponytail

### Community 55 - "Phase 1 Design Notes"
Cohesion: 0.14
Nodes (13): 14. Sample content (seed data), CI design (checks + supabase jobs), setLanguage RTL switch (forceRTL + reload), R3 Supabase foundation, R9 Gallery screen, Phase 0 ordered tasks, T10 i18n + RTL + number format, T12 Gallery shell (+5 more)

### Community 56 - "Concurrency"
Cohesion: 0.15
Nodes (10): b64(), jwt(), noSeats, seriesRefused, seriesWins, starts, taken, week0 (+2 more)

### Community 57 - "Explore · Rules"
Cohesion: 0.23
Nodes (12): Explore(), styles, activeFilterCount(), LIVE_MAP, useLocationGranted(), useOrigin(), groupByVenue(), inRegion() (+4 more)

### Community 58 - "Mobile TypeScript Config"
Cohesion: 0.15
Nodes (11): compilerOptions, allowImportingTsExtensions, noUncheckedIndexedAccess, paths, strict, types, extends, include (+3 more)

### Community 59 - "Phase 0 Report & Requirements"
Cohesion: 0.23
Nodes (12): checks job (lint, typecheck, tests, tokens), Phase 0 requirements, Category Tray (R8, handoff 6.2), Lint rule rejecting colour literals outside packages/tokens, Design tokens package (packages/tokens, R4), Dev-only component gallery (R9), Glass material primitive (R6), NavigationBar P17 (one glass capsule) (+4 more)

### Community 60 - "Tokens Test · Generate"
Cohesion: 0.18
Nodes (6): config, fs, { getDefaultConfig }, path, md, expo

### Community 61 - "Favourites · Home"
Cohesion: 0.24
Nodes (8): Favourites(), clients, mockWrite, useFavouriteCards(), useFavouriteIds(), useFavourites(), useToggleFavourite(), InstructorCardRow

### Community 62 - "Instructor Sign-in & Tabs"
Cohesion: 0.41
Nodes (9): Demo sign-in: Omar, code 111111 hosted / 482917 local and CI; instructors Yasmine and Nour, instructors.user_id column, Instructor journey gate (Messages and Profile tab bar, D69), R1.2 Instructor sign-in for chat (instructors.user_id; Messages and Profile tabs), T3: Seed and push; instructors see Messages and Profile (done, D69, D70), instructors.user_id column (unique, auth.users, on delete set null), demo_instructors.sql (demo instructor sign-ins and demo chat), Demo thread Omar and Nour (two messages) (+1 more)

### Community 63 - "Arabic Copy & Dev Machine"
Cohesion: 0.20
Nodes (11): grant_credit() ops function, Atomic slot and seat holds, Booking reference CFA-#####, 9. Business rules, Cancellation rule (24 h), Members' Circle, R1 data, R8 manage (+3 more)

### Community 64 - "Mobile Dev Dependencies"
Cohesion: 0.20
Nodes (10): devDependencies, eslint, eslint-config-expo, jest, jest-expo, prettier, @testing-library/react-native, @types/jest (+2 more)

### Community 65 - " Layout · Gallery"
Cohesion: 0.22
Nodes (5): unstable_settings, GalleryRoute(), unstable_settings, Gallery(), expo-router

### Community 66 - "Tokens Package Manifest"
Cohesion: 0.20
Nodes (9): main, name, private, scripts, check, generate, test, type (+1 more)

### Community 67 - "Base TypeScript Config"
Cohesion: 0.20
Nodes (9): compilerOptions, esModuleInterop, module, moduleResolution, noUncheckedIndexedAccess, resolveJsonModule, skipLibCheck, strict (+1 more)

### Community 68 - "Decisions · Requirements"
Cohesion: 0.31
Nodes (8): edge-functions job (Deno check and tests), 6. Pay by card with fake provider, Refresh bookings, seats and board after settled payment, Review & pay, Confirmed strings (19), R11.11 Price only on Review & pay, T15: Review & pay + promo + Confirmed, T16: PaymentProvider + Edge Functions

### Community 69 - "Review, Pay & Confirmed"
Cohesion: 0.28
Nodes (6): Booking card, Bookings Filter sheet, Booking detail strings (13), Bookings strings (41), Time slots strings (6), R11.12 Bookings time first, filter, calendar

### Community 70 - "Payments & Open Questions"
Cohesion: 0.28
Nodes (9): 7.8 Book (1:1, group, kids), 7.11 Bookings, Confirmation ring, 7.4 Home (per category), Payment methods (card, pay at the venue), 7.9 Review & pay, 7. Screens, Paymob payment gateway proposal (+1 more)

### Community 71 - "Design Handoff"
Cohesion: 0.22
Nodes (9): Button, Chip, 5. Components, Date tile, Day picker, Instructor card, One primary action per screen, Time slot (+1 more)

### Community 72 - "Ratings"
Cohesion: 0.39
Nodes (9): Rate sheet strings (11), rate_booking() SQL function, reviews table, R2 ratings (Rate sheet on completed bookings), R2.3 Instructor average and count update at once, R2.4 Cancelled bookings can't be rated (child rating dropped, D80), reviews table (one per booking, 1-5 stars, body <= 1000), rate_booking() (one rating per completed booking, moves instructor average) (+1 more)

### Community 73 - "Payments Deploy & Edge CI"
Cohesion: 0.39
Nodes (5): group_level_labels data migration, Groups and level-label migrations pushed to hosted project, T23 four UI fixes (nav fade, fact tiles, dark thumb, Home capital), T25: Home and Explore revision, Rebrand out of scope: new features, Arabic (D63), kids (D80), store listings

### Community 74 - "Glass Chrome Specs (Tabs, Sheets)"
Cohesion: 0.36
Nodes (7): Bottom action bar, Navigation bar (glass capsule), Sheets, 4.4 Signature glass components, Tab bar (floating glass capsule), R7 Primitives P1-P21, T19 TabBar with minimise

### Community 75 - "Category Tray & Hand-set Tokens"
Cohesion: 0.25
Nodes (7): component, font, homeIndicator, icon, layout, motion, tray

### Community 76 - "CI Jobs & Race Test"
Cohesion: 0.33
Nodes (7): CI workflow, Last seat goes to one of 20 bookings step, Supabase CLI pinned to 2.121.0, Live chat Realtime test step (supabase/tests/realtime.mjs), supabase job (db reset, lint, pgTAP), T4: Concurrency test, Phase 2 CI test results (188 Jest, 135 pgTAP, 8 Deno, e2e)

### Community 77 - "Category Tray & Explore Specs"
Cohesion: 0.33
Nodes (7): Gallery flow: open tray and pick Sports, 6.2 Category tray, 7.5 Explore, Sheet as formSheet route; CategoryTray as custom Modal with Reanimated, R8 Category Tray (exact), R5 discovery, R5.3 Explore

### Community 79 - "Theme Tokens & Basics Tests"
Cohesion: 0.29
Nodes (6): blur, radius, shadow, space, touch, type

### Community 80 - "Mobile npm Scripts"
Cohesion: 0.33
Nodes (6): scripts, android, lint, start, test, typecheck

### Community 81 - "Lint Config"
Cohesion: 0.40
Nodes (4): { defineConfig }, expoConfig, eslint, eslint-config-expo

### Community 82 - "Liquid Glass Materials"
Cohesion: 0.60
Nodes (5): 4.3 Fallbacks, 4. Materials and the rules of Liquid Glass (superseded: no glass, D82), Glass decision table (GlassView / BlurView / frosted), R6 Glass material primitive, T11 Glass + GlassGroup + Icon

### Community 83 - "Jest Config"
Cohesion: 0.50
Nodes (4): jest, preset, resolver, setupFiles

## Ambiguous Edges - Review These
- `Gallery flow: Arabic/RTL screenshots` → `setLanguage RTL switch (forceRTL + reload)`  [AMBIGUOUS]
  apps/mobile/e2e/gallery.yaml · relation: conceptually_related_to

## Knowledge Gaps
- **62 isolated node(s):** `expo`, `@cfa/tokens`, `expo-blur`, `expo-localization`, `jest` (+57 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 551 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Decisions log (DECISIONS.md)` connect `Decisions · Product` to `CI Jobs & Checks`, `Decisions Log & Expo Docs Rule`, `Design Tokens Pipeline`, `Project Guide & Design Sources`, `Explore, Map & Calendar Specs`, `Working Agreement & Phase 1 Design`, `Payment Settlement & Reminders`, `Product Record & Agent Guides`, `Explore, Instructor & Workshop Tasks`, `E2E Journey & Arabic Strings`, `Phase 1 Requirements & Decisions`, `Ar App Strings · Tasks`, `Working Agreement`, `Report · Decisions`, `Phase Boundaries & Skills`, `Phase 1 Design Notes`, `Instructor Sign-in & Tabs`, `Decisions · Requirements`, `Review, Pay & Confirmed`, `Payments Deploy & Edge CI`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **What connects `expo`, `@cfa/tokens`, `expo-blur` to the rest of the system?**
  _62 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Icon · Card` be split into smaller, more focused modules?**
  _Cohesion score 0.05854341736694678 - nodes in this community are weakly interconnected._
- **Why does `D80: Kids and family descoped until after all phases` connect `Project Guide & Design Sources` to `Interests Screen & Tests`, `E2E Journey & Arabic Strings`, `Auth · Account`, `Decisions · Requirements`, `CI Jobs & Checks`, `Ratings`, `Payments Deploy & Edge CI`, `Decisions · Product`, `Onboarding Screens`, `Payment Settlement & Reminders`, `Workshop Seats`, `Home Data & Time Rules`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Should `Accessibility & Glass Lens` be split into smaller, more focused modules?**
  _Cohesion score 0.06385964912280702 - nodes in this community are weakly interconnected._
- **Why does `D64: Refunds are app credit` connect `Working Agreement & Phase 1 Design` to `Interests Screen & Tests`, `E2E Journey & Arabic Strings`, `Auth · Account`, `Decisions · Requirements`, `Bookings Filter & Types`, `Payments Deploy & Edge CI`, `Decisions · Product`, `Testing Strategy & Monorepo`, `Payment Settlement & Reminders`, `Phase 1 Design: Auth, Payments & Boundaries`, `Instructor Sign-in & Tabs`, `Arabic Copy & Dev Machine`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Gallery flow: Arabic/RTL screenshots` and `setLanguage RTL switch (forceRTL + reload)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._