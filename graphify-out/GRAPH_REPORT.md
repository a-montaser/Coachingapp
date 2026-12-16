# Graph Report - Coaching app  (2026-12-16)

## Corpus Check
- 18 files · ~157,754 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1768 nodes · 5779 edges · 78 communities (73 shown, 5 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 434 edges (avg confidence: 0.85)
- Token cost: 60,000 input · 6,000 output

## Community Hubs (Navigation)
- Home Data & Time Rules
- Icon · Card
- Interests Screen & Tests
- Ar App Strings · Tasks
- Decisions Log & Expo Docs Rule
- CI Jobs & Checks
- Date Formatting & Time Slots
- Bookings Filter & Types
- Decisions · Product
- Phone Sign-up & Verify
- Gallery Screen & Theme
- Rules · Workshop Test
- Paymob
- Phase Boundaries & Skills
- Checkout · Credit
- Project Guide & Design Sources
- Mobile Package Manifest
- Engagement Schema & CI Database Job
- T · Emptystate
- Mobile Runtime Dependencies
- Daypicker · Categorytray
- Design Tokens Pipeline
- Working Agreement & Phase 1 Design
- Explore, Map & Calendar Specs
- Phase 1 Design: Auth, Payments & Boundaries
- Phase 1 Requirements & Decisions
- Root Layout & Query Client
- Expo App Config
- Accessibility & Glass Lens
- Payment Settlement & Reminders
- Onboarding Screens
- Tabbar ·  Layout
- Chat Requirements & Screens
- Root Package & Scripts
- Working Agreement
- Avatar · Bottomactionbar
- Realtime
- Weekly Series & Phase 2 Functions
- Index · Dates Test
- Review, Pay & Confirmed
- Settings & Accessibility
- Product Overview (Handoff)
- Confirmed & Checkout Tests
- Auth · Account
- Credit · Credit Test
- Phase 0 Report & Requirements
- Gallery E2E & Dev Setup
- Phase 1 Design Notes
- Token Generator Script
- Ratings
- Reminders · Reminders Test
- Chat Test · Chat
- Concurrency
- Mobile TypeScript Config
- Selection Lens & Segmented Control
- Tokens Test · Generate
- Design Handoff
- Favourites · Home
- Seed Instructors & Workshops
- Arabic Copy & Dev Machine
- Mobile Dev Dependencies
- [Ref] · Bookings
- Tokens Package Manifest
- Base TypeScript Config
- Instructor Profile Data
- Payments & Open Questions
- Glass Chrome Specs (Tabs, Sheets)
- Phase Boundaries & Skills 2
- Theme Tokens & Basics Tests
- Category Tray & Hand-set Tokens
- Category Tray & Explore Specs
- Mobile npm Scripts
- Phase2 · Ar App Strings
-  Layout · Gallery
-  Layout
- Deno Config

## God Nodes (most connected - your core abstractions)
1. `T()` - 114 edges
2. `react-native` - 109 edges
3. `useTheme()` - 91 edges
4. `Decisions log (DECISIONS.md)` - 87 edges
5. `react` - 54 edges
6. `Arabic app strings to translate` - 52 edges
7. `Icon()` - 50 edges
8. `react-i18next` - 50 edges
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

## Communities (78 total, 5 thin omitted)

### Community 0 - "Home Data & Time Rules"
Cohesion: 0.05
Nodes (70): FiltersSheet(), SortSheet(), Explore(), styles, Home(), styles, activeFilterCount(), Availability (+62 more)

### Community 1 - "Icon · Card"
Cohesion: 0.07
Nodes (52): DEMO_BASE, FLAGS, SLOTS, styles, THEMES, WEEK, ThemePref, Scheme (+44 more)

### Community 2 - "Interests Screen & Tests"
Cohesion: 0.09
Nodes (39): SignUp(), KINDS, styles, TIMES, styles, WHEN, styles, Categories() (+31 more)

### Community 3 - "Ar App Strings · Tasks"
Cohesion: 0.07
Nodes (45): 5. Book soonest 1:1 oud time, 3. Category tray, 6. Pay by card with fake provider, 2. Sign up and verify, land on Home, Capabilities and constraints, useReminderSync, Arabic app strings to translate, Appearance sheet strings (3) (+37 more)

### Community 4 - "Decisions Log & Expo Docs Rule"
Cohesion: 0.06
Nodes (50): Playfair Display display font, Step screenshots saved to e2e-output/shots (p1-01..p1-20), 18. Dark mode (navy ground): every tab photographed, All Round Gothic trial fonts (git-ignored, made by strip-demo-glyphs.py), Khatwa brand tokens (docs/BRAND.md), All Round Gothic (Demi headlines, Book body), Boldye typeface, logo only (ships as picture), brand #0064a2 (blue 70% + navy 30%) for solid fills and text (+42 more)

### Community 5 - "CI Jobs & Checks"
Cohesion: 0.07
Nodes (39): CI workflow, Local Supabase with fake provider and fixture, e2e job (Maestro Phase 1 + Phase 2 journey on Android emulator), e2e screen recording artifact upload, e2e-screenshots artifact upload (every journey step, light and dark, D82), edge-functions job (Deno check and tests), Emulator: API 34, swangle_indirect GPU, 4 GB, Edge Function log and bookings on failure (+31 more)

### Community 6 - "Date Formatting & Time Slots"
Cohesion: 0.10
Nodes (38): styles, GallerySheet(), styles, styles, styles, useMyInstructorId(), monthsAhead(), dateFormat() (+30 more)

### Community 7 - "Bookings Filter & Types"
Cohesion: 0.09
Nodes (45): BookingDetail(), BookingsFilter(), Confirmed(), RateSheet(), Bookings(), styles, Tab, TABS (+37 more)

### Community 8 - "Decisions · Product"
Cohesion: 0.06
Nodes (9): Mobile AGENTS.md (Expo agent guide), EAS build/submit/update, Brand commitments: Khatwa (formerly Coach For All), slogan "Every interest starts with a step.", Platform: iPhone-first, adaptive, Decisions log (DECISIONS.md), GlassGroup (GlassEffectContainer), Buttons (mostly screen-reader labels) strings (6), Assumption: Expo Go on iPhone, SDK 57 (+1 more)

### Community 9 - "Phone Sign-up & Verify"
Cohesion: 0.10
Nodes (31): styles, clock(), styles, Verify(), Welcome(), DemoCheckout(), styles, WhoWhereScreen() (+23 more)

### Community 10 - "Gallery Screen & Theme"
Cohesion: 0.13
Nodes (24): AppearanceSheet(), styles, THEMES, styles, styles, LANGS, LanguageSheet(), styles (+16 more)

### Community 11 - "Rules · Workshop Test"
Cohesion: 0.09
Nodes (30): Book(), Reschedule(), Workshop(), repeatTexts(), days, mockData, mockParams, now (+22 more)

### Community 12 - "Paymob"
Cohesion: 0.11
Nodes (20): demo, fake, sample, at(), env(), HMAC_FIELDS, hmacSha512(), hmacString() (+12 more)

### Community 13 - "Phase Boundaries & Skills"
Cohesion: 0.08
Nodes (23): PRODUCT.md (product record), Accessibility & inclusion, Evidence on hand, Positioning, Product principles, Product purpose: directory and booking, Users: Cairo adults booking lessons, Khatwa app (formerly Coach For All) (+15 more)

### Community 14 - "Checkout · Credit"
Cohesion: 0.09
Nodes (29): BookDraft, BookOffering, applyPromo(), Booking, CreditLine, demoPay(), KNOWN, placeBooking() (+21 more)

### Community 15 - "Project Guide & Design Sources"
Cohesion: 0.09
Nodes (27): 7. Both in Bookings, Booking card, Bookings Filter sheet, Explore Filters sheet, MonthCalendar, Booking detail strings (13), Bookings strings (41), Explore, Filters and Sort strings (43) (+19 more)

### Community 16 - "Mobile Package Manifest"
Cohesion: 0.06
Nodes (30): { defineConfig }, expoConfig, jest, preset, resolver, setupFiles, expo, main (+22 more)

### Community 17 - "Engagement Schema & CI Database Job"
Cohesion: 0.18
Nodes (31): react-native-maps, Phase 2 technical design, Engagement migration (2026111xxxxxxx_engagement.sql), favourites table, instructors.user_id column, MapPin custom marker, messages.reply_to (migration 20261110120000_message_replies), messages table (+23 more)

### Community 18 - "T · Emptystate"
Cohesion: 0.10
Nodes (21): styles, TFn, styles, styles, styles, EmptyState(), Props, styles (+13 more)

### Community 19 - "Mobile Runtime Dependencies"
Cohesion: 0.06
Nodes (31): dependencies, @cfa/tokens, expo, expo-blur, expo-calendar, expo-constants, expo-font, expo-glass-effect (+23 more)

### Community 20 - "Daypicker · Categorytray"
Cohesion: 0.12
Nodes (21): isSameCairoDay(), useIsRTL(), CATEGORIES, Props, styles, Composer(), Props, styles (+13 more)

### Community 21 - "Design Tokens Pipeline"
Cohesion: 0.11
Nodes (24): Design System: Coach For All (DESIGN.md, superseded by Khatwa D82), Aubergine (#3b0a6b) action colour, Buttons (primary, secondary, plain), Cards, Chips, The Class First Rule, Departures board (signature), Creative North Star: The evening class board (+16 more)

### Community 22 - "Working Agreement & Phase 1 Design"
Cohesion: 0.14
Nodes (26): cancel-confirm test ID, 8. Cancel with refund as app credit, 9. Cancel without refund (within 24 h), 10. Refund shows as app credit on Profile, 14. Cancel every week (1,300 EGP credit), Migration 20261105120000_app_credit.sql, Cancel sheet credit wording ("Cancel and get N EGP credit"), Profile app credit row (+18 more)

### Community 23 - "Explore, Map & Calendar Specs"
Cohesion: 0.15
Nodes (24): Demo sign-in: Omar, code 111111 hosted / 482917 local and CI; instructors Yasmine and Nour, Add to calendar strings (3), Explore map strings (7), G1: GitHub push and CI green (PR into main waits for owner), expo-calendar (createEventInCalendarAsync), Instructor journey gate (Messages and Profile tab bar, D69), Floating map/list IconButton on Explore (D68), Phase 2 requirements: Engagement (+16 more)

### Community 24 - "Phase 1 Design: Auth, Payments & Boundaries"
Cohesion: 0.11
Nodes (28): Review & pay "Use my app credit" switch, Phase 1 technical design, App shape and routes, apply_promo() SQL function, Auth (Supabase phone OTP), book() SQL function, Booking ref CFA-#####, Component library (+20 more)

### Community 25 - "Phase 1 Requirements & Decisions"
Cohesion: 0.14
Nodes (22): Live chat Realtime test step (supabase/tests/realtime.mjs), 12. Message Nour; reply arrives live, InstructorProfile(), useMessages(), Testing and CI, Chat client (idempotent send, typing broadcast, mark read), data/chat.ts (threads, messages, send, realtime hooks), Realtime channels (thread:<id> per chat + app-wide messages subscription) (+14 more)

### Community 26 - "Root Layout & Query Client"
Cohesion: 0.10
Nodes (21): AppToast(), BRAND_FONTS, RootLayout(), RootNavigator(), styles, queryClient, useApplyThemeOverride(), useSheetOptions() (+13 more)

### Community 27 - "Expo App Config"
Cohesion: 0.08
Nodes (24): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, predictiveBackGestureEnabled, typedRoutes (+16 more)

### Community 28 - "Accessibility & Glass Lens"
Cohesion: 0.13
Nodes (18): Chat(), styles, ChatBubble(), Props, styles, ConfirmationRing(), styles, Props (+10 more)

### Community 29 - "Payment Settlement & Reminders"
Cohesion: 0.14
Nodes (18): 1. Onboarding: Categories, Interests, Levels, Where (no "who for" since D80), Operating context: categories, journey, rules, Book screen, Migration 20261114120000_descope_kids (unpublishes kids sessions), family_members table and book() kids rules kept dormant, pgTAP 12_descope_kids, Book strings (13), Interests and levels strings (3) (+10 more)

### Community 30 - "Onboarding Screens"
Cohesion: 0.11
Nodes (19): Level, Profile, Area, Discipline, Draft, empty, finishOnboarding(), LEVELS (+11 more)

### Community 31 - "Tabbar ·  Layout"
Cohesion: 0.15
Nodes (18): INSTRUCTOR_TABS, ORDER, ROUTE, TabsLayout(), notifyMessage(), useOpenChatFromNotification(), Props, restoreTabBar() (+10 more)

### Community 32 - "Chat Requirements & Screens"
Cohesion: 0.14
Nodes (21): Messages(), byActivity(), contextLine(), dayTime(), listTime(), markRead(), matchesSearch(), mergeMessage() (+13 more)

### Community 33 - "Root Package & Scripts"
Cohesion: 0.09
Nodes (21): dependencies, expo, devDependencies, supabase, engines, node, expo, name (+13 more)

### Community 34 - "Working Agreement"
Cohesion: 0.14
Nodes (12): Home surface brief (app-wide look, T23), The Glass Is Apple's Rule, Android tab bar returns on landing on a tab, GlassLens / useGlassLens, Flat Khatwa tab bar on iOS too (replaces native iOS tabs), com.coachforall.app and coachforall:// kept until store accounts exist, NativeTabs (Apple tab bar), Floating TabBar (+4 more)

### Community 35 - "Avatar · Bottomactionbar"
Cohesion: 0.15
Nodes (13): styles, Review(), styles, Avatar(), Props, styles, Banner(), styles (+5 more)

### Community 36 - "Realtime"
Cohesion: 0.10
Nodes (14): @supabase/supabase-js, admin, arrived, coachMsgs, got, [learner, coach, outsider], learnerMsgs, learnerReads (+6 more)

### Community 37 - "Weekly Series & Phase 2 Functions"
Cohesion: 0.18
Nodes (20): 13. Book her 1:1 for two weeks (Repeat weekly), Weekly series strings (Repeat weekly, Cancel every week) (14), my_bookings view, reschedule_booking() SQL function, book_series() SQL function (calls book() once per week), bookings.series_id column, my_bookings gains series_id, reschedule_booking() wrapper (moved week leaves the series) (+12 more)

### Community 38 - "Index · Dates Test"
Cohesion: 0.13
Nodes (10): i18n, keys(), missingArabicKeys(), setLanguage(), Tree, sat, slots, flat() (+2 more)

### Community 39 - "Review, Pay & Confirmed"
Cohesion: 0.15
Nodes (15): 4. Book two workshop seats, grant_credit() ops function, group_level_labels data migration, Group page, Groups and level-label migrations pushed to hosted project, Reschedule screen, T23 four UI fixes (nav fade, fact tiles, dark thumb, Home capital), Members' Circle (+7 more)

### Community 40 - "Settings & Accessibility"
Cohesion: 0.18
Nodes (13): mockSave, mockRpc, A11yFlag, Lang, Settings, useSettings, off, A11y (+5 more)

### Community 41 - "Product Overview (Handoff)"
Cohesion: 0.13
Nodes (18): Coach For All design handoff (behaviour source; visuals superseded by Khatwa D82), 12. Accessibility, 6.1 App map, Four categories (Hobbies, Sports, Education, Languages), 6.3 Category icons, 11. Content style, 10. Data model, Hobbies-first (+10 more)

### Community 42 - "Confirmed & Checkout Tests"
Cohesion: 0.13
Nodes (16): RemindSheet(), booking(), inDays(), mockAddEvent, mockCheckout, mockDemoPay, mockInvalidate, mockParams (+8 more)

### Community 43 - "Auth · Account"
Cohesion: 0.16
Nodes (12): Profile(), styles, Interest, useArea(), useInterests(), useProfile(), useCredit(), mockParams (+4 more)

### Community 44 - "Credit · Credit Test"
Cohesion: 0.13
Nodes (9): CreditHistory(), creditSubtitle(), creditTitle(), GalleryRoute(), useCreditHistory(), mockLines, Gallery(), fitLines() (+1 more)

### Community 45 - "Phase 0 Report & Requirements"
Cohesion: 0.17
Nodes (14): checks job (lint, typecheck, tests, tokens), Phase 0 report, Phase 0 [OPEN] items (Arabic copy, final copy, provisional values), Phase 0 requirements, Category Tray (R8, handoff 6.2), Lint rule rejecting colour literals outside packages/tokens, Design tokens package (packages/tokens, R4), Dev-only component gallery (R9) (+6 more)

### Community 46 - "Gallery E2E & Dev Setup"
Cohesion: 0.20
Nodes (15): Maestro gallery E2E flow, Gallery flow: Reduce Transparency / Increase Contrast screenshots, 4.3 Fallbacks, 4. Materials and the rules of Liquid Glass (superseded: no glass, D82), Phase 0 technical design, Mac dev environment and toolchain, Glass decision table (GlassView / BlurView / frosted), Monorepo layout (apps/mobile, packages/tokens, supabase) (+7 more)

### Community 47 - "Phase 1 Design Notes"
Cohesion: 0.14
Nodes (14): Gallery flow: Arabic/RTL screenshots, 7.15 Arabic / RTL, CI design (checks + supabase jobs), setLanguage RTL switch (forceRTL + reload), R3 Supabase foundation, R5 Theme, direction and accessibility plumbing, Phase 0 ordered tasks, T10 i18n + RTL + number format (+6 more)

### Community 48 - "Token Generator Script"
Cohesion: 0.24
Nodes (14): brandPath, build(), camel(), cssShadow(), glassShadow(), leadingNumber(), outPath, render() (+6 more)

### Community 49 - "Ratings"
Cohesion: 0.22
Nodes (14): Last seat goes to one of 20 bookings step, Supabase CLI pinned to 2.121.0, supabase job (db reset, lint, pgTAP), Rate sheet strings (11), T4: Concurrency test, rate_booking() SQL function, reviews table, R2 ratings (Rate sheet on completed bookings) (+6 more)

### Community 50 - "Reminders · Reminders Test"
Cohesion: 0.18
Nodes (10): MyBooking, DEFAULT_REMINDER, ReminderChoice, askReminderPermission(), REMINDED, syncReminders(), N, useReminderSync() (+2 more)

### Community 51 - "Chat Test · Chat"
Cohesion: 0.16
Nodes (13): ago(), mockBroadcast, mockHandlers, mockInsert, mockMessages, mockNotif, mockSetData, mockThreads (+5 more)

### Community 52 - "Concurrency"
Cohesion: 0.15
Nodes (10): b64(), jwt(), noSeats, seriesRefused, seriesWins, starts, taken, week0 (+2 more)

### Community 53 - "Mobile TypeScript Config"
Cohesion: 0.15
Nodes (11): compilerOptions, allowImportingTsExtensions, noUncheckedIndexedAccess, paths, strict, types, extends, include (+3 more)

### Community 54 - "Selection Lens & Segmented Control"
Cohesion: 0.24
Nodes (9): GlassLens(), Lens, styles, useGlassLens(), Props, SegmentedControl(), styles, react-native-gesture-handler (+1 more)

### Community 55 - "Tokens Test · Generate"
Cohesion: 0.18
Nodes (6): config, fs, { getDefaultConfig }, path, md, expo

### Community 56 - "Design Handoff"
Cohesion: 0.18
Nodes (11): Navigation (native tabs, glass), Button, Chip, 5. Components, Date tile, Day picker, Instructor card, One primary action per screen (+3 more)

### Community 57 - "Favourites · Home"
Cohesion: 0.27
Nodes (7): Favourites(), clients, mockWrite, useFavouriteCards(), useFavouriteIds(), useFavourites(), useToggleFavourite()

### Community 58 - "Seed Instructors & Workshops"
Cohesion: 0.27
Nodes (9): nour, photoWalk, seedFor(), text, wheelTaster, when(), yasmine, Instructor (+1 more)

### Community 59 - "Arabic Copy & Dev Machine"
Cohesion: 0.20
Nodes (11): Atomic slot and seat holds, Booking reference CFA-#####, 7.11 Bookings, 9. Business rules, Cancellation rule (24 h), 14. Sample content (seed data), R9 Gallery screen, T12 Gallery shell (+3 more)

### Community 60 - "Mobile Dev Dependencies"
Cohesion: 0.20
Nodes (10): devDependencies, eslint, eslint-config-expo, jest, jest-expo, prettier, @testing-library/react-native, @types/jest (+2 more)

### Community 61 - "[Ref] · Bookings"
Cohesion: 0.36
Nodes (9): CancelSheet(), REASONS, styles, cancelOutcome(), laterWeeks(), seriesCancelCredit(), BookingErrorKey, cancelBooking() (+1 more)

### Community 62 - "Tokens Package Manifest"
Cohesion: 0.20
Nodes (9): main, name, private, scripts, check, generate, test, type (+1 more)

### Community 63 - "Base TypeScript Config"
Cohesion: 0.20
Nodes (9): compilerOptions, esModuleInterop, module, moduleResolution, noUncheckedIndexedAccess, resolveJsonModule, skipLibCheck, strict (+1 more)

### Community 64 - "Instructor Profile Data"
Cohesion: 0.25
Nodes (4): nextAvailable(), mockParams, padel, pottery

### Community 65 - "Payments & Open Questions"
Cohesion: 0.32
Nodes (8): 7.8 Book (1:1, group, kids), Confirmation ring, 7.4 Home (per category), Payment methods (card, pay at the venue), 7.9 Review & pay, 7. Screens, Paymob payment gateway proposal, R6 booking

### Community 66 - "Glass Chrome Specs (Tabs, Sheets)"
Cohesion: 0.36
Nodes (7): Bottom action bar, Navigation bar (glass capsule), Sheets, 4.4 Signature glass components, Tab bar (floating glass capsule), R7 Primitives P1-P21, T19 TabBar with minimise

### Community 67 - "Phase Boundaries & Skills 2"
Cohesion: 0.25
Nodes (5): Working agreement, DESIGN_HANDOFF.md (source of truth), Required skills: spec-driven-development, graphify, ponytail, Boundaries, Phase 2 boundaries (always / ask first / never)

### Community 68 - "Theme Tokens & Basics Tests"
Cohesion: 0.25
Nodes (7): blur, dark, radius, shadow, space, touch, type

### Community 69 - "Category Tray & Hand-set Tokens"
Cohesion: 0.25
Nodes (7): component, font, homeIndicator, icon, layout, motion, tray

### Community 70 - "Category Tray & Explore Specs"
Cohesion: 0.33
Nodes (7): Gallery flow: open tray and pick Sports, 6.2 Category tray, 7.5 Explore, Sheet as formSheet route; CategoryTray as custom Modal with Reanimated, R8 Category Tray (exact), R5 discovery, R5.3 Explore

### Community 72 - "Mobile npm Scripts"
Cohesion: 0.33
Nodes (6): scripts, android, lint, start, test, typecheck

### Community 73 - "Phase2 · Ar App Strings"
Cohesion: 0.40
Nodes (5): 11. Favourite Nour from Explore, 16. Nour in Profile Favourites, Favourites and hearts strings (6), R3 favourites (heart on instructors, Profile Favourites list), T7: Favourites (done)

## Ambiguous Edges - Review These
- `Gallery flow: Arabic/RTL screenshots` → `setLanguage RTL switch (forceRTL + reload)`  [AMBIGUOUS]
  apps/mobile/e2e/gallery.yaml · relation: conceptually_related_to

## Knowledge Gaps
- **59 isolated node(s):** `expo`, `supabase`, `Boldye typeface, logo only (ships as picture)`, `Khatwa brand book (Branding files/Khatwa.pdf, not in git)`, `Inputs` (+54 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 554 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Decisions log (DECISIONS.md)` connect `Decisions · Product` to `Working Agreement`, `Ar App Strings · Tasks`, `Phase Boundaries & Skills 2`, `CI Jobs & Checks`, `Review, Pay & Confirmed`, `Phase Boundaries & Skills`, `Phase 1 Design Notes`, `Project Guide & Design Sources`, `Design Tokens Pipeline`, `Working Agreement & Phase 1 Design`, `Explore, Map & Calendar Specs`, `Phase 1 Requirements & Decisions`, `Payment Settlement & Reminders`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._
- **What connects `expo`, `supabase`, `Boldye typeface, logo only (ships as picture)` to the rest of the system?**
  _59 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Home Data & Time Rules` be split into smaller, more focused modules?**
  _Cohesion score 0.050957481337228175 - nodes in this community are weakly interconnected._
- **Why does `D80: Kids and family descoped until after all phases` connect `Payment Settlement & Reminders` to `Home Data & Time Rules`, `Interests Screen & Tests`, `Avatar · Bottomactionbar`, `Ar App Strings · Tasks`, `CI Jobs & Checks`, `Date Formatting & Time Slots`, `Review, Pay & Confirmed`, `Decisions · Product`, `Decisions Log & Expo Docs Rule`, `Auth · Account`, `Project Guide & Design Sources`, `Ratings`, `Design Tokens Pipeline`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Should `Icon · Card` be split into smaller, more focused modules?**
  _Cohesion score 0.06961770623742455 - nodes in this community are weakly interconnected._
- **Why does `D64: Refunds are app credit` connect `Working Agreement & Phase 1 Design` to `Avatar · Bottomactionbar`, `Review, Pay & Confirmed`, `Decisions · Product`, `Auth · Account`, `Payment Settlement & Reminders`, `Design Tokens Pipeline`, `Explore, Map & Calendar Specs`, `Phase 1 Design: Auth, Payments & Boundaries`, `Arabic Copy & Dev Machine`, `[Ref] · Bookings`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Gallery flow: Arabic/RTL screenshots` and `setLanguage RTL switch (forceRTL + reload)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._