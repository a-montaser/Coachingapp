# Graph Report - Coaching app  (2026-12-16)

## Corpus Check
- 10 files · ~159,255 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1781 nodes · 5842 edges · 82 communities (79 shown, 3 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 439 edges (avg confidence: 0.85)
- Token cost: 95,000 input · 6,000 output

## Community Hubs (Navigation)
- Icon · Card
- Date Formatting & Time Slots
- Gallery Screen & Theme
- Ar App Strings · Tasks
- [Ref] · [Id]
- Chat Requirements & Screens
- Phone Sign-up & Verify
- Decisions · Agents
- Brand · Design Handoff
- Selection Lens & Segmented Control
- Bookings Filter & Types
- Paymob
- Home Data & Time Rules
- Checkout · Credit
- Design Handoff · Brand
- Design Tokens Pipeline
- Mobile Runtime Dependencies
- Explore, Map & Calendar Specs
- Working Agreement & Phase 1 Design
- Bookings · [Ref]
- Home Data & Time Rules 2
- Phase 1 Design: Auth, Payments & Boundaries
- Engagement Schema & CI Database Job
- Settings & Accessibility
- Phase Boundaries & Skills
- Tabbar ·  Layout
- Project Guide & Design Sources
- Expo App Config
- Root Layout & Query Client
- Onboarding Screens
- Mobile Package Manifest
- Rules · Workshop Test
- Root Package & Scripts
- Realtime
- Testing Strategy & Monorepo
- Decisions · Product
- Payment Settlement & Reminders
- Ratings
- Interests Screen & Tests
- Product Overview (Handoff)
- Review, Pay & Confirmed
- Decisions · Requirements
- Arabic Copy & Dev Machine
- Instructor Profile Data
- CI Jobs & Checks
- Explore Tests
- Design · 20261106130000 Engagement Functions
- Favourites · Favourites Test
- Token Generator Script
- Gallery E2E & Dev Setup
- Book Test · Book
- Confirmed & Checkout Tests
- Concurrency
- Auth · Favourites
- Credit · Checkout
- Phase 1 Requirements & Decisions
- Time Slots
- Mobile TypeScript Config
- Phase 0 Report & Requirements
- Tokens Test · Generate
- Demo Instructors · Decisions
- Phase 1 Design Notes
- Mobile Dev Dependencies
-  Layout
- Tokens Package Manifest
- Base TypeScript Config
- Account · Preferences
- Design Handoff 2
- Category Tray & Explore Specs
- Design Handoff
- Glass Chrome Specs (Tabs, Sheets)
- Theme Tokens & Basics Tests
- Category Tray & Hand-set Tokens
- Mobile npm Scripts
- Lint Config
- Design Handoff · Gallery
- Phase Boundaries & Skills 2
- Package
- Categorytray · Interesttile
- Deno Config

## God Nodes (most connected - your core abstractions)
1. `T()` - 124 edges
2. `react-native` - 109 edges
3. `useTheme()` - 90 edges
4. `Decisions log (DECISIONS.md)` - 89 edges
5. `react` - 54 edges
6. `Icon()` - 53 edges
7. `Arabic app strings to translate` - 52 edges
8. `react-i18next` - 50 edges
9. `Button()` - 48 edges
10. `useLang()` - 44 edges

## Surprising Connections (you probably didn't know these)
- `Chat()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/app/chat/[threadId].tsx → docs/DECISIONS.md
- `D81: Sign out sheet fits content; chat field sits on the keyboard` --references--> `Chat()`  [INFERRED]
  docs/DECISIONS.md → apps/mobile/src/app/chat/[threadId].tsx
- `matchesSearch()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/data/chat.ts → docs/DECISIONS.md
- `openChat()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/data/chat.ts → docs/DECISIONS.md
- `D72: T5 live chat (one app-wide Realtime subscription, typing broadcast)` --references--> `useChatRealtime()`  [INFERRED]
  docs/DECISIONS.md → apps/mobile/src/data/chat.ts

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

## Communities (82 total, 3 thin omitted)

### Community 0 - "Icon · Card"
Cohesion: 0.07
Nodes (49): Explore(), styles, DEMO_BASE, FLAGS, SLOTS, styles, THEMES, WEEK (+41 more)

### Community 1 - "Date Formatting & Time Slots"
Cohesion: 0.07
Nodes (47): GallerySheet(), styles, styles, ar, en, galleryCopy, nour, photoWalk (+39 more)

### Community 2 - "Gallery Screen & Theme"
Cohesion: 0.07
Nodes (40): styles, ThemePref, resolveScheme(), Scheme, useTheme(), Avatar(), Props, styles (+32 more)

### Community 3 - "Ar App Strings · Tasks"
Cohesion: 0.06
Nodes (47): 5. Book soonest 1:1 oud time, 7. Both in Bookings, 3. Category tray, 2. Sign up and verify, land on Home, Capabilities and constraints, Arabic app strings to translate, Appearance sheet strings (3), Buttons and messages strings (5) (+39 more)

### Community 4 - "[Ref] · [Id]"
Cohesion: 0.10
Nodes (43): SignUp(), Welcome(), styles, DemoCheckout(), InstructorProfile(), WhoWhereScreen(), Preferences(), Reschedule() (+35 more)

### Community 5 - "Chat Requirements & Screens"
Cohesion: 0.07
Nodes (47): Chat(), styles, INSTRUCTOR_TABS, ORDER, ROUTE, TabsLayout(), useMyInstructorId(), byActivity() (+39 more)

### Community 6 - "Phone Sign-up & Verify"
Cohesion: 0.09
Nodes (31): AppearanceSheet(), styles, THEMES, clock(), styles, Verify(), styles, styles (+23 more)

### Community 7 - "Decisions · Agents"
Cohesion: 0.06
Nodes (15): Mobile AGENTS.md (Expo agent guide), EAS build/submit/update, PRODUCT.md (product record), Accessibility & inclusion, Brand commitments: Khatwa (formerly Coach For All), slogan "Every interest starts with a step.", Platform: iPhone-first, adaptive, Positioning, Product principles (+7 more)

### Community 8 - "Brand · Design Handoff"
Cohesion: 0.08
Nodes (38): e2e-screenshots artifact upload from e2e-shots (every journey step, light and dark, D82), 18. Dark mode (navy ground): every tab photographed, Khatwa app (formerly Coach For All), Khatwa Design System artifact (visual source of truth), Phase 2 waiting at the Phase 3 gate (draft specs/phase-3 on approval), Project Map page (build-data.mjs, republished artifact), Khatwa rebrand before Phase 3 (D82, tasks K1-K9), All Round Gothic trial fonts (git-ignored, made by strip-demo-glyphs.py) (+30 more)

### Community 9 - "Selection Lens & Segmented Control"
Cohesion: 0.09
Nodes (31): styles, styles, useIsRTL(), A11yFlag, A11y, isContrast(), mergeA11y(), useA11y() (+23 more)

### Community 10 - "Bookings Filter & Types"
Cohesion: 0.10
Nodes (33): BookingsFilter(), KINDS, styles, TIMES, CancelSheet(), REASONS, styles, ACTIVE (+25 more)

### Community 11 - "Paymob"
Cohesion: 0.11
Nodes (20): demo, fake, sample, at(), env(), HMAC_FIELDS, hmacSha512(), hmacString() (+12 more)

### Community 12 - "Home Data & Time Rules"
Cohesion: 0.11
Nodes (29): FiltersSheet(), styles, WHEN, SORTS, SortSheet(), styles, Availability, byKey() (+21 more)

### Community 13 - "Checkout · Credit"
Cohesion: 0.09
Nodes (26): RemindSheet(), styles, MyBooking, applyPromo(), Booking, DEFAULT_REMINDER, demoPay(), KNOWN (+18 more)

### Community 14 - "Design Handoff · Brand"
Cohesion: 0.10
Nodes (31): All Round Gothic (Demi headlines, Book body), Boldye typeface, logo only (ships as picture), brand #0064a2 (blue 70% + navy 30%) for solid fills and text, 3.1 Colour (Khatwa values under the old token names), control-border token (#7a8a9d / #738398; DS control-border: outlines of fields, chips, secondary buttons, time slots, switch off track), Dark mode on navy ground (#001e43), separator token = DS line (card and list edges, row dividers, tab bar edge), surface-2 token = DS surface-sunken (#f5f6f7 / #001a3b) (+23 more)

### Community 15 - "Design Tokens Pipeline"
Cohesion: 0.12
Nodes (24): Design System: Coach For All (DESIGN.md, superseded by Khatwa D82), Aubergine (#3b0a6b) action colour, Buttons (primary, secondary, plain), Cards, Chips, The Class First Rule, Departures board (signature), Creative North Star: The evening class board (+16 more)

### Community 16 - "Mobile Runtime Dependencies"
Cohesion: 0.06
Nodes (31): dependencies, @cfa/tokens, expo, expo-blur, expo-calendar, expo-constants, expo-font, expo-glass-effect (+23 more)

### Community 17 - "Explore, Map & Calendar Specs"
Cohesion: 0.12
Nodes (26): Add to calendar strings (3), Explore map strings (7), expo-calendar (createEventInCalendarAsync), Floating map/list IconButton on Explore (D68), groupByVenue() and inRegion() map rules, Phase 2 report (Engagement), Descoped after the report: kids and family out until after all phases (D80), What Phase 2 built (chat, ratings, favourites, map, series, calendar, credit history) (+18 more)

### Community 18 - "Working Agreement & Phase 1 Design"
Cohesion: 0.14
Nodes (27): cancel-confirm test ID, 8. Cancel with refund as app credit, 9. Cancel without refund (within 24 h), 10. Refund shows as app credit on Profile, 14. Cancel every week (1,300 EGP credit), Migration 20261105120000_app_credit.sql, Cancel sheet credit wording ("Cancel and get N EGP credit"), grant_credit() ops function (+19 more)

### Community 19 - "Bookings · [Ref]"
Cohesion: 0.17
Nodes (26): BookingDetail(), styles, Confirmed(), RateSheet(), Bookings(), styles, Tab, TABS (+18 more)

### Community 20 - "Home Data & Time Rules 2"
Cohesion: 0.13
Nodes (24): Home(), styles, useProfile(), cairo(), cairoDaysUntil(), Departure, distanceKm(), greetingPeriod() (+16 more)

### Community 21 - "Phase 1 Design: Auth, Payments & Boundaries"
Cohesion: 0.12
Nodes (28): Review & pay "Use my app credit" switch, Phase 1 technical design, App shape and routes, apply_promo() SQL function, Auth (Supabase phone OTP), book() SQL function, Booking ref CFA-#####, Component library (+20 more)

### Community 22 - "Engagement Schema & CI Database Job"
Cohesion: 0.20
Nodes (27): Last seat goes to one of 20 bookings step, supabase job (db reset, lint, pgTAP), T4: Concurrency test, Engagement migration (2026111xxxxxxx_engagement.sql), favourites table, my_threads view (security_invoker), start_thread() SQL function, thread_reads table (read receipts) (+19 more)

### Community 23 - "Settings & Accessibility"
Cohesion: 0.13
Nodes (11): mockSave, mockRpc, mockParams, mockSignOut, Settings, useSettings, off, flat() (+3 more)

### Community 24 - "Phase Boundaries & Skills"
Cohesion: 0.09
Nodes (21): CI workflow, checks job (lint, typecheck, tests, tokens), Local Supabase with fake provider and fixture, e2e job (Maestro Phase 1 + Phase 2 journey on Android emulator), e2e screen recording artifact upload, edge-functions job (Deno check and tests), Emulator: API 34, swangle_indirect GPU, 4 GB, Edge Function log and bookings on failure (+13 more)

### Community 25 - "Tabbar ·  Layout"
Cohesion: 0.12
Nodes (18): styles, Props, styles, GlassLens(), useGlassLens(), Props, SegmentedControl(), styles (+10 more)

### Community 26 - "Project Guide & Design Sources"
Cohesion: 0.10
Nodes (21): Booking card, Bookings Filter sheet, Explore Filters sheet, MonthCalendar, Booking detail strings (13), Bookings strings (41), Explore, Filters and Sort strings (43), Month calendar strings (4) (+13 more)

### Community 27 - "Expo App Config"
Cohesion: 0.08
Nodes (24): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, predictiveBackGestureEnabled, typedRoutes (+16 more)

### Community 28 - "Root Layout & Query Client"
Cohesion: 0.11
Nodes (21): AppToast(), BRAND_FONTS, RootLayout(), RootNavigator(), styles, queryClient, useApplyThemeOverride(), BODY (+13 more)

### Community 29 - "Onboarding Screens"
Cohesion: 0.12
Nodes (20): AREA_ORDER, Pref, PREFS, styles, Area, Discipline, Draft, empty (+12 more)

### Community 30 - "Mobile Package Manifest"
Cohesion: 0.09
Nodes (21): main, name, private, version, @cfa/tokens, expo-blur, expo-calendar, expo-constants (+13 more)

### Community 31 - "Rules · Workshop Test"
Cohesion: 0.12
Nodes (20): listTime(), cairoDay(), cairoOffset(), clampSeats(), fromCairo(), inRegion(), MapItem, MapPin (+12 more)

### Community 32 - "Root Package & Scripts"
Cohesion: 0.09
Nodes (21): dependencies, expo, devDependencies, supabase, engines, node, expo, name (+13 more)

### Community 33 - "Realtime"
Cohesion: 0.10
Nodes (14): @supabase/supabase-js, admin, arrived, coachMsgs, got, [learner, coach, outsider], learnerMsgs, learnerReads (+6 more)

### Community 34 - "Testing Strategy & Monorepo"
Cohesion: 0.16
Nodes (17): Live chat Realtime test step (supabase/tests/realtime.mjs), react-native-maps, Boundaries, Testing and CI, Phase 2 technical design, Phase 2 boundaries (always / ask first / never), Chat client (idempotent send, typing broadcast, mark read), data/chat.ts (threads, messages, send, realtime hooks) (+9 more)

### Community 35 - "Decisions · Product"
Cohesion: 0.14
Nodes (13): Home surface brief (app-wide look, T23), The Glass Is Apple's Rule, Navigation (native tabs, glass), Android tab bar returns on landing on a tab, GlassLens / useGlassLens, Archived Impeccable mocks (apps/mobile/.impeccable/mocks/), NativeTabs (Apple tab bar), Floating TabBar (+5 more)

### Community 36 - "Payment Settlement & Reminders"
Cohesion: 0.13
Nodes (15): 6. Pay by card with fake provider, Departures board (Starting soon near you), Refresh bookings, seats and board after settled payment, Review & pay, Booking errors strings (4), Confirmed strings (19), Demo payment strings (5), Home board strings (+7 more)

### Community 37 - "Ratings"
Cohesion: 0.16
Nodes (15): 15. Rate the finished 1:1 from Past, 17. Sign out sheet fits its content; Stay signed in keeps the session, Cancel sheet fits its content (fitToContents), refresh_demo_slots.sql demo times script, rate_booking() SQL function, reviews table, Before you start: Metro, test sign-ins, second phone as Nour, Chat keyboard check: field sits on the keyboard (D81) (+7 more)

### Community 38 - "Interests Screen & Tests"
Cohesion: 0.30
Nodes (15): Categories(), styles, Interests(), styles, Levels(), styles, useSession(), disciplineName() (+7 more)

### Community 39 - "Product Overview (Handoff)"
Cohesion: 0.13
Nodes (18): Coach For All design handoff (behaviour source; visuals superseded by Khatwa D82), 12. Accessibility, 6.1 App map, Four categories (Hobbies, Sports, Education, Languages), 6.3 Category icons, 11. Content style, 10. Data model, Hobbies-first (+10 more)

### Community 40 - "Review, Pay & Confirmed"
Cohesion: 0.16
Nodes (14): 4. Book two workshop seats, Book screen, group_level_labels data migration, Group page, Groups and level-label migrations pushed to hosted project, Reschedule screen, T23 four UI fixes (nav fade, fact tiles, dark thumb, Home capital), Book strings (13) (+6 more)

### Community 41 - "Decisions · Requirements"
Cohesion: 0.19
Nodes (12): 1. Onboarding: Categories, Interests, Levels, Where (no "who for" since D80), Operating context: categories, journey, rules, Migration 20261114120000_descope_kids (unpublishes kids sessions), family_members table and book() kids rules kept dormant, pgTAP 12_descope_kids, Onboarding strings (29), What was built (Phase 1 learner app and backend), R2 auth (+4 more)

### Community 42 - "Arabic Copy & Dev Machine"
Cohesion: 0.12
Nodes (18): useReminderSync, Atomic slot and seat holds, Booking reference CFA-#####, 7.11 Bookings, 9. Business rules, Cancellation rule (24 h), Members' Circle, 14. Sample content (seed data) (+10 more)

### Community 43 - "Instructor Profile Data"
Cohesion: 0.15
Nodes (12): bookableAfter(), InstructorExtras, nextAvailable(), Offering, OpenSlot, mockParams, padel, pottery (+4 more)

### Community 44 - "CI Jobs & Checks"
Cohesion: 0.19
Nodes (13): helper.sh script, Phase 2 Maestro journey additions (R8.1), 13. Book her 1:1 for two weeks (Repeat weekly), Explore scroll to Nour waits up to 3 minutes (slow CI emulator), 11. Favourite Nour from Explore, 16. Nour in Profile Favourites, 12. Message Nour; reply arrives live, Venue panel instead of map on Android without Maps key (+5 more)

### Community 45 - "Explore Tests"
Cohesion: 0.13
Nodes (14): activeFilterCount(), Filters, OfferingPrice, at(), base, card(), dina, hany (+6 more)

### Community 46 - "Design · 20261106130000 Engagement Functions"
Cohesion: 0.23
Nodes (16): my_bookings view, reschedule_booking() SQL function, book_series() SQL function (calls book() once per week), bookings.series_id column, my_bookings gains series_id, reschedule_booking() wrapper (moved week leaves the series), R5 recurring weekly bookings (2-8 weeks, paid up front), R5.2 One atomic booking of all weeks (book_series) (+8 more)

### Community 47 - "Favourites · Favourites Test"
Cohesion: 0.19
Nodes (10): Favourites(), clients, mockWrite, useFavouriteCards(), useFavouriteIds(), useFavourites(), useToggleFavourite(), InstructorCardRow (+2 more)

### Community 48 - "Token Generator Script"
Cohesion: 0.24
Nodes (14): brandPath, build(), camel(), cssShadow(), glassShadow(), leadingNumber(), outPath, render() (+6 more)

### Community 49 - "Gallery E2E & Dev Setup"
Cohesion: 0.20
Nodes (14): Maestro gallery E2E flow, Gallery flow: Reduce Transparency / Increase Contrast screenshots, Gallery flow: Arabic/RTL screenshots, 7.15 Arabic / RTL, Phase 0 technical design, Mac dev environment and toolchain, Monorepo layout (apps/mobile, packages/tokens, supabase), Zustand settings store (theme, category, devForce) (+6 more)

### Community 50 - "Book Test · Book"
Cohesion: 0.19
Nodes (10): Book(), BookDraft, BookOffering, repeatTexts(), days, mockData, mockParams, now (+2 more)

### Community 51 - "Confirmed & Checkout Tests"
Cohesion: 0.16
Nodes (13): booking(), inDays(), mockAddEvent, mockCheckout, mockDemoPay, mockInvalidate, mockParams, mockPlace (+5 more)

### Community 52 - "Concurrency"
Cohesion: 0.15
Nodes (10): b64(), jwt(), noSeats, seriesRefused, seriesWins, starts, taken, week0 (+2 more)

### Community 53 - "Auth · Favourites"
Cohesion: 0.27
Nodes (10): styles, authErrorKey(), e164(), formatEgMobile(), isValidEgMobile(), Profile, sendCode(), mockSend (+2 more)

### Community 54 - "Credit · Checkout"
Cohesion: 0.23
Nodes (10): CreditHistory(), creditSubtitle(), creditTitle(), styles, TFn, Profile(), CreditLine, useCredit() (+2 more)

### Community 55 - "Phase 1 Requirements & Decisions"
Cohesion: 0.31
Nodes (11): Messages(), ThreadRow(), R1 chat (text, realtime, unread, typing, read receipts), R1.10 New-message phone notifications like reminders (revised D74), R1.11 Swipe to reply (quote, reply bar, VoiceOver Reply), R1.3 Messages tab thread list, R1.4 Messages tab unread badge, R1.5 Chat screen (bubbles, next-booking card) (+3 more)

### Community 56 - "Time Slots"
Cohesion: 0.23
Nodes (11): sat, slots, DayPicker(), groupSlots(), PartOfDay, Props, Slot, SlotState (+3 more)

### Community 57 - "Mobile TypeScript Config"
Cohesion: 0.15
Nodes (11): compilerOptions, allowImportingTsExtensions, noUncheckedIndexedAccess, paths, strict, types, extends, include (+3 more)

### Community 58 - "Phase 0 Report & Requirements"
Cohesion: 0.21
Nodes (12): Phase 0 report, Phase 0 [OPEN] items (Arabic copy, final copy, provisional values), Phase 0 requirements, Category Tray (R8, handoff 6.2), Lint rule rejecting colour literals outside packages/tokens, Dev-only component gallery (R9), Glass material primitive (R6), NavigationBar P17 (one glass capsule) (+4 more)

### Community 59 - "Tokens Test · Generate"
Cohesion: 0.18
Nodes (6): config, fs, { getDefaultConfig }, path, md, expo

### Community 60 - "Demo Instructors · Decisions"
Cohesion: 0.42
Nodes (9): Demo sign-in: Omar, code 111111 hosted / 482917 local and CI; instructors Yasmine and Nour, instructors.user_id column, Instructor journey gate (Messages and Profile tab bar, D69), R1.2 Instructor sign-in for chat (instructors.user_id; Messages and Profile tabs), T3: Seed and push; instructors see Messages and Profile (done, D69, D70), instructors.user_id column (unique, auth.users, on delete set null), demo_instructors.sql (demo instructor sign-ins and demo chat), Demo thread Omar and Nour (two messages) (+1 more)

### Community 61 - "Phase 1 Design Notes"
Cohesion: 0.18
Nodes (10): CI design (checks + supabase jobs), setLanguage RTL switch (forceRTL + reload), R3 Supabase foundation, Phase 0 ordered tasks, T10 i18n + RTL + number format, T21 CategoryTray + trigger, T22 Maestro flow (not run in Phase 0), T24 Graphify update and phase report (+2 more)

### Community 62 - "Mobile Dev Dependencies"
Cohesion: 0.20
Nodes (10): devDependencies, eslint, eslint-config-expo, jest, jest-expo, prettier, @testing-library/react-native, @types/jest (+2 more)

### Community 63 - " Layout"
Cohesion: 0.22
Nodes (5): unstable_settings, GalleryRoute(), unstable_settings, Gallery(), expo-router

### Community 64 - "Tokens Package Manifest"
Cohesion: 0.20
Nodes (9): main, name, private, scripts, check, generate, test, type (+1 more)

### Community 65 - "Base TypeScript Config"
Cohesion: 0.20
Nodes (9): compilerOptions, esModuleInterop, module, moduleResolution, noUncheckedIndexedAccess, resolveJsonModule, skipLibCheck, strict (+1 more)

### Community 66 - "Account · Preferences"
Cohesion: 0.25
Nodes (7): styles, Interest, Level, useArea(), useInterests(), CATEGORIES, LEVELS

### Community 67 - "Design Handoff 2"
Cohesion: 0.22
Nodes (9): Button, Chip, 5. Components, Date tile, Day picker, Instructor card, One primary action per screen, Time slot (+1 more)

### Community 68 - "Category Tray & Explore Specs"
Cohesion: 0.29
Nodes (8): Gallery flow: open tray and pick Sports, 6.2 Category tray, 7.5 Explore, Sheet as formSheet route; CategoryTray as custom Modal with Reanimated, R8 Category Tray (exact), Canvas side-by-sides (R5 AC) not made, R5 discovery, R5.3 Explore

### Community 69 - "Design Handoff"
Cohesion: 0.32
Nodes (8): 7.8 Book (1:1, group, kids), Confirmation ring, 7.4 Home (per category), Payment methods (card, pay at the venue), 7.9 Review & pay, 7. Screens, Paymob payment gateway proposal, R6 booking

### Community 70 - "Glass Chrome Specs (Tabs, Sheets)"
Cohesion: 0.36
Nodes (7): Bottom action bar, Navigation bar (glass capsule), Sheets, 4.4 Signature glass components, Tab bar (floating glass capsule), R7 Primitives P1-P21, T19 TabBar with minimise

### Community 71 - "Theme Tokens & Basics Tests"
Cohesion: 0.25
Nodes (7): blur, dark, radius, shadow, space, touch, type

### Community 72 - "Category Tray & Hand-set Tokens"
Cohesion: 0.25
Nodes (7): component, font, homeIndicator, icon, layout, motion, tray

### Community 74 - "Mobile npm Scripts"
Cohesion: 0.33
Nodes (6): scripts, android, lint, start, test, typecheck

### Community 75 - "Lint Config"
Cohesion: 0.40
Nodes (4): { defineConfig }, expoConfig, eslint, eslint-config-expo

### Community 76 - "Design Handoff · Gallery"
Cohesion: 0.60
Nodes (5): 4.3 Fallbacks, 4. Materials and the rules of Liquid Glass (superseded: no glass, D82), Glass decision table (GlassView / BlurView / frosted), R6 Glass material primitive, T11 Glass + GlassGroup + Icon

### Community 77 - "Phase Boundaries & Skills 2"
Cohesion: 0.40
Nodes (3): Working agreement, DESIGN_HANDOFF.md (source of truth), Required skills: spec-driven-development, graphify, ponytail

### Community 78 - "Package"
Cohesion: 0.50
Nodes (4): jest, preset, resolver, setupFiles

### Community 79 - "Categorytray · Interesttile"
Cohesion: 0.67
Nodes (3): CategoryTray(), Radio(), openTray()

## Ambiguous Edges - Review These
- `Gallery flow: Arabic/RTL screenshots` → `setLanguage RTL switch (forceRTL + reload)`  [AMBIGUOUS]
  apps/mobile/e2e/gallery.yaml · relation: conceptually_related_to

## Knowledge Gaps
- **57 isolated node(s):** `@cfa/tokens`, `expo-blur`, `expo-glass-effect`, `expo-localization`, `jest` (+52 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 554 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Decisions log (DECISIONS.md)` connect `Decisions · Agents` to `Ar App Strings · Tasks`, `Brand · Design Handoff`, `Design Handoff · Brand`, `Design Tokens Pipeline`, `Explore, Map & Calendar Specs`, `Working Agreement & Phase 1 Design`, `Phase Boundaries & Skills`, `Project Guide & Design Sources`, `Testing Strategy & Monorepo`, `Decisions · Product`, `Payment Settlement & Reminders`, `Ratings`, `Review, Pay & Confirmed`, `Decisions · Requirements`, `CI Jobs & Checks`, `Phase 1 Requirements & Decisions`, `Demo Instructors · Decisions`, `Phase 1 Design Notes`, `Phase Boundaries & Skills 2`?**
  _High betweenness centrality (0.169) - this node is a cross-community bridge._
- **What connects `@cfa/tokens`, `expo-blur`, `expo-glass-effect` to the rest of the system?**
  _57 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Icon · Card` be split into smaller, more focused modules?**
  _Cohesion score 0.06672519754170325 - nodes in this community are weakly interconnected._
- **Why does `D80: Kids and family descoped until after all phases` connect `Decisions · Requirements` to `Date Formatting & Time Slots`, `Gallery Screen & Theme`, `Ar App Strings · Tasks`, `[Ref] · [Id]`, `Payment Settlement & Reminders`, `Decisions · Agents`, `Review, Pay & Confirmed`, `Selection Lens & Segmented Control`, `Home Data & Time Rules`, `Explore, Map & Calendar Specs`, `Project Guide & Design Sources`, `Onboarding Screens`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Should `Date Formatting & Time Slots` be split into smaller, more focused modules?**
  _Cohesion score 0.07067307692307692 - nodes in this community are weakly interconnected._
- **Why does `D64: Refunds are app credit` connect `Working Agreement & Phase 1 Design` to `Date Formatting & Time Slots`, `Gallery Screen & Theme`, `Payment Settlement & Reminders`, `Decisions · Agents`, `Review, Pay & Confirmed`, `Decisions · Requirements`, `Bookings Filter & Types`, `Arabic Copy & Dev Machine`, `Explore, Map & Calendar Specs`, `Phase 1 Design: Auth, Payments & Boundaries`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Gallery flow: Arabic/RTL screenshots` and `setLanguage RTL switch (forceRTL + reload)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._