# Graph Report - Coaching app  (2026-12-20)

## Corpus Check
- 10 files · ~186,911 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2087 nodes · 6807 edges · 86 communities (79 shown, 7 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 551 edges (avg confidence: 0.86)
- Token cost: 78,000 input · 60,000 output

## Community Hubs (Navigation)
- Gallery · Icon
- Navigationbar · Groupedlist
- Date Formatting & Time Slots
- Sign-up & Verify
- Favourites Test · Gallery
- Tabbar · Glasslens
- Walkthrough App, Booking & Checkout
- Mybookings · Ui
- Ar App Strings · Tasks
- T · Timeslots
- Chat Requirements & Screens
- Design · Gallery
- CI Jobs
- Decisions · Prototype Transition 2
- Seed · Gallery
- Rules · Workshop Test
- Bookings Filter & Types
- Paymob
- 20261106120000 Engagement · Requirements
- Phase 1 Design: Auth, Payments & Boundaries
- Decisions · Agents
- Plan · Brand
- Mobile Runtime Dependencies
- Explore, Map & Calendar Specs
- Product Overview (Handoff)
- Design Handoff · Brand
- Onboarding · Onboarding Test
- Decisions · Analytics
- Phase2 · Decisions
- Confirmed & Checkout Tests
- Ui · Mybookings
- Expo App Config
- Phase 1 Requirements & Decisions 2
- Phase 1 Requirements & Decisions
- Design · Package
- Mobile Package Manifest
- Explore · Package
- Decisions · Prototype Transition
- Root Package & Scripts
- Root Layout & Query Client
- Realtime
- Review, Pay & Confirmed
- Decisions · Requirements
- App Shape, Auth & Journey Gate
- Review, Pay & Confirmed 2
- Design · 20261106130000 Engagement Functions
- Explore Tests
- Instructor Profile Data
- Home Data & Time Rules
- Confirmed & Checkout Tests 2
- Product · Requirements
- Design Handoff 2
- Decisions · Brand
- Product · Decisions
- Bookings Test · [Ref]
- Token Generator Script
- Concurrency
- Engagement Schema & CI Database Job
- Messages · Messages Test
- Mobile TypeScript Config
- Favourites Test · Messages Test
- Tokens Test · Generate
- Credit · Credit Test
- Back · Smoke Test
- Demo Instructors · Decisions
- Mobile Dev Dependencies
- [Ref] · Bookings
- [Ref] · Button
- Tokens Package Manifest
- Base TypeScript Config
- CI Jobs & Checks
- Working Agreement · Report
- Theme Tokens & Basics Tests
- Hand-set Tokens (Components, Motion)
- Mobile npm Scripts
- Lint Config
- Payments & Open Questions
- Tokens Test · Generate 2
- Package
- Booking
-  Layout
-  Layout 2
- Deno Config
- Glass Test

## God Nodes (most connected - your core abstractions)
1. `react-native` - 119 edges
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
- `Messages as fifth dock tab (Airbnb pattern) with unread dot; inbox and chat (bubbles, Delivered/Read, typing, retry)` --references--> `Dock()`  [INFERRED]
  docs/DECISIONS.md → apps/mobile/src/walkthrough/ui.tsx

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
- **D99 Explore and Saved fade like the other tabs** — docs_decisions_d99, docs_decisions_kept_mounted_discover_lists, apps_mobile_src_app_index_walkthrough, apps_mobile_src_walkthrough_discover_discover, apps_mobile_src_walkthrough_ui_appear [INFERRED 0.85]
- **Email link sign-in flow (D100)** — docs_decisions_email_link_signin, apps_mobile_src_data_auth_sendemaillink, apps_mobile_src_data_auth_isemaillink, apps_mobile_src_data_auth_sessionfromurl, docs_decisions_verified_screen, apps_mobile_src_app_index_walkthrough_follow [INFERRED 0.85]
- **Glass material spec to implementation** — docs_design_handoff_liquid_glass, docs_design_handoff_glass_fallbacks, specs_phase_0_design_glass_decision_table, specs_phase_0_tasks_t11, docs_decisions_d16, docs_decisions_d17 [INFERRED 0.85]
- **Khatwa flat look (no glass, shadows or status colours)** — docs_brand_no_effects, docs_brand_status_without_colour, docs_decisions_khatwa_flat_tab_bar, specs_rebrand_plan_k4, specs_rebrand_plan_k5 [INFERRED 0.85]
- **New look: purple and gold with departures board** — specs_phase_1_tasks_t23, apps_mobile_design, docs_decisions_d55, docs_decisions_d58, apps_mobile_design_departures_board [INFERRED 0.85]
- **Weekly series flow (book, pay, cancel every week)** — specs_phase_2_requirements_r5, specs_phase_2_design_book_series, specs_phase_2_design_series_payments, specs_phase_2_design_cancel_booking_every_week, apps_mobile_e2e_phase2_book_two_weeks, apps_mobile_e2e_phase2_cancel_every_week [INFERRED 0.85]

## Communities (86 total, 7 thin omitted)

### Community 0 - "Gallery · Icon"
Cohesion: 0.06
Nodes (68): styles, DEMO_BASE, FLAGS, SLOTS, styles, THEMES, WEEK, Banner() (+60 more)

### Community 1 - "Navigationbar · Groupedlist"
Cohesion: 0.07
Nodes (48): styles, THEMES, styles, KINDS, styles, TIMES, styles, styles (+40 more)

### Community 2 - "Date Formatting & Time Slots"
Cohesion: 0.10
Nodes (52): styles, styles, styles, styles, TFn, styles, styles, styles (+44 more)

### Community 3 - "Sign-up & Verify"
Cohesion: 0.06
Nodes (57): onTab(), Walkthrough(), access(), arrive(), follow(), load(), tapped(), SignUp() (+49 more)

### Community 4 - "Favourites Test · Gallery"
Cohesion: 0.05
Nodes (41): AppearanceSheet(), styles, LANGS, LanguageSheet(), styles, SignOutSheet(), Profile(), mockParams (+33 more)

### Community 5 - "Tabbar · Glasslens"
Cohesion: 0.07
Nodes (42): A11yFlag, A11y, isContrast(), mergeA11y(), useA11y(), Props, styles, CATEGORIES (+34 more)

### Community 6 - "Walkthrough App, Booking & Checkout"
Cohesion: 0.07
Nodes (55): Gate, Screen, Tab, useReminderSync(), catalog, categories, formats, levels (+47 more)

### Community 7 - "Mybookings · Ui"
Cohesion: 0.12
Nodes (50): demoPay(), useCredit(), queryClient, CreditLine, Booking(), Phase, Props, icons (+42 more)

### Community 8 - "Ar App Strings · Tasks"
Cohesion: 0.07
Nodes (44): 5. Book soonest 1:1 oud time, 7. Both in Bookings, 3. Category tray, 2. Sign up and verify, land on Home, Arabic app strings to translate, App credit strings (review, cancel, profile), Appearance sheet strings (3), Buttons and messages strings (5) (+36 more)

### Community 9 - "T · Timeslots"
Cohesion: 0.09
Nodes (33): styles, styles, ThemePref, off, resolveScheme(), Scheme, useTheme(), Props (+25 more)

### Community 10 - "Chat Requirements & Screens"
Cohesion: 0.06
Nodes (42): Chat(), INSTRUCTOR_TABS, ORDER, ROUTE, Messages(), useMyInstructorId(), byActivity(), contextLine() (+34 more)

### Community 11 - "Design · Gallery"
Cohesion: 0.07
Nodes (39): Maestro gallery E2E flow, Gallery flow: Reduce Transparency / Increase Contrast screenshots, Gallery flow: open tray and pick Sports, 6.2 Category tray, 14. Sample content (seed data), Phase 0 technical design, Mac dev environment and toolchain, Monorepo layout (apps/mobile, packages/tokens, supabase) (+31 more)

### Community 12 - "CI Jobs"
Cohesion: 0.09
Nodes (29): Local Supabase with fake provider and fixture, e2e job (Maestro Phase 1 + Phase 2 journey on Android emulator), e2e screen recording artifact upload, Emulator: API 34, swangle_indirect GPU, 4 GB, Edge Function log and bookings on failure, Free disk space step, ci.sh script, helper.sh script (+21 more)

### Community 13 - "Decisions · Prototype Transition 2"
Cohesion: 0.09
Nodes (30): Walkthrough e2e journey (Maestro): setup, Saved, book Wheel-throwing taster at 11:00, sign in, pay, confirmed, stamp(), when(), Field(), Navy leads: primary buttons and links navy, Process Blue for marks only, Walkthrough rules (D86-D99): navy leads, build from walkthrough/ui pieces, embedded icons, dates via stamp/when, one history, Visual check on web (EXPO_PUBLIC_E2E=1 expo start --web, react-native-web installed --no-save, never committed), Walkthrough look (light mode, white surfaces, navy #001e43 text and buttons, Process Blue #0082cb accents, 6.2cqw padding, pills) (+22 more)

### Community 14 - "Seed · Gallery"
Cohesion: 0.10
Nodes (27): styles, isSameCairoDay(), Composer(), Props, styles, Day, Props, styles (+19 more)

### Community 15 - "Rules · Workshop Test"
Cohesion: 0.08
Nodes (30): Book(), Workshop(), days, mockData, mockParams, now, listTime(), cairoDay() (+22 more)

### Community 16 - "Bookings Filter & Types"
Cohesion: 0.10
Nodes (31): styles, Bookings(), styles, Tab, TABS, BookDraft, BookOffering, firstName() (+23 more)

### Community 17 - "Paymob"
Cohesion: 0.11
Nodes (20): demo, fake, sample, at(), env(), HMAC_FIELDS, hmacSha512(), hmacString() (+12 more)

### Community 18 - "20261106120000 Engagement · Requirements"
Cohesion: 0.16
Nodes (34): 16. Nour in Profile Favourites, react-native-maps, Favourites and hearts strings (6), Phase 2 technical design, bookings.series_id column, Engagement migration (2026111xxxxxxx_engagement.sql), favourites table, MapPin custom marker (+26 more)

### Community 19 - "Phase 1 Design: Auth, Payments & Boundaries"
Cohesion: 0.10
Nodes (34): Migration 20261105120000_app_credit.sql, Review & pay "Use my app credit" switch, Phase 1 technical design, App shape and routes, apply_promo() SQL function, Auth (Supabase phone OTP), book() SQL function, Booking ref CFA-##### (+26 more)

### Community 20 - "Decisions · Agents"
Cohesion: 0.07
Nodes (6): Mobile AGENTS.md (Expo agent guide), EAS build/submit/update, Brand commitments: Khatwa (formerly Coach For All), slogan "Every interest starts with a step.", Old design canvas artifact (layout reference only, not colour/type/effects), Decisions log (DECISIONS.md), GlassGroup (GlassEffectContainer)

### Community 21 - "Plan · Brand"
Cohesion: 0.10
Nodes (28): Playfair Display display font, Step screenshots saved to e2e-output/shots (p1-01..p1-20), Khatwa app (formerly Coach For All), Khatwa Design System artifact (visual source of truth), Phase 2 waiting at the Phase 3 gate (draft specs/phase-3 on approval), Project Map page (build-data.mjs, republished artifact), Khatwa rebrand before Phase 3 (D82, tasks K1-K9), All Round Gothic trial fonts (git-ignored, made by strip-demo-glyphs.py) (+20 more)

### Community 22 - "Mobile Runtime Dependencies"
Cohesion: 0.06
Nodes (32): dependencies, @cfa/tokens, expo, expo-apple-authentication, expo-blur, expo-calendar, expo-constants, expo-font (+24 more)

### Community 23 - "Explore, Map & Calendar Specs"
Cohesion: 0.12
Nodes (27): Add to calendar strings (3), Explore map strings (7), Canvas side-by-sides (R5 AC) not made, R5 discovery, expo-calendar (createEventInCalendarAsync), Floating map/list IconButton on Explore (D68), Phase 2 report (Engagement), What Phase 2 built (chat, ratings, favourites, map, series, calendar, credit history) (+19 more)

### Community 24 - "Product Overview (Handoff)"
Cohesion: 0.09
Nodes (30): Gallery flow: Arabic/RTL screenshots, Coach For All design handoff (behaviour source; visuals superseded by Khatwa D82), 12. Accessibility, 6.1 App map, 7.8 Book (1:1, group, kids), 7.11 Bookings, Four categories (Hobbies, Sports, Education, Languages), 6.3 Category icons (+22 more)

### Community 25 - "Design Handoff · Brand"
Cohesion: 0.10
Nodes (30): 18. Dark mode (navy ground): every tab photographed, Khatwa brand tokens (docs/BRAND.md), All Round Gothic (Demi headlines, Book body), Boldye typeface, logo only (ships as picture), brand #0064a2 (blue 70% + navy 30%) for solid fills and text, 3.1 Colour (Khatwa values under the old token names), Khatwa brand book (Branding files/Khatwa.pdf, not in git), Dark mode on navy ground (#001e43) (+22 more)

### Community 26 - "Onboarding · Onboarding Test"
Cohesion: 0.08
Nodes (26): Welcome(), Categories(), Interests(), Levels(), WhoWhereScreen(), Interest, Level, useArea() (+18 more)

### Community 27 - "Decisions · Analytics"
Cohesion: 0.11
Nodes (23): ready, setTracking(), track(), tracking(), exportMyData(), supabase, supabaseConfigured, support (+15 more)

### Community 28 - "Phase2 · Decisions"
Cohesion: 0.13
Nodes (18): edge-functions job (Deno check and tests), Evidence on hand, Android tab bar returns on landing on a tab, NativeTabs (Apple tab bar), Neutral photo placeholders (no real photos yet), Floating TabBar, Tab bar strings (1), Phase 1 report (+10 more)

### Community 29 - "Confirmed & Checkout Tests"
Cohesion: 0.11
Nodes (21): styles, MyBooking, useMyBookings(), applyPromo(), Booking, DEFAULT_REMINDER, KNOWN, REMINDER_CHOICES (+13 more)

### Community 30 - "Ui · Mybookings"
Cohesion: 0.09
Nodes (23): signOut(), useProfile(), cancelBooking(), placeBooking(), rescheduleBooking(), runCheckout(), deleteMyAccount(), rateBooking() (+15 more)

### Community 31 - "Expo App Config"
Cohesion: 0.08
Nodes (25): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, predictiveBackGestureEnabled, typedRoutes (+17 more)

### Community 32 - "Phase 1 Requirements & Decisions 2"
Cohesion: 0.10
Nodes (20): Home surface brief (app-wide look, T23), Booking card, Bookings Filter sheet, Departures board (Starting soon near you), Explore Filters sheet, Archived Impeccable mocks (apps/mobile/.impeccable/mocks/), Booking detail strings (13), Bookings strings (41) (+12 more)

### Community 33 - "Phase 1 Requirements & Decisions"
Cohesion: 0.12
Nodes (21): Design System: Coach For All (DESIGN.md, superseded by Khatwa D82), Aubergine (#3b0a6b) action colour, Buttons (primary, secondary, plain), Cards, Chips, The Class First Rule, Departures board (signature), Creative North Star: The evening class board (+13 more)

### Community 34 - "Design · Package"
Cohesion: 0.16
Nodes (19): Live chat Realtime test step (supabase/tests/realtime.mjs), useMessages(), Testing and CI, Chat client (idempotent send, typing broadcast, mark read), data/chat.ts (threads, messages, send, realtime hooks), Realtime channels (thread:<id> per chat + app-wide messages subscription), scripts/realtime-test.mjs two-client Realtime check, Phase 2 testing and CI (+11 more)

### Community 35 - "Mobile Package Manifest"
Cohesion: 0.09
Nodes (21): main, name, private, version, @cfa/tokens, expo-blur, expo-calendar, expo-glass-effect (+13 more)

### Community 36 - "Explore · Package"
Cohesion: 0.13
Nodes (22): Availability, byKey(), DISTANCES, ExploreState, filterPeople(), Filters, filterWorkshops(), LIVE_MAP (+14 more)

### Community 37 - "Decisions · Prototype Transition"
Cohesion: 0.14
Nodes (13): DockSlot(), icons, Appear(), Dock(), cd apps/mobile && npm run start:tunnel (Expo Go on any network, D93), D93: Walkthrough icons embedded as data URIs; Expo tunnel for Expo Go on any network, Walkthrough icons embedded as PNG data URIs (icons.ts generated by embed-icons.mjs from assets/walkthrough/icon-*.png), npm run start:tunnel: Metro through Expo tunnel (global @expo/ngrok) so Expo Go opens the app from any network (+5 more)

### Community 38 - "Root Package & Scripts"
Cohesion: 0.09
Nodes (21): dependencies, expo, devDependencies, supabase, engines, node, expo, name (+13 more)

### Community 39 - "Root Layout & Query Client"
Cohesion: 0.15
Nodes (15): faces, Layout(), preloadPhotos(), BODY, box(), DRAWER, HEAD, LETTERS (+7 more)

### Community 40 - "Realtime"
Cohesion: 0.10
Nodes (14): @supabase/supabase-js, admin, arrived, coachMsgs, got, [learner, coach, outsider], learnerMsgs, learnerReads (+6 more)

### Community 41 - "Review, Pay & Confirmed"
Cohesion: 0.15
Nodes (15): 1. Onboarding: Categories, Interests, Levels, Where (no "who for" since D80), Book screen, Migration 20261114120000_descope_kids (unpublishes kids sessions), family_members table and book() kids rules kept dormant, pgTAP 12_descope_kids, Book strings (13), Interests and levels strings (3), Onboarding levels strings (1) (+7 more)

### Community 42 - "Decisions · Requirements"
Cohesion: 0.15
Nodes (15): 4. Book two workshop seats, group_level_labels data migration, Group page, Groups and level-label migrations pushed to hosted project, MonthCalendar, Reschedule screen, T23 four UI fixes (nav fade, fact tiles, dark thumb, Home capital), Group page strings (6) (+7 more)

### Community 43 - "App Shape, Auth & Journey Gate"
Cohesion: 0.20
Nodes (16): cancel-confirm test ID, 8. Cancel with refund as app credit, 9. Cancel without refund (within 24 h), 10. Refund shows as app credit on Profile, Cancel sheet credit wording ("Cancel and get N EGP credit"), Profile app credit row, SQL tests 04_app_credit, cancel_booking() SQL function (+8 more)

### Community 44 - "Review, Pay & Confirmed 2"
Cohesion: 0.14
Nodes (14): 6. Pay by card with fake provider, Refresh bookings, seats and board after settled payment, useReminderSync, Review & pay, Booking errors strings (4), Confirmed strings (19), Demo payment strings (5), Remind me sheet strings (6) (+6 more)

### Community 45 - "Design · 20261106130000 Engagement Functions"
Cohesion: 0.18
Nodes (18): 13. Book her 1:1 for two weeks (Repeat weekly), Weekly series strings (Repeat weekly, Cancel every week) (14), my_bookings view, reschedule_booking() SQL function, book_series() SQL function (calls book() once per week), my_bookings gains series_id, reschedule_booking() wrapper (moved week leaves the series), R5 recurring weekly bookings (2-8 weeks, paid up front) (+10 more)

### Community 46 - "Explore Tests"
Cohesion: 0.12
Nodes (16): FiltersSheet(), SortSheet(), Explore(), activeFilterCount(), DEFAULT_FILTERS, OfferingPrice, at(), base (+8 more)

### Community 47 - "Instructor Profile Data"
Cohesion: 0.14
Nodes (13): InstructorProfile(), bookableAfter(), InstructorExtras, nextAvailable(), Offering, OpenSlot, mockParams, padel (+5 more)

### Community 48 - "Home Data & Time Rules"
Cohesion: 0.18
Nodes (15): Home(), cairo(), cairoDaysUntil(), Departure, distanceKm(), greetingPeriod(), GroupSessionRow, MyBookingRow (+7 more)

### Community 49 - "Confirmed & Checkout Tests 2"
Cohesion: 0.13
Nodes (16): Confirmed(), DemoCheckout(), RemindSheet(), Review(), booking(), inDays(), mockAddEvent, mockCheckout (+8 more)

### Community 50 - "Product · Requirements"
Cohesion: 0.13
Nodes (16): grant_credit() ops function, refresh_demo_slots.sql demo times script, Atomic slot and seat holds, Booking reference CFA-#####, 9. Business rules, Cancellation rule (24 h), Members' Circle, Phase 1 requirements: hobbies-first booking loop (+8 more)

### Community 51 - "Design Handoff 2"
Cohesion: 0.14
Nodes (16): Bottom action bar, Button, Chip, 5. Components, Date tile, Day picker, Instructor card, Navigation bar (glass capsule) (+8 more)

### Community 52 - "Decisions · Brand"
Cohesion: 0.19
Nodes (13): control-border token (#7a8a9d / #738398; DS control-border: outlines of fields, chips, secondary buttons, time slots, switch off track), Status without colour: tint, icon and words, surface-2 token = DS surface-sunken (#f5f6f7 / #001a3b), surface token = white (#ffffff / #0f2c4e), always with a separator edge, Caps StatusPill (.04em tracking; Confirmed tick, waiting clock, over sunken), D84: Design-system conformance pass (control-border token, white surfaces, sunken fields, DS buttons, caps status pills), DS buttons (52/36 high, Demi; secondary control-border outline; destructive text variant, never red), Flat Khatwa tab bar on iOS too (replaces native iOS tabs) (+5 more)

### Community 53 - "Product · Decisions"
Cohesion: 0.18
Nodes (11): PRODUCT.md (product record), Accessibility & inclusion, Capabilities and constraints, Operating context: categories, journey, rules, Platform: iPhone-first, adaptive, Positioning, Product principles, Product purpose: directory and booking (+3 more)

### Community 54 - "Bookings Test · [Ref]"
Cohesion: 0.15
Nodes (14): BookingDetail(), BookingsFilter(), Reschedule(), matchesFilter(), splitBookings(), at(), mockCancel, mockMove (+6 more)

### Community 55 - "Token Generator Script"
Cohesion: 0.25
Nodes (13): brandPath, build(), camel(), cssShadow(), glassShadow(), leadingNumber(), outPath, root (+5 more)

### Community 56 - "Concurrency"
Cohesion: 0.15
Nodes (10): b64(), jwt(), noSeats, seriesRefused, seriesWins, starts, taken, week0 (+2 more)

### Community 57 - "Engagement Schema & CI Database Job"
Cohesion: 0.24
Nodes (13): Last seat goes to one of 20 bookings step, Supabase CLI pinned to 2.121.0, supabase job (db reset, lint, pgTAP), Rate sheet strings (11), T4: Concurrency test, rate_booking() SQL function, reviews table, R2 ratings (Rate sheet on completed bookings) (+5 more)

### Community 58 - "Messages · Messages Test"
Cohesion: 0.27
Nodes (11): askReminderPermission(), mockSend, mockThreads, about(), Avatar(), Chat(), first(), Inbox() (+3 more)

### Community 59 - "Mobile TypeScript Config"
Cohesion: 0.15
Nodes (11): compilerOptions, allowImportingTsExtensions, noUncheckedIndexedAccess, paths, strict, types, extends, include (+3 more)

### Community 60 - "Favourites Test · Messages Test"
Cohesion: 0.21
Nodes (8): Favourites(), clients, mockWrite, useFavouriteCards(), useFavouriteIds(), useFavourites(), useToggleFavourite(), InstructorCardRow

### Community 61 - "Tokens Test · Generate"
Cohesion: 0.18
Nodes (7): config, fs, { getDefaultConfig }, path, dir, lines, expo

### Community 62 - "Credit · Credit Test"
Cohesion: 0.18
Nodes (8): CreditHistory(), creditSubtitle(), creditTitle(), RateSheet(), CreditLine, mockLines, mockRpc, @testing-library/react-native

### Community 63 - "Back · Smoke Test"
Cohesion: 0.27
Nodes (7): Entry, goBack(), root(), screens, setRootBack(), useBack(), One history stack (arrows, Android back and iOS edge swipe go back the same way; inner pages register their own step)

### Community 64 - "Demo Instructors · Decisions"
Cohesion: 0.42
Nodes (9): Demo sign-in: Omar, code 111111 hosted / 482917 local and CI; instructors Yasmine and Nour, instructors.user_id column, Instructor journey gate (Messages and Profile tab bar, D69), R1.2 Instructor sign-in for chat (instructors.user_id; Messages and Profile tabs), T3: Seed and push; instructors see Messages and Profile (done, D69, D70), instructors.user_id column (unique, auth.users, on delete set null), demo_instructors.sql (demo instructor sign-ins and demo chat), Demo thread Omar and Nour (two messages) (+1 more)

### Community 65 - "Mobile Dev Dependencies"
Cohesion: 0.20
Nodes (10): devDependencies, eslint, eslint-config-expo, jest, jest-expo, prettier, @testing-library/react-native, @types/jest (+2 more)

### Community 66 - "[Ref] · Bookings"
Cohesion: 0.22
Nodes (9): CancelSheet(), REASONS, styles, cancelOutcome(), laterWeeks(), seriesCancelCredit(), BookingErrorKey, useMyBooking() (+1 more)

### Community 67 - "[Ref] · Button"
Cohesion: 0.24
Nodes (9): AppToast(), BRAND_FONTS, RootLayout(), RootNavigator(), styles, useApplyThemeOverride(), useSheetOptions(), useToast (+1 more)

### Community 68 - "Tokens Package Manifest"
Cohesion: 0.20
Nodes (9): main, name, private, scripts, check, generate, test, type (+1 more)

### Community 69 - "Base TypeScript Config"
Cohesion: 0.20
Nodes (9): compilerOptions, esModuleInterop, module, moduleResolution, noUncheckedIndexedAccess, resolveJsonModule, skipLibCheck, strict (+1 more)

### Community 70 - "CI Jobs & Checks"
Cohesion: 0.22
Nodes (7): CI workflow, checks job (lint, typecheck, tests, tokens), e2e-screenshots artifact upload from e2e-shots (every journey step, light and dark, D82), CI design (checks + supabase jobs), Design tokens package (packages/tokens, R4), T7 CI workflow, Phase 2 CI test results (188 Jest, 135 pgTAP, 8 Deno, e2e)

### Community 71 - "Working Agreement · Report"
Cohesion: 0.25
Nodes (5): Working agreement, DESIGN_HANDOFF.md (source of truth), Required skills: spec-driven-development, graphify, ponytail, Boundaries, Phase 2 boundaries (always / ask first / never)

### Community 72 - "Theme Tokens & Basics Tests"
Cohesion: 0.25
Nodes (7): blur, dark, radius, shadow, space, touch, type

### Community 73 - "Hand-set Tokens (Components, Motion)"
Cohesion: 0.25
Nodes (7): component, font, homeIndicator, icon, layout, motion, tray

### Community 74 - "Mobile npm Scripts"
Cohesion: 0.29
Nodes (7): scripts, android, lint, start, start:tunnel, test, typecheck

### Community 76 - "Lint Config"
Cohesion: 0.40
Nodes (4): { defineConfig }, expoConfig, eslint, eslint-config-expo

### Community 77 - "Payments & Open Questions"
Cohesion: 0.60
Nodes (5): 4.3 Fallbacks, 4. Materials and the rules of Liquid Glass (superseded: no glass, D82), Glass decision table (GlassView / BlurView / frosted), R6 Glass material primitive, T11 Glass + GlassGroup + Icon

### Community 79 - "Package"
Cohesion: 0.50
Nodes (4): jest, preset, resolver, setupFiles

### Community 80 - "Booking"
Cohesion: 0.67
Nodes (4): check(), demo(), pay(), perform()

## Ambiguous Edges - Review These
- `Gallery flow: Arabic/RTL screenshots` → `setLanguage RTL switch (forceRTL + reload)`  [AMBIGUOUS]
  apps/mobile/e2e/gallery.yaml · relation: conceptually_related_to

## Knowledge Gaps
- **68 isolated node(s):** `@cfa/tokens`, `expo-blur`, `expo-glass-effect`, `expo-localization`, `jest` (+63 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 618 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Decisions log (DECISIONS.md)` connect `Decisions · Agents` to `Ar App Strings · Tasks`, `Design · Gallery`, `CI Jobs`, `Decisions · Prototype Transition 2`, `Plan · Brand`, `Explore, Map & Calendar Specs`, `Decisions · Analytics`, `Phase2 · Decisions`, `Phase 1 Requirements & Decisions 2`, `Phase 1 Requirements & Decisions`, `Design · Package`, `Root Layout & Query Client`, `Review, Pay & Confirmed`, `Decisions · Requirements`, `App Shape, Auth & Journey Gate`, `Review, Pay & Confirmed 2`, `Decisions · Brand`, `Product · Decisions`, `Demo Instructors · Decisions`, `CI Jobs & Checks`, `Working Agreement · Report`?**
  _High betweenness centrality (0.171) - this node is a cross-community bridge._
- **What connects `@cfa/tokens`, `expo-blur`, `expo-glass-effect` to the rest of the system?**
  _68 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gallery · Icon` be split into smaller, more focused modules?**
  _Cohesion score 0.061872909698996656 - nodes in this community are weakly interconnected._
- **Why does `D92: Settings journey behind a cog on the learning profile (replaces the Account page; account card or Guest, app credit and history, My bookings, privacy, help, sign out, delete account)` connect `Decisions · Analytics` to `Date Formatting & Time Slots`, `Decisions · Prototype Transition`, `Walkthrough App, Booking & Checkout`, `Mybookings · Ui`, `Decisions · Requirements`, `Decisions · Prototype Transition 2`, `Decisions · Agents`, `Ui · Mybookings`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `Navigationbar · Groupedlist` be split into smaller, more focused modules?**
  _Cohesion score 0.07256571640133284 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `Tabbar · Glasslens` to `Gallery · Icon`, `Navigationbar · Groupedlist`, `Date Formatting & Time Slots`, `Favourites Test · Gallery`, `Walkthrough App, Booking & Checkout`, `Mybookings · Ui`, `T · Timeslots`, `Chat Requirements & Screens`, `Seed · Gallery`, `Bookings Filter & Types`, `Decisions · Analytics`, `Confirmed & Checkout Tests`, `Mobile Package Manifest`, `Explore · Package`, `Decisions · Prototype Transition`, `Root Layout & Query Client`, `Instructor Profile Data`, `Messages · Messages Test`, `[Ref] · Bookings`, `[Ref] · Button`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Gallery flow: Arabic/RTL screenshots` and `setLanguage RTL switch (forceRTL + reload)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._