# Graph Report - Coaching app  (2026-12-18)

## Corpus Check
- 6 files · ~180,083 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2031 nodes · 6544 edges · 87 communities (81 shown, 6 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 483 edges (avg confidence: 0.86)
- Token cost: 60,000 input · 6,000 output

## Community Hubs (Navigation)
- T · Timeslots
- Phone Sign-up & Verify
- Plan · Manual Test
- Ar App Strings · Tasks
- Ui · Account
- T · Composer
- Decisions · Agents
- Chat Requirements & Screens
- Analytics · Supabase
- Phase2 · Decisions
- Bookings Filter & Types
- Selection Lens & Segmented Control
- Index · Back
- Avatar · Bottomactionbar
- Paymob
- CI Jobs & Checks
- Review, Pay & Confirmed
- Decisions · Prototype Transition
- Timeslots · Index
- Walkthrough App, Booking & Checkout
- Mobile Runtime Dependencies
- Instructor Profile Data
- Mybookings · Manage Test
- Mobile Package Manifest
- Icon · Card
- Onboarding Screens
- Rules · Workshop Test
- Gallery · Preferences Test
- Phase 1 Design: Auth, Payments & Boundaries
- Expo App Config
- Explore, Map & Calendar Specs
- Root Layout & Query Client
- Checkout · Reminders
- Phase 1 Requirements & Decisions
- App Shape, Auth & Journey Gate
- Home Data & Time Rules
- Design · 20261106130000 Engagement Functions
- Testing Strategy & Monorepo
- Confirmed & Checkout Tests
- Explore · Package
- Root Package & Scripts
- Auth · Favourites
- Realtime
- 20261106120000 Engagement · Requirements
- CI Jobs
- Design Tokens Pipeline
- Product Overview (Handoff)
- Review, Pay & Confirmed 2
- Review, Pay & Confirmed 2 3
- Home Data & Time Rules 2
- Settings & Accessibility
- Phase 0 Report & Requirements
- Phase 0 Arabic, CI & Theme Plumbing
- Design · Package
- Chatbubble · Typingdots
- Reminders · Reminders Test
- Design · Gallery
- Token Generator Script
- Concurrency
- Mobile TypeScript Config
- Product · Requirements
- Tokens Test · Generate
- Seed Data & Gallery Copy
- Demo Instructors · Decisions
- Mobile Dev Dependencies
- Design Handoff 2
- Tokens Package Manifest
- Base TypeScript Config
- Handoff Chrome Specs
- Engagement Schema & CI Database Job
- Payments & Open Questions
- Theme Tokens & Basics Tests
- Category Tray & Hand-set Tokens
- Mobile npm Scripts
- Shell Test · Appearance
- Credit · Credit Test
- Decisions · Icons
- Glasslens · Package
- Account
- Design Handoff · Gallery
- Tokens Test · Generate 2
- Package
-  Layout
-  Layout 2
- Deno Config

## God Nodes (most connected - your core abstractions)
1. `react-native` - 117 edges
2. `T()` - 109 edges
3. `useTheme()` - 90 edges
4. `Decisions log (DECISIONS.md)` - 90 edges
5. `react` - 63 edges
6. `Arabic app strings to translate` - 52 edges
7. `Icon()` - 51 edges
8. `react-i18next` - 50 edges
9. `expo-router` - 44 edges
10. `useLang()` - 42 edges

## Surprising Connections (you probably didn't know these)
- `Settings page (walkthrough look): account card or Guest, App credit with history, My bookings, Privacy (usage-data switch, Download my data), Help (Contact support, version), Sign out and Delete account behind confirmation pages` --semantically_similar_to--> `CreditHistory()`  [INFERRED] [semantically similar]
  docs/DECISIONS.md → apps/mobile/src/archived/credit.tsx
- `ThreadRow()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/ui/ThreadRow.tsx → docs/DECISIONS.md
- `ChatBubble()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/ui/ChatBubble.tsx → docs/DECISIONS.md
- `Chat strings (reply, notifications, screen reader)` --references--> `ChatBubble()`  [INFERRED]
  docs/translations/ar-app-strings.md → apps/mobile/src/ui/ChatBubble.tsx
- `Composer()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/ui/Composer.tsx → docs/DECISIONS.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Booking and payment pipeline** — specs_phase_1_design_book, specs_phase_1_design_apply_promo, specs_phase_1_design_create_checkout, specs_phase_1_design_payment_webhook, specs_phase_1_design_payment_provider, specs_phase_1_design_cancel_booking, specs_phase_1_design_refund, specs_phase_1_design_release_expired_holds, specs_phase_1_requirements_r6, specs_phase_1_requirements_r7, specs_phase_1_requirements_r8 [EXTRACTED 1.00]
- **Dock icon fix via embedded data URIs** — docs_decisions_d93, apps_mobile_src_walkthrough_icons, apps_mobile_scripts_embed_icons, apps_mobile_src_walkthrough_ui_dock, apps_mobile_src_walkthrough_ui_icon [EXTRACTED 1.00]
- **D94 look-only Apple/Google sign-in until launch** — docs_decisions_d94, docs_decisions_outlined_provider_pills, docs_decisions_provider_coming_soon, apps_mobile_src_walkthrough_account_signin, docs_decisions_d94_go_live_reminder [EXTRACTED 1.00]
- **Chat RLS model (membership, own markers, server time)** — supabase_migrations_20261106120000_engagement_threads, supabase_migrations_20261106120000_engagement_messages, supabase_migrations_20261106120000_engagement_thread_reads, supabase_migrations_20261106120000_engagement_is_thread_member, supabase_migrations_20261106120000_engagement_my_instructor_id, supabase_migrations_20261106120000_engagement_my_threads [EXTRACTED 1.00]
- **Khatwa rebrand (D82, plan, BRAND.md tokens, design system)** — docs_decisions_d82, specs_rebrand_plan, docs_brand, claude_khatwa_design_system, docs_brand_khatwa_brand_book, docs_design_handoff_khatwa_note [EXTRACTED 1.00]
- **Owner revision: D54 specified as R11 items** — docs_decisions_d54, specs_phase_1_requirements_r11, specs_phase_1_requirements_r11_1, specs_phase_1_requirements_r11_5, specs_phase_1_requirements_r11_9, specs_phase_1_requirements_r11_12 [EXTRACTED 1.00]
- **Weekly series functions (book_series, cancel every week, reschedule leaves series)** — supabase_migrations_20261106130000_engagement_functions_book_series, supabase_migrations_20261106130000_engagement_functions_cancel_booking, supabase_migrations_20261106130000_engagement_functions_reschedule_booking, supabase_migrations_20261106130000_engagement_functions_my_bookings, supabase_tests_database_08_series_test [EXTRACTED 1.00]
- **Product record: who, why, how** — apps_mobile_product_users, apps_mobile_product_purpose, apps_mobile_product_positioning, apps_mobile_product_principles [INFERRED 0.75]
- **Glass material spec to implementation** — docs_design_handoff_liquid_glass, docs_design_handoff_glass_fallbacks, specs_phase_0_design_glass_decision_table, specs_phase_0_tasks_t11, docs_decisions_d16, docs_decisions_d17 [INFERRED 0.85]
- **Khatwa flat look (no glass, shadows or status colours)** — docs_brand_no_effects, docs_brand_status_without_colour, docs_decisions_khatwa_flat_tab_bar, specs_rebrand_plan_k4, specs_rebrand_plan_k5 [INFERRED 0.85]
- **New look: purple and gold with departures board** — specs_phase_1_tasks_t23, apps_mobile_design, docs_decisions_d55, docs_decisions_d58, apps_mobile_design_departures_board [INFERRED 0.85]
- **Weekly series flow (book, pay, cancel every week)** — specs_phase_2_requirements_r5, specs_phase_2_design_book_series, specs_phase_2_design_series_payments, specs_phase_2_design_cancel_booking_every_week, apps_mobile_e2e_phase2_book_two_weeks, apps_mobile_e2e_phase2_cancel_every_week [INFERRED 0.85]

## Communities (87 total, 6 thin omitted)

### Community 0 - "T · Timeslots"
Cohesion: 0.05
Nodes (72): styles, DEMO_BASE, FLAGS, SLOTS, styles, THEMES, WEEK, Scheme (+64 more)

### Community 1 - "Phone Sign-up & Verify"
Cohesion: 0.08
Nodes (67): styles, styles, REASONS, styles, styles, styles, TFn, styles (+59 more)

### Community 2 - "Plan · Manual Test"
Cohesion: 0.05
Nodes (61): Playfair Display display font, Step screenshots saved to e2e-output/shots (p1-01..p1-20), 18. Dark mode (navy ground): every tab photographed, All Round Gothic trial fonts (git-ignored, made by strip-demo-glyphs.py), Khatwa brand tokens (docs/BRAND.md), All Round Gothic (Demi headlines, Book body), Boldye typeface, logo only (ships as picture), brand #0064a2 (blue 70% + navy 30%) for solid fills and text (+53 more)

### Community 3 - "Ar App Strings · Tasks"
Cohesion: 0.06
Nodes (52): Phase 1 Maestro journey (R10.1), 5. Book soonest 1:1 oud time, 7. Both in Bookings, 3. Category tray, 2. Sign up and verify, land on Home, Capabilities and constraints, Groups and level-label migrations pushed to hosted project, T23 four UI fixes (nav fade, fact tiles, dark thumb, Home capital) (+44 more)

### Community 4 - "Ui · Account"
Cohesion: 0.13
Nodes (48): authMessage(), CreditLine, creditTitle(), Row(), Settings(), SignIn(), perform(), send() (+40 more)

### Community 5 - "T · Composer"
Cohesion: 0.09
Nodes (38): styles, styles, styles, useOrigin(), useTheme(), Composer(), Props, styles (+30 more)

### Community 6 - "Decisions · Agents"
Cohesion: 0.05
Nodes (17): Mobile AGENTS.md (Expo agent guide), EAS build/submit/update, PRODUCT.md (product record), Accessibility & inclusion, Brand commitments: Khatwa (formerly Coach For All), slogan "Every interest starts with a step.", Evidence on hand, Platform: iPhone-first, adaptive, Positioning (+9 more)

### Community 7 - "Chat Requirements & Screens"
Cohesion: 0.06
Nodes (44): Chat(), INSTRUCTOR_TABS, ORDER, ROUTE, Messages(), useMyInstructorId(), byActivity(), contextLine() (+36 more)

### Community 8 - "Analytics · Supabase"
Cohesion: 0.08
Nodes (32): ready, setTracking(), tracking(), signInWithApple(), exportMyData(), supabase, supabaseConfigured, help() (+24 more)

### Community 9 - "Phase2 · Decisions"
Cohesion: 0.08
Nodes (31): helper.sh script, Phase 2 Maestro journey additions (R8.1), Explore scroll to Nour waits up to 3 minutes (slow CI emulator), 11. Favourite Nour from Explore, 16. Nour in Profile Favourites, 12. Message Nour; reply arrives live, 17. Sign out sheet fits its content; Stay signed in keeps the session, Android tab bar returns on landing on a tab (+23 more)

### Community 10 - "Bookings Filter & Types"
Cohesion: 0.07
Nodes (37): BookingDetail(), BookingsFilter(), CancelSheet(), Reschedule(), Bookings(), ACTIVE, BookingKind, bookingPolicy() (+29 more)

### Community 11 - "Selection Lens & Segmented Control"
Cohesion: 0.09
Nodes (22): Props, styles, Glass(), Props, flat(), GlassLens(), useGlassLens(), styles (+14 more)

### Community 12 - "Index · Back"
Cohesion: 0.08
Nodes (30): onTab(), Screen, Tab, Walkthrough(), access(), arrive(), follow(), load() (+22 more)

### Community 13 - "Avatar · Bottomactionbar"
Cohesion: 0.12
Nodes (28): styles, styles, dateFormat(), formatClock(), formatDayMonth(), formatDayOfMonth(), formatDistance(), formatFullDate() (+20 more)

### Community 14 - "Paymob"
Cohesion: 0.11
Nodes (20): demo, fake, sample, at(), env(), HMAC_FIELDS, hmacSha512(), hmacString() (+12 more)

### Community 15 - "CI Jobs & Checks"
Cohesion: 0.08
Nodes (22): 15. Rate the finished 1:1 from Past, Khatwa app (formerly Coach For All), Khatwa Design System artifact (visual source of truth), Phase 2 waiting at the Phase 3 gate (draft specs/phase-3 on approval), Project Map page (build-data.mjs, republished artifact), Khatwa rebrand before Phase 3 (D82, tasks K1-K9), Cancel sheet fits its content (fitToContents), Working agreement (+14 more)

### Community 16 - "Review, Pay & Confirmed"
Cohesion: 0.10
Nodes (22): The Glass Is Apple's Rule, Navigation (native tabs, glass), 1. Onboarding: Categories, Interests, Levels, Where (no "who for" since D80), Operating context: categories, journey, rules, GlassLens / useGlassLens, NativeTabs (Apple tab bar), Floating TabBar, Segmented control (+14 more)

### Community 17 - "Decisions · Prototype Transition"
Cohesion: 0.11
Nodes (27): Walkthrough e2e journey (Maestro): setup, Saved, book Wheel-throwing taster at 11:00, sign in, pay, confirmed, stamp(), when(), Times(), Navy leads: primary buttons and links navy, Process Blue for marks only, Walkthrough rules (D86-D92): navy leads, build from walkthrough/ui pieces, stamp()/when() dates, one history stack, help/privacy/sign-in, Settings behind the cog, no dead ends, Visual check on web (EXPO_PUBLIC_E2E=1 expo start --web, react-native-web installed --no-save, never committed), Walkthrough look (light mode, white surfaces, navy #001e43 text and buttons, Process Blue #0082cb accents, 6.2cqw padding, pills) (+19 more)

### Community 18 - "Timeslots · Index"
Cohesion: 0.09
Nodes (22): styles, LANGS, styles, ar, en, galleryCopy, keys(), missingArabicKeys() (+14 more)

### Community 19 - "Walkthrough App, Booking & Checkout"
Cohesion: 0.09
Nodes (31): catalog, categories, formats, icons, languageSymbols, teacherPhotos, teachers, category() (+23 more)

### Community 20 - "Mobile Runtime Dependencies"
Cohesion: 0.06
Nodes (32): dependencies, @cfa/tokens, expo, expo-apple-authentication, expo-blur, expo-calendar, expo-constants, expo-font (+24 more)

### Community 21 - "Instructor Profile Data"
Cohesion: 0.08
Nodes (23): InstructorProfile(), Workshop(), BookDraft, BookOffering, repeatTexts(), useBookDraft, useBookOptions(), bookableAfter() (+15 more)

### Community 22 - "Mybookings · Manage Test"
Cohesion: 0.12
Nodes (27): track(), signOut(), cancelBooking(), rescheduleBooking(), deleteMyAccount(), canRate(), rateBooking(), useMyRatings() (+19 more)

### Community 23 - "Mobile Package Manifest"
Cohesion: 0.07
Nodes (26): { defineConfig }, expoConfig, main, name, private, version, @cfa/tokens, eslint (+18 more)

### Community 24 - "Icon · Card"
Cohesion: 0.11
Nodes (21): styles, THEMES, styles, KINDS, styles, TIMES, styles, WHEN (+13 more)

### Community 25 - "Onboarding Screens"
Cohesion: 0.10
Nodes (24): Welcome(), Categories(), Interests(), Levels(), WhoWhereScreen(), Area, Discipline, Draft (+16 more)

### Community 26 - "Rules · Workshop Test"
Cohesion: 0.10
Nodes (24): Book(), days, mockData, mockParams, now, listTime(), cairoDay(), cairoHM() (+16 more)

### Community 27 - "Gallery · Preferences Test"
Cohesion: 0.12
Nodes (17): Preferences(), RateSheet(), mockSave, mockRpc, Gallery(), i18n, A11yFlag, Settings (+9 more)

### Community 28 - "Phase 1 Design: Auth, Payments & Boundaries"
Cohesion: 0.12
Nodes (25): Review & pay "Use my app credit" switch, Phase 1 technical design, App shape and routes, Auth (Supabase phone OTP), Boundaries, Component library, create-checkout Edge Function, demo-pay Edge Function (+17 more)

### Community 29 - "Expo App Config"
Cohesion: 0.08
Nodes (25): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, predictiveBackGestureEnabled, typedRoutes (+17 more)

### Community 30 - "Explore, Map & Calendar Specs"
Cohesion: 0.14
Nodes (23): 13. Book her 1:1 for two weeks (Repeat weekly), addToCalendar(), Add to calendar strings (3), Explore map strings (7), Weekly series strings (Repeat weekly, Cancel every week) (14), expo-calendar (createEventInCalendarAsync), Floating map/list IconButton on Explore (D68), What Phase 2 built (chat, ratings, favourites, map, series, calendar, credit history) (+15 more)

### Community 31 - "Root Layout & Query Client"
Cohesion: 0.11
Nodes (20): faces, AppToast(), BRAND_FONTS, RootLayout(), RootNavigator(), styles, useApplyThemeOverride(), useSheetOptions() (+12 more)

### Community 32 - "Checkout · Reminders"
Cohesion: 0.12
Nodes (22): MY_BOOKING_COLUMNS, applyPromo(), Booking, BookingErrorKey, demoPay(), KNOWN, Method, placeBooking() (+14 more)

### Community 33 - "Phase 1 Requirements & Decisions"
Cohesion: 0.10
Nodes (21): Home surface brief (app-wide look, T23), Booking card, Bookings Filter sheet, Explore Filters sheet, Archived Impeccable mocks (apps/mobile/.impeccable/mocks/), MonthCalendar, Bookings strings (41), Explore, Filters and Sort strings (43) (+13 more)

### Community 34 - "App Shape, Auth & Journey Gate"
Cohesion: 0.18
Nodes (22): cancel-confirm test ID, 8. Cancel with refund as app credit, 9. Cancel without refund (within 24 h), 10. Refund shows as app credit on Profile, 14. Cancel every week (1,300 EGP credit), Migration 20261105120000_app_credit.sql, Cancel sheet credit wording ("Cancel and get N EGP credit"), Profile app credit row (+14 more)

### Community 35 - "Home Data & Time Rules"
Cohesion: 0.09
Nodes (20): FiltersSheet(), SORTS, SortSheet(), styles, Explore(), activeFilterCount(), DEFAULT_FILTERS, OfferingPrice (+12 more)

### Community 36 - "Design · 20261106130000 Engagement Functions"
Cohesion: 0.14
Nodes (22): Last seat goes to one of 20 bookings step, supabase job (db reset, lint, pgTAP), apply_promo() SQL function, book() SQL function, Booking ref CFA-#####, my_bookings view, Pure rules in data/rules.ts, release_expired_holds() (+14 more)

### Community 37 - "Testing Strategy & Monorepo"
Cohesion: 0.16
Nodes (18): Live chat Realtime test step (supabase/tests/realtime.mjs), useMessages(), Testing and CI, Realtime channels (thread:<id> per chat + app-wide messages subscription), scripts/realtime-test.mjs two-client Realtime check, Phase 2 testing and CI, R1 chat (text, realtime, unread, typing, read receipts), R1.10 New-message phone notifications like reminders (revised D74) (+10 more)

### Community 38 - "Confirmed & Checkout Tests"
Cohesion: 0.11
Nodes (20): Confirmed(), DemoCheckout(), RemindSheet(), styles, Review(), DEFAULT_REMINDER, REMINDER_CHOICES, booking() (+12 more)

### Community 39 - "Explore · Package"
Cohesion: 0.13
Nodes (21): Availability, byKey(), DISTANCES, ExploreState, filterPeople(), Filters, filterWorkshops(), LIVE_MAP (+13 more)

### Community 40 - "Root Package & Scripts"
Cohesion: 0.09
Nodes (21): dependencies, expo, devDependencies, supabase, engines, node, expo, name (+13 more)

### Community 41 - "Auth · Favourites"
Cohesion: 0.12
Nodes (16): SignUp(), clock(), Verify(), authErrorKey(), e164(), formatEgMobile(), isValidEgMobile(), params() (+8 more)

### Community 42 - "Realtime"
Cohesion: 0.10
Nodes (14): @supabase/supabase-js, admin, arrived, coachMsgs, got, [learner, coach, outsider], learnerMsgs, learnerReads (+6 more)

### Community 43 - "20261106120000 Engagement · Requirements"
Cohesion: 0.28
Nodes (20): favourites table, R1.1 One thread per learner and instructor (RLS), R3 favourites (heart on instructors, Profile Favourites list), T1: Engagement migration (done, CI green), 20261106120000_engagement.sql (engagement migration), bookings.series_id column + partial index, favourites table (user_id, instructor_id), is_thread_member() (RLS membership check) (+12 more)

### Community 44 - "CI Jobs"
Cohesion: 0.12
Nodes (16): CI workflow, Local Supabase with fake provider and fixture, e2e job (Maestro Phase 1 + Phase 2 journey on Android emulator), e2e screen recording artifact upload, e2e-screenshots artifact upload from e2e-shots (every journey step, light and dark, D82), edge-functions job (Deno check and tests), Emulator: API 34, swangle_indirect GPU, 4 GB, Edge Function log and bookings on failure (+8 more)

### Community 45 - "Design Tokens Pipeline"
Cohesion: 0.16
Nodes (18): Design System: Coach For All (DESIGN.md, superseded by Khatwa D82), Aubergine (#3b0a6b) action colour, Buttons (primary, secondary, plain), Cards, Chips, The Class First Rule, Departures board (signature), Creative North Star: The evening class board (+10 more)

### Community 46 - "Product Overview (Handoff)"
Cohesion: 0.13
Nodes (18): Coach For All design handoff (behaviour source; visuals superseded by Khatwa D82), 12. Accessibility, 6.1 App map, Four categories (Hobbies, Sports, Education, Languages), 6.3 Category icons, 11. Content style, 10. Data model, Hobbies-first (+10 more)

### Community 47 - "Review, Pay & Confirmed 2"
Cohesion: 0.16
Nodes (14): 4. Book two workshop seats, Book screen, Migration 20261114120000_descope_kids (unpublishes kids sessions), family_members table and book() kids rules kept dormant, group_level_labels data migration, Group page, Reschedule screen, pgTAP 12_descope_kids (+6 more)

### Community 48 - "Review, Pay & Confirmed 2 3"
Cohesion: 0.14
Nodes (14): 6. Pay by card with fake provider, Refresh bookings, seats and board after settled payment, useReminderSync, Review & pay, Booking errors strings (4), Confirmed strings (19), Demo payment strings (5), Remind me sheet strings (6) (+6 more)

### Community 49 - "Home Data & Time Rules 2"
Cohesion: 0.18
Nodes (15): Home(), cairo(), cairoDaysUntil(), Departure, distanceKm(), greetingPeriod(), GroupSessionRow, MyBookingRow (+7 more)

### Community 50 - "Settings & Accessibility"
Cohesion: 0.15
Nodes (12): Favourites(), Interest, Level, useArea(), clients, mockWrite, useFavouriteCards(), useFavouriteIds() (+4 more)

### Community 51 - "Phase 0 Report & Requirements"
Cohesion: 0.17
Nodes (14): checks job (lint, typecheck, tests, tokens), Phase 0 report, Phase 0 [OPEN] items (Arabic copy, final copy, provisional values), Phase 0 requirements, Category Tray (R8, handoff 6.2), Lint rule rejecting colour literals outside packages/tokens, Design tokens package (packages/tokens, R4), Dev-only component gallery (R9) (+6 more)

### Community 52 - "Phase 0 Arabic, CI & Theme Plumbing"
Cohesion: 0.14
Nodes (14): Gallery flow: Arabic/RTL screenshots, 7.15 Arabic / RTL, CI design (checks + supabase jobs), setLanguage RTL switch (forceRTL + reload), R3 Supabase foundation, R5 Theme, direction and accessibility plumbing, Phase 0 ordered tasks, T10 i18n + RTL + number format (+6 more)

### Community 53 - "Design · Package"
Cohesion: 0.27
Nodes (14): react-native-maps, Phase 2 technical design, bookings.series_id column, Chat client (idempotent send, typing broadcast, mark read), data/chat.ts (threads, messages, send, realtime hooks), Engagement migration (2026111xxxxxxx_engagement.sql), MapPin custom marker, messages.reply_to (migration 20261110120000_message_replies) (+6 more)

### Community 54 - "Chatbubble · Typingdots"
Cohesion: 0.19
Nodes (10): styles, ChatBubble(), Props, styles, ConfirmationRing(), styles, Dot(), styles (+2 more)

### Community 55 - "Reminders · Reminders Test"
Cohesion: 0.19
Nodes (11): MyBooking, useMyBookings(), ReminderChoice, askReminderPermission(), REMINDED, syncReminders(), N, useReminderSync() (+3 more)

### Community 56 - "Design · Gallery"
Cohesion: 0.21
Nodes (14): Maestro gallery E2E flow, Gallery flow: Reduce Transparency / Increase Contrast screenshots, Gallery flow: open tray and pick Sports, 6.2 Category tray, Phase 0 technical design, Mac dev environment and toolchain, Monorepo layout (apps/mobile, packages/tokens, supabase), Zustand settings store (theme, category, devForce) (+6 more)

### Community 57 - "Token Generator Script"
Cohesion: 0.25
Nodes (13): brandPath, build(), camel(), cssShadow(), glassShadow(), leadingNumber(), outPath, root (+5 more)

### Community 58 - "Concurrency"
Cohesion: 0.15
Nodes (10): b64(), jwt(), noSeats, seriesRefused, seriesWins, starts, taken, week0 (+2 more)

### Community 59 - "Mobile TypeScript Config"
Cohesion: 0.15
Nodes (11): compilerOptions, allowImportingTsExtensions, noUncheckedIndexedAccess, paths, strict, types, extends, include (+3 more)

### Community 60 - "Product · Requirements"
Cohesion: 0.18
Nodes (12): Atomic slot and seat holds, Booking reference CFA-#####, 7.11 Bookings, 9. Business rules, Cancellation rule (24 h), Members' Circle, 14. Sample content (seed data), R9 Gallery screen (+4 more)

### Community 61 - "Tokens Test · Generate"
Cohesion: 0.18
Nodes (7): config, fs, { getDefaultConfig }, path, dir, lines, expo

### Community 62 - "Seed Data & Gallery Copy"
Cohesion: 0.27
Nodes (9): nour, photoWalk, seedFor(), text, wheelTaster, when(), yasmine, Instructor (+1 more)

### Community 63 - "Demo Instructors · Decisions"
Cohesion: 0.42
Nodes (9): Demo sign-in: Omar, code 111111 hosted / 482917 local and CI; instructors Yasmine and Nour, instructors.user_id column, Instructor journey gate (Messages and Profile tab bar, D69), R1.2 Instructor sign-in for chat (instructors.user_id; Messages and Profile tabs), T3: Seed and push; instructors see Messages and Profile (done, D69, D70), instructors.user_id column (unique, auth.users, on delete set null), demo_instructors.sql (demo instructor sign-ins and demo chat), Demo thread Omar and Nour (two messages) (+1 more)

### Community 64 - "Mobile Dev Dependencies"
Cohesion: 0.20
Nodes (10): devDependencies, eslint, eslint-config-expo, jest, jest-expo, prettier, @testing-library/react-native, @types/jest (+2 more)

### Community 65 - "Design Handoff 2"
Cohesion: 0.20
Nodes (10): Button, Chip, 5. Components, Confirmation ring, Date tile, Day picker, Instructor card, One primary action per screen (+2 more)

### Community 66 - "Tokens Package Manifest"
Cohesion: 0.20
Nodes (9): main, name, private, scripts, check, generate, test, type (+1 more)

### Community 67 - "Base TypeScript Config"
Cohesion: 0.20
Nodes (9): compilerOptions, esModuleInterop, module, moduleResolution, noUncheckedIndexedAccess, resolveJsonModule, skipLibCheck, strict (+1 more)

### Community 68 - "Handoff Chrome Specs"
Cohesion: 0.28
Nodes (9): 7.8 Book (1:1, group, kids), 7.5 Explore, 7.4 Home (per category), Payment methods (card, pay at the venue), 7.9 Review & pay, 7. Screens, Paymob payment gateway proposal, R5.3 Explore (+1 more)

### Community 69 - "Engagement Schema & CI Database Job"
Cohesion: 0.39
Nodes (9): Rate sheet strings (11), rate_booking() SQL function, reviews table, R2 ratings (Rate sheet on completed bookings), R2.3 Instructor average and count update at once, R2.4 Cancelled bookings can't be rated (child rating dropped, D80), reviews table (one per booking, 1-5 stars, body <= 1000), rate_booking() (one rating per completed booking, moves instructor average) (+1 more)

### Community 70 - "Payments & Open Questions"
Cohesion: 0.36
Nodes (7): Bottom action bar, Navigation bar (glass capsule), Sheets, 4.4 Signature glass components, Tab bar (floating glass capsule), R7 Primitives P1-P21, T19 TabBar with minimise

### Community 71 - "Theme Tokens & Basics Tests"
Cohesion: 0.25
Nodes (7): blur, dark, radius, shadow, space, touch, type

### Community 72 - "Category Tray & Hand-set Tokens"
Cohesion: 0.25
Nodes (7): component, font, homeIndicator, icon, layout, motion, tray

### Community 73 - "Mobile npm Scripts"
Cohesion: 0.29
Nodes (7): scripts, android, lint, start, start:tunnel, test, typecheck

### Community 75 - "Shell Test · Appearance"
Cohesion: 0.29
Nodes (6): AppearanceSheet(), LanguageSheet(), SignOutSheet(), Profile(), mockParams, mockSignOut

### Community 76 - "Credit · Credit Test"
Cohesion: 0.29
Nodes (5): CreditHistory(), creditSubtitle(), creditTitle(), CreditLine, mockLines

### Community 77 - "Decisions · Icons"
Cohesion: 0.33
Nodes (5): icons, cd apps/mobile && npm run start:tunnel (Expo Go on any network, D93), D93: Walkthrough icons embedded as data URIs; Expo tunnel for Expo Go on any network, Walkthrough icons embedded as PNG data URIs (icons.ts generated by embed-icons.mjs from assets/walkthrough/icon-*.png), npm run start:tunnel: Metro through Expo tunnel (global @expo/ngrok) so Expo Go opens the app from any network

### Community 78 - "Glasslens · Package"
Cohesion: 0.40
Nodes (4): Lens, styles, react-native-gesture-handler, react-native-worklets

### Community 79 - "Account"
Cohesion: 0.80
Nodes (5): Booking(), check(), demo(), pay(), perform()

### Community 80 - "Design Handoff · Gallery"
Cohesion: 0.60
Nodes (5): 4.3 Fallbacks, 4. Materials and the rules of Liquid Glass (superseded: no glass, D82), Glass decision table (GlassView / BlurView / frosted), R6 Glass material primitive, T11 Glass + GlassGroup + Icon

### Community 82 - "Package"
Cohesion: 0.50
Nodes (4): jest, preset, resolver, setupFiles

## Ambiguous Edges - Review These
- `Gallery flow: Arabic/RTL screenshots` → `setLanguage RTL switch (forceRTL + reload)`  [AMBIGUOUS]
  apps/mobile/e2e/gallery.yaml · relation: conceptually_related_to

## Knowledge Gaps
- **67 isolated node(s):** `@cfa/tokens`, `expo-blur`, `expo-glass-effect`, `expo-localization`, `jest` (+62 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 611 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Decisions log (DECISIONS.md)` connect `Decisions · Agents` to `Phase 1 Requirements & Decisions`, `Plan · Manual Test`, `Ar App Strings · Tasks`, `App Shape, Auth & Journey Gate`, `Testing Strategy & Monorepo`, `Analytics · Supabase`, `Phase2 · Decisions`, `CI Jobs`, `Design Tokens Pipeline`, `CI Jobs & Checks`, `Review, Pay & Confirmed`, `Review, Pay & Confirmed 2 3`, `Review, Pay & Confirmed 2`, `Phase 0 Arabic, CI & Theme Plumbing`, `Explore, Map & Calendar Specs`, `Demo Instructors · Decisions`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **What connects `@cfa/tokens`, `expo-blur`, `expo-glass-effect` to the rest of the system?**
  _67 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `T · Timeslots` be split into smaller, more focused modules?**
  _Cohesion score 0.05194805194805195 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `Icon · Card` to `T · Timeslots`, `Phone Sign-up & Verify`, `Ui · Account`, `T · Composer`, `Chat Requirements & Screens`, `Analytics · Supabase`, `Selection Lens & Segmented Control`, `Index · Back`, `Avatar · Bottomactionbar`, `Timeslots · Index`, `Instructor Profile Data`, `Mybookings · Manage Test`, `Mobile Package Manifest`, `Gallery · Preferences Test`, `Root Layout & Query Client`, `Checkout · Reminders`, `Home Data & Time Rules`, `Confirmed & Checkout Tests`, `Explore · Package`, `Chatbubble · Typingdots`, `Seed Data & Gallery Copy`, `Glasslens · Package`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `Phone Sign-up & Verify` be split into smaller, more focused modules?**
  _Cohesion score 0.08483676975945018 - nodes in this community are weakly interconnected._
- **Why does `D92: Settings journey behind a cog on the learning profile (replaces the Account page; account card or Guest, app credit and history, My bookings, privacy, help, sign out, delete account)` connect `Analytics · Supabase` to `Phone Sign-up & Verify`, `Ar App Strings · Tasks`, `Ui · Account`, `Decisions · Agents`, `Index · Back`, `Avatar · Bottomactionbar`, `Decisions · Icons`, `Decisions · Prototype Transition`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Gallery flow: Arabic/RTL screenshots` and `setLanguage RTL switch (forceRTL + reload)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._