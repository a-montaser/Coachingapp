# Graph Report - Coaching app  (2026-12-20)

## Corpus Check
- 2 files · ~184,746 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2065 nodes · 6757 edges · 88 communities (82 shown, 6 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 528 edges (avg confidence: 0.86)
- Token cost: 32,000 input · 6,000 output

## Community Hubs (Navigation)
- T · Timeslots
- [Ref] · Button
- Seed · Gallery
- Ar App Strings · Tasks
- Navigationbar · Groupedlist
- Ui · Mybookings
- Phase 1 Requirements & Decisions
- Date Formatting & Time Slots
- Walkthrough App, Booking & Checkout
- Plan · Brand
- Decisions · Agents
- T · Composer
- Chat Requirements & Screens
- Decisions · Prototype Transition
- Bookings Filter & Types
- Review, Pay & Confirmed
- Auth · Account
- Paymob
- Onboarding Screens
- Decisions · Analytics
- Mobile Runtime Dependencies
- Analytics · Supabase
- Design Handoff · Brand
- Phase2 · Decisions
- Phase 1 Design: Auth, Payments & Boundaries
- Root Layout & Query Client
- Favourites Test · Gallery
- 20261106120000 Engagement · Requirements
- Expo App Config
- Decisions · Prototype Transition 2
- App Shape, Auth & Journey Gate
- Rules · Workshop Test
- Explore, Map & Calendar Specs
- Mobile Package Manifest
- Confirmed & Checkout Tests
- Explore · Package
- Root Package & Scripts
- Realtime
- Requirements · Chat
- Explore Tests
- Home Data & Time Rules
- Instructor Profile Data
- Product Overview (Handoff)
- Decisions · Requirements
- Decisions · Manual Test
- Analytics · Ratings
- Design · Gallery
- Phase 0 Arabic, CI & Theme Plumbing
- Review, Pay & Confirmed 2 3
- Design · 20261106130000 Engagement Functions
- Design · Gallery 2
- Token Generator Script
- Concurrency
- Engagement Schema & CI Database Job
- Reminders · Reminders Test
- Mobile TypeScript Config
- Phase 1 Requirements & Decisions 2
- Phase Boundaries & Skills
- Tokens Test · Generate
- Appearance · Language
- Seed Instructors & Workshops
- Demo Instructors · Decisions
- Mobile Dev Dependencies
- Verify · Auth Test
- Book Test · Rules
- Tokens Package Manifest
- Base TypeScript Config
- Design Handoff 2
- Index · Back
- Handoff Chrome Specs
- Theme Tokens & Basics Tests
- Hand-set Tokens (Components, Motion)
- Mobile npm Scripts
- Credit · Credit Test
- Favourites Test · Messages Test
- Product · Requirements
- Handoff Chrome Specs 2
- Lint Config
- Sort Sheet
- Design Handoff · Gallery
- Tokens Test · Generate 2
- Package
- Design Handoff
-  Layout
-  Layout 2
- Deno Config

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
- `Composer()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/ui/Composer.tsx → docs/DECISIONS.md
- `Chat strings (reply, notifications, screen reader)` --references--> `Composer()`  [INFERRED]
  docs/translations/ar-app-strings.md → apps/mobile/src/ui/Composer.tsx
- `matchesSearch()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/data/chat.ts → docs/DECISIONS.md
- `openChat()` --implements--> `D71: T4 Messages and Chat (text) choices`  [INFERRED]
  apps/mobile/src/data/chat.ts → docs/DECISIONS.md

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

## Communities (88 total, 6 thin omitted)

### Community 0 - "T · Timeslots"
Cohesion: 0.05
Nodes (59): styles, useIsRTL(), A11y, isContrast(), useA11y(), Scheme, Props, styles (+51 more)

### Community 1 - "[Ref] · Button"
Cohesion: 0.08
Nodes (57): styles, styles, styles, styles, styles, TFn, styles, styles (+49 more)

### Community 2 - "Seed · Gallery"
Cohesion: 0.07
Nodes (58): styles, DEMO_BASE, FLAGS, SLOTS, styles, THEMES, WEEK, BookingCard() (+50 more)

### Community 3 - "Ar App Strings · Tasks"
Cohesion: 0.05
Nodes (58): 5. Book soonest 1:1 oud time, 7. Both in Bookings, 3. Category tray, 2. Sign up and verify, land on Home, Capabilities and constraints, Booking card, Bookings Filter sheet, Explore Filters sheet (+50 more)

### Community 4 - "Navigationbar · Groupedlist"
Cohesion: 0.10
Nodes (41): styles, REASONS, styles, styles, styles, WHEN, styles, LANGS (+33 more)

### Community 5 - "Ui · Mybookings"
Cohesion: 0.11
Nodes (56): mockSend, mockThreads, Row(), Social(), Booking(), check(), demo(), pay() (+48 more)

### Community 6 - "Phase 1 Requirements & Decisions"
Cohesion: 0.06
Nodes (41): Home surface brief (app-wide look, T23), Design System: Coach For All (DESIGN.md, superseded by Khatwa D82), Aubergine (#3b0a6b) action colour, Buttons (primary, secondary, plain), Cards, Chips, The Class First Rule, Departures board (signature) (+33 more)

### Community 7 - "Date Formatting & Time Slots"
Cohesion: 0.07
Nodes (41): styles, ar, en, galleryCopy, dateFormat(), formatDayOfMonth(), formatDistance(), formatFullDate() (+33 more)

### Community 8 - "Walkthrough App, Booking & Checkout"
Cohesion: 0.07
Nodes (49): catalog, categories, formats, icons, languageSymbols, levels, photos, teacherPhotos (+41 more)

### Community 9 - "Plan · Brand"
Cohesion: 0.07
Nodes (43): CI workflow, e2e-screenshots artifact upload from e2e-shots (every journey step, light and dark, D82), Playfair Display display font, Step screenshots saved to e2e-output/shots (p1-01..p1-20), 18. Dark mode (navy ground): every tab photographed, Khatwa app (formerly Coach For All), Khatwa Design System artifact (visual source of truth), Phase 2 waiting at the Phase 3 gate (draft specs/phase-3 on approval) (+35 more)

### Community 10 - "Decisions · Agents"
Cohesion: 0.06
Nodes (15): Mobile AGENTS.md (Expo agent guide), EAS build/submit/update, PRODUCT.md (product record), Accessibility & inclusion, Brand commitments: Khatwa (formerly Coach For All), slogan "Every interest starts with a step.", Platform: iPhone-first, adaptive, Positioning, Product principles (+7 more)

### Community 11 - "T · Composer"
Cohesion: 0.09
Nodes (33): styles, styles, styles, useOrigin(), useTheme(), Composer(), Props, styles (+25 more)

### Community 12 - "Chat Requirements & Screens"
Cohesion: 0.06
Nodes (43): Chat(), INSTRUCTOR_TABS, ORDER, ROUTE, Messages(), useMyInstructorId(), byActivity(), contextLine() (+35 more)

### Community 13 - "Decisions · Prototype Transition"
Cohesion: 0.08
Nodes (32): DockSlot(), Gate, Screen, Tab, useReminderSync(), Entry, goBack(), root() (+24 more)

### Community 14 - "Bookings Filter & Types"
Cohesion: 0.07
Nodes (38): BookingDetail(), BookingsFilter(), KINDS, styles, TIMES, CancelSheet(), Reschedule(), Bookings() (+30 more)

### Community 15 - "Review, Pay & Confirmed"
Cohesion: 0.08
Nodes (33): 1. Onboarding: Categories, Interests, Levels, Where (no "who for" since D80), Operating context: categories, journey, rules, Book screen, Migration 20261114120000_descope_kids (unpublishes kids sessions), family_members table and book() kids rules kept dormant, MonthCalendar, pgTAP 12_descope_kids, Book strings (13) (+25 more)

### Community 16 - "Auth · Account"
Cohesion: 0.08
Nodes (32): MY_BOOKING_COLUMNS, applyPromo(), Booking, cancelBooking(), demoPay(), KNOWN, Method, placeBooking() (+24 more)

### Community 17 - "Paymob"
Cohesion: 0.11
Nodes (20): demo, fake, sample, at(), env(), HMAC_FIELDS, hmacSha512(), hmacString() (+12 more)

### Community 18 - "Onboarding Screens"
Cohesion: 0.08
Nodes (29): Welcome(), Categories(), Interests(), Levels(), WhoWhereScreen(), Preferences(), Interest, Level (+21 more)

### Community 19 - "Decisions · Analytics"
Cohesion: 0.10
Nodes (28): signInWithApple(), deleteMyAccount(), exportMyData(), help(), support, LearningProfile(), Help, privacy, sign-in rule (D91/D92): Contact support via help(); track() usage events without names or numbers; Apple sign-in iOS only; Settings opens from the learning-profile cog, Continue with Apple on iOS only (expo-apple-authentication, owner-approved dependency) (+20 more)

### Community 20 - "Mobile Runtime Dependencies"
Cohesion: 0.06
Nodes (32): dependencies, @cfa/tokens, expo, expo-apple-authentication, expo-blur, expo-calendar, expo-constants, expo-font (+24 more)

### Community 21 - "Analytics · Supabase"
Cohesion: 0.14
Nodes (28): authErrorKey(), e164(), firstNameOf(), formatEgMobile(), isValidEgMobile(), params(), Profile, saveFirstName() (+20 more)

### Community 22 - "Design Handoff · Brand"
Cohesion: 0.10
Nodes (31): Boldye typeface, logo only (ships as picture), brand #0064a2 (blue 70% + navy 30%) for solid fills and text, 3.1 Colour (Khatwa values under the old token names), control-border token (#7a8a9d / #738398; DS control-border: outlines of fields, chips, secondary buttons, time slots, switch off track), separator token = DS line (card and list edges, row dividers, tab bar edge), surface-2 token = DS surface-sunken (#f5f6f7 / #001a3b), surface token = white (#ffffff / #0f2c4e), always with a separator edge, Three colours only: white, Process Blue #0082cb, navy #001e43 (+23 more)

### Community 23 - "Phase2 · Decisions"
Cohesion: 0.11
Nodes (24): Local Supabase with fake provider and fixture, e2e job (Maestro Phase 1 + Phase 2 journey on Android emulator), e2e screen recording artifact upload, Emulator: API 34, swangle_indirect GPU, 4 GB, Edge Function log and bookings on failure, Free disk space step, ci.sh script, helper.sh script (+16 more)

### Community 24 - "Phase 1 Design: Auth, Payments & Boundaries"
Cohesion: 0.11
Nodes (29): Review & pay "Use my app credit" switch, Phase 1 technical design, App shape and routes, apply_promo() SQL function, Auth (Supabase phone OTP), book() SQL function, Booking ref CFA-#####, Component library (+21 more)

### Community 25 - "Root Layout & Query Client"
Cohesion: 0.11
Nodes (23): faces, Layout(), preloadPhotos(), AppToast(), BRAND_FONTS, RootLayout(), RootNavigator(), styles (+15 more)

### Community 26 - "Favourites Test · Gallery"
Cohesion: 0.11
Nodes (14): RateSheet(), mockRpc, Gallery(), i18n, A11yFlag, Settings, useSettings, off (+6 more)

### Community 27 - "20261106120000 Engagement · Requirements"
Cohesion: 0.21
Nodes (26): bookings.series_id column, Engagement migration (2026111xxxxxxx_engagement.sql), favourites table, my_threads view (security_invoker), start_thread() SQL function, thread_reads table (read receipts), threads table, R1.1 One thread per learner and instructor (RLS) (+18 more)

### Community 28 - "Expo App Config"
Cohesion: 0.08
Nodes (25): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, predictiveBackGestureEnabled, typedRoutes (+17 more)

### Community 29 - "Decisions · Prototype Transition 2"
Cohesion: 0.14
Nodes (20): Walkthrough e2e journey (Maestro): setup, Saved, book Wheel-throwing taster at 11:00, sign in, pay, confirmed, stamp(), Navy leads: primary buttons and links navy, Process Blue for marks only, Walkthrough rules (D86-D98): navy leads, build from walkthrough/ui pieces, embedded icons, dates via stamp/when, one history, Visual check on web (EXPO_PUBLIC_E2E=1 expo start --web, react-native-web installed --no-save, never committed), Walkthrough look (light mode, white surfaces, navy #001e43 text and buttons, Process Blue #0082cb accents, 6.2cqw padding, pills), Archived journeys (apps/mobile/src/archived, outside the router), Booking details actions (directions, add to calendar, Cancel under terms apart from Pay/Reschedule, rate once with hearts, book again) (+12 more)

### Community 30 - "App Shape, Auth & Journey Gate"
Cohesion: 0.16
Nodes (23): cancel-confirm test ID, 8. Cancel with refund as app credit, 9. Cancel without refund (within 24 h), 10. Refund shows as app credit on Profile, 14. Cancel every week (1,300 EGP credit), Migration 20261105120000_app_credit.sql, Cancel sheet credit wording ("Cancel and get N EGP credit"), Profile app credit row (+15 more)

### Community 31 - "Rules · Workshop Test"
Cohesion: 0.12
Nodes (21): Workshop(), listTime(), cairoDay(), cairoOffset(), clampSeats(), fromCairo(), isBookable(), MapItem (+13 more)

### Community 32 - "Explore, Map & Calendar Specs"
Cohesion: 0.16
Nodes (21): addToCalendar(), Add to calendar strings (3), Explore map strings (7), expo-calendar (createEventInCalendarAsync), Floating map/list IconButton on Explore (D68), What Phase 2 built (chat, ratings, favourites, map, series, calendar, credit history), Phase 2 requirements: Engagement, Phase 2 capability map (data2, chat, ratings, favourites, map, recurring, calendar, credit-history, e2e2) (+13 more)

### Community 33 - "Mobile Package Manifest"
Cohesion: 0.09
Nodes (21): main, name, private, version, @cfa/tokens, expo-blur, expo-calendar, expo-constants (+13 more)

### Community 34 - "Confirmed & Checkout Tests"
Cohesion: 0.10
Nodes (21): Confirmed(), DemoCheckout(), RemindSheet(), styles, Review(), DEFAULT_REMINDER, REMINDER_CHOICES, booking() (+13 more)

### Community 35 - "Explore · Package"
Cohesion: 0.13
Nodes (22): Availability, byKey(), DISTANCES, ExploreState, filterPeople(), Filters, filterWorkshops(), LIVE_MAP (+14 more)

### Community 36 - "Root Package & Scripts"
Cohesion: 0.09
Nodes (21): dependencies, expo, devDependencies, supabase, engines, node, expo, name (+13 more)

### Community 37 - "Realtime"
Cohesion: 0.10
Nodes (14): @supabase/supabase-js, admin, arrived, coachMsgs, got, [learner, coach, outsider], learnerMsgs, learnerReads (+6 more)

### Community 38 - "Requirements · Chat"
Cohesion: 0.16
Nodes (17): Live chat Realtime test step (supabase/tests/realtime.mjs), react-native-maps, Boundaries, Testing and CI, Phase 2 technical design, Phase 2 boundaries (always / ask first / never), Chat client (idempotent send, typing broadcast, mark read), data/chat.ts (threads, messages, send, realtime hooks) (+9 more)

### Community 39 - "Explore Tests"
Cohesion: 0.11
Nodes (17): FiltersSheet(), Explore(), activeFilterCount(), DEFAULT_FILTERS, OfferingPrice, at(), base, card() (+9 more)

### Community 40 - "Home Data & Time Rules"
Cohesion: 0.17
Nodes (16): Home(), cairo(), cairoDaysUntil(), Departure, distanceKm(), greetingPeriod(), GroupSessionRow, InstructorCardRow (+8 more)

### Community 41 - "Instructor Profile Data"
Cohesion: 0.14
Nodes (13): InstructorProfile(), bookableAfter(), InstructorExtras, nextAvailable(), Offering, OpenSlot, mockParams, padel (+5 more)

### Community 42 - "Product Overview (Handoff)"
Cohesion: 0.16
Nodes (17): Coach For All design handoff (behaviour source; visuals superseded by Khatwa D82), 12. Accessibility, 6.1 App map, 7.11 Bookings, 6.3 Category icons, 11. Content style, 10. Data model, 7.5 Explore (+9 more)

### Community 43 - "Decisions · Requirements"
Cohesion: 0.15
Nodes (15): edge-functions job (Deno check and tests), 6. Pay by card with fake provider, Departures board (Starting soon near you), Refresh bookings, seats and board after settled payment, Review & pay, Confirmed strings (19), Demo payment strings (5), Home board strings (+7 more)

### Community 44 - "Decisions · Manual Test"
Cohesion: 0.15
Nodes (13): 17. Sign out sheet fits its content; Stay signed in keeps the session, grant_credit() ops function, refresh_demo_slots.sql demo times script, Members' Circle, Before you start: Metro, test sign-ins, second phone as Nour, Chat keyboard check: field sits on the keyboard (D81), Part 2: what Phase 2 added (favourites, calendar, chat, series, rate, map, instructor side), Step 21: Sign out sheet fits content (D81) (+5 more)

### Community 45 - "Analytics · Ratings"
Cohesion: 0.18
Nodes (12): ready, setTracking(), track(), tracking(), canRate(), rateBooking(), useMyRatings(), supabase (+4 more)

### Community 46 - "Design · Gallery"
Cohesion: 0.17
Nodes (14): checks job (lint, typecheck, tests, tokens), Phase 0 report, Phase 0 [OPEN] items (Arabic copy, final copy, provisional values), Phase 0 requirements, Category Tray (R8, handoff 6.2), Lint rule rejecting colour literals outside packages/tokens, Design tokens package (packages/tokens, R4), Dev-only component gallery (R9) (+6 more)

### Community 47 - "Phase 0 Arabic, CI & Theme Plumbing"
Cohesion: 0.14
Nodes (14): Gallery flow: Arabic/RTL screenshots, 7.15 Arabic / RTL, CI design (checks + supabase jobs), setLanguage RTL switch (forceRTL + reload), R3 Supabase foundation, R5 Theme, direction and accessibility plumbing, Phase 0 ordered tasks, T10 i18n + RTL + number format (+6 more)

### Community 48 - "Review, Pay & Confirmed 2 3"
Cohesion: 0.20
Nodes (11): 4. Book two workshop seats, group_level_labels data migration, Group page, Groups and level-label migrations pushed to hosted project, Reschedule screen, T23 four UI fixes (nav fade, fact tiles, dark thumb, Home capital), Group page strings (6), Reschedule strings (8) (+3 more)

### Community 49 - "Design · 20261106130000 Engagement Functions"
Cohesion: 0.23
Nodes (15): my_bookings view, reschedule_booking() SQL function, book_series() SQL function (calls book() once per week), my_bookings gains series_id, reschedule_booking() wrapper (moved week leaves the series), R5.2 One atomic booking of all weeks (book_series), R5.6 Reschedule moves one week, leaves the series, 20261106130000_engagement_functions.sql (Phase 2 functions migration) (+7 more)

### Community 50 - "Design · Gallery 2"
Cohesion: 0.21
Nodes (14): Maestro gallery E2E flow, Gallery flow: Reduce Transparency / Increase Contrast screenshots, Gallery flow: open tray and pick Sports, 6.2 Category tray, Phase 0 technical design, Mac dev environment and toolchain, Monorepo layout (apps/mobile, packages/tokens, supabase), Zustand settings store (theme, category, devForce) (+6 more)

### Community 51 - "Token Generator Script"
Cohesion: 0.25
Nodes (13): brandPath, build(), camel(), cssShadow(), glassShadow(), leadingNumber(), outPath, root (+5 more)

### Community 52 - "Concurrency"
Cohesion: 0.15
Nodes (10): b64(), jwt(), noSeats, seriesRefused, seriesWins, starts, taken, week0 (+2 more)

### Community 53 - "Engagement Schema & CI Database Job"
Cohesion: 0.24
Nodes (13): Last seat goes to one of 20 bookings step, Supabase CLI pinned to 2.121.0, supabase job (db reset, lint, pgTAP), Rate sheet strings (11), T4: Concurrency test, rate_booking() SQL function, reviews table, R2 ratings (Rate sheet on completed bookings) (+5 more)

### Community 54 - "Reminders · Reminders Test"
Cohesion: 0.21
Nodes (9): MyBooking, useMyBookings(), ReminderChoice, REMINDED, syncReminders(), N, reminderAt(), currentLang() (+1 more)

### Community 55 - "Mobile TypeScript Config"
Cohesion: 0.15
Nodes (11): compilerOptions, allowImportingTsExtensions, noUncheckedIndexedAccess, paths, strict, types, extends, include (+3 more)

### Community 56 - "Phase 1 Requirements & Decisions 2"
Cohesion: 0.32
Nodes (10): useMessages(), R1 chat (text, realtime, unread, typing, read receipts), R1.10 New-message phone notifications like reminders (revised D74), R1.11 Swipe to reply (quote, reply bar, VoiceOver Reply), R1.3 Messages tab thread list, R1.4 Messages tab unread badge, R1.5 Chat screen (bubbles, next-booking card), R1.9 Message entry points Phase 1 hid (+2 more)

### Community 57 - "Phase Boundaries & Skills"
Cohesion: 0.17
Nodes (8): Appearance sheet strings (3), Working agreement, DESIGN_HANDOFF.md (source of truth), Required skills: spec-driven-development, graphify, ponytail, No credit history list yet (balance only), [OPEN] items hit (photos, Members Circle, Maps key, Paymob live keys, credit history, credit sources), Proposed Phase 2 spec outline (Engagement), T8: Profile, Family & kids, Language/Appearance sheets

### Community 58 - "Tokens Test · Generate"
Cohesion: 0.18
Nodes (7): config, fs, { getDefaultConfig }, path, dir, lines, expo

### Community 59 - "Appearance · Language"
Cohesion: 0.20
Nodes (9): AppearanceSheet(), styles, THEMES, LanguageSheet(), SignOutSheet(), Profile(), mockParams, mockSignOut (+1 more)

### Community 60 - "Seed Instructors & Workshops"
Cohesion: 0.27
Nodes (9): nour, photoWalk, seedFor(), text, wheelTaster, when(), yasmine, Instructor (+1 more)

### Community 61 - "Demo Instructors · Decisions"
Cohesion: 0.42
Nodes (9): Demo sign-in: Omar, code 111111 hosted / 482917 local and CI; instructors Yasmine and Nour, instructors.user_id column, Instructor journey gate (Messages and Profile tab bar, D69), R1.2 Instructor sign-in for chat (instructors.user_id; Messages and Profile tabs), T3: Seed and push; instructors see Messages and Profile (done, D69, D70), instructors.user_id column (unique, auth.users, on delete set null), demo_instructors.sql (demo instructor sign-ins and demo chat), Demo thread Omar and Nour (two messages) (+1 more)

### Community 62 - "Mobile Dev Dependencies"
Cohesion: 0.20
Nodes (10): devDependencies, eslint, eslint-config-expo, jest, jest-expo, prettier, @testing-library/react-native, @types/jest (+2 more)

### Community 63 - "Verify · Auth Test"
Cohesion: 0.20
Nodes (6): SignUp(), clock(), Verify(), mockParams, mockSend, mockVerify

### Community 64 - "Book Test · Rules"
Cohesion: 0.22
Nodes (7): Book(), days, mockData, mockParams, now, cairoHM(), seriesWeeks()

### Community 65 - "Tokens Package Manifest"
Cohesion: 0.20
Nodes (9): main, name, private, scripts, check, generate, test, type (+1 more)

### Community 66 - "Base TypeScript Config"
Cohesion: 0.20
Nodes (9): compilerOptions, esModuleInterop, module, moduleResolution, noUncheckedIndexedAccess, resolveJsonModule, skipLibCheck, strict (+1 more)

### Community 67 - "Design Handoff 2"
Cohesion: 0.22
Nodes (9): Button, Chip, 5. Components, Date tile, Day picker, Instructor card, One primary action per screen, Time slot (+1 more)

### Community 68 - "Index · Back"
Cohesion: 0.43
Nodes (7): onTab(), Walkthrough(), access(), arrive(), follow(), load(), tapped()

### Community 69 - "Handoff Chrome Specs"
Cohesion: 0.36
Nodes (7): Bottom action bar, Navigation bar (glass capsule), Sheets, 4.4 Signature glass components, Tab bar (floating glass capsule), R7 Primitives P1-P21, T19 TabBar with minimise

### Community 70 - "Theme Tokens & Basics Tests"
Cohesion: 0.25
Nodes (7): blur, dark, radius, shadow, space, touch, type

### Community 71 - "Hand-set Tokens (Components, Motion)"
Cohesion: 0.25
Nodes (7): component, font, homeIndicator, icon, layout, motion, tray

### Community 72 - "Mobile npm Scripts"
Cohesion: 0.29
Nodes (7): scripts, android, lint, start, start:tunnel, test, typecheck

### Community 74 - "Credit · Credit Test"
Cohesion: 0.29
Nodes (5): CreditHistory(), creditSubtitle(), creditTitle(), CreditLine, mockLines

### Community 75 - "Favourites Test · Messages Test"
Cohesion: 0.29
Nodes (4): Favourites(), clients, mockWrite, useToggleFavourite()

### Community 76 - "Product · Requirements"
Cohesion: 0.33
Nodes (7): Atomic slot and seat holds, Booking reference CFA-#####, 9. Business rules, 14. Sample content (seed data), R9 Gallery screen, T12 Gallery shell, R1 data

### Community 77 - "Handoff Chrome Specs 2"
Cohesion: 0.38
Nodes (7): 7.8 Book (1:1, group, kids), Confirmation ring, Payment methods (card, pay at the venue), 7.9 Review & pay, Paymob payment gateway proposal, R6 booking, R5 recurring weekly bookings (2-8 weeks, paid up front)

### Community 78 - "Lint Config"
Cohesion: 0.40
Nodes (4): { defineConfig }, expoConfig, eslint, eslint-config-expo

### Community 79 - "Sort Sheet"
Cohesion: 0.40
Nodes (4): SORTS, SortSheet(), styles, SortKey

### Community 80 - "Design Handoff · Gallery"
Cohesion: 0.60
Nodes (5): 4.3 Fallbacks, 4. Materials and the rules of Liquid Glass (superseded: no glass, D82), Glass decision table (GlassView / BlurView / frosted), R6 Glass material primitive, T11 Glass + GlassGroup + Icon

### Community 82 - "Package"
Cohesion: 0.50
Nodes (4): jest, preset, resolver, setupFiles

### Community 83 - "Design Handoff"
Cohesion: 0.50
Nodes (4): Four categories (Hobbies, Sports, Education, Languages), Hobbies-first, 1. Product in one page, Roles: Learner, Instructor, Ops admin

## Ambiguous Edges - Review These
- `Gallery flow: Arabic/RTL screenshots` → `setLanguage RTL switch (forceRTL + reload)`  [AMBIGUOUS]
  apps/mobile/e2e/gallery.yaml · relation: conceptually_related_to

## Knowledge Gaps
- **67 isolated node(s):** `@cfa/tokens`, `expo-blur`, `expo-glass-effect`, `expo-localization`, `jest` (+62 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 615 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Decisions log (DECISIONS.md)` connect `Decisions · Agents` to `Ar App Strings · Tasks`, `Phase 1 Requirements & Decisions`, `Plan · Brand`, `Review, Pay & Confirmed`, `Decisions · Analytics`, `Design Handoff · Brand`, `Phase2 · Decisions`, `Phase 1 Design: Auth, Payments & Boundaries`, `Root Layout & Query Client`, `Decisions · Prototype Transition 2`, `App Shape, Auth & Journey Gate`, `Explore, Map & Calendar Specs`, `Requirements · Chat`, `Decisions · Requirements`, `Decisions · Manual Test`, `Phase 0 Arabic, CI & Theme Plumbing`, `Review, Pay & Confirmed 2 3`, `Phase 1 Requirements & Decisions 2`, `Phase Boundaries & Skills`, `Demo Instructors · Decisions`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **What connects `@cfa/tokens`, `expo-blur`, `expo-glass-effect` to the rest of the system?**
  _67 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `T · Timeslots` be split into smaller, more focused modules?**
  _Cohesion score 0.05170998632010944 - nodes in this community are weakly interconnected._
- **Why does `D92: Settings journey behind a cog on the learning profile (replaces the Account page; account card or Guest, app credit and history, My bookings, privacy, help, sign out, delete account)` connect `Decisions · Analytics` to `[Ref] · Button`, `Date Formatting & Time Slots`, `Walkthrough App, Booking & Checkout`, `Decisions · Agents`, `Decisions · Prototype Transition`, `Review, Pay & Confirmed 2 3`, `Analytics · Supabase`, `Decisions · Prototype Transition 2`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `[Ref] · Button` be split into smaller, more focused modules?**
  _Cohesion score 0.07911392405063292 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `T · Timeslots` to `[Ref] · Button`, `Seed · Gallery`, `Navigationbar · Groupedlist`, `Ui · Mybookings`, `Date Formatting & Time Slots`, `Walkthrough App, Booking & Checkout`, `T · Composer`, `Chat Requirements & Screens`, `Decisions · Prototype Transition`, `Bookings Filter & Types`, `Auth · Account`, `Decisions · Analytics`, `Analytics · Supabase`, `Root Layout & Query Client`, `Favourites Test · Gallery`, `Mobile Package Manifest`, `Confirmed & Checkout Tests`, `Explore · Package`, `Instructor Profile Data`, `Analytics · Ratings`, `Appearance · Language`, `Seed Instructors & Workshops`, `Sort Sheet`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Gallery flow: Arabic/RTL screenshots` and `setLanguage RTL switch (forceRTL + reload)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._