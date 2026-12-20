# Graph Report - Coaching app  (2026-12-20)

## Corpus Check
- 4 files · ~184,572 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2063 nodes · 6751 edges · 87 communities (80 shown, 7 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 524 edges (avg confidence: 0.86)
- Token cost: 82,000 input · 9,000 output

## Community Hubs (Navigation)
- [Ref] · Button
- T · Timeslots
- [Ref] · Logo
- Ui · Mybookings
- Ar App Strings · Tasks
- Walkthrough App, Booking & Checkout
- Who Where · Button
- Decisions · Prototype Transition
- Plan · Manual Test
- T · Composer
- Auth · Account
- Review, Pay & Confirmed
- Phase2 · Decisions
- Decisions · Agents
- Chat Requirements & Screens
- Onboarding Screens
- Bookings Filter & Types
- Plan · Brand
- Favourites Test · Gallery
- Phase 1 Requirements & Decisions
- Analytics · Supabase
- Paymob
- Appearance · Language
- Decisions · Report
- Mobile Runtime Dependencies
- Decisions · Analytics
- App Shape, Auth & Journey Gate
- Phase 1 Design: Auth, Payments & Boundaries
- Expo App Config
- 20261106120000 Engagement · Requirements
- Testing Strategy & Monorepo
- Design · 20261106130000 Engagement Functions
- Mobile Package Manifest
- Rules · Workshop Test
- Explore · Package
- Product Overview (Handoff)
- Root Package & Scripts
- Explore, Map & Calendar Specs
- Realtime
- Explore Tests
- Confirmed & Checkout Tests
- Instructor Profile Data
- Home Data & Time Rules
- Design · Gallery
- Review, Pay & Confirmed 2 3
- Reminders · Reminders Test
- Design · Gallery 2
- Token Generator Script
- Concurrency
- Requirements · Chat
- Avatar · Bottomactionbar
- Mobile TypeScript Config
- Favourites · Favourites Test
- Demo Instructors · Decisions
- Tokens Test · Generate
- Root Layout & Query Client
- Phase 0 Arabic, CI & Theme Plumbing
- Mobile Dev Dependencies
-  Layout · Decisions
- Book Test · Rules
-  Layout · Usetheme
- Tokens Package Manifest
- Base TypeScript Config
- Index · Back
- Design Handoff 2
- Engagement Schema & CI Database Job
- Category Tray & Explore Specs
- Index · Mybookings
- Phase Boundaries & Skills
- Theme Tokens & Basics Tests
- Hand-set Tokens (Components, Motion)
- Mobile npm Scripts
- Product · Requirements
- Logo · Welcome
- Handoff Chrome Specs
- Lint Config
- Design Handoff · Gallery
- Tokens Test · Generate 2
- Package
- Booking
- Design Handoff
-  Layout
-  Layout 2
- Deno Config
- Categorytray · Usea11Y

## God Nodes (most connected - your core abstractions)
1. `react-native` - 118 edges
2. `T()` - 109 edges
3. `Decisions log (DECISIONS.md)` - 93 edges
4. `useTheme()` - 90 edges
5. `react` - 64 edges
6. `Arabic app strings to translate` - 52 edges
7. `Icon()` - 51 edges
8. `react-i18next` - 50 edges
9. `expo-router` - 44 edges
10. `useLang()` - 42 edges

## Surprising Connections (you probably didn't know these)
- `Settings page (walkthrough look): account card or Guest, App credit with history, My bookings, Privacy (usage-data switch, Download my data), Help (Contact support, version), Sign out and Delete account behind confirmation pages` --semantically_similar_to--> `CreditHistory()`  [INFERRED] [semantically similar]
  docs/DECISIONS.md → apps/mobile/src/archived/credit.tsx
- `matchesSearch()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/data/chat.ts → docs/DECISIONS.md
- `openChat()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/data/chat.ts → docs/DECISIONS.md
- `D72: T5 live chat (one app-wide Realtime subscription, typing broadcast)` --references--> `useChatRealtime()`  [INFERRED]
  docs/DECISIONS.md → apps/mobile/src/data/chat.ts
- `ChatBubble()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/ui/ChatBubble.tsx → docs/DECISIONS.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Booking and payment pipeline** — specs_phase_1_design_book, specs_phase_1_design_apply_promo, specs_phase_1_design_create_checkout, specs_phase_1_design_payment_webhook, specs_phase_1_design_payment_provider, specs_phase_1_design_cancel_booking, specs_phase_1_design_refund, specs_phase_1_design_release_expired_holds, specs_phase_1_requirements_r6, specs_phase_1_requirements_r7, specs_phase_1_requirements_r8 [EXTRACTED 1.00]
- **Dock icon fix via embedded data URIs** — docs_decisions_d93, apps_mobile_src_walkthrough_icons, apps_mobile_scripts_embed_icons, apps_mobile_src_walkthrough_ui_dock, apps_mobile_src_walkthrough_ui_icon [EXTRACTED 1.00]
- **D94 look-only Apple/Google sign-in until launch** — docs_decisions_d94, docs_decisions_outlined_provider_pills, docs_decisions_provider_coming_soon, apps_mobile_src_walkthrough_account_signin, docs_decisions_d94_go_live_reminder [EXTRACTED 1.00]
- **D98 single shared Dock with DockSlot placeholders** — docs_decisions_d98, apps_mobile_src_app_index, apps_mobile_src_walkthrough_ui_dock, docs_decisions_shared_dock_slot, docs_decisions_d93 [EXTRACTED 1.00]
- **Chat RLS model (membership, own markers, server time)** — supabase_migrations_20261106120000_engagement_threads, supabase_migrations_20261106120000_engagement_messages, supabase_migrations_20261106120000_engagement_thread_reads, supabase_migrations_20261106120000_engagement_is_thread_member, supabase_migrations_20261106120000_engagement_my_instructor_id, supabase_migrations_20261106120000_engagement_my_threads [EXTRACTED 1.00]
- **High-criticality journeys restored (D96)** — docs_decisions_d96, docs_decisions_messages_tab, docs_decisions_walkthrough_session_reminders, docs_decisions_first_name_step [EXTRACTED 1.00]
- **Khatwa rebrand (D82, plan, BRAND.md tokens, design system)** — docs_decisions_d82, specs_rebrand_plan, docs_brand, claude_khatwa_design_system, docs_brand_khatwa_brand_book, docs_design_handoff_khatwa_note [EXTRACTED 1.00]
- **Owner revision: D54 specified as R11 items** — docs_decisions_d54, specs_phase_1_requirements_r11, specs_phase_1_requirements_r11_1, specs_phase_1_requirements_r11_5, specs_phase_1_requirements_r11_9, specs_phase_1_requirements_r11_12 [EXTRACTED 1.00]
- **Weekly series functions (book_series, cancel every week, reschedule leaves series)** — supabase_migrations_20261106130000_engagement_functions_book_series, supabase_migrations_20261106130000_engagement_functions_cancel_booking, supabase_migrations_20261106130000_engagement_functions_reschedule_booking, supabase_migrations_20261106130000_engagement_functions_my_bookings, supabase_tests_database_08_series_test [EXTRACTED 1.00]
- **Product record: who, why, how** — apps_mobile_product_users, apps_mobile_product_purpose, apps_mobile_product_positioning, apps_mobile_product_principles [INFERRED 0.75]
- **D97 splash waits for walkthrough photos** — docs_decisions_d97, apps_mobile_src_ui_splashintro_splashintro, apps_mobile_src_app_layout_layout, apps_mobile_src_walkthrough_catalog_photos, packages_tokens_src_manual_motion, apps_mobile_src_app_layout_preloadphotos [INFERRED 0.85]
- **Glass material spec to implementation** — docs_design_handoff_liquid_glass, docs_design_handoff_glass_fallbacks, specs_phase_0_design_glass_decision_table, specs_phase_0_tasks_t11, docs_decisions_d16, docs_decisions_d17 [INFERRED 0.85]
- **Khatwa flat look (no glass, shadows or status colours)** — docs_brand_no_effects, docs_brand_status_without_colour, docs_decisions_khatwa_flat_tab_bar, specs_rebrand_plan_k4, specs_rebrand_plan_k5 [INFERRED 0.85]
- **New look: purple and gold with departures board** — specs_phase_1_tasks_t23, apps_mobile_design, docs_decisions_d55, docs_decisions_d58, apps_mobile_design_departures_board [INFERRED 0.85]
- **Weekly series flow (book, pay, cancel every week)** — specs_phase_2_requirements_r5, specs_phase_2_design_book_series, specs_phase_2_design_series_payments, specs_phase_2_design_cancel_booking_every_week, apps_mobile_e2e_phase2_book_two_weeks, apps_mobile_e2e_phase2_cancel_every_week [INFERRED 0.85]

## Communities (87 total, 7 thin omitted)

### Community 0 - "[Ref] · Button"
Cohesion: 0.08
Nodes (74): styles, styles, REASONS, styles, styles, styles, styles, TFn (+66 more)

### Community 1 - "T · Timeslots"
Cohesion: 0.05
Nodes (75): styles, DEMO_BASE, FLAGS, SLOTS, styles, THEMES, WEEK, nour (+67 more)

### Community 2 - "[Ref] · Logo"
Cohesion: 0.06
Nodes (39): useIsRTL(), Props, styles, CATEGORIES, CategoryButton(), Props, styles, ChatBubble() (+31 more)

### Community 3 - "Ui · Mybookings"
Cohesion: 0.12
Nodes (55): signOut(), useCredit(), queryClient, askReminderPermission(), CreditLine, creditTitle(), Row(), Settings() (+47 more)

### Community 4 - "Ar App Strings · Tasks"
Cohesion: 0.06
Nodes (50): 5. Book soonest 1:1 oud time, 7. Both in Bookings, 3. Category tray, 2. Sign up and verify, land on Home, Capabilities and constraints, Arabic app strings to translate, App credit strings (review, cancel, profile), Appearance sheet strings (3) (+42 more)

### Community 5 - "Walkthrough App, Booking & Checkout"
Cohesion: 0.08
Nodes (53): Gate, Screen, Tab, track(), catalog, categories, formats, icons (+45 more)

### Community 6 - "Who Where · Button"
Cohesion: 0.08
Nodes (36): styles, WHEN, styles, styles, styles, CATEGORIES, disciplineName(), useDisciplines() (+28 more)

### Community 7 - "Decisions · Prototype Transition"
Cohesion: 0.07
Nodes (42): Walkthrough e2e journey (Maestro): setup, Saved, book Wheel-throwing taster at 11:00, sign in, pay, confirmed, DockSlot(), useBack(), icons, stamp(), Dock(), Times(), Navy leads: primary buttons and links navy, Process Blue for marks only (+34 more)

### Community 8 - "Plan · Manual Test"
Cohesion: 0.07
Nodes (42): Design System: Coach For All (DESIGN.md, superseded by Khatwa D82), Aubergine (#3b0a6b) action colour, Buttons (primary, secondary, plain), Cards, Chips, The Class First Rule, Departures board (signature), Creative North Star: The evening class board (+34 more)

### Community 9 - "T · Composer"
Cohesion: 0.10
Nodes (36): styles, styles, styles, isSameCairoDay(), Composer(), Props, styles, Day (+28 more)

### Community 10 - "Auth · Account"
Cohesion: 0.07
Nodes (44): saveFirstName(), MY_BOOKING_COLUMNS, applyPromo(), Booking, cancelBooking(), demoPay(), KNOWN, Method (+36 more)

### Community 11 - "Review, Pay & Confirmed"
Cohesion: 0.06
Nodes (39): 1. Onboarding: Categories, Interests, Levels, Where (no "who for" since D80), 6. Pay by card with fake provider, Operating context: categories, journey, rules, Book screen, Migration 20261114120000_descope_kids (unpublishes kids sessions), Explore Filters sheet, family_members table and book() kids rules kept dormant, Refresh bookings, seats and board after settled payment (+31 more)

### Community 12 - "Phase2 · Decisions"
Cohesion: 0.07
Nodes (34): Local Supabase with fake provider and fixture, e2e job (Maestro Phase 1 + Phase 2 journey on Android emulator), e2e screen recording artifact upload, edge-functions job (Deno check and tests), Emulator: API 34, swangle_indirect GPU, 4 GB, Edge Function log and bookings on failure, Free disk space step, ci.sh script (+26 more)

### Community 13 - "Decisions · Agents"
Cohesion: 0.06
Nodes (16): Mobile AGENTS.md (Expo agent guide), EAS build/submit/update, PRODUCT.md (product record), Accessibility & inclusion, Brand commitments: Khatwa (formerly Coach For All), slogan "Every interest starts with a step.", Evidence on hand, Platform: iPhone-first, adaptive, Positioning (+8 more)

### Community 14 - "Chat Requirements & Screens"
Cohesion: 0.06
Nodes (42): Chat(), INSTRUCTOR_TABS, ORDER, ROUTE, Messages(), useMyInstructorId(), byActivity(), contextLine() (+34 more)

### Community 15 - "Onboarding Screens"
Cohesion: 0.07
Nodes (36): Welcome(), Categories(), Interests(), Levels(), AREA_ORDER, Pref, PREFS, styles (+28 more)

### Community 16 - "Bookings Filter & Types"
Cohesion: 0.07
Nodes (38): BookingDetail(), BookingsFilter(), KINDS, styles, TIMES, CancelSheet(), Reschedule(), Bookings() (+30 more)

### Community 17 - "Plan · Brand"
Cohesion: 0.09
Nodes (38): Step screenshots saved to e2e-output/shots (p1-01..p1-20), 18. Dark mode (navy ground): every tab photographed, All Round Gothic trial fonts (git-ignored, made by strip-demo-glyphs.py), brand #0064a2 (blue 70% + navy 30%) for solid fills and text, 3.1 Colour (Khatwa values under the old token names), control-border token (#7a8a9d / #738398; DS control-border: outlines of fields, chips, secondary buttons, time slots, switch off track), Dark mode on navy ground (#001e43), separator token = DS line (card and list edges, row dividers, tab bar edge) (+30 more)

### Community 18 - "Favourites Test · Gallery"
Cohesion: 0.08
Nodes (26): CreditHistory(), creditSubtitle(), creditTitle(), RateSheet(), CreditLine, mockLines, mockRpc, Gallery() (+18 more)

### Community 19 - "Phase 1 Requirements & Decisions"
Cohesion: 0.07
Nodes (25): Home surface brief (app-wide look, T23), The Glass Is Apple's Rule, Navigation (native tabs, glass), Android tab bar returns on landing on a tab, Booking card, Bookings Filter sheet, Departures board (Starting soon near you), GlassLens / useGlassLens (+17 more)

### Community 20 - "Analytics · Supabase"
Cohesion: 0.08
Nodes (30): SignUp(), clock(), Verify(), authErrorKey(), e164(), firstNameOf(), formatEgMobile(), isValidEgMobile() (+22 more)

### Community 21 - "Paymob"
Cohesion: 0.11
Nodes (20): demo, fake, sample, at(), env(), HMAC_FIELDS, hmacSha512(), hmacString() (+12 more)

### Community 22 - "Appearance · Language"
Cohesion: 0.08
Nodes (24): AppearanceSheet(), styles, THEMES, styles, LANGS, LanguageSheet(), styles, styles (+16 more)

### Community 23 - "Decisions · Report"
Cohesion: 0.08
Nodes (26): CI workflow, e2e-screenshots artifact upload from e2e-shots (every journey step, light and dark, D82), 17. Sign out sheet fits its content; Stay signed in keeps the session, grant_credit() ops function, MonthCalendar, refresh_demo_slots.sql demo times script, Members' Circle, Month calendar strings (4) (+18 more)

### Community 24 - "Mobile Runtime Dependencies"
Cohesion: 0.06
Nodes (32): dependencies, @cfa/tokens, expo, expo-apple-authentication, expo-blur, expo-calendar, expo-constants, expo-font (+24 more)

### Community 25 - "Decisions · Analytics"
Cohesion: 0.11
Nodes (23): ready, setTracking(), tracking(), exportMyData(), supabase, supabaseConfigured, help(), support (+15 more)

### Community 26 - "App Shape, Auth & Journey Gate"
Cohesion: 0.14
Nodes (25): cancel-confirm test ID, 8. Cancel with refund as app credit, 9. Cancel without refund (within 24 h), 10. Refund shows as app credit on Profile, 14. Cancel every week (1,300 EGP credit), Migration 20261105120000_app_credit.sql, Cancel sheet credit wording ("Cancel and get N EGP credit"), Profile app credit row (+17 more)

### Community 27 - "Phase 1 Design: Auth, Payments & Boundaries"
Cohesion: 0.13
Nodes (26): Phase 1 technical design, App shape and routes, apply_promo() SQL function, Auth (Supabase phone OTP), book() SQL function, Booking ref CFA-#####, Component library, create-checkout Edge Function (+18 more)

### Community 28 - "Expo App Config"
Cohesion: 0.08
Nodes (25): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, predictiveBackGestureEnabled, typedRoutes (+17 more)

### Community 29 - "20261106120000 Engagement · Requirements"
Cohesion: 0.22
Nodes (24): Last seat goes to one of 20 bookings step, Supabase CLI pinned to 2.121.0, supabase job (db reset, lint, pgTAP), T4: Concurrency test, favourites table, R1.1 One thread per learner and instructor (RLS), R3 favourites (heart on instructors, Profile Favourites list), T1: Engagement migration (done, CI green) (+16 more)

### Community 30 - "Testing Strategy & Monorepo"
Cohesion: 0.16
Nodes (21): Live chat Realtime test step (supabase/tests/realtime.mjs), react-native-maps, Testing and CI, Phase 2 technical design, bookings.series_id column, Chat client (idempotent send, typing broadcast, mark read), data/chat.ts (threads, messages, send, realtime hooks), Engagement migration (2026111xxxxxxx_engagement.sql) (+13 more)

### Community 31 - "Design · 20261106130000 Engagement Functions"
Cohesion: 0.15
Nodes (24): 13. Book her 1:1 for two weeks (Repeat weekly), Review & pay "Use my app credit" switch, Weekly series strings (Repeat weekly, Cancel every week) (14), my_bookings view, reschedule_booking() SQL function, book_series() SQL function (calls book() once per week), my_bookings gains series_id, reschedule_booking() wrapper (moved week leaves the series) (+16 more)

### Community 32 - "Mobile Package Manifest"
Cohesion: 0.08
Nodes (22): main, name, private, version, @cfa/tokens, expo-apple-authentication, expo-blur, expo-calendar (+14 more)

### Community 33 - "Rules · Workshop Test"
Cohesion: 0.12
Nodes (21): Workshop(), listTime(), cairoDay(), cairoOffset(), clampSeats(), fromCairo(), isBookable(), MapItem (+13 more)

### Community 34 - "Explore · Package"
Cohesion: 0.13
Nodes (22): Availability, byKey(), DISTANCES, ExploreState, filterPeople(), Filters, filterWorkshops(), LIVE_MAP (+14 more)

### Community 35 - "Product Overview (Handoff)"
Cohesion: 0.13
Nodes (22): Coach For All design handoff (behaviour source; visuals superseded by Khatwa D82), 12. Accessibility, 6.1 App map, 7.8 Book (1:1, group, kids), 7.11 Bookings, 6.3 Category icons, Confirmation ring, 11. Content style (+14 more)

### Community 36 - "Root Package & Scripts"
Cohesion: 0.09
Nodes (21): dependencies, expo, devDependencies, supabase, engines, node, expo, name (+13 more)

### Community 37 - "Explore, Map & Calendar Specs"
Cohesion: 0.15
Nodes (19): addToCalendar(), Add to calendar strings (3), Explore map strings (7), Canvas side-by-sides (R5 AC) not made, expo-calendar (createEventInCalendarAsync), Floating map/list IconButton on Explore (D68), groupByVenue() and inRegion() map rules, What Phase 2 built (chat, ratings, favourites, map, series, calendar, credit history) (+11 more)

### Community 38 - "Realtime"
Cohesion: 0.10
Nodes (14): @supabase/supabase-js, admin, arrived, coachMsgs, got, [learner, coach, outsider], learnerMsgs, learnerReads (+6 more)

### Community 39 - "Explore Tests"
Cohesion: 0.11
Nodes (18): FiltersSheet(), SortSheet(), Explore(), activeFilterCount(), DEFAULT_FILTERS, OfferingPrice, at(), base (+10 more)

### Community 40 - "Confirmed & Checkout Tests"
Cohesion: 0.12
Nodes (17): Confirmed(), DemoCheckout(), RemindSheet(), Review(), booking(), inDays(), mockAddEvent, mockCheckout (+9 more)

### Community 41 - "Instructor Profile Data"
Cohesion: 0.14
Nodes (13): InstructorProfile(), bookableAfter(), InstructorExtras, nextAvailable(), Offering, OpenSlot, mockParams, padel (+5 more)

### Community 42 - "Home Data & Time Rules"
Cohesion: 0.18
Nodes (15): Home(), cairo(), cairoDaysUntil(), Departure, distanceKm(), greetingPeriod(), GroupSessionRow, MyBookingRow (+7 more)

### Community 43 - "Design · Gallery"
Cohesion: 0.17
Nodes (14): checks job (lint, typecheck, tests, tokens), Phase 0 report, Phase 0 [OPEN] items (Arabic copy, final copy, provisional values), Phase 0 requirements, Category Tray (R8, handoff 6.2), Lint rule rejecting colour literals outside packages/tokens, Design tokens package (packages/tokens, R4), Dev-only component gallery (R9) (+6 more)

### Community 44 - "Review, Pay & Confirmed 2 3"
Cohesion: 0.20
Nodes (11): 4. Book two workshop seats, group_level_labels data migration, Group page, Groups and level-label migrations pushed to hosted project, Reschedule screen, T23 four UI fixes (nav fade, fact tiles, dark thumb, Home capital), Group page strings (6), Reschedule strings (8) (+3 more)

### Community 45 - "Reminders · Reminders Test"
Cohesion: 0.17
Nodes (11): MyBooking, useMyBookings(), DEFAULT_REMINDER, ReminderChoice, useReminders, REMINDED, syncReminders(), N (+3 more)

### Community 46 - "Design · Gallery 2"
Cohesion: 0.20
Nodes (14): Maestro gallery E2E flow, Gallery flow: Reduce Transparency / Increase Contrast screenshots, Gallery flow: Arabic/RTL screenshots, 7.15 Arabic / RTL, Phase 0 technical design, Mac dev environment and toolchain, Monorepo layout (apps/mobile, packages/tokens, supabase), Zustand settings store (theme, category, devForce) (+6 more)

### Community 47 - "Token Generator Script"
Cohesion: 0.25
Nodes (13): brandPath, build(), camel(), cssShadow(), glassShadow(), leadingNumber(), outPath, root (+5 more)

### Community 48 - "Concurrency"
Cohesion: 0.15
Nodes (10): b64(), jwt(), noSeats, seriesRefused, seriesWins, starts, taken, week0 (+2 more)

### Community 49 - "Requirements · Chat"
Cohesion: 0.28
Nodes (11): useMessages(), R1 chat (text, realtime, unread, typing, read receipts), R1.10 New-message phone notifications like reminders (revised D74), R1.11 Swipe to reply (quote, reply bar, VoiceOver Reply), R1.3 Messages tab thread list, R1.4 Messages tab unread badge, R1.5 Chat screen (bubbles, next-booking card), R1.7 Text only, 2,000 characters (+3 more)

### Community 50 - "Avatar · Bottomactionbar"
Cohesion: 0.23
Nodes (11): setLanguage(), sat, slots, groupSlots(), PartOfDay, Props, Slot, SlotState (+3 more)

### Community 51 - "Mobile TypeScript Config"
Cohesion: 0.15
Nodes (11): compilerOptions, allowImportingTsExtensions, noUncheckedIndexedAccess, paths, strict, types, extends, include (+3 more)

### Community 52 - "Favourites · Favourites Test"
Cohesion: 0.21
Nodes (8): Favourites(), clients, mockWrite, useFavouriteCards(), useFavouriteIds(), useFavourites(), useToggleFavourite(), InstructorCardRow

### Community 53 - "Demo Instructors · Decisions"
Cohesion: 0.41
Nodes (9): Demo sign-in: Omar, code 111111 hosted / 482917 local and CI; instructors Yasmine and Nour, instructors.user_id column, Instructor journey gate (Messages and Profile tab bar, D69), R1.2 Instructor sign-in for chat (instructors.user_id; Messages and Profile tabs), T3: Seed and push; instructors see Messages and Profile (done, D69, D70), instructors.user_id column (unique, auth.users, on delete set null), demo_instructors.sql (demo instructor sign-ins and demo chat), Demo thread Omar and Nour (two messages) (+1 more)

### Community 54 - "Tokens Test · Generate"
Cohesion: 0.18
Nodes (7): config, fs, { getDefaultConfig }, path, dir, lines, expo

### Community 55 - "Root Layout & Query Client"
Cohesion: 0.24
Nodes (9): BODY, box(), DRAWER, HEAD, LETTERS, Piece(), SPLASH_STEPS, SplashIntro() (+1 more)

### Community 56 - "Phase 0 Arabic, CI & Theme Plumbing"
Cohesion: 0.18
Nodes (10): CI design (checks + supabase jobs), setLanguage RTL switch (forceRTL + reload), R3 Supabase foundation, Phase 0 ordered tasks, T10 i18n + RTL + number format, T19 TabBar with minimise, T22 Maestro flow (not run in Phase 0), T24 Graphify update and phase report (+2 more)

### Community 57 - "Mobile Dev Dependencies"
Cohesion: 0.20
Nodes (10): devDependencies, eslint, eslint-config-expo, jest, jest-expo, prettier, @testing-library/react-native, @types/jest (+2 more)

### Community 58 - " Layout · Decisions"
Cohesion: 0.29
Nodes (6): faces, Layout(), preloadPhotos(), Splash wordmark holds until photos preload (fetch starts after the morph, 8 s cap), expo-font, expo-splash-screen

### Community 59 - "Book Test · Rules"
Cohesion: 0.22
Nodes (7): Book(), days, mockData, mockParams, now, cairoHM(), seriesWeeks()

### Community 60 - " Layout · Usetheme"
Cohesion: 0.24
Nodes (9): AppToast(), BRAND_FONTS, RootLayout(), RootNavigator(), styles, useApplyThemeOverride(), useSheetOptions(), useToast (+1 more)

### Community 61 - "Tokens Package Manifest"
Cohesion: 0.20
Nodes (9): main, name, private, scripts, check, generate, test, type (+1 more)

### Community 62 - "Base TypeScript Config"
Cohesion: 0.20
Nodes (9): compilerOptions, esModuleInterop, module, moduleResolution, noUncheckedIndexedAccess, resolveJsonModule, skipLibCheck, strict (+1 more)

### Community 63 - "Index · Back"
Cohesion: 0.28
Nodes (5): Entry, goBack(), root(), screens, setRootBack()

### Community 64 - "Design Handoff 2"
Cohesion: 0.22
Nodes (9): Button, Chip, 5. Components, Date tile, Day picker, Instructor card, One primary action per screen, Time slot (+1 more)

### Community 65 - "Engagement Schema & CI Database Job"
Cohesion: 0.39
Nodes (9): Rate sheet strings (11), rate_booking() SQL function, reviews table, R2 ratings (Rate sheet on completed bookings), R2.3 Instructor average and count update at once, R2.4 Cancelled bookings can't be rated (child rating dropped, D80), reviews table (one per booking, 1-5 stars, body <= 1000), rate_booking() (one rating per completed booking, moves instructor average) (+1 more)

### Community 66 - "Category Tray & Explore Specs"
Cohesion: 0.29
Nodes (8): Gallery flow: open tray and pick Sports, 6.2 Category tray, 7.5 Explore, Sheet as formSheet route; CategoryTray as custom Modal with Reanimated, R8 Category Tray (exact), T21 CategoryTray + trigger, R5 discovery, R5.3 Explore

### Community 67 - "Index · Mybookings"
Cohesion: 0.43
Nodes (7): onTab(), Walkthrough(), access(), arrive(), follow(), load(), tapped()

### Community 68 - "Phase Boundaries & Skills"
Cohesion: 0.25
Nodes (5): Working agreement, DESIGN_HANDOFF.md (source of truth), Required skills: spec-driven-development, graphify, ponytail, Boundaries, Phase 2 boundaries (always / ask first / never)

### Community 69 - "Theme Tokens & Basics Tests"
Cohesion: 0.25
Nodes (7): blur, dark, radius, shadow, space, touch, type

### Community 70 - "Hand-set Tokens (Components, Motion)"
Cohesion: 0.25
Nodes (7): component, font, homeIndicator, icon, layout, motion, tray

### Community 71 - "Mobile npm Scripts"
Cohesion: 0.29
Nodes (7): scripts, android, lint, start, start:tunnel, test, typecheck

### Community 73 - "Product · Requirements"
Cohesion: 0.33
Nodes (7): Atomic slot and seat holds, Booking reference CFA-#####, 9. Business rules, 14. Sample content (seed data), R9 Gallery screen, T12 Gallery shell, R1 data

### Community 74 - "Logo · Welcome"
Cohesion: 0.40
Nodes (4): styles, ART, Logo(), Props

### Community 75 - "Handoff Chrome Specs"
Cohesion: 0.53
Nodes (6): Bottom action bar, Navigation bar (glass capsule), Sheets, 4.4 Signature glass components, Tab bar (floating glass capsule), R7 Primitives P1-P21

### Community 76 - "Lint Config"
Cohesion: 0.40
Nodes (4): { defineConfig }, expoConfig, eslint, eslint-config-expo

### Community 77 - "Design Handoff · Gallery"
Cohesion: 0.60
Nodes (5): 4.3 Fallbacks, 4. Materials and the rules of Liquid Glass (superseded: no glass, D82), Glass decision table (GlassView / BlurView / frosted), R6 Glass material primitive, T11 Glass + GlassGroup + Icon

### Community 79 - "Package"
Cohesion: 0.50
Nodes (4): jest, preset, resolver, setupFiles

### Community 80 - "Booking"
Cohesion: 0.67
Nodes (4): check(), demo(), pay(), perform()

### Community 81 - "Design Handoff"
Cohesion: 0.50
Nodes (4): Four categories (Hobbies, Sports, Education, Languages), Hobbies-first, 1. Product in one page, Roles: Learner, Instructor, Ops admin

## Ambiguous Edges - Review These
- `setLanguage RTL switch (forceRTL + reload)` → `Gallery flow: Arabic/RTL screenshots`  [AMBIGUOUS]
  apps/mobile/e2e/gallery.yaml · relation: conceptually_related_to

## Knowledge Gaps
- **67 isolated node(s):** `@cfa/tokens`, `expo-blur`, `expo-glass-effect`, `expo-localization`, `jest` (+62 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 615 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Decisions log (DECISIONS.md)` connect `Decisions · Agents` to `Ar App Strings · Tasks`, `Explore, Map & Calendar Specs`, ` Layout · Decisions`, `Decisions · Prototype Transition`, `Plan · Manual Test`, `Phase Boundaries & Skills`, `Review, Pay & Confirmed`, `Phase2 · Decisions`, `Review, Pay & Confirmed 2 3`, `Requirements · Chat`, `Plan · Brand`, `Phase 1 Requirements & Decisions`, `Demo Instructors · Decisions`, `Decisions · Report`, `Phase 0 Arabic, CI & Theme Plumbing`, `Decisions · Analytics`, `App Shape, Auth & Journey Gate`, `Testing Strategy & Monorepo`?**
  _High betweenness centrality (0.164) - this node is a cross-community bridge._
- **What connects `@cfa/tokens`, `expo-blur`, `expo-glass-effect` to the rest of the system?**
  _67 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `[Ref] · Button` be split into smaller, more focused modules?**
  _Cohesion score 0.0844496214327315 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `[Ref] · Logo` to `[Ref] · Button`, `T · Timeslots`, `Ui · Mybookings`, `Walkthrough App, Booking & Checkout`, `Who Where · Button`, `T · Composer`, `Auth · Account`, `Chat Requirements & Screens`, `Onboarding Screens`, `Bookings Filter & Types`, `Favourites Test · Gallery`, `Appearance · Language`, `Decisions · Analytics`, `Mobile Package Manifest`, `Explore · Package`, `Instructor Profile Data`, `Avatar · Bottomactionbar`, `Root Layout & Query Client`, ` Layout · Decisions`, ` Layout · Usetheme`, `Logo · Welcome`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `T · Timeslots` be split into smaller, more focused modules?**
  _Cohesion score 0.04950495049504951 - nodes in this community are weakly interconnected._
- **Why does `D92: Settings journey behind a cog on the learning profile (replaces the Account page; account card or Guest, app credit and history, My bookings, privacy, help, sign out, delete account)` connect `Decisions · Analytics` to `[Ref] · Button`, `Ui · Mybookings`, `Walkthrough App, Booking & Checkout`, `Decisions · Prototype Transition`, `Review, Pay & Confirmed 2 3`, `Decisions · Agents`, `Appearance · Language`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `setLanguage RTL switch (forceRTL + reload)` and `Gallery flow: Arabic/RTL screenshots`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._