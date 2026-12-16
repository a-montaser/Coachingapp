# Manual end-to-end test on your phone

The same journey CI runs on the Android emulator (`apps/mobile/e2e/phase1.yaml`, then `phase2.yaml`), by hand on your iPhone in Expo Go against the hosted project, now in the Khatwa look (D82). About 30 minutes. Tick each line as you go; anything that doesn't match, screenshot it.

**What Khatwa should look like everywhere:** only white, blue and navy (no purple, gold, red, green or orange); headings and text in All Round Gothic (rounded letters); white cards and lists with a thin grey edge, no glass, blur or shadows; text fields, search and the segmented track are light grey with a darker grey outline, and the chosen segment is a white pill with an outline (D84). Status pills are in capitals. Warnings show a ⚠︎ icon and errors an ⓘ icon, always with words, never red.

## Before you start

1. **Start the app on the Mac** (in Terminal, from the project folder). `--clear` matters after the rebrand:
   ```
   cd ~/Desktop/Coaching\ app/apps/mobile
   npx expo start --clear
   ```
   Scan the QR code with the iPhone camera; it opens in Expo Go. The phone and the Mac need to be on the same Wi-Fi. If Expo Go still shows the old purple app, close it fully (swipe it away) and scan again.
2. **Test sign-ins** (no SMS is sent; code **111111** for all three, valid until the date set in Supabase → Authentication → Phone → test numbers):
   - Omar (learner): **+20 100 234 5678**
   - Nour El-Sayed (padel instructor, for chat): **+20 100 234 5680**
   - Yasmine Fathy (pottery instructor): **+20 100 234 5679**
3. **For the live chat test** you need a second phone signed in as Nour, or sign in as Nour on the same phone afterwards to reply.
4. If Home or Explore shows no times, the demo times have run out: tell Claude to run `supabase/scripts/refresh_demo_slots.sql` on the hosted project (last refreshed 16 Dec 2026; good until about 6 Jan 2027).
5. If you were signed in before: Profile → Sign out first, so onboarding shows.

## Part 0: Khatwa first impressions

1. **Splash:** on opening, the white Khatwa figure sits on blue; it tips over into the **K**, then **H A T W A** slide out of it one by one to spell KHATWA, and the app fades in. (With Settings → Accessibility → Motion → Reduce Motion on, you get the KHATWA wordmark without the movement.) Expo Go may show its own loading screen first; the animation plays after it.
2. **Welcome:** a blue panel with the white Khatwa logo and the slogan "Every interest starts with a step."; the headline **"What's your next Khatwa?"**; a white **Sign in** pill top-right; a blue **Get started** button.
3. **Fonts:** headings and body text are rounded (All Round Gothic). Expected, not a bug: the digit **4**, dashes, brackets, `@`, `&`, `%`, `·` and curly quotes look slightly different (the phone's own font fills in characters the trial font doesn't have, until the licence is bought).

## Part 1: the booking loop

1. **Onboarding:** **Get started** → Hobbies → Continue → Pottery → **Continue · 1 picked** → Beginner → Continue → Heliopolis → **Show my picks**. Chosen chips and tiles turn blue with white text.
2. **Sign in:** first name Omar → phone **1002345678** → Send code → first type a wrong code (e.g. 000000): the message shows with a ⚠︎ icon, not in red → then **111111**. You land on Home.
3. **Home:** a navy band with the white **KHATWA** wordmark, "Good morning/afternoon/evening, Omar" and the search field. "Starting soon near you" has white times on navy. The tab bar at the bottom is flat white with a thin line: the selected tab is blue, the others grey.
4. **Category tray:** tap the category chip at the top → a white card over a navy dim → Sports: Home changes. Switch back to Hobbies.
5. **Book a workshop by card:** Explore → **Groups** → Wheel-throwing taster → pick a date with a blue dot → a time → **2 seats** → Reserve → Review & pay → **Pay … EGP** (demo card) → allow notifications if asked → "You're in." with a blue ring and tick.
   - Confirmed shows When, Where, Paid; **Directions** opens Maps; **Share** opens the share sheet and the text says "booked on Khatwa".
   - **Add to calendar:** Apple's New Event sheet opens with "Wheel-throwing taster", the time, the venue and "Booking CFA-… · Khatwa" in the notes. Tap Add, then check the Calendar app.
   - **Remind me** opens the reminder sheet (a flat white sheet).
   - **Back to Home** returns to Home with the tab bar.
