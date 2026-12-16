# Graph Report - Coaching app  (2026-12-16)

## Corpus Check
- 8 files · ~158,906 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1780 nodes · 5821 edges · 82 communities (75 shown, 7 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 439 edges (avg confidence: 0.85)
- Token cost: 38,000 input · 4,000 output

## Community Hubs (Navigation)
- Icon · Card
- Interests Screen & Tests
- Brand · Design Handoff
- Ar App Strings · Tasks
- Date Formatting & Time Slots
- [Ref] · [Id]
- Bookings Filter & Types
- Phone Sign-up & Verify
- Gallery Screen & Theme
- CI Jobs & Checks
- Payment Settlement & Reminders
- Home Data & Time Rules
- Rules · Workshop Test
- Chat Requirements & Screens
- Paymob
- Decisions · Product
- Decisions · Agents
- Design Tokens Pipeline
- T · Emptystate
- Mobile Runtime Dependencies
- Checkout · Credit
- Phase Boundaries & Skills
- Onboarding Screens
- Phase 1 Design: Auth, Payments & Boundaries
- Expo App Config
- Root Layout & Query Client
- Working Agreement & Phase 1 Design
- Mobile Package Manifest
- Engagement Schema & CI Database Job
- Project Guide & Design Sources
- Testing Strategy & Monorepo
- Review, Pay & Confirmed
- Design · 20261106130000 Engagement Functions
- Explore, Map & Calendar Specs
- Settings & Accessibility
- Tabbar ·  Layout
- Root Package & Scripts
- Realtime
- Product Overview (Handoff)
- Home Data & Time Rules 2
- Instructor Profile Data
- Phase Boundaries & Skills 2
- Phase 1 Design Notes
- Reminders · Reminders Test
- Token Generator Script
- Gallery E2E & Dev Setup
- Selection Lens & Segmented Control
- Phase 1 Requirements & Decisions
- Auth · Favourites
- Confirmed & Checkout Tests
- Concurrency
- Mobile TypeScript Config
- Phase 0 Report & Requirements
- Tokens Test · Generate
- Favourites · Favourites Test
- Theme Tokens & Basics Tests
- Demo Instructors · Decisions
- Seed Instructors & Workshops
- Arabic Copy & Dev Machine
- Mobile Dev Dependencies
- Bookings · Bookings Filter
- Usea11Y · Confirmationring
- Ratings
- Tokens Package Manifest
- Base TypeScript Config
- Categorytray · Interesttile
- Design Handoff
- Design Handoff 2
- Gallery Sheet & Copy
- Glass Chrome Specs (Tabs, Sheets)
- Category Tray & Hand-set Tokens
- Mobile npm Scripts
- Lint Config
- Design Handoff · Gallery
- Package
- Favourites Test · Glass Test
-  Layout · Gallery
- Gallery · Gallery
-  Layout
- Deno Config

## God Nodes (most connected - your core abstractions)
1. `T()` - 126 edges
2. `react-native` - 109 edges
3. `useTheme()` - 91 edges
4. `Decisions log (DECISIONS.md)` - 89 edges
5. `react` - 54 edges
6. `Icon()` - 53 edges
7. `Arabic app strings to translate` - 52 edges
8. `react-i18next` - 50 edges
9. `Button()` - 48 edges
10. `useLang()` - 45 edges

## Surprising Connections (you probably didn't know these)
- `InstructorProfile()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/app/instructor/[id].tsx → docs/DECISIONS.md
- `R1.9 Message entry points Phase 1 hid` --references--> `InstructorProfile()`  [INFERRED]
  specs/phase-2/requirements.md → apps/mobile/src/app/instructor/[id].tsx
- `D81: Sign out sheet fits content; chat field sits on the keyboard` --references--> `SignOutSheet()`  [INFERRED]
  docs/DECISIONS.md → apps/mobile/src/app/sign-out.tsx
- `BookingDetail()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/app/booking/[ref].tsx → docs/DECISIONS.md
- `R1.9 Message entry points Phase 1 hid` --references--> `BookingDetail()`  [INFERRED]
  specs/phase-2/requirements.md → apps/mobile/src/app/booking/[ref].tsx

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

## Communities (82 total, 7 thin omitted)

### Community 0 - "Icon · Card"
Cohesion: 0.07
Nodes (55): Home(), styles, DEMO_BASE, FLAGS, SLOTS, styles, THEMES, WEEK (+47 more)

### Community 1 - "Interests Screen & Tests"
Cohesion: 0.10
Nodes (41): KINDS, styles, TIMES, styles, styles, TFn, styles, styles (+33 more)

### Community 2 - "Brand · Design Handoff"
Cohesion: 0.06
Nodes (55): Playfair Display display font, Khatwa Design System artifact (visual source of truth), All Round Gothic trial fonts (git-ignored, made by strip-demo-glyphs.py), Khatwa brand tokens (docs/BRAND.md), All Round Gothic (Demi headlines, Book body), Boldye typeface, logo only (ships as picture), brand #0064a2 (blue 70% + navy 30%) for solid fills and text, 3.1 Colour (Khatwa values under the old token names) (+47 more)

### Community 3 - "Ar App Strings · Tasks"
Cohesion: 0.06
Nodes (47): Phase 1 Maestro journey (R10.1), 5. Book soonest 1:1 oud time, 7. Both in Bookings, 3. Category tray, 2. Sign up and verify, land on Home, Capabilities and constraints, Arabic app strings to translate, App credit strings (review, cancel, profile) (+39 more)

### Community 4 - "Date Formatting & Time Slots"
Cohesion: 0.07
Nodes (43): styles, LANGS, LanguageSheet(), styles, dateFormat(), formatDayOfMonth(), formatDistance(), formatFullDate() (+35 more)

### Community 5 - "[Ref] · [Id]"
Cohesion: 0.10
Nodes (37): styles, styles, styles, InstructorProfile(), styles, Review(), styles, styles (+29 more)

### Community 6 - "Bookings Filter & Types"
Cohesion: 0.08
Nodes (44): BookingDetail(), BookingsFilter(), Confirmed(), RateSheet(), Bookings(), styles, Tab, TABS (+36 more)

### Community 7 - "Phone Sign-up & Verify"
Cohesion: 0.09
Nodes (30): SignUp(), styles, clock(), styles, Verify(), DemoCheckout(), styles, SignOutSheet() (+22 more)

### Community 8 - "Gallery Screen & Theme"
Cohesion: 0.08
Nodes (29): styles, Welcome(), styles, Scheme, Avatar(), Props, styles, Banner() (+21 more)

### Community 9 - "CI Jobs & Checks"
Cohesion: 0.08
Nodes (33): e2e-screenshots artifact upload from e2e-shots (every journey step, light and dark, D82), helper.sh script, Step screenshots saved to e2e-output/shots (p1-01..p1-20), Phase 2 Maestro journey additions (R8.1), 14. Cancel every week (1,300 EGP credit), 18. Dark mode (navy ground): every tab photographed, Explore scroll to Nour waits up to 3 minutes (slow CI emulator), 11. Favourite Nour from Explore (+25 more)

### Community 10 - "Payment Settlement & Reminders"
Cohesion: 0.08
Nodes (32): 1. Onboarding: Categories, Interests, Levels, Where (no "who for" since D80), 6. Pay by card with fake provider, Operating context: categories, journey, rules, Book screen, Migration 20261114120000_descope_kids (unpublishes kids sessions), family_members table and book() kids rules kept dormant, Refresh bookings, seats and board after settled payment, useReminderSync (+24 more)

### Community 11 - "Home Data & Time Rules"
Cohesion: 0.07
Nodes (39): FiltersSheet(), SortSheet(), activeFilterCount(), Availability, byKey(), DEFAULT_FILTERS, DISTANCES, ExploreState (+31 more)

### Community 12 - "Rules · Workshop Test"
Cohesion: 0.08
Nodes (34): Book(), Reschedule(), BookDraft, BookOffering, repeatTexts(), days, mockData, mockParams (+26 more)

### Community 13 - "Chat Requirements & Screens"
Cohesion: 0.08
Nodes (36): Chat(), byActivity(), contextLine(), dayTime(), markRead(), matchesSearch(), mergeMessage(), Message (+28 more)

### Community 14 - "Paymob"
Cohesion: 0.11
Nodes (20): demo, fake, sample, at(), env(), HMAC_FIELDS, hmacSha512(), hmacString() (+12 more)

### Community 15 - "Decisions · Product"
Cohesion: 0.08
Nodes (24): The Glass Is Apple's Rule, Navigation (native tabs, glass), PRODUCT.md (product record), Accessibility & inclusion, Evidence on hand, Platform: iPhone-first, adaptive, Positioning, Product principles (+16 more)

### Community 16 - "Decisions · Agents"
Cohesion: 0.07
Nodes (6): Mobile AGENTS.md (Expo agent guide), EAS build/submit/update, Brand commitments: Khatwa (formerly Coach For All), slogan "Every interest starts with a step.", Old design canvas artifact (layout reference only, not colour/type/effects), Decisions log (DECISIONS.md), GlassGroup (GlassEffectContainer)

### Community 17 - "Design Tokens Pipeline"
Cohesion: 0.11
Nodes (24): Home surface brief (app-wide look, T23), Design System: Coach For All (DESIGN.md, superseded by Khatwa D82), Aubergine (#3b0a6b) action colour, Buttons (primary, secondary, plain), Cards, Chips, The Class First Rule, Departures board (signature) (+16 more)

### Community 18 - "T · Emptystate"
Cohesion: 0.12
Nodes (19): Explore(), styles, ButtonVariant, Props, styles, Props, styles, FilterButton() (+11 more)

### Community 19 - "Mobile Runtime Dependencies"
Cohesion: 0.06
Nodes (31): dependencies, @cfa/tokens, expo, expo-blur, expo-calendar, expo-constants, expo-font, expo-glass-effect (+23 more)

### Community 20 - "Checkout · Credit"
Cohesion: 0.08
Nodes (27): CreditHistory(), creditSubtitle(), creditTitle(), RemindSheet(), styles, Profile(), MY_BOOKING_COLUMNS, applyPromo() (+19 more)

### Community 21 - "Phase Boundaries & Skills"
Cohesion: 0.08
Nodes (22): CI workflow, Local Supabase with fake provider and fixture, e2e job (Maestro Phase 1 + Phase 2 journey on Android emulator), e2e screen recording artifact upload, edge-functions job (Deno check and tests), Emulator: API 34, swangle_indirect GPU, 4 GB, Edge Function log and bookings on failure, Free disk space step (+14 more)

### Community 22 - "Onboarding Screens"
Cohesion: 0.09
Nodes (24): Levels(), Interest, Level, useArea(), Area, Discipline, Draft, empty (+16 more)

### Community 23 - "Phase 1 Design: Auth, Payments & Boundaries"
Cohesion: 0.12
Nodes (24): Phase 1 technical design, App shape and routes, apply_promo() SQL function, Auth (Supabase phone OTP), book() SQL function, Booking ref CFA-#####, Component library, create-checkout Edge Function (+16 more)

### Community 24 - "Expo App Config"
Cohesion: 0.08
Nodes (24): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, predictiveBackGestureEnabled, typedRoutes (+16 more)

### Community 25 - "Root Layout & Query Client"
Cohesion: 0.11
Nodes (21): AppToast(), BRAND_FONTS, RootLayout(), RootNavigator(), styles, queryClient, useApplyThemeOverride(), useSheetOptions() (+13 more)

### Community 26 - "Working Agreement & Phase 1 Design"
Cohesion: 0.17
Nodes (22): cancel-confirm test ID, 8. Cancel with refund as app credit, 9. Cancel without refund (within 24 h), 10. Refund shows as app credit on Profile, Migration 20261105120000_app_credit.sql, Profile app credit row, SQL tests 04_app_credit, Review & pay "Use my app credit" switch (+14 more)

### Community 27 - "Mobile Package Manifest"
Cohesion: 0.08
Nodes (22): main, name, private, version, @cfa/tokens, expo-blur, expo-calendar, expo-constants (+14 more)

### Community 28 - "Engagement Schema & CI Database Job"
Cohesion: 0.23
Nodes (23): Last seat goes to one of 20 bookings step, Supabase CLI pinned to 2.121.0, Live chat Realtime test step (supabase/tests/realtime.mjs), supabase job (db reset, lint, pgTAP), T4: Concurrency test, R1.1 One thread per learner and instructor (RLS), T1: Engagement migration (done, CI green), 20261106120000_engagement.sql (engagement migration) (+15 more)

### Community 29 - "Project Guide & Design Sources"
Cohesion: 0.11
Nodes (21): Booking card, Bookings Filter sheet, Explore Filters sheet, MonthCalendar, Bookings strings (41), Explore, Filters and Sort strings (43), Month calendar strings (4), Time slots strings (6) (+13 more)

### Community 30 - "Testing Strategy & Monorepo"
Cohesion: 0.17
Nodes (21): 12. Message Nour; reply arrives live, react-native-maps, Phase 2 technical design, bookings.series_id column, Chat client (idempotent send, typing broadcast, mark read), data/chat.ts (threads, messages, send, realtime hooks), Engagement migration (2026111xxxxxxx_engagement.sql), favourites table (+13 more)

### Community 31 - "Review, Pay & Confirmed"
Cohesion: 0.13
Nodes (17): 4. Book two workshop seats, grant_credit() ops function, group_level_labels data migration, Group page, Groups and level-label migrations pushed to hosted project, refresh_demo_slots.sql demo times script, Reschedule screen, T23 four UI fixes (nav fade, fact tiles, dark thumb, Home capital) (+9 more)

### Community 32 - "Design · 20261106130000 Engagement Functions"
Cohesion: 0.17
Nodes (22): 13. Book her 1:1 for two weeks (Repeat weekly), Cancel sheet credit wording ("Cancel and get N EGP credit"), Weekly series strings (Repeat weekly, Cancel every week) (14), my_bookings view, reschedule_booking() SQL function, book_series() SQL function (calls book() once per week), cancel_booking(every_week) branch, my_bookings gains series_id (+14 more)

### Community 33 - "Explore, Map & Calendar Specs"
Cohesion: 0.15
Nodes (20): 16. Nour in Profile Favourites, Add to calendar strings (3), Explore map strings (7), Favourites and hearts strings (6), Canvas side-by-sides (R5 AC) not made, expo-calendar (createEventInCalendarAsync), Phase 2 requirements: Engagement, Phase 2 capability map (data2, chat, ratings, favourites, map, recurring, calendar, credit-history, e2e2) (+12 more)

### Community 34 - "Settings & Accessibility"
Cohesion: 0.16
Nodes (11): AppearanceSheet(), styles, THEMES, mockSave, mockParams, mockSignOut, Settings, ThemePref (+3 more)

### Community 35 - "Tabbar ·  Layout"
Cohesion: 0.16
Nodes (18): INSTRUCTOR_TABS, ORDER, ROUTE, TabsLayout(), GlassLens(), useGlassLens(), SegmentedControl(), Props (+10 more)

### Community 36 - "Root Package & Scripts"
Cohesion: 0.09
Nodes (21): dependencies, expo, devDependencies, supabase, engines, node, expo, name (+13 more)

### Community 37 - "Realtime"
Cohesion: 0.10
Nodes (14): @supabase/supabase-js, admin, arrived, coachMsgs, got, [learner, coach, outsider], learnerMsgs, learnerReads (+6 more)

### Community 38 - "Product Overview (Handoff)"
Cohesion: 0.13
Nodes (18): Coach For All design handoff (behaviour source; visuals superseded by Khatwa D82), 12. Accessibility, 6.1 App map, Four categories (Hobbies, Sports, Education, Languages), 6.3 Category icons, 11. Content style, 10. Data model, Hobbies-first (+10 more)

### Community 39 - "Home Data & Time Rules 2"
Cohesion: 0.19
Nodes (14): cairo(), cairoDaysUntil(), Departure, distanceKm(), greetingPeriod(), GroupSessionRow, MyBookingRow, startingSoon() (+6 more)

### Community 40 - "Instructor Profile Data"
Cohesion: 0.15
Nodes (12): bookableAfter(), InstructorExtras, nextAvailable(), Offering, OpenSlot, mockParams, padel, pottery (+4 more)

### Community 41 - "Phase Boundaries & Skills 2"
Cohesion: 0.14
Nodes (9): Khatwa app (formerly Coach For All), Phase 2 waiting at the Phase 3 gate (draft specs/phase-3 on approval), Project Map page (build-data.mjs, republished artifact), Khatwa rebrand before Phase 3 (D82, tasks K1-K9), Working agreement, DESIGN_HANDOFF.md (source of truth), Required skills: spec-driven-development, graphify, ponytail, Boundaries (+1 more)

### Community 42 - "Phase 1 Design Notes"
Cohesion: 0.14
Nodes (14): Gallery flow: Arabic/RTL screenshots, 7.15 Arabic / RTL, CI design (checks + supabase jobs), setLanguage RTL switch (forceRTL + reload), R3 Supabase foundation, R5 Theme, direction and accessibility plumbing, Phase 0 ordered tasks, T10 i18n + RTL + number format (+6 more)

### Community 43 - "Reminders · Reminders Test"
Cohesion: 0.19
Nodes (11): MyBooking, useMyBookings(), ReminderChoice, askReminderPermission(), REMINDED, syncReminders(), N, useReminderSync() (+3 more)

### Community 44 - "Token Generator Script"
Cohesion: 0.24
Nodes (14): brandPath, build(), camel(), cssShadow(), glassShadow(), leadingNumber(), outPath, render() (+6 more)

### Community 45 - "Gallery E2E & Dev Setup"
Cohesion: 0.21
Nodes (14): Maestro gallery E2E flow, Gallery flow: Reduce Transparency / Increase Contrast screenshots, Gallery flow: open tray and pick Sports, 6.2 Category tray, Phase 0 technical design, Mac dev environment and toolchain, Monorepo layout (apps/mobile, packages/tokens, supabase), Zustand settings store (theme, category, devForce) (+6 more)

### Community 46 - "Selection Lens & Segmented Control"
Cohesion: 0.20
Nodes (10): useIsRTL(), Props, styles, Lens, styles, Props, styles, react-native-gesture-handler (+2 more)

### Community 47 - "Phase 1 Requirements & Decisions"
Cohesion: 0.27
Nodes (12): Messages(), ThreadRow(), R1 chat (text, realtime, unread, typing, read receipts), R1.10 New-message phone notifications like reminders (revised D74), R1.11 Swipe to reply (quote, reply bar, VoiceOver Reply), R1.3 Messages tab thread list, R1.4 Messages tab unread badge, R1.5 Chat screen (bubbles, next-booking card) (+4 more)

### Community 48 - "Auth · Favourites"
Cohesion: 0.20
Nodes (12): authErrorKey(), e164(), formatEgMobile(), isValidEgMobile(), Profile, sendCode(), signOut(), mockSend (+4 more)

### Community 49 - "Confirmed & Checkout Tests"
Cohesion: 0.16
Nodes (13): booking(), inDays(), mockAddEvent, mockCheckout, mockDemoPay, mockInvalidate, mockParams, mockPlace (+5 more)

### Community 50 - "Concurrency"
Cohesion: 0.15
Nodes (10): b64(), jwt(), noSeats, seriesRefused, seriesWins, starts, taken, week0 (+2 more)

### Community 51 - "Mobile TypeScript Config"
Cohesion: 0.15
Nodes (11): compilerOptions, allowImportingTsExtensions, noUncheckedIndexedAccess, paths, strict, types, extends, include (+3 more)

### Community 52 - "Phase 0 Report & Requirements"
Cohesion: 0.23
Nodes (12): checks job (lint, typecheck, tests, tokens), Phase 0 requirements, Category Tray (R8, handoff 6.2), Lint rule rejecting colour literals outside packages/tokens, Design tokens package (packages/tokens, R4), Dev-only component gallery (R9), Glass material primitive (R6), NavigationBar P17 (one glass capsule) (+4 more)

### Community 53 - "Tokens Test · Generate"
Cohesion: 0.18
Nodes (6): config, fs, { getDefaultConfig }, path, md, expo

### Community 54 - "Favourites · Favourites Test"
Cohesion: 0.24
Nodes (8): Favourites(), clients, mockWrite, useFavouriteCards(), useFavouriteIds(), useFavourites(), useToggleFavourite(), InstructorCardRow

### Community 55 - "Theme Tokens & Basics Tests"
Cohesion: 0.18
Nodes (10): off, resolveScheme(), blur, dark, light, radius, shadow, space (+2 more)

### Community 56 - "Demo Instructors · Decisions"
Cohesion: 0.41
Nodes (9): Demo sign-in: Omar, code 111111 hosted / 482917 local and CI; instructors Yasmine and Nour, instructors.user_id column, Instructor journey gate (Messages and Profile tab bar, D69), R1.2 Instructor sign-in for chat (instructors.user_id; Messages and Profile tabs), T3: Seed and push; instructors see Messages and Profile (done, D69, D70), instructors.user_id column (unique, auth.users, on delete set null), demo_instructors.sql (demo instructor sign-ins and demo chat), Demo thread Omar and Nour (two messages) (+1 more)

### Community 57 - "Seed Instructors & Workshops"
Cohesion: 0.27
Nodes (9): nour, photoWalk, seedFor(), text, wheelTaster, when(), yasmine, Instructor (+1 more)

### Community 58 - "Arabic Copy & Dev Machine"
Cohesion: 0.20
Nodes (11): Atomic slot and seat holds, Booking reference CFA-#####, 7.11 Bookings, 9. Business rules, Cancellation rule (24 h), 14. Sample content (seed data), R9 Gallery screen, T12 Gallery shell (+3 more)

### Community 59 - "Mobile Dev Dependencies"
Cohesion: 0.20
Nodes (10): devDependencies, eslint, eslint-config-expo, jest, jest-expo, prettier, @testing-library/react-native, @types/jest (+2 more)

### Community 60 - "Bookings · Bookings Filter"
Cohesion: 0.36
Nodes (9): CancelSheet(), REASONS, styles, cancelOutcome(), laterWeeks(), seriesCancelCredit(), BookingErrorKey, cancelBooking() (+1 more)

### Community 61 - "Usea11Y · Confirmationring"
Cohesion: 0.27
Nodes (7): A11yFlag, A11y, isContrast(), mergeA11y(), useA11y(), ConfirmationRing(), styles

### Community 62 - "Ratings"
Cohesion: 0.33
Nodes (10): Rate sheet strings (11), rate_booking() SQL function, reviews table, R2 ratings (Rate sheet on completed bookings), R2.3 Instructor average and count update at once, R2.4 Cancelled bookings can't be rated (child rating dropped, D80), T6: Rate sheet (done), reviews table (one per booking, 1-5 stars, body <= 1000) (+2 more)

### Community 63 - "Tokens Package Manifest"
Cohesion: 0.20
Nodes (9): main, name, private, scripts, check, generate, test, type (+1 more)

### Community 64 - "Base TypeScript Config"
Cohesion: 0.20
Nodes (9): compilerOptions, esModuleInterop, module, moduleResolution, noUncheckedIndexedAccess, resolveJsonModule, skipLibCheck, strict (+1 more)

### Community 65 - "Categorytray · Interesttile"
Cohesion: 0.31
Nodes (6): CATEGORIES, CategoryTray(), Props, Radio(), styles, openTray()

### Community 66 - "Design Handoff"
Cohesion: 0.28
Nodes (9): 7.8 Book (1:1, group, kids), Confirmation ring, 7.5 Explore, 7.4 Home (per category), Payment methods (card, pay at the venue), 7.9 Review & pay, 7. Screens, Paymob payment gateway proposal (+1 more)

### Community 67 - "Design Handoff 2"
Cohesion: 0.22
Nodes (9): Button, Chip, 5. Components, Date tile, Day picker, Instructor card, One primary action per screen, Time slot (+1 more)

### Community 68 - "Gallery Sheet & Copy"
Cohesion: 0.29
Nodes (5): GallerySheet(), styles, ar, en, galleryCopy

### Community 69 - "Glass Chrome Specs (Tabs, Sheets)"
Cohesion: 0.36
Nodes (7): Bottom action bar, Navigation bar (glass capsule), Sheets, 4.4 Signature glass components, Tab bar (floating glass capsule), R7 Primitives P1-P21, T19 TabBar with minimise

### Community 70 - "Category Tray & Hand-set Tokens"
Cohesion: 0.25
Nodes (7): component, font, homeIndicator, icon, layout, motion, tray

### Community 72 - "Mobile npm Scripts"
Cohesion: 0.33
Nodes (6): scripts, android, lint, start, test, typecheck

### Community 73 - "Lint Config"
Cohesion: 0.40
Nodes (4): { defineConfig }, expoConfig, eslint, eslint-config-expo

### Community 74 - "Design Handoff · Gallery"
Cohesion: 0.60
Nodes (5): 4.3 Fallbacks, 4. Materials and the rules of Liquid Glass (superseded: no glass, D82), Glass decision table (GlassView / BlurView / frosted), R6 Glass material primitive, T11 Glass + GlassGroup + Icon

### Community 75 - "Package"
Cohesion: 0.50
Nodes (4): jest, preset, resolver, setupFiles

## Ambiguous Edges - Review These
- `Gallery flow: Arabic/RTL screenshots` → `setLanguage RTL switch (forceRTL + reload)`  [AMBIGUOUS]
  apps/mobile/e2e/gallery.yaml · relation: conceptually_related_to

## Knowledge Gaps
- **57 isolated node(s):** `@cfa/tokens`, `expo-blur`, `expo-glass-effect`, `expo-localization`, `jest` (+52 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 554 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Decisions log (DECISIONS.md)` connect `Decisions · Agents` to `Explore, Map & Calendar Specs`, `Brand · Design Handoff`, `Ar App Strings · Tasks`, `Phase Boundaries & Skills 2`, `Phase 1 Design Notes`, `Payment Settlement & Reminders`, `CI Jobs & Checks`, `Decisions · Product`, `Phase 1 Requirements & Decisions`, `Design Tokens Pipeline`, `Phase Boundaries & Skills`, `Demo Instructors · Decisions`, `Working Agreement & Phase 1 Design`, `Project Guide & Design Sources`, `Testing Strategy & Monorepo`, `Review, Pay & Confirmed`?**
  _High betweenness centrality (0.163) - this node is a cross-community bridge._
- **What connects `@cfa/tokens`, `expo-blur`, `expo-glass-effect` to the rest of the system?**
  _57 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Icon · Card` be split into smaller, more focused modules?**
  _Cohesion score 0.07496194824961948 - nodes in this community are weakly interconnected._
- **Why does `D80: Kids and family descoped until after all phases` connect `Payment Settlement & Reminders` to `Interests Screen & Tests`, `Ar App Strings · Tasks`, `Date Formatting & Time Slots`, `[Ref] · [Id]`, `CI Jobs & Checks`, `Home Data & Time Rules`, `Decisions · Agents`, `Project Guide & Design Sources`, `Ratings`, `Review, Pay & Confirmed`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Should `Interests Screen & Tests` be split into smaller, more focused modules?**
  _Cohesion score 0.10461718293395675 - nodes in this community are weakly interconnected._
- **Why does `D64: Refunds are app credit` connect `Working Agreement & Phase 1 Design` to `Design · 20261106130000 Engagement Functions`, `Interests Screen & Tests`, `Ar App Strings · Tasks`, `[Ref] · [Id]`, `CI Jobs & Checks`, `Payment Settlement & Reminders`, `Decisions · Agents`, `Phase 1 Design: Auth, Payments & Boundaries`, `Demo Instructors · Decisions`, `Arabic Copy & Dev Machine`, `Bookings · Bookings Filter`, `Review, Pay & Confirmed`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Gallery flow: Arabic/RTL screenshots` and `setLanguage RTL switch (forceRTL + reload)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._