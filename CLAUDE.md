Current mobile reference (D86)

The supplied Khatwa.html phone experience replaces previous UI and journey guidance. Use docs/PROTOTYPE_TRANSITION.md and docs/BRAND.md. Keep the native implementation in apps/mobile/src/walkthrough and the archived routes outside src/app. Keep changes local until the owner explicitly requests a push.

Walkthrough rules (D86–D100; the design system artifact LKFWK9qBEfa6A788b2XJEd, section "The walkthrough look", mirrors them):

- Navy leads: primary buttons and text links are navy. Process Blue (`blue` in `walkthrough/ui.tsx`) is for marks only: meter, check, dots, chip bar, selected outlines, hearts.
- Build from `walkthrough/ui.tsx` pieces: `Primary` (arrow; disabled is dashed and names what's missing), `Choice`/`Check`, `Field` (`after` for a trailing action; `muted` placeholder for example values), `Times` (day-grouped pills, for booking and rescheduling), `Notice` (tick for done, navy cross for problems), `Link`.
- Icons: add the PNG to `assets/walkthrough/` and run `node apps/mobile/scripts/embed-icons.mjs`; never `require` icons (D93).
- Dates: `stamp()` / `when()` from `walkthrough/model.ts`, never `toLocaleString`.
- Navigation (D90): push and pop the one history in `app/index.tsx`; a screen with inner pages registers them with `useBack` from `walkthrough/back.ts`. Tab roots (Explore, Saved, Bookings, Messages, Profile) show `Dock` and no back arrow; task screens hide it.
- Help, privacy, sign-in (D91): "Contact support" via `help()` in `walkthrough/help.ts` on any screen where money, codes or accounts can go wrong; usage events via `track()` in `data/analytics.ts` (no names or numbers). Apple sign-in is iOS only. Settings (D92) opens from the cog on the learning profile and holds account, credit, privacy and help.
- Never let a learner reach a dead end or an unseen name. Unbookable catalogue items say so. The detail names the real session and instructor. Real instructors get initials, not stock faces.
- Visual check without a phone: `EXPO_PUBLIC_E2E=1 npx expo start --web`, with react-native-web and a react-dom matching react exactly, both installed `--no-save` (owner approval each time) and removed afterwards. Web needs stubs for `AccessibilityInfo.isReduceTransparencyEnabled` and friends, and hosted Edge Functions have no CORS, so card checkout only works there with web security off. Never commit any of it.

# Khatwa (formerly Coach For All)

Cairo lesson-booking app (Hobbies first, then Sports, Education, Languages). Expo SDK 58 + Expo Router + TypeScript strict, Supabase backend.

## Read first, every session

1. `docs/WORKING_AGREEMENT.md`: the owner's rules (phases, spec gates, what to ask before doing).
2. `docs/DECISIONS.md`: D1–D30+. These override the working agreement where they differ.
3. The current phase's spec in `specs/phase-N/` (requirements, design, tasks). **Phase 2 is built and waiting at the Phase 3 gate (`specs/phase-2/report.md`; device checklist `specs/phase-2/manual-test.md`). Phase 3 starts only on the owner's approval: then draft `specs/phase-3/` from the report's outline and STOP for approval.** Before Phase 3: the Khatwa rebrand (D82, `specs/rebrand/plan.md`, tasks K1–K9).
4. **Look:** the Khatwa brand book's design system https://claude.ai/artifact/LKFWK9qBEfa6A788b2XJEd and `docs/BRAND.md` (the tokens) are the visual source of truth (D82; plan `specs/rebrand/plan.md`). **Behaviour:** `docs/DESIGN_HANDOFF.md` stays the source for layout, flows and behaviour. Map: `graphify-out/GRAPH_REPORT.md` (query it before cross-screen changes).

The old design canvas https://claude.ai/artifact/T5HG8bjkJWWg48RsUwrGhC is still the reference for screen layouts the handoff leaves open (read with the Artifact tool), but not for colour, type or effects.

Fonts: All Round Gothic trial files, git-ignored (the repo is public). Make them with `apps/mobile/scripts/strip-demo-glyphs.py` from the owner's `Branding files/Fonts`; without them the app uses the system font. Never commit them; licensed files replace them before any store build.

Skills in use: spec-driven-development, graphify, ponytail. Load ponytail at the start of every task and query the graph (`graphify query "…"` or `GRAPH_REPORT.md`) before any change that crosses screens.

## After every task (and every owner-requested change)

1. **Spec:** if the change alters what `specs/phase-N/` says (flow, scope, acceptance), update `requirements.md` / `design.md` / `tasks.md` in the same commit, and log it in `docs/DECISIONS.md`.
2. **Map:** `/graphify --update`, in three steps: `"$(cat graphify-out/.graphify_python)" docs/project-map/graph_update.py prepare` (lists the changed docs), one graphify extraction agent for those docs writing `graphify-out/.graphify_chunk_01.json` (prompt: the skill's `references/extraction-spec.md`; keep ids `docs_decisions_d<N>` and `specs_phase_1_tasks_t<N>`), then `… graph_update.py finish <tokens in> <tokens out>`. App icons and `docs/project-map/` are excluded in `graphify-out/.graphify_build.json`. Rename any auto-named group that reads badly.
3. **Project Map page:** `node docs/project-map/build-data.mjs --note "<task or change, in plain words>"`, then republish `docs/project-map/index.html` with `files: {"map-data.json": "docs/project-map/map-data.json", "history.json": "docs/project-map/history.json"}` to https://claude.ai/artifact/GfusiNaPh1op1RCBeHZkuv (pass it as `url` from a new session). Each run adds one entry to the page's "What changed" history.
4. Commit `graphify-out/` and `docs/project-map/` with the task.

## Commands

```
npm ci && npm run check            # lint + typecheck + tests + token freshness (run before every commit)
npm run tokens                     # regenerate packages/tokens/src/generated.ts from docs/BRAND.md
cd apps/mobile && npx expo start   # Metro; the owner opens it in Expo Go on an iPhone 16 Pro (iOS 26)
cd apps/mobile && npm run start:tunnel   # same, through Expo's tunnel: Expo Go on any network (D93)
set -a; . ./.env; set +a; npx supabase db push --password "$SUPABASE_DB_PASSWORD"   # migrations → hosted project
```

Demo sign-in: +20 100 234 5678 (Omar). Code **111111** on the hosted project (test numbers set in the dashboard, expire 30 Jun 2027; the owner signs up with their own number on the same code), 482917 locally and in CI. Instructors for chat: Yasmine +20 100 234 5679, Nour +20 100 234 5680 (D69, D70).

## Things that bite on this machine and setup

- Mac is macOS 12, 8 GB RAM, no Docker, no iOS simulator, no working Android emulator. Database tests run in **CI only** (`.github/workflows/ci.yml`), or with `npx supabase db query --linked` (read-only) against the hosted project.
- Expo Go only (no Apple Developer membership). RTL is applied in JS, not `I18nManager` (D26). Native tabs don't mirror in Arabic.
- `.env` lives at the repo root; `apps/mobile/.env` is a symlink to it. Metro must be restarted (with `--clear`) after `.env` changes. Never print `.env` values.
- Run Prettier from the repo root, never from `apps/mobile` (the root `.prettierignore` protects `generated.ts`).
- Git: work on the phase branch (`phase-2`), commit per task, push with `git push origin phase-2` (credentials are in the macOS keychain). Commit messages end with the co-author line from the session reminder.