6. **Book a 1:1:** Home → an instructor (e.g. Dina Samir) → a **Next available** chip ("Tomorrow 09:00 · 1:1 on the oud"-style) → Continue → Pay → "You're in."
7. **Bookings:** both bookings are under Upcoming. The **Confirmed** pill has a tick; a **Waiting for … to confirm** or **Payment due** pill (if any) is light blue with a clock icon; past ones are grey. Try the filter button and the **Calendar** segment (blue dots on booked days).
8. **Cancel with credit:** open the workshop (more than 24 h away) → Cancel booking → the sheet says you get it back as app credit → confirm → toast "Booking cancelled · … added to your credit".
9. **Cancel without credit:** if you have a booking starting within 24 h, Cancel booking → "Less than 24 hours to go" → confirm → no credit.
10. **Reschedule:** on another upcoming booking more than 24 h away → Booking detail → Reschedule → pick a new time → Move booking.
11. **Profile → App credit:** the balance matches; tap it → the credit history lists the refund.

## Part 2: what Phase 2 added

12. **Favourites:** Home chip → Sports → Explore → **Lessons** → tap the heart on Nour El-Sayed's card: it fills in **blue** (not red). Open her profile: the heart on top is filled. Profile → **Favourites** lists her. Tap the heart again there to remove her, then add her back.
13. **Filters:** Explore → the blue filter square → set **Max price** (the slider sits on its own line and drags smoothly) → Show results: the square shows a white badge with the count in blue. Reset.
14. **Instructor profile calendar:** on Nour's profile, under Next available, a month calendar: days with times have a blue dot; tap a day → its times show as chips ("10:00 · Private 1:1"); tap one → Book opens at that time. Back.
15. **Chat:** on Nour's profile → **Message** → type "Is the court indoors?" → send. It shows with a tick.
    - On the second phone (signed in as Nour): the **Messages** tab has a **blue** badge, and a notification shows if the app is open on another screen (local notifications only, so nothing arrives while the app is closed, D74); open the chat → "Read" appears on Omar's side; start typing → Omar sees the typing dots; reply → it arrives on Omar's phone within a second.
    - **Keyboard (D81):** tap the message field: it sits right on top of the keyboard with no gap; close the keyboard and it moves back above the home bar.
    - **Swipe to reply:** swipe a message to the right → "Replying to …" bar → send → the quote shows above your message; tap the quote → it scrolls to the original.
    - **A failed message:** turn on Airplane Mode, send a message → it shows "Not sent · Retry" with a ⚠︎ icon; turn Airplane Mode off and tap it.
    - Messages tab: the unread badge on a conversation is blue; search for "Nour" finds the conversation.
16. **Weekly series:** Nour's profile → a **Private 1:1** time chip → on Book turn on **Repeat weekly** (the switch turns blue) → the stepper shows 2 weeks ("2 weeks · date – date"); try + and − → Continue → Review & pay shows "2 weeks × 650 EGP" → Pay (or **Confirm booking** if your credit covers it) → "You're on the court."
    - Bookings: each week is its own card with "repeats weekly".
17. **Cancel every week:** open the first week → Cancel booking → turn on **Cancel every week** → the amount adds up all the weeks more than 24 h out → confirm → all weeks leave Upcoming; Profile → App credit shows the credit back.
18. **Rate:** you need a past session; if Bookings → **Past** has a finished one, tap **Rate session** → pick 5 stars (blue) → optional text → **Send rating** (the sheet shows it without scrolling, D78) → the card says "Rated 5★" and can't be changed. (If none is finished yet, skip; CI covers it.)
19. **Map (iPhone only):** Explore → the round **pin button** bottom-right → map with white price pins with a thin outline (the selected one is blue) → tap a pin → the card at the bottom; ‹ › arrows move between results; drag the map → **Search this area**; recenter button; the list button goes back.
20. **Profile → Interests and levels:** change a level → **Save changes** sits at the bottom with no big empty space under it.
21. **Sign out sheet (D81):** Profile → Sign out: the sheet is only as tall as its text and two buttons. Tap Stay signed in (you stay on Profile), then open it again and sign out.
22. **Instructor side:** sign in as Nour (**1002345680**, 111111): only **Messages** and **Profile** tabs; the conversation with Omar is there.

## Dark mode and small things

23. Profile → Appearance → **Dark**: the background turns navy, text white, buttons and links light blue. Check Home, Explore, a booking, Chat, a sheet and the tab bar: nothing unreadable, no purple left.
24. Put the app in the background while Nour sends a message, then reopen it: the chat catches up.
25. **App icon:** in Expo Go the icon is Expo's own; the Khatwa icon (white figure on blue) shows only in a real build, so skip it here.

## What CI checks automatically

Every push runs the Android version of Parts 1 and 2 (except the map, chat with a real second phone, and calendar, which need a real device), plus a dark-mode pass of every tab, and saves a recording and a screenshot of every step: GitHub → Actions → the run → Artifacts → **e2e-recording** and **e2e-screenshots**. CI has no trial fonts (they aren't in the public repo), so its screenshots use the system font.
