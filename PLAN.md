# MentalMania — Planning Doc

> Status: **Planning only.** No code written yet. This doc is the source of truth for what we're building and why.
> Last updated: 2026-07-01

## Vision
A mental math practice app that teaches the *heuristics* (the clever shortcuts), then lets you
drill them lightning-fast and save your scores so you can track progress. Simple to use,
deceptively effective.

### Who it's for
- **Learners** — people who want to get genuinely good at everyday mental math.
- **CS students** — number-system conversion (binary ↔ hex ↔ decimal), powers of 2.
- **Consulting / business** — fast percentages and estimation done in your head, under pressure.

## App structure (domains → topics)
The app is organized into **domains** ("Mental ___" worlds). The home page is a single
column of domain buttons + a settings cog. Only **Mental Math** is built for the MVP; the
others open a "Coming soon" popup so the full scope is visible without being built yet.

| Domain | Status | Contains |
|---|---|---|
| **Mental Math** | **BUILD (MVP)** | Percentages, Arithmetic (×/÷/+/−, fractions, decimals), Estimation/Fermi, Unit conversion, Number systems & powers of 2, Day-of-week |
| **Mental Meanings** | Coming soon | Vocabulary, synonyms/antonyms, roots & prefixes, spelling, foreign-language flashcards |
| **Mental Music** | Coming soon | Note/interval recognition, key signatures, reading notation |
| **Mental Mazes** | Coming soon | Sequences, analogies, odd-one-out, logic/aptitude drills |
| ⚙️ **Settings** | Coming soon | Profile, sound, difficulty defaults, data/reset |

All numeric/quantitative practice lives under **Mental Math** — estimation, unit conversion,
number systems, and day-of-week are math sub-topics, not separate domains.

## Decisions locked
- **Platform:** Web app / PWA (React). Works on phone + desktop, installable, embeds YouTube and docs natively.
- **MVP scope:** One topic done *really* well — nail the full loop and the look before expanding.
- **First topic:** **Percentages.** Broadest appeal (consulting + everyday + most people's weak spot) and rich, satisfying heuristics.
- **Visual style:** "Sticker" cartoon look — Fredoka font, chunky rounded buttons with a **weighted bottom** (thicker bottom border, same color as the outline → one smooth 3D piece, no seam), and a squishy press that sinks into it. Palette is **soft & muted**: warm off-white plain background (no checkerboard), desaturated buttons, soft charcoal outlines. The shape language is playful; the color is deliberately calm.

## The core loop
Pick topic + difficulty → (optional) learn the trick → timed drill → instant feedback → score saved → see progress.

## Tech stack (deliberately simple)
- **React + Vite + TypeScript** — fast, standard, easy to grow.
- **Tailwind CSS** — makes the inflatable button styling quick to tune.
- **localStorage** for scores in v1 (zero backend). Clean upgrade path to accounts + cross-device sync later.
- **PWA manifest** — installs to a phone home screen, works offline.
- **Pure-CSS buttons** — no image assets for the inflatable look.

## Screen map (MVP)
1. **Home (domain menu)** — title/logo, single column of domain buttons (Mental Math, Meanings, Music, Mazes), Settings pill below. Non-math buttons + settings → **Coming soon popup**. Math → Math hub. `mockups/home.html`
2. **Math hub** — title "Mental Math", back to home, list of math topics. Percentages is active; the rest show as upcoming. `mockups/math-hub.html`
3. **Topic page (Percentages)** — **does NOT jump into a drill.** Shows two sections: **Learn** (readable doc cards: each shortcut + worked example + "Watch" video link) and **Play** (game-mode buttons: Sprint 60s, Marathon 20Q, Focused drills). `mockups/topic.html`
4. **Game / Drill** — the timed session. **Problem-focused, single column:** compact HUD (back, timer, lives dots) + a session progress bar, then a large white **stage** where the problem is huge and centered; big input; Submit/Skip pinned below. Heuristic hint appears on a miss. `mockups/drill.html`
5. **Results** — score, what to improve, "go again." *(not yet mocked)*
6. **Progress** — session history + stats. *(not yet mocked)*

Navigation depth: **Home → Math hub → Percentages (Learn + Play) → Game → Results.**

Design note: **the problem is the star.** In a game the timer/lives/streak are present but visually quiet (compact HUD); the equation dominates the screen. Activity log / detailed stats live on the Results screen, not during play.

## First topic: Percentages

### Learn side — heuristic cards
Each card = one idea + one worked example + a curated YouTube link.
1. **10% anchor** — 10% = move the decimal; build any % from 10% / 5% / 1% chunks. (35% of 80 = 8+8+8+4 = 28)
2. **Swap trick** — `x% of y = y% of x`. (4% of 75 = 75% of 4 = 3) — feels like magic.
3. **Halving** — 5% = half of 10%; 2.5% = half of 5%.
4. **Percent change** — increase/decrease; why +50% then −50% ≠ original.
5. **Tips & discounts** — real-world framing for consulting/everyday.

### Drill side
- **Difficulty tiers:**
  - *Easy* — round numbers, 10% / 50%.
  - *Medium* — 5% / 15% / 1% combos.
  - *Hard* — odd percentages, 2-decimal answers, percent change.
- Timed session (e.g. 60s or 20 questions), numeric keypad input.
- Instant ✓/✗; on a miss, show the relevant **heuristic hint** ("try the 10% anchor").
- **Score** = accuracy + speed. Saved locally.

### Progress
- Per-session score history, best streak, average time per question.
- Accuracy broken down by sub-skill, so a learner sees exactly what to drill.

## Visual identity (locked)
Sticker / cartoon style. Mockups: `mockups/home.html`, `mockups/drill.html`.

**Palette (soft & muted)**
- `--bg-canvas: #FAF9F6` (warm off-white, plain — no checkerboard)
- `--primary-pink: #E8887A` (muted coral), `--primary-yellow: #E6C36B` (soft gold), `--accent-teal: #6BA9A0` (muted teal), `--accent-lilac: #9E8FC2` (dusty lilac)
- `--outline: #3A3A44` (soft charcoal — all borders + weighted bottoms)
- `--bg-grid: #EDEAE3` (soft neutral, used for tags/dashed dividers)
- `--white: #FFFFFF`
- Border width **3px** (down from 4px — softer)
- Font: **Fredoka**

**Color roles (each color has ONE job)**
- **Coral** = the single primary action on a screen — Home's Math hero, the recommended game (Sprint), the Submit button, modal confirm. One coral thing per screen; if everything's coral, nothing is.
- **Teal** = success / progress — correct-answer flash, lives dots, session progress bar, the answer value, "Watch" links.
- **Gold / Lilac** = sparing decorative accents only.
- **Charcoal (`--outline`)** = all text and all borders.
- **Text on colored buttons is charcoal, not white** (white on the muted fills failed contrast). Section labels are charcoal at ~55% opacity, not coral (coral-on-off-white was too low-contrast). Run a real contrast pass before shipping.

**Hierarchy & restraint**
- Make the live/important thing obviously important: on Home, **Mental Math is a large coral hero**; the coming-soon domains are **demoted to quiet outline-only rows** (transparent fill, reduced opacity, smaller). Same pattern on the Math hub (Percentages coral vs upcoming outline rows).
- **Weighted bottom = "pressable."** Only interactive buttons get the thick-bottom-border. Non-pressable surfaces (the game **stage**) use a uniform border + a soft focus tint/inner-glow so it reads as an *arena*, not another card — this also keeps every screen from feeling like the same stack of outlined cards.

**Icons**
- Simple **monochrome line icons** (inline SVG, `stroke: currentColor`, ~2px), so they inherit the charcoal text color. Used on menu items (domains, topics, games) for scannability; no emojis anywhere.

**Button / card recipe (the clean weighted bottom)**
- `border: 4px solid var(--outline)`, chunky `border-radius` (~18–28px).
- Weighted bottom via a **thicker bottom border**: `border-bottom-width: ~9–11px` (sides/top stay 4px). Because the weighted edge *is* the border, it curves with the corners and there is **no separate shape** — so no seam.
- Press: `transform: translateY(7px)` + shrink `border-bottom-width` back to `4px` on `:active`, so the button sinks into its own edge.
- ❌ Avoid the earlier approach — an offset `box-shadow: 0 8px 0` (even same-color) shows its own rounded top corners at the bottom, leaving a notch that reads as a separate stuck-on piece.
- **Round/pill elements** (back button, Settings pill) get **no weighted bottom at all** — a thick bottom border warps a circle into an egg and an offset shadow gives a crescent seam. They're clean flat outlines with just a tiny `translateY` on press.
- **No emojis** anywhere. Buttons are text-only (labels + a `→`/`←` arrow or a "Soon" tag). Streak "lives" are CSS dots, not heart glyphs. Keeps it calm and avoids cross-platform emoji rendering.

## Roadmap after MVP
**Within Mental Math** (identical architecture, one topic at a time):
Percentages (MVP) → rest of Arithmetic (×/÷/+/−, fractions, decimals) → Estimation/Fermi →
Unit conversion → Number systems & powers of 2 → Day-of-week.

Domain names all alliterate on **M**: Mental **Math** · **Meanings** · **Music** · **Mazes**.

**New domains** (each is effectively its own app-within-the-app, built later):
Mental Meanings → Mental Mazes → Mental Music.

Later, cross-cutting: accounts + cloud sync, daily streaks/reminders, leaderboards, settings.

## Implementation prep (getting ready to build)
Mockups are the visual/UX source of truth; this is how they become a real app.

**Project setup**
- `npm create vite@latest mentalmania -- --template react-ts`
- Add Tailwind; port the palette + the button recipe into `tailwind.config` theme tokens and a couple of component classes (`.btn`, `.card` with the thick-bottom-border weighted edge). Load the **Fredoka** font.
- Add `vite-plugin-pwa` for the manifest + offline.

**Folder shape (rough)**
```
src/
  routes/        Home, MathHub, Topic, Game, Results
  components/    Button, Card, Hud, ProblemStage, ComingSoonModal, LivesDots
  math/          generators/percentages.ts, heuristics.ts (hint text), scoring.ts
  store/         scores.ts (localStorage read/write), settings.ts
  content/       percentages docs (title, trick, example, videoUrl)
  theme/         tokens (colors, radii) + global css
```

**Data model (localStorage, v1)**
- `settings`: `{ sound, defaultDifficulty }`
- `sessions`: append-only list of `{ topic, mode, difficulty, correct, total, durationMs, playedAt }`
- Derive stats (best time, accuracy, streaks, per-shortcut accuracy) from `sessions` at read time — no separate aggregate to keep in sync.

**Percentages engine (pull straight from the mockup)**
- `generateProblem(difficulty)` → `{ pct, base, answer }` (the mockup's PCTS pool + base range is the starting point; difficulty tunes the pools).
- `hintFor(problem)` → the heuristic string shown on a miss (mockup's `HINTS` map).
- `score(session)` → combine accuracy + speed.

**Build order (concrete first tasks)**
1. Scaffold project + theme tokens + shared `Button`/`Card` → reproduce **Home** exactly.
2. Router + **Math hub** + **Topic** pages (static content, Coming-soon modal).
3. **Game** screen wired to the percentages generator + timer + lives + hint.
4. `scores` store: save a session on finish; **Results** screen reads it.
5. **Progress** screen (history + per-shortcut accuracy). PWA manifest. Polish.

**Definition of done for MVP:** a player can open the app, read the Percentages shortcuts, play a timed game with real problems and hints, and see their score saved and their progress over time — all offline, in the sticker look.

## Accounts, scores & leaderboards (to discuss)
Two-tier model. **The game never depends on auth** — only persistence + leaderboards do.
- **Guest** — full gameplay (all games, difficulties, docs). Scores are ephemeral; no leaderboard.
- **Account** — sessions save, progress/stats accrue over time, appears on leaderboards.

**Architectural rule:** build the game auth-agnostic; gate only "save this session" and leaderboard views behind an account. MVP can ship **guest-only with no backend**; accounts + leaderboards are a purely additive later phase.

**Open questions for the later talk:**
- Guest = no save at all, OR guest = **local-only** history (localStorage) but never on the leaderboard? (Local-only is a nicer guest UX, costs nothing.)
- Backend choice — likely **Supabase** (Postgres + auth + simple leaderboard query) to stay ops-light. Firebase is the alternative.
- Leaderboard scope: global, friends, per-topic, per-mode, time-windowed (daily/weekly/all-time)?
- Anti-cheat: scores computed/validated server-side once there's a leaderboard.

## Open / to decide later
- Exact session format (fixed time vs fixed question count).
- Scoring formula (how to weight speed vs accuracy).
- Branding: name, color accent(s) against the white bg, logo.
