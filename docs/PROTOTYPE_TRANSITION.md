# Khatwa mobile transition

The original blue animated Khatwa opening plays before Welcome. The supplied Khatwa.html phone walkthrough is the reference for the active learner app. It contains 11 screens. The desktop gallery, fixed sample clock and preview controls belong to the design viewer. The app renders native React Native views and uses the extracted images and icons under `apps/mobile/assets/walkthrough`. All Round Gothic Book and Demi remain the text faces.

## Active flow

Welcome opens Interests or guest discovery. Interests uses the nine category tiles and their skill sheets. Levels changes the preview lesson, Format changes ranking, and Learning profile supports editing. Skip follows the walkthrough at each step. Explore, Saved and Profile form the dock. Search covers skills, lessons, categories, tutors and areas. Workshop details and tutor selection lead to a one-seat schedule in Cairo time.

At Review booking, the owner chose the existing sign-in and checkout flow in place of demo confirmation. A guest verifies an Egyptian phone number and returns to the selected session. Signed-in learners go straight to payment. Promo codes, card credit, venue payment, booking holds and provider checkout use the existing Supabase services. A success message requires a confirmed or pending booking in my_bookings. A pending request is labelled separately.

## Restored account and booking journeys

Welcome and Learning profile offer phone sign-in. Profile opens My account and the sign-out confirmation. The Bookings button in discovery and the My bookings link in Profile open upcoming and past sessions. View booking on confirmation opens the new booking directly.

Booking details support outstanding payment, rescheduling and cancellation. Available times must fit every booked seat. Cancellation shows the credit outcome before confirmation, with a separate choice for this and subsequent weeks of an existing series. The checkout service determines the final amount and booking status.

## UX pass (D89)

Every journey was driven end to end against the hosted project: guest browse, setup with Skip and Edit, search and filters, Saved, group and private detail, scheduling, sign-in during booking, card (demo pass and fail), pay at venue, promo, success, My bookings, outstanding payment, reschedule, cancel, account and sign-out. The resulting rules:

- Times are grouped by Cairo day as pills (`Times`), in booking and rescheduling.
- Feedback is a `Notice`: a blue tick for done, a navy cross for a problem.
- Catalogue skills with no hosted offering stay browsable, but their detail says "No dates yet" or "Not taking bookings yet" and cannot open a schedule.
- The group detail names the real session and instructor under the goal title, so booking screens and My bookings never introduce an unseen name.
- Dates use `stamp()`; example values in fields use the muted placeholder.

## User flow (D90)

- One history stack: on-screen arrows, Android back and the iOS left-edge swipe all go back one step (`walkthrough/back.ts`).
- Explore, Saved, Bookings and Profile are tab roots with the dock and no back arrow. Explore stays mounted underneath them, so scroll, search and filters are still there on return.
- Returning learners start on Explore. A session that expires opens sign-in over the current screen and comes back to it.
- `coachforall://?booking=REF` and `?skill=KEY` open that booking or skill; unknown routes go home.
- Explore offers a "continue" card (a payment due or this week's session). Search tolerates typos, plurals and synonyms, can be cleared, and suggests the closest skills when nothing matches.
- Booking details: directions, add to calendar, rate and book again; Cancel is kept apart from Pay and Reschedule.

## Privacy, help and sign-in (D91)

- Settings (D92, the cog on the learning profile): account card, app credit and history, My bookings, usage-data switch, download my data, contact support, version, sign out, delete account (refused while a session is ahead).
- Help is one tap from sign-in, the code step, payment and booking details. Contacts in `walkthrough/help.ts` are placeholders.
- Sign-in: phone, or email by a link (D100): the email holds a sign-in link that opens the app at `/verified`, which signs in and shows a big check mark before carrying on; a new number or email makes a new account. A first setup (Find my next step) ends at sign-up, and an existing account gets the new interests added to its own. Google, and Apple on iOS only, as outlined pill buttons (logo left, label centred) under an "or" divider. Until launch they are look-only and say "coming soon" (D94); the code in `data/auth.ts` stays ready.
- Usage events go to the `events` table; the Profile switch turns them off.

Owner setup before these work on the hosted project (and, for Apple and Google, reconnect the buttons in `SignIn` to `signInWithApple` / `signInWithGoogle`):
1. `supabase db push` for `20261218000000_privacy_and_events.sql`.
2. Supabase → Authentication → Providers → Apple: enable; client IDs `host.exp.Exponent` (Expo Go) and `com.coachforall.app`.
3. Google: create an OAuth client (Web) in Google Cloud, paste its ID and secret into the Supabase Google provider.
4. Authentication → URL Configuration → Redirect URLs: add `exp://**` and `coachforall://**`.

## Data boundaries

- The catalogue and lesson previews come from the supplied file. Published workshop and private offerings with matching skill and format supply live details. Pottery titles distinguish wheel, handbuilding and glazing, watercolour maps to watercolor, and calligraphy maps to lettering. See `src/walkthrough/model.ts` for the mapping. Only the first workshop per skill is presented, ordered by price and ID. Tutor selection can show multiple private offers.
- The repo seed has matching workshops for wheel pottery, handbuilding, glazing, watercolor and calligraphy, plus private oud, English and French lessons. Availability also requires an upcoming slot with space. `supabase/demo_inventory.sql` (D95) adds a fictional bookable session for every other catalogue skill (the catalogue's first teacher for private lessons, named instructors for workshops, the catalogue's area and price) and tops every lesson's dates up to six weeks ahead; run it again to refresh the dates. The provided portraits illustrate the designs and are not verified instructor photos.
- Learning profiles and saved skills use device storage. Account sync needs `supabase/migrations/20261217000000_learning_profile.sql`. This adds a separate table with owner-only row policies. Existing compatible interests can initialize a profile. Saved skills and instructor favourites have different keys and stay separate.
- No backend deployment is part of this local change. Payment provider selection continues to follow server configuration.

## Journeys retained for later

The former routes are under `apps/mobile/src/archived`, outside the active router. Supporting modules remain in `src/data`, `src/ui`, `src/theme`, `src/i18n`, and `supabase`. The original Phase 1 and Phase 2 Maestro flows remain under `apps/mobile/e2e`.

Brought back since: cancel and reschedule, directions, Book again, add to calendar, rating, credit history, sign out and settings (D90–D92); messaging, session reminders and first-name capture (D96).

| Still omitted, most critical first | Retained screens |
| --- | --- |
| Instructor pages, bio and ratings before booking | `instructor` |
| Sports and Education categories (their offerings exist in the database) | `(tabs)/explore` |
| Location: map, near me, area preference, distance | `(tabs)/explore`, `preferences` |
| Sorting and advanced filters (price, time, instructor gender) | `filters`, `sort` |
| Multiple seats, notes, repeat weekly and series checkout | `book`, `review` |
| Swipe to reply in chat; reminder timing choice | `chat/[threadId]`, `remind` |
| Confirmation sharing | `confirmed` |
| Instructor favourites | `favourites` |
| My bookings filters | `bookings-filter` |
| Appearance (dark mode); language and RTL (deferred to the last phase) | `appearance`, `language` |
| Development gallery and sheet previews | `gallery`, `gallery-sheet` |

Kids and family had already been removed before this transition. Their existing database rules remain intact.
