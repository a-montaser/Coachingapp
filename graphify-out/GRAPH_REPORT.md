# Graph Report - Coaching app  (2026-12-16)

## Corpus Check
- 65 files · ~158,576 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1779 nodes · 5820 edges · 82 communities (76 shown, 6 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 437 edges (avg confidence: 0.85)
- Token cost: 60,000 input · 9,000 output

## Community Hubs (Navigation)
- Icon · Card
- Categorytray · Interesttile
- Home Data & Time Rules
- Decisions · Product
- Interests Screen & Tests
- Ar App Strings · Tasks
- Date Formatting & Time Slots
- Chat Requirements & Screens
- Decisions Log & Expo Docs Rule
- CI Jobs & Checks
- Payment Settlement & Reminders
- Rules · Workshop Test
- Phone Sign-up & Verify
- Gallery Screen & Theme
- Bookings Filter & Types
- Phase 1 Design: Auth, Payments & Boundaries
- Paymob
- Checkout · Credit
- Brand · Design Handoff
- Design Tokens Pipeline
- Mobile Runtime Dependencies
- Explore, Map & Calendar Specs
- Review, Pay & Confirmed
- Settings & Accessibility
- Onboarding Screens
- Engagement Schema & CI Database Job
- Expo App Config
- Bookings · Bookings Filter
- Testing Strategy & Monorepo
- Working Agreement & Phase 1 Design
- T · Emptystate
- Phase Boundaries & Skills
- Mobile Package Manifest
- Auth · Favourites
- Root Package & Scripts
- Realtime
- Index · Dates Test
- Project Guide & Design Sources
- Product Overview (Handoff)
- Instructor Profile Data
- Favourites Test · Glass Test
- Root Layout & Query Client
- Token Generator Script
- Confirmed & Checkout Tests
- Design Handoff
- Concurrency
- Gallery E2E & Dev Setup
- Selection Lens & Segmented Control
- Mobile TypeScript Config
- Phase 0 Report & Requirements
- Tokens Test · Generate
- Time Slots
- Seed Instructors & Workshops
- Splashintro · Package
- Demo Instructors · Decisions
- Phase 1 Design Notes
- Phase 1 Requirements & Decisions
- Arabic Copy & Dev Machine
- Mobile Dev Dependencies
- Tokens Package Manifest
- Base TypeScript Config
- Credit · Credit Test
- Ratings
- Tabbar ·  Layout
- Glass Chrome Specs (Tabs, Sheets)
- Phase Boundaries & Skills 2
- Theme Tokens & Basics Tests
- Category Tray & Hand-set Tokens
- Category Tray & Explore Specs
- Avatar · Bottomactionbar
- Design Handoff · Gallery
- Mobile npm Scripts
- Weekly Series & Phase 2 Functions
- Lint Config
- Package
- Gallery · Gallery
- Design Handoff 2
-  Layout · Gallery
-  Layout
- Deno Config

## God Nodes (most connected - your core abstractions)
1. `T()` - 127 edges
2. `react-native` - 109 edges
3. `useTheme()` - 91 edges
4. `Decisions log (DECISIONS.md)` - 88 edges
5. `react` - 54 edges
6. `Icon()` - 53 edges
7. `Arabic app strings to translate` - 52 edges
8. `react-i18next` - 50 edges
9. `Button()` - 49 edges
10. `useLang()` - 45 edges

## Surprising Connections (you probably didn't know these)
- `useMessages()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/data/chat.ts → docs/DECISIONS.md
- `Chat()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/app/chat/[threadId].tsx → docs/DECISIONS.md
- `D81: Sign out sheet fits content; chat field sits on the keyboard` --references--> `Chat()`  [INFERRED]
  docs/DECISIONS.md → apps/mobile/src/app/chat/[threadId].tsx
- `TabsLayout()` --implements--> `D69: Instructors get Messages and Profile tabs; demo instructor sign-ins`  [INFERRED]
  apps/mobile/src/app/(tabs)/_layout.tsx → docs/DECISIONS.md
- `TabsLayout()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/app/(tabs)/_layout.tsx → docs/DECISIONS.md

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

## Communities (82 total, 6 thin omitted)

### Community 0 - "Icon · Card"
Cohesion: 0.09
Nodes (53): Welcome(), DemoCheckout(), InstructorProfile(), Levels(), WhoWhereScreen(), Preferences(), SignOutSheet(), Home() (+45 more)

### Community 1 - "Categorytray · Interesttile"
Cohesion: 0.06
Nodes (40): styles, useIsRTL(), Scheme, useTheme(), Props, styles, CATEGORIES, Props (+32 more)

### Community 2 - "Home Data & Time Rules"
Cohesion: 0.06
Nodes (55): FiltersSheet(), SortSheet(), activeFilterCount(), Availability, byKey(), DEFAULT_FILTERS, DISTANCES, ExploreState (+47 more)

### Community 3 - "Decisions · Product"
Cohesion: 0.05
Nodes (25): Mobile AGENTS.md (Expo agent guide), EAS build/submit/update, The Glass Is Apple's Rule, Navigation (native tabs, glass), PRODUCT.md (product record), Accessibility & inclusion, Brand commitments: Khatwa (formerly Coach For All), slogan "Every interest starts with a step.", Capabilities and constraints (+17 more)

### Community 4 - "Interests Screen & Tests"
Cohesion: 0.10
Nodes (44): styles, styles, TFn, styles, styles, WHEN, GallerySheet(), styles (+36 more)

### Community 5 - "Ar App Strings · Tasks"
Cohesion: 0.07
Nodes (45): 5. Book soonest 1:1 oud time, 7. Both in Bookings, 3. Category tray, 2. Sign up and verify, land on Home, Arabic app strings to translate, App credit strings (review, cancel, profile), Appearance sheet strings (3), Buttons and messages strings (5) (+37 more)

### Community 6 - "Date Formatting & Time Slots"
Cohesion: 0.09
Nodes (40): styles, styles, Reschedule(), styles, styles, cairoKey, monthsAhead(), dateFormat() (+32 more)

### Community 7 - "Chat Requirements & Screens"
Cohesion: 0.07
Nodes (48): Chat(), styles, INSTRUCTOR_TABS, ORDER, ROUTE, TabsLayout(), useMyInstructorId(), byActivity() (+40 more)

### Community 8 - "Decisions Log & Expo Docs Rule"
Cohesion: 0.08
Nodes (32): e2e-screenshots artifact upload from e2e-shots (every journey step, light and dark, D82), 18. Dark mode (navy ground): every tab photographed, Khatwa app (formerly Coach For All), Old design canvas artifact (layout reference only, not colour/type/effects), Khatwa Design System artifact (visual source of truth), Phase 2 waiting at the Phase 3 gate (draft specs/phase-3 on approval), Khatwa rebrand before Phase 3 (D82, tasks K1-K9), All Round Gothic trial fonts (git-ignored, made by strip-demo-glyphs.py) (+24 more)

### Community 9 - "CI Jobs & Checks"
Cohesion: 0.08
Nodes (31): Local Supabase with fake provider and fixture, e2e job (Maestro Phase 1 + Phase 2 journey on Android emulator), e2e screen recording artifact upload, Emulator: API 34, swangle_indirect GPU, 4 GB, Edge Function log and bookings on failure, Free disk space step, Supabase CLI pinned to 2.121.0, ci.sh script (+23 more)

### Community 10 - "Payment Settlement & Reminders"
Cohesion: 0.08
Nodes (32): 1. Onboarding: Categories, Interests, Levels, Where (no "who for" since D80), 6. Pay by card with fake provider, Operating context: categories, journey, rules, Book screen, Migration 20261114120000_descope_kids (unpublishes kids sessions), family_members table and book() kids rules kept dormant, Refresh bookings, seats and board after settled payment, useReminderSync (+24 more)

### Community 11 - "Rules · Workshop Test"
Cohesion: 0.08
Nodes (33): Book(), BookDraft, BookOffering, repeatTexts(), days, mockData, mockParams, now (+25 more)

### Community 12 - "Phone Sign-up & Verify"
Cohesion: 0.10
Nodes (24): SignUp(), styles, clock(), styles, Verify(), Props, styles, ErrorText() (+16 more)

### Community 13 - "Gallery Screen & Theme"
Cohesion: 0.10
Nodes (24): styles, styles, styles, styles, SORTS, styles, Banner(), styles (+16 more)

### Community 14 - "Bookings Filter & Types"
Cohesion: 0.12
Nodes (34): BookingDetail(), styles, Confirmed(), RateSheet(), Bookings(), styles, Tab, TABS (+26 more)

### Community 15 - "Phase 1 Design: Auth, Payments & Boundaries"
Cohesion: 0.10
Nodes (36): Migration 20261105120000_app_credit.sql, Phase 1 technical design, App shape and routes, apply_promo() SQL function, Auth (Supabase phone OTP), book() SQL function, Booking ref CFA-#####, Component library (+28 more)

### Community 16 - "Paymob"
Cohesion: 0.11
Nodes (20): demo, fake, sample, at(), env(), HMAC_FIELDS, hmacSha512(), hmacString() (+12 more)

### Community 17 - "Checkout · Credit"
Cohesion: 0.08
Nodes (29): RemindSheet(), styles, MY_BOOKING_COLUMNS, MyBooking, applyPromo(), Booking, CreditLine, DEFAULT_REMINDER (+21 more)

### Community 18 - "Brand · Design Handoff"
Cohesion: 0.10
Nodes (35): Khatwa brand tokens (docs/BRAND.md), All Round Gothic (Demi headlines, Book body), Boldye typeface, logo only (ships as picture), 3.1 Colour (Khatwa values under the old token names), control-border token (#7a8a9d / #738398; DS control-border: outlines of fields, chips, secondary buttons, time slots, switch off track), Khatwa brand book (Branding files/Khatwa.pdf, not in git), No gradients, shadows, glass or effects, separator token = DS line (card and list edges, row dividers, tab bar edge) (+27 more)

### Community 19 - "Design Tokens Pipeline"
Cohesion: 0.10
Nodes (27): Home surface brief (app-wide look, T23), Design System: Coach For All (DESIGN.md, superseded by Khatwa D82), Aubergine (#3b0a6b) action colour, Buttons (primary, secondary, plain), Cards, Chips, The Class First Rule, Departures board (signature) (+19 more)

### Community 20 - "Mobile Runtime Dependencies"
Cohesion: 0.06
Nodes (31): dependencies, @cfa/tokens, expo, expo-blur, expo-calendar, expo-constants, expo-font, expo-glass-effect (+23 more)

### Community 21 - "Explore, Map & Calendar Specs"
Cohesion: 0.13
Nodes (27): Review & pay "Use my app credit" switch, Add to calendar strings (3), Explore map strings (7), Canvas side-by-sides (R5 AC) not made, expo-calendar (createEventInCalendarAsync), Floating map/list IconButton on Explore (D68), Phase 2 requirements: Engagement, Phase 2 capability map (data2, chat, ratings, favourites, map, recurring, calendar, credit-history, e2e2) (+19 more)

### Community 22 - "Review, Pay & Confirmed"
Cohesion: 0.10
Nodes (21): 4. Book two workshop seats, 17. Sign out sheet fits its content; Stay signed in keeps the session, Cancel sheet fits its content (fitToContents), group_level_labels data migration, Group page, Groups and level-label migrations pushed to hosted project, MonthCalendar, refresh_demo_slots.sql demo times script (+13 more)

### Community 23 - "Settings & Accessibility"
Cohesion: 0.12
Nodes (19): AppearanceSheet(), styles, THEMES, mockSave, mockRpc, mockParams, mockSignOut, A11yFlag (+11 more)

### Community 24 - "Onboarding Screens"
Cohesion: 0.10
Nodes (21): Interest, Level, useArea(), Profile, Area, Discipline, Draft, empty (+13 more)

### Community 25 - "Engagement Schema & CI Database Job"
Cohesion: 0.21
Nodes (25): Last seat goes to one of 20 bookings step, supabase job (db reset, lint, pgTAP), 16. Nour in Profile Favourites, Favourites and hearts strings (6), T4: Concurrency test, favourites table, R1.1 One thread per learner and instructor (RLS), R3 favourites (heart on instructors, Profile Favourites list) (+17 more)

### Community 26 - "Expo App Config"
Cohesion: 0.08
Nodes (24): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, predictiveBackGestureEnabled, typedRoutes (+16 more)

### Community 27 - "Bookings · Bookings Filter"
Cohesion: 0.15
Nodes (22): BookingsFilter(), KINDS, styles, TIMES, CancelSheet(), REASONS, styles, ACTIVE (+14 more)

### Community 28 - "Testing Strategy & Monorepo"
Cohesion: 0.16
Nodes (21): Live chat Realtime test step (supabase/tests/realtime.mjs), react-native-maps, Testing and CI, Phase 2 technical design, bookings.series_id column, Chat client (idempotent send, typing broadcast, mark read), data/chat.ts (threads, messages, send, realtime hooks), Engagement migration (2026111xxxxxxx_engagement.sql) (+13 more)

### Community 29 - "Working Agreement & Phase 1 Design"
Cohesion: 0.16
Nodes (21): cancel-confirm test ID, 8. Cancel with refund as app credit, 9. Cancel without refund (within 24 h), 10. Refund shows as app credit on Profile, 14. Cancel every week (1,300 EGP credit), Cancel sheet credit wording ("Cancel and get N EGP credit"), Profile app credit row, SQL tests 04_app_credit (+13 more)

### Community 30 - "T · Emptystate"
Cohesion: 0.16
Nodes (18): Explore(), styles, Messages(), styles, useOrigin(), EmptyState(), Props, styles (+10 more)

### Community 31 - "Phase Boundaries & Skills"
Cohesion: 0.11
Nodes (16): CI workflow, edge-functions job (Deno check and tests), Evidence on hand, Project Map page (build-data.mjs, republished artifact), Neutral photo placeholders (no real photos yet), Phase 0 report, Phase 0 [OPEN] items (Arabic copy, final copy, provisional values), Phase 1 report (+8 more)

### Community 32 - "Mobile Package Manifest"
Cohesion: 0.09
Nodes (21): main, name, private, version, @cfa/tokens, expo-blur, expo-calendar, expo-glass-effect (+13 more)

### Community 33 - "Auth · Favourites"
Cohesion: 0.14
Nodes (18): Favourites(), authErrorKey(), e164(), formatEgMobile(), isValidEgMobile(), sendCode(), signOut(), mockSend (+10 more)

### Community 34 - "Root Package & Scripts"
Cohesion: 0.09
Nodes (21): dependencies, expo, devDependencies, supabase, engines, node, expo, name (+13 more)

### Community 35 - "Realtime"
Cohesion: 0.10
Nodes (14): @supabase/supabase-js, admin, arrived, coachMsgs, got, [learner, coach, outsider], learnerMsgs, learnerReads (+6 more)

### Community 36 - "Index · Dates Test"
Cohesion: 0.13
Nodes (12): LANGS, LanguageSheet(), styles, ar, en, i18n, keys(), missingArabicKeys() (+4 more)

### Community 37 - "Project Guide & Design Sources"
Cohesion: 0.13
Nodes (17): Booking card, Bookings Filter sheet, Explore Filters sheet, Bookings strings (41), Explore, Filters and Sort strings (43), Time slots strings (6), Owner revision: Groups, MonthCalendar, Filters sheet, R11 Owner revision (D54) (+9 more)

### Community 38 - "Product Overview (Handoff)"
Cohesion: 0.16
Nodes (17): Coach For All design handoff (behaviour source; visuals superseded by Khatwa D82), 12. Accessibility, 6.1 App map, 7.8 Book (1:1, group, kids), 7.11 Bookings, 6.3 Category icons, 11. Content style, 10. Data model (+9 more)

### Community 39 - "Instructor Profile Data"
Cohesion: 0.15
Nodes (12): bookableAfter(), InstructorExtras, nextAvailable(), Offering, OpenSlot, mockParams, padel, pottery (+4 more)

### Community 40 - "Favourites Test · Glass Test"
Cohesion: 0.13
Nodes (5): clients, mockWrite, flat(), fitLines(), @testing-library/react-native

### Community 41 - "Root Layout & Query Client"
Cohesion: 0.16
Nodes (12): AppToast(), BRAND_FONTS, RootLayout(), RootNavigator(), styles, useProfile(), queryClient, useApplyThemeOverride() (+4 more)

### Community 42 - "Token Generator Script"
Cohesion: 0.24
Nodes (14): brandPath, build(), camel(), cssShadow(), glassShadow(), leadingNumber(), outPath, render() (+6 more)

### Community 43 - "Confirmed & Checkout Tests"
Cohesion: 0.16
Nodes (13): booking(), inDays(), mockAddEvent, mockCheckout, mockDemoPay, mockInvalidate, mockParams, mockPlace (+5 more)

### Community 44 - "Design Handoff"
Cohesion: 0.15
Nodes (14): Button, Chip, 5. Components, Confirmation ring, Date tile, Day picker, Instructor card, One primary action per screen (+6 more)

### Community 45 - "Concurrency"
Cohesion: 0.15
Nodes (10): b64(), jwt(), noSeats, seriesRefused, seriesWins, starts, taken, week0 (+2 more)

### Community 46 - "Gallery E2E & Dev Setup"
Cohesion: 0.21
Nodes (13): Maestro gallery E2E flow, Gallery flow: Arabic/RTL screenshots, 7.15 Arabic / RTL, Phase 0 technical design, Mac dev environment and toolchain, Monorepo layout (apps/mobile, packages/tokens, supabase), Zustand settings store (theme, category, devForce), Testing strategy (Jest+RNTL, Maestro, manual device) (+5 more)

### Community 47 - "Selection Lens & Segmented Control"
Cohesion: 0.24
Nodes (10): GlassLens(), Lens, styles, useGlassLens(), Props, SegmentedControl(), styles, TabBar() (+2 more)

### Community 48 - "Mobile TypeScript Config"
Cohesion: 0.15
Nodes (11): compilerOptions, allowImportingTsExtensions, noUncheckedIndexedAccess, paths, strict, types, extends, include (+3 more)

### Community 49 - "Phase 0 Report & Requirements"
Cohesion: 0.23
Nodes (12): checks job (lint, typecheck, tests, tokens), Phase 0 requirements, Category Tray (R8, handoff 6.2), Lint rule rejecting colour literals outside packages/tokens, Design tokens package (packages/tokens, R4), Dev-only component gallery (R9), Glass material primitive (R6), NavigationBar P17 (one glass capsule) (+4 more)

### Community 50 - "Tokens Test · Generate"
Cohesion: 0.18
Nodes (6): config, fs, { getDefaultConfig }, path, md, expo

### Community 51 - "Time Slots"
Cohesion: 0.26
Nodes (10): sat, slots, groupSlots(), PartOfDay, Props, Slot, SlotState, styles (+2 more)

### Community 52 - "Seed Instructors & Workshops"
Cohesion: 0.27
Nodes (9): nour, photoWalk, seedFor(), text, wheelTaster, when(), yasmine, Instructor (+1 more)

### Community 53 - "Splashintro · Package"
Cohesion: 0.22
Nodes (10): BODY, box(), DRAWER, HEAD, LETTERS, Piece(), SPLASH_STEPS, SplashIntro() (+2 more)

### Community 54 - "Demo Instructors · Decisions"
Cohesion: 0.42
Nodes (9): Demo sign-in: Omar, code 111111 hosted / 482917 local and CI; instructors Yasmine and Nour, instructors.user_id column, Instructor journey gate (Messages and Profile tab bar, D69), R1.2 Instructor sign-in for chat (instructors.user_id; Messages and Profile tabs), T3: Seed and push; instructors see Messages and Profile (done, D69, D70), instructors.user_id column (unique, auth.users, on delete set null), demo_instructors.sql (demo instructor sign-ins and demo chat), Demo thread Omar and Nour (two messages) (+1 more)

### Community 55 - "Phase 1 Design Notes"
Cohesion: 0.18
Nodes (10): CI design (checks + supabase jobs), setLanguage RTL switch (forceRTL + reload), R3 Supabase foundation, Phase 0 ordered tasks, T10 i18n + RTL + number format, T21 CategoryTray + trigger, T22 Maestro flow (not run in Phase 0), T24 Graphify update and phase report (+2 more)

### Community 56 - "Phase 1 Requirements & Decisions"
Cohesion: 0.36
Nodes (9): R1 chat (text, realtime, unread, typing, read receipts), R1.10 New-message phone notifications like reminders (revised D74), R1.11 Swipe to reply (quote, reply bar, VoiceOver Reply), R1.3 Messages tab thread list, R1.4 Messages tab unread badge, R1.5 Chat screen (bubbles, next-booking card), R1.9 Message entry points Phase 1 hid, T4: Messages tab, badge, entry points, text Chat (done) (+1 more)

### Community 57 - "Arabic Copy & Dev Machine"
Cohesion: 0.20
Nodes (11): grant_credit() ops function, Atomic slot and seat holds, Booking reference CFA-#####, 9. Business rules, Members' Circle, 14. Sample content (seed data), R9 Gallery screen, T12 Gallery shell (+3 more)

### Community 58 - "Mobile Dev Dependencies"
Cohesion: 0.20
Nodes (10): devDependencies, eslint, eslint-config-expo, jest, jest-expo, prettier, @testing-library/react-native, @types/jest (+2 more)

### Community 59 - "Tokens Package Manifest"
Cohesion: 0.20
Nodes (9): main, name, private, scripts, check, generate, test, type (+1 more)

### Community 60 - "Base TypeScript Config"
Cohesion: 0.20
Nodes (9): compilerOptions, esModuleInterop, module, moduleResolution, noUncheckedIndexedAccess, resolveJsonModule, skipLibCheck, strict (+1 more)

### Community 61 - "Credit · Credit Test"
Cohesion: 0.22
Nodes (7): CreditHistory(), creditSubtitle(), creditTitle(), Profile(), useCredit(), useCreditHistory(), mockLines

### Community 62 - "Ratings"
Cohesion: 0.39
Nodes (9): Rate sheet strings (11), rate_booking() SQL function, reviews table, R2 ratings (Rate sheet on completed bookings), R2.3 Instructor average and count update at once, R2.4 Cancelled bookings can't be rated (child rating dropped, D80), reviews table (one per booking, 1-5 stars, body <= 1000), rate_booking() (one rating per completed booking, moves instructor average) (+1 more)

### Community 63 - "Tabbar ·  Layout"
Cohesion: 0.32
Nodes (5): Props, styles, TabKey, TABS, TAB_ICON

### Community 64 - "Glass Chrome Specs (Tabs, Sheets)"
Cohesion: 0.36
Nodes (7): Bottom action bar, Navigation bar (glass capsule), Sheets, 4.4 Signature glass components, Tab bar (floating glass capsule), R7 Primitives P1-P21, T19 TabBar with minimise

### Community 65 - "Phase Boundaries & Skills 2"
Cohesion: 0.25
Nodes (5): Working agreement, DESIGN_HANDOFF.md (source of truth), Required skills: spec-driven-development, graphify, ponytail, Boundaries, Phase 2 boundaries (always / ask first / never)

### Community 66 - "Theme Tokens & Basics Tests"
Cohesion: 0.25
Nodes (7): blur, dark, radius, shadow, space, touch, type

### Community 67 - "Category Tray & Hand-set Tokens"
Cohesion: 0.25
Nodes (7): component, font, homeIndicator, icon, layout, motion, tray

### Community 68 - "Category Tray & Explore Specs"
Cohesion: 0.33
Nodes (7): Gallery flow: open tray and pick Sports, 6.2 Category tray, 7.5 Explore, Sheet as formSheet route; CategoryTray as custom Modal with Reanimated, R8 Category Tray (exact), R5 discovery, R5.3 Explore

### Community 70 - "Avatar · Bottomactionbar"
Cohesion: 0.33
Nodes (5): Avatar(), Props, styles, Props, styles

### Community 71 - "Design Handoff · Gallery"
Cohesion: 0.47
Nodes (6): Gallery flow: Reduce Transparency / Increase Contrast screenshots, 4.3 Fallbacks, 4. Materials and the rules of Liquid Glass (superseded: no glass, D82), Glass decision table (GlassView / BlurView / frosted), R6 Glass material primitive, T11 Glass + GlassGroup + Icon

### Community 72 - "Mobile npm Scripts"
Cohesion: 0.33
Nodes (6): scripts, android, lint, start, test, typecheck

### Community 73 - "Weekly Series & Phase 2 Functions"
Cohesion: 0.60
Nodes (6): reschedule_booking() SQL function, reschedule_booking() wrapper (moved week leaves the series), R5.6 Reschedule moves one week, leaves the series, 20261106130000_engagement_functions.sql (Phase 2 functions migration), reschedule_booking() wrapper (clears series_id), reschedule_one_booking() (renamed Phase 1 reschedule, not app-callable)

### Community 74 - "Lint Config"
Cohesion: 0.40
Nodes (4): { defineConfig }, expoConfig, eslint, eslint-config-expo

### Community 75 - "Package"
Cohesion: 0.50
Nodes (4): jest, preset, resolver, setupFiles

### Community 77 - "Design Handoff 2"
Cohesion: 0.50
Nodes (4): Four categories (Hobbies, Sports, Education, Languages), Hobbies-first, 1. Product in one page, Roles: Learner, Instructor, Ops admin

## Ambiguous Edges - Review These
- `Gallery flow: Arabic/RTL screenshots` → `setLanguage RTL switch (forceRTL + reload)`  [AMBIGUOUS]
  apps/mobile/e2e/gallery.yaml · relation: conceptually_related_to

## Knowledge Gaps
- **58 isolated node(s):** `expo`, `supabase`, `R11.13 Fewest taps`, `R11.2 Sign-up first name`, `R11.3 One-page onboarding levels` (+53 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 555 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Decisions log (DECISIONS.md)` connect `Decisions · Product` to `Phase Boundaries & Skills 2`, `Ar App Strings · Tasks`, `Project Guide & Design Sources`, `Decisions Log & Expo Docs Rule`, `CI Jobs & Checks`, `Payment Settlement & Reminders`, `Brand · Design Handoff`, `Design Tokens Pipeline`, `Explore, Map & Calendar Specs`, `Review, Pay & Confirmed`, `Phase 1 Design Notes`, `Demo Instructors · Decisions`, `Phase 1 Requirements & Decisions`, `Testing Strategy & Monorepo`, `Working Agreement & Phase 1 Design`, `Phase Boundaries & Skills`?**
  _High betweenness centrality (0.170) - this node is a cross-community bridge._
- **What connects `expo`, `supabase`, `R11.13 Fewest taps` to the rest of the system?**
  _58 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Icon · Card` be split into smaller, more focused modules?**
  _Cohesion score 0.08560140474100088 - nodes in this community are weakly interconnected._
- **Why does `D80: Kids and family descoped until after all phases` connect `Payment Settlement & Reminders` to `Home Data & Time Rules`, `Decisions · Product`, `Interests Screen & Tests`, `Project Guide & Design Sources`, `Date Formatting & Time Slots`, `Ar App Strings · Tasks`, `CI Jobs & Checks`, `Review, Pay & Confirmed`, `Ratings`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Should `Categorytray · Interesttile` be split into smaller, more focused modules?**
  _Cohesion score 0.06398730830248546 - nodes in this community are weakly interconnected._
- **Why does `D64: Refunds are app credit` connect `Working Agreement & Phase 1 Design` to `Decisions · Product`, `Interests Screen & Tests`, `Ar App Strings · Tasks`, `CI Jobs & Checks`, `Payment Settlement & Reminders`, `Phase 1 Design: Auth, Payments & Boundaries`, `Explore, Map & Calendar Specs`, `Review, Pay & Confirmed`, `Arabic Copy & Dev Machine`, `Bookings · Bookings Filter`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Gallery flow: Arabic/RTL screenshots` and `setLanguage RTL switch (forceRTL + reload)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._