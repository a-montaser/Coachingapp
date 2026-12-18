# Graph Report - Coaching app  (2026-12-18)

## Corpus Check
- 19 files · ~178,832 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2004 nodes · 6475 edges · 86 communities (80 shown, 6 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 470 edges (avg confidence: 0.85)
- Token cost: 62,000 input · 9,000 output

## Community Hubs (Navigation)
- Phone Sign-up & Verify
- Brand · Design Handoff
- Design Tokens Pipeline
- Ar App Strings · Tasks
- Icon · Card
- Selection Lens & Segmented Control
- Bookings Filter & Types
- Index · Usetheme
- T · Timeslots
- Ui · Account
- Decisions · Prototype Transition
- Rules · Workshop Test
- Chat Requirements & Screens
- Avatar · Datebutton
- CI Jobs & Checks
- i18n Keys
- Decisions · Requirements
- Phase 1 Design: Auth, Payments & Boundaries
- Paymob
- Decisions · Agents
- Walkthrough App, Booking & Checkout
- Auth · Favourites
- Mobile Runtime Dependencies
- Onboarding Screens
- Mybookings · Manage Test
- Checkout · Reminders
- Product · Requirements
- Expo App Config
- Home Data & Time Rules
- Mobile Package Manifest
- Confirmed & Checkout Tests
- Explore, Map & Calendar Specs
- Avatar · Bottomactionbar
- Manage Test · Account
- Design · 20261106130000 Engagement Functions
- Product Overview (Handoff)
- Root Package & Scripts
- Realtime
- 20261106120000 Engagement · Requirements
- Engagement Schema & CI Database Job
- Explore Tests
- CI Jobs
- Review, Pay & Confirmed
- Working Agreement & Phase 1 Design
- Review, Pay & Confirmed 2
- Instructor Profile Data
- Home Data & Time Rules 2
- Design · Package
- Root Layout & Query Client
- Seed Data & Gallery Copy
- Token Generator Script
- Reminders · Reminders Test
- Concurrency
- Analytics · Supabase
- Mobile TypeScript Config
- Gallery E2E & Dev Setup
- Phase 0 Report & Requirements
- Tokens Test · Generate
- Settings & Accessibility
- Category Tray & Explore Specs
- Chips & Gallery Sheet
- Demo Instructors · Decisions
- Gallery · Design
- Mobile Dev Dependencies
-  Layout · Usetheme
- Testing Strategy & Monorepo
- Design Handoff 2
- Tokens Package Manifest
- Base TypeScript Config
- Glass Chrome Specs (Tabs, Sheets)
- Phase Boundaries & Skills 2
- Theme Tokens & Basics Tests
- Category Tray & Hand-set Tokens
- Shell Test · Appearance
- Design Handoff · Gallery
- Mobile npm Scripts
- Credit · Credit Test
- Lint Config
- Package
- Verify
- Design Handoff 2 3
-  Layout
-  Layout 2
- Deno Config

## God Nodes (most connected - your core abstractions)
1. `react-native` - 117 edges
2. `T()` - 109 edges
3. `useTheme()` - 90 edges
4. `Decisions log (DECISIONS.md)` - 89 edges
5. `react` - 63 edges
6. `Arabic app strings to translate` - 52 edges
7. `Icon()` - 51 edges
8. `react-i18next` - 50 edges
9. `expo-router` - 44 edges
10. `useLang()` - 42 edges

## Surprising Connections (you probably didn't know these)
- `ChatBubble()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/ui/ChatBubble.tsx → docs/DECISIONS.md
- `Chat strings (reply, notifications, screen reader)` --references--> `ChatBubble()`  [INFERRED]
  docs/translations/ar-app-strings.md → apps/mobile/src/ui/ChatBubble.tsx
- `Composer()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/ui/Composer.tsx → docs/DECISIONS.md
- `Chat strings (reply, notifications, screen reader)` --references--> `Composer()`  [INFERRED]
  docs/translations/ar-app-strings.md → apps/mobile/src/ui/Composer.tsx
- `ThreadRow()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/ui/ThreadRow.tsx → docs/DECISIONS.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Booking and payment pipeline** — specs_phase_1_design_book, specs_phase_1_design_apply_promo, specs_phase_1_design_create_checkout, specs_phase_1_design_payment_webhook, specs_phase_1_design_payment_provider, specs_phase_1_design_cancel_booking, specs_phase_1_design_refund, specs_phase_1_design_release_expired_holds, specs_phase_1_requirements_r6, specs_phase_1_requirements_r7, specs_phase_1_requirements_r8 [EXTRACTED 1.00]
- **Chat RLS model (membership, own markers, server time)** — supabase_migrations_20261106120000_engagement_threads, supabase_migrations_20261106120000_engagement_messages, supabase_migrations_20261106120000_engagement_thread_reads, supabase_migrations_20261106120000_engagement_is_thread_member, supabase_migrations_20261106120000_engagement_my_instructor_id, supabase_migrations_20261106120000_engagement_my_threads [EXTRACTED 1.00]
- **Khatwa rebrand (D82, plan, BRAND.md tokens, design system)** — docs_decisions_d82, specs_rebrand_plan, docs_brand, claude_khatwa_design_system, docs_brand_khatwa_brand_book, docs_design_handoff_khatwa_note [EXTRACTED 1.00]
- **Owner revision: D54 specified as R11 items** — docs_decisions_d54, specs_phase_1_requirements_r11, specs_phase_1_requirements_r11_1, specs_phase_1_requirements_r11_5, specs_phase_1_requirements_r11_9, specs_phase_1_requirements_r11_12 [EXTRACTED 1.00]
- **Weekly series functions (book_series, cancel every week, reschedule leaves series)** — supabase_migrations_20261106130000_engagement_functions_book_series, supabase_migrations_20261106130000_engagement_functions_cancel_booking, supabase_migrations_20261106130000_engagement_functions_reschedule_booking, supabase_migrations_20261106130000_engagement_functions_my_bookings, supabase_tests_database_08_series_test [EXTRACTED 1.00]
- **Privacy, help, sign-in and analytics (D91)** — docs_decisions_d91, apps_mobile_src_data_privacy, apps_mobile_src_data_analytics, apps_mobile_src_data_auth, apps_mobile_src_walkthrough_help, apps_mobile_src_walkthrough_account, claude_help_privacy_signin_rule, docs_prototype_transition_privacy_help_signin [EXTRACTED 1.00]
- **Walkthrough user flow (D90)** — docs_decisions_d90, apps_mobile_src_walkthrough_back, apps_mobile_src_app_index, apps_mobile_src_walkthrough_ui_dock, apps_mobile_src_app_not_found, claude_navigation_rule, docs_prototype_transition_user_flow [EXTRACTED 1.00]
- **Walkthrough UX pass (D89) across the walkthrough screens** — docs_decisions_d89, apps_mobile_src_walkthrough_ui, apps_mobile_src_walkthrough_booking, apps_mobile_src_walkthrough_discover, apps_mobile_src_walkthrough_mybookings, apps_mobile_src_walkthrough_account, apps_mobile_src_walkthrough_setup, apps_mobile_src_walkthrough_model [EXTRACTED 1.00]
- **Product record: who, why, how** — apps_mobile_product_users, apps_mobile_product_purpose, apps_mobile_product_positioning, apps_mobile_product_principles [INFERRED 0.75]
- **Glass material spec to implementation** — docs_design_handoff_liquid_glass, docs_design_handoff_glass_fallbacks, specs_phase_0_design_glass_decision_table, specs_phase_0_tasks_t11, docs_decisions_d16, docs_decisions_d17 [INFERRED 0.85]
- **Khatwa flat look (no glass, shadows or status colours)** — docs_brand_no_effects, docs_brand_status_without_colour, docs_decisions_khatwa_flat_tab_bar, specs_rebrand_plan_k4, specs_rebrand_plan_k5 [INFERRED 0.85]
- **New look: purple and gold with departures board** — specs_phase_1_tasks_t23, apps_mobile_design, docs_decisions_d55, docs_decisions_d58, apps_mobile_design_departures_board [INFERRED 0.85]
- **Live chat stack (tables, Realtime, CI test, e2e)** — specs_phase_2_design_messages_table, specs_phase_2_design_realtime_channels, _github_workflows_ci_realtime_step, apps_mobile_e2e_phase2_message_live_reply, docs_decisions_d72 [INFERRED 0.85]
- **Weekly series flow (book, pay, cancel every week)** — specs_phase_2_requirements_r5, specs_phase_2_design_book_series, specs_phase_2_design_series_payments, specs_phase_2_design_cancel_booking_every_week, apps_mobile_e2e_phase2_book_two_weeks, apps_mobile_e2e_phase2_cancel_every_week [INFERRED 0.85]

## Communities (86 total, 6 thin omitted)

### Community 0 - "Phone Sign-up & Verify"
Cohesion: 0.08
Nodes (69): styles, THEMES, KINDS, styles, TIMES, styles, styles, TFn (+61 more)

### Community 1 - "Brand · Design Handoff"
Cohesion: 0.05
Nodes (70): e2e-screenshots artifact upload from e2e-shots (every journey step, light and dark, D82), Playfair Display display font, 18. Dark mode (navy ground): every tab photographed, Khatwa app (formerly Coach For All), Khatwa Design System artifact (visual source of truth), Phase 2 waiting at the Phase 3 gate (draft specs/phase-3 on approval), Project Map page (build-data.mjs, republished artifact), Khatwa rebrand before Phase 3 (D82, tasks K1-K9) (+62 more)

### Community 2 - "Design Tokens Pipeline"
Cohesion: 0.06
Nodes (43): Home surface brief (app-wide look, T23), Design System: Coach For All (DESIGN.md, superseded by Khatwa D82), Aubergine (#3b0a6b) action colour, Buttons (primary, secondary, plain), Cards, Chips, The Class First Rule, Departures board (signature) (+35 more)

### Community 3 - "Ar App Strings · Tasks"
Cohesion: 0.06
Nodes (47): 5. Book soonest 1:1 oud time, 7. Both in Bookings, 3. Category tray, 2. Sign up and verify, land on Home, Arabic app strings to translate, App credit strings (review, cancel, profile), Appearance sheet strings (3), Buttons and messages strings (5) (+39 more)

### Community 4 - "Icon · Card"
Cohesion: 0.08
Nodes (42): DEMO_BASE, FLAGS, SLOTS, styles, THEMES, WEEK, Banner(), styles (+34 more)

### Community 5 - "Selection Lens & Segmented Control"
Cohesion: 0.07
Nodes (39): A11yFlag, A11y, isContrast(), mergeA11y(), useA11y(), BottomActionBar(), Props, styles (+31 more)

### Community 6 - "Bookings Filter & Types"
Cohesion: 0.07
Nodes (47): BookingDetail(), styles, BookingsFilter(), CancelSheet(), REASONS, styles, Bookings(), styles (+39 more)

### Community 7 - "Index · Usetheme"
Cohesion: 0.08
Nodes (34): styles, styles, useOrigin(), useIsRTL(), ThemePref, off, resolveScheme(), Scheme (+26 more)

### Community 8 - "T · Timeslots"
Cohesion: 0.09
Nodes (36): styles, styles, Composer(), Props, styles, Day, DayPicker(), Props (+28 more)

### Community 9 - "Ui · Account"
Cohesion: 0.15
Nodes (42): queryClient, levels, photos, Props, recentSearches, money(), done, Page (+34 more)

### Community 10 - "Decisions · Prototype Transition"
Cohesion: 0.08
Nodes (35): Walkthrough e2e journey (Maestro): setup, Saved, book Wheel-throwing taster at 11:00, sign in, pay, confirmed, Entry, goBack(), root(), screens, setRootBack(), useBack(), stamp() (+27 more)

### Community 11 - "Rules · Workshop Test"
Cohesion: 0.08
Nodes (37): Book(), styles, Workshop(), BookDraft, BookOffering, repeatTexts(), days, mockData (+29 more)

### Community 12 - "Chat Requirements & Screens"
Cohesion: 0.06
Nodes (41): Chat(), INSTRUCTOR_TABS, ORDER, ROUTE, Messages(), useMyInstructorId(), byActivity(), contextLine() (+33 more)

### Community 13 - "Avatar · Datebutton"
Cohesion: 0.08
Nodes (30): styles, styles, Avatar(), Props, styles, DateButton(), Props, styles (+22 more)

### Community 14 - "CI Jobs & Checks"
Cohesion: 0.08
Nodes (31): helper.sh script, Phase 2 Maestro journey additions (R8.1), 14. Cancel every week (1,300 EGP credit), Explore scroll to Nour waits up to 3 minutes (slow CI emulator), 11. Favourite Nour from Explore, 12. Message Nour; reply arrives live, 15. Rate the finished 1:1 from Past, 17. Sign out sheet fits its content; Stay signed in keeps the session (+23 more)

### Community 15 - "i18n Keys"
Cohesion: 0.10
Nodes (20): Preferences(), RateSheet(), mockSave, mockRpc, Gallery(), i18n, keys(), missingArabicKeys() (+12 more)

### Community 16 - "Decisions · Requirements"
Cohesion: 0.08
Nodes (29): 1. Onboarding: Categories, Interests, Levels, Where (no "who for" since D80), Book screen, Booking card, Bookings Filter sheet, Migration 20261114120000_descope_kids (unpublishes kids sessions), Explore Filters sheet, family_members table and book() kids rules kept dormant, pgTAP 12_descope_kids (+21 more)

### Community 17 - "Phase 1 Design: Auth, Payments & Boundaries"
Cohesion: 0.10
Nodes (35): Migration 20261105120000_app_credit.sql, Review & pay "Use my app credit" switch, Phase 1 technical design, App shape and routes, apply_promo() SQL function, Auth (Supabase phone OTP), book() SQL function, Booking ref CFA-##### (+27 more)

### Community 18 - "Paymob"
Cohesion: 0.11
Nodes (20): demo, fake, sample, at(), env(), HMAC_FIELDS, hmacSha512(), hmacString() (+12 more)

### Community 19 - "Decisions · Agents"
Cohesion: 0.07
Nodes (6): Mobile AGENTS.md (Expo agent guide), EAS build/submit/update, Brand commitments: Khatwa (formerly Coach For All), slogan "Every interest starts with a step.", Old design canvas artifact (layout reference only, not colour/type/effects), Decisions log (DECISIONS.md), GlassGroup (GlassEffectContainer)

### Community 20 - "Walkthrough App, Booking & Checkout"
Cohesion: 0.10
Nodes (32): Screen, Tab, catalog, categories, formats, icons, languageSymbols, teacherPhotos (+24 more)

### Community 21 - "Auth · Favourites"
Cohesion: 0.10
Nodes (31): SignUp(), authErrorKey(), e164(), formatEgMobile(), isValidEgMobile(), params(), sendCode(), signInWithApple() (+23 more)

### Community 22 - "Mobile Runtime Dependencies"
Cohesion: 0.06
Nodes (32): dependencies, @cfa/tokens, expo, expo-apple-authentication, expo-blur, expo-calendar, expo-constants, expo-font (+24 more)

### Community 23 - "Onboarding Screens"
Cohesion: 0.08
Nodes (27): Welcome(), Categories(), Interests(), Levels(), WhoWhereScreen(), Interest, Level, useArea() (+19 more)

### Community 24 - "Mybookings · Manage Test"
Cohesion: 0.12
Nodes (30): onTab(), Walkthrough(), access(), arrive(), follow(), load(), track(), Booking() (+22 more)

### Community 25 - "Checkout · Reminders"
Cohesion: 0.10
Nodes (25): MY_BOOKING_COLUMNS, applyPromo(), Booking, CreditLine, demoPay(), KNOWN, Method, placeBooking() (+17 more)

### Community 26 - "Product · Requirements"
Cohesion: 0.10
Nodes (22): PRODUCT.md (product record), Accessibility & inclusion, Capabilities and constraints, Operating context: categories, journey, rules, Platform: iPhone-first, adaptive, Positioning, Product principles, Product purpose: directory and booking (+14 more)

### Community 27 - "Expo App Config"
Cohesion: 0.08
Nodes (25): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, predictiveBackGestureEnabled, typedRoutes (+17 more)

### Community 28 - "Home Data & Time Rules"
Cohesion: 0.12
Nodes (23): Availability, byKey(), DISTANCES, ExploreState, filterPeople(), Filters, filterWorkshops(), LIVE_MAP (+15 more)

### Community 29 - "Mobile Package Manifest"
Cohesion: 0.09
Nodes (21): main, name, private, version, @cfa/tokens, expo-apple-authentication, expo-blur, expo-calendar (+13 more)

### Community 30 - "Confirmed & Checkout Tests"
Cohesion: 0.10
Nodes (21): Confirmed(), DemoCheckout(), RemindSheet(), styles, Review(), DEFAULT_REMINDER, REMINDER_CHOICES, booking() (+13 more)

### Community 31 - "Explore, Map & Calendar Specs"
Cohesion: 0.17
Nodes (19): 13. Book her 1:1 for two weeks (Repeat weekly), Add to calendar strings (3), Explore map strings (7), Weekly series strings (Repeat weekly, Cancel every week) (14), expo-calendar (createEventInCalendarAsync), Floating map/list IconButton on Explore (D68), Phase 2 requirements: Engagement, Phase 2 capability map (data2, chat, ratings, favourites, map, recurring, calendar, credit-history, e2e2) (+11 more)

### Community 32 - "Avatar · Bottomactionbar"
Cohesion: 0.17
Nodes (19): Reschedule(), styles, dateFormat(), formatClock(), formatDayMonth(), formatDayOfMonth(), formatFullDate(), formatMonth() (+11 more)

### Community 33 - "Manage Test · Account"
Cohesion: 0.13
Nodes (19): signOut(), useProfile(), cancelBooking(), rescheduleBooking(), deleteMyAccount(), exportMyData(), rateBooking(), details() (+11 more)

### Community 34 - "Design · 20261106130000 Engagement Functions"
Cohesion: 0.17
Nodes (22): Cancel sheet credit wording ("Cancel and get N EGP credit"), my_bookings view, reschedule_booking() SQL function, book_series() SQL function (calls book() once per week), bookings.series_id column, cancel_booking(every_week) branch, my_bookings gains series_id, reschedule_booking() wrapper (moved week leaves the series) (+14 more)

### Community 35 - "Product Overview (Handoff)"
Cohesion: 0.14
Nodes (22): Coach For All design handoff (behaviour source; visuals superseded by Khatwa D82), 12. Accessibility, 6.1 App map, 7.8 Book (1:1, group, kids), 7.11 Bookings, 6.3 Category icons, 11. Content style, 10. Data model (+14 more)

### Community 36 - "Root Package & Scripts"
Cohesion: 0.09
Nodes (21): dependencies, expo, devDependencies, supabase, engines, node, expo, name (+13 more)

### Community 37 - "Realtime"
Cohesion: 0.10
Nodes (14): @supabase/supabase-js, admin, arrived, coachMsgs, got, [learner, coach, outsider], learnerMsgs, learnerReads (+6 more)

### Community 38 - "20261106120000 Engagement · Requirements"
Cohesion: 0.28
Nodes (20): Engagement migration (2026111xxxxxxx_engagement.sql), my_threads view (security_invoker), start_thread() SQL function, thread_reads table (read receipts), threads table, R1.1 One thread per learner and instructor (RLS), T1: Engagement migration (done, CI green), 20261106120000_engagement.sql (engagement migration) (+12 more)

### Community 39 - "Engagement Schema & CI Database Job"
Cohesion: 0.16
Nodes (20): Last seat goes to one of 20 bookings step, supabase job (db reset, lint, pgTAP), 16. Nour in Profile Favourites, Favourites and hearts strings (6), Rate sheet strings (11), T4: Concurrency test, favourites table, rate_booking() SQL function (+12 more)

### Community 40 - "Explore Tests"
Cohesion: 0.11
Nodes (18): FiltersSheet(), SortSheet(), Explore(), activeFilterCount(), DEFAULT_FILTERS, OfferingPrice, at(), base (+10 more)

### Community 41 - "CI Jobs"
Cohesion: 0.11
Nodes (14): CI workflow, Local Supabase with fake provider and fixture, e2e job (Maestro Phase 1 + Phase 2 journey on Android emulator), e2e screen recording artifact upload, Emulator: API 34, swangle_indirect GPU, 4 GB, Edge Function log and bookings on failure, Free disk space step, Supabase CLI pinned to 2.121.0 (+6 more)

### Community 42 - "Review, Pay & Confirmed"
Cohesion: 0.13
Nodes (15): edge-functions job (Deno check and tests), 6. Pay by card with fake provider, Refresh bookings, seats and board after settled payment, useReminderSync, Review & pay, Booking errors strings (4), Confirmed strings (19), Demo payment strings (5) (+7 more)

### Community 43 - "Working Agreement & Phase 1 Design"
Cohesion: 0.20
Nodes (15): Phase 1 Maestro journey (R10.1), cancel-confirm test ID, 8. Cancel with refund as app credit, 9. Cancel without refund (within 24 h), 10. Refund shows as app credit on Profile, Step screenshots saved to e2e-output/shots (p1-01..p1-20), Profile app credit row, SQL tests 04_app_credit (+7 more)

### Community 44 - "Review, Pay & Confirmed 2"
Cohesion: 0.16
Nodes (14): 4. Book two workshop seats, group_level_labels data migration, Group page, Groups and level-label migrations pushed to hosted project, MonthCalendar, Reschedule screen, T23 four UI fixes (nav fade, fact tiles, dark thumb, Home capital), Group page strings (6) (+6 more)

### Community 45 - "Instructor Profile Data"
Cohesion: 0.14
Nodes (13): InstructorProfile(), bookableAfter(), InstructorExtras, nextAvailable(), Offering, OpenSlot, mockParams, padel (+5 more)

### Community 46 - "Home Data & Time Rules 2"
Cohesion: 0.18
Nodes (15): Home(), cairo(), cairoDaysUntil(), Departure, distanceKm(), greetingPeriod(), GroupSessionRow, MyBookingRow (+7 more)

### Community 47 - "Design · Package"
Cohesion: 0.21
Nodes (15): Live chat Realtime test step (supabase/tests/realtime.mjs), react-native-maps, Testing and CI, Phase 2 technical design, Chat client (idempotent send, typing broadcast, mark read), data/chat.ts (threads, messages, send, realtime hooks), MapPin custom marker, messages.reply_to (migration 20261110120000_message_replies) (+7 more)

### Community 48 - "Root Layout & Query Client"
Cohesion: 0.16
Nodes (12): faces, BODY, box(), DRAWER, HEAD, LETTERS, Piece(), SPLASH_STEPS (+4 more)

### Community 49 - "Seed Data & Gallery Copy"
Cohesion: 0.18
Nodes (11): ar, en, nour, photoWalk, seedFor(), text, wheelTaster, when() (+3 more)

### Community 50 - "Token Generator Script"
Cohesion: 0.24
Nodes (14): brandPath, build(), camel(), cssShadow(), glassShadow(), leadingNumber(), outPath, render() (+6 more)

### Community 51 - "Reminders · Reminders Test"
Cohesion: 0.19
Nodes (10): MyBooking, useMyBookings(), ReminderChoice, askReminderPermission(), REMINDED, syncReminders(), N, useReminderSync() (+2 more)

### Community 52 - "Concurrency"
Cohesion: 0.15
Nodes (10): b64(), jwt(), noSeats, seriesRefused, seriesWins, starts, taken, week0 (+2 more)

### Community 53 - "Analytics · Supabase"
Cohesion: 0.24
Nodes (9): ready, setTracking(), tracking(), supabase, supabaseConfigured, LearningProfile(), First-party analytics: insert-only events table (device id, user id, event name, small props; no names or numbers), service-role read, "Share anonymous usage data" switch on Profile turns analytics off (+1 more)

### Community 54 - "Mobile TypeScript Config"
Cohesion: 0.15
Nodes (11): compilerOptions, allowImportingTsExtensions, noUncheckedIndexedAccess, paths, strict, types, extends, include (+3 more)

### Community 55 - "Gallery E2E & Dev Setup"
Cohesion: 0.18
Nodes (12): 13. Imagery, 15. Open questions, Phase 0 technical design, CI design (checks + supabase jobs), Mac dev environment and toolchain, Paymob payment gateway proposal, setLanguage RTL switch (forceRTL + reload), Zustand settings store (theme, category, devForce) (+4 more)

### Community 56 - "Phase 0 Report & Requirements"
Cohesion: 0.23
Nodes (12): checks job (lint, typecheck, tests, tokens), Phase 0 requirements, Category Tray (R8, handoff 6.2), Lint rule rejecting colour literals outside packages/tokens, Design tokens package (packages/tokens, R4), Dev-only component gallery (R9), Glass material primitive (R6), NavigationBar P17 (one glass capsule) (+4 more)

### Community 57 - "Tokens Test · Generate"
Cohesion: 0.18
Nodes (6): config, fs, { getDefaultConfig }, path, md, expo

### Community 58 - "Settings & Accessibility"
Cohesion: 0.21
Nodes (8): Favourites(), clients, mockWrite, useFavouriteCards(), useFavouriteIds(), useFavourites(), useToggleFavourite(), InstructorCardRow

### Community 59 - "Category Tray & Explore Specs"
Cohesion: 0.20
Nodes (11): Gallery flow: open tray and pick Sports, 6.2 Category tray, Sheet as formSheet route; CategoryTray as custom Modal with Reanimated, R3 Supabase foundation, R5 Theme, direction and accessibility plumbing, R8 Category Tray (exact), Phase 0 ordered tasks, T21 CategoryTray + trigger (+3 more)

### Community 60 - "Chips & Gallery Sheet"
Cohesion: 0.24
Nodes (5): styles, galleryCopy, Chip(), Props, styles

### Community 61 - "Demo Instructors · Decisions"
Cohesion: 0.42
Nodes (9): Demo sign-in: Omar, code 111111 hosted / 482917 local and CI; instructors Yasmine and Nour, instructors.user_id column, Instructor journey gate (Messages and Profile tab bar, D69), R1.2 Instructor sign-in for chat (instructors.user_id; Messages and Profile tabs), T3: Seed and push; instructors see Messages and Profile (done, D69, D70), instructors.user_id column (unique, auth.users, on delete set null), demo_instructors.sql (demo instructor sign-ins and demo chat), Demo thread Omar and Nour (two messages) (+1 more)

### Community 62 - "Gallery · Design"
Cohesion: 0.20
Nodes (9): Maestro gallery E2E flow, Gallery flow: Arabic/RTL screenshots, 14. Sample content (seed data), Monorepo layout (apps/mobile, packages/tokens, supabase), Testing strategy (Jest+RNTL, Maestro, manual device), R1 Repo and toolchain, R9 Gallery screen, T12 Gallery shell (+1 more)

### Community 63 - "Mobile Dev Dependencies"
Cohesion: 0.20
Nodes (10): devDependencies, eslint, eslint-config-expo, jest, jest-expo, prettier, @testing-library/react-native, @types/jest (+2 more)

### Community 64 - " Layout · Usetheme"
Cohesion: 0.24
Nodes (9): AppToast(), BRAND_FONTS, RootLayout(), RootNavigator(), styles, useApplyThemeOverride(), useSheetOptions(), useToast (+1 more)

### Community 65 - "Testing Strategy & Monorepo"
Cohesion: 0.36
Nodes (9): matchesSearch(), useMessages(), R1 chat (text, realtime, unread, typing, read receipts), R1.3 Messages tab thread list, R1.4 Messages tab unread badge, R1.5 Chat screen (bubbles, next-booking card), R1.7 Text only, 2,000 characters, R1.9 Message entry points Phase 1 hid (+1 more)

### Community 66 - "Design Handoff 2"
Cohesion: 0.20
Nodes (10): Button, Chip, 5. Components, Confirmation ring, Date tile, Day picker, Instructor card, One primary action per screen (+2 more)

### Community 67 - "Tokens Package Manifest"
Cohesion: 0.20
Nodes (9): main, name, private, scripts, check, generate, test, type (+1 more)

### Community 68 - "Base TypeScript Config"
Cohesion: 0.20
Nodes (9): compilerOptions, esModuleInterop, module, moduleResolution, noUncheckedIndexedAccess, resolveJsonModule, skipLibCheck, strict (+1 more)

### Community 69 - "Glass Chrome Specs (Tabs, Sheets)"
Cohesion: 0.36
Nodes (7): Bottom action bar, Navigation bar (glass capsule), Sheets, 4.4 Signature glass components, Tab bar (floating glass capsule), R7 Primitives P1-P21, T19 TabBar with minimise

### Community 70 - "Phase Boundaries & Skills 2"
Cohesion: 0.25
Nodes (5): Working agreement, DESIGN_HANDOFF.md (source of truth), Required skills: spec-driven-development, graphify, ponytail, Boundaries, Phase 2 boundaries (always / ask first / never)

### Community 71 - "Theme Tokens & Basics Tests"
Cohesion: 0.25
Nodes (7): blur, dark, radius, shadow, space, touch, type

### Community 72 - "Category Tray & Hand-set Tokens"
Cohesion: 0.25
Nodes (7): component, font, homeIndicator, icon, layout, motion, tray

### Community 74 - "Shell Test · Appearance"
Cohesion: 0.29
Nodes (6): AppearanceSheet(), LanguageSheet(), SignOutSheet(), Profile(), mockParams, mockSignOut

### Community 75 - "Design Handoff · Gallery"
Cohesion: 0.47
Nodes (6): Gallery flow: Reduce Transparency / Increase Contrast screenshots, 4.3 Fallbacks, 4. Materials and the rules of Liquid Glass (superseded: no glass, D82), Glass decision table (GlassView / BlurView / frosted), R6 Glass material primitive, T11 Glass + GlassGroup + Icon

### Community 76 - "Mobile npm Scripts"
Cohesion: 0.33
Nodes (6): scripts, android, lint, start, test, typecheck

### Community 77 - "Credit · Credit Test"
Cohesion: 0.33
Nodes (4): CreditHistory(), creditSubtitle(), creditTitle(), mockLines

### Community 78 - "Lint Config"
Cohesion: 0.40
Nodes (4): { defineConfig }, expoConfig, eslint, eslint-config-expo

### Community 79 - "Package"
Cohesion: 0.50
Nodes (4): jest, preset, resolver, setupFiles

### Community 81 - "Design Handoff 2 3"
Cohesion: 0.50
Nodes (4): Four categories (Hobbies, Sports, Education, Languages), Hobbies-first, 1. Product in one page, Roles: Learner, Instructor, Ops admin

## Ambiguous Edges - Review These
- `Gallery flow: Arabic/RTL screenshots` → `setLanguage RTL switch (forceRTL + reload)`  [AMBIGUOUS]
  apps/mobile/e2e/gallery.yaml · relation: conceptually_related_to

## Knowledge Gaps
- **63 isolated node(s):** `expo`, `supabase`, `Inputs`, `Phase 2 capability map (data2, chat, ratings, favourites, map, recurring, calendar, credit-history, e2e2)`, `e2e screen recording artifact upload` (+58 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 598 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Decisions log (DECISIONS.md)` connect `Decisions · Agents` to `Brand · Design Handoff`, `Design Tokens Pipeline`, `Ar App Strings · Tasks`, `Testing Strategy & Monorepo`, `Phase Boundaries & Skills 2`, `CI Jobs`, `Review, Pay & Confirmed`, `Working Agreement & Phase 1 Design`, `Review, Pay & Confirmed 2`, `CI Jobs & Checks`, `Design · Package`, `Decisions · Requirements`, `Product · Requirements`, `Category Tray & Explore Specs`, `Demo Instructors · Decisions`, `Gallery · Design`, `Explore, Map & Calendar Specs`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **What connects `expo`, `supabase`, `Inputs` to the rest of the system?**
  _63 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Phone Sign-up & Verify` be split into smaller, more focused modules?**
  _Cohesion score 0.07636363636363637 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `Avatar · Datebutton` to `Phone Sign-up & Verify`, `Icon · Card`, `Selection Lens & Segmented Control`, `Bookings Filter & Types`, `Index · Usetheme`, `T · Timeslots`, `Ui · Account`, `Rules · Workshop Test`, `Chat Requirements & Screens`, `i18n Keys`, `Walkthrough App, Booking & Checkout`, `Auth · Favourites`, `Checkout · Reminders`, `Home Data & Time Rules`, `Mobile Package Manifest`, `Confirmed & Checkout Tests`, `Avatar · Bottomactionbar`, `Instructor Profile Data`, `Root Layout & Query Client`, `Seed Data & Gallery Copy`, `Analytics · Supabase`, `Chips & Gallery Sheet`, ` Layout · Usetheme`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **Should `Brand · Design Handoff` be split into smaller, more focused modules?**
  _Cohesion score 0.04965920155793573 - nodes in this community are weakly interconnected._
- **Why does `D89: Walkthrough UX pass (Times day pills, Notice tick/cross, muted placeholders, stamp dates, unbookable catalogue items say so, real session and instructor named, initials for real instructors)` connect `Decisions · Prototype Transition` to `Ui · Account`, `Walkthrough App, Booking & Checkout`, `Checkout · Reminders`, `Brand · Design Handoff`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Gallery flow: Arabic/RTL screenshots` and `setLanguage RTL switch (forceRTL + reload)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._