# The Sump: Surge Runner — working rules

Read this, then `STATE.md`, before touching anything.

## What this is

A one-thumb, portrait, real-time driving action game for phones, played from a link. It is meant for Pete's universe "The Sump" (`docs/LORE.md`), but **the lore is on hold**: the game currently uses plain placeholder names while the gameplay is locked down. The current build is v0.5: source in `src/`, built into one `index.html` of about 145 KB, with no dependencies. What every system does and every number behind it is in `docs/DESIGN.md`.

## Stack (frozen; change it only with a new line in DECISIONS.md)

- Plain JavaScript, HTML canvas 2D, WebAudio. No engine, no framework, no runtime dependencies.
- All art is drawn in code. All sound is synthesised. Fonts come from Google Fonts with fallbacks.
- Do not port to Phaser, Godot or TypeScript on your own initiative.

## How the code is laid out

The source is in `src/`. `node tools/build.js` joins it into `index.html`, which is the game and is committed. **Edit `src/`, never `index.html`**, then rebuild; the check fails if the two disagree.

- `src/page.html` is the page shell, `src/style.css` the CSS, `src/markup.html` the markup.
- `src/rules/*.js` and `src/view/*.js` are the script. They are not ES modules: the build concatenates them, in the order listed in `tools/build.js`, inside one closure. A file can use anything declared in a file above it. A new file must be added to that list.
- Outside the build, at the repo root: `manifest.webmanifest`, `sw.js` (offline cache) and `icons/` make the deployed page installable. The deploy workflow publishes them next to `index.html`. The game must keep working without them, as a single file.
- The tunables tables are in `src/rules/tunables.js`. The field guide and other game text are in `src/rules/text.js`.

The script has two halves:

- **RULES** (`src/rules/`). Pure game logic. No DOM, no canvas, no audio. It runs headless in Node. A run lives in one object, `S`. What persists between runs lives in `META`. Every tunable is in a table: `T` (global numbers), `E` (enemies), `W` and `EVO` (weapons and final forms), `RIGS`, `GARAGE`, `CONTRACTS`, `GUNK`.
- **VIEW** (`src/view/`, after the `if(HEADLESS)return;` line the build inserts). Reads `S` and paints it. Owns input, the HUD, the screens and the sound.

Keep that wall. Rules never touch the DOM. The view changes rules state only through the exported functions (`newRun`, `update`, `choose`, `redline`, `dump`). `globalThis.__SUMP` exposes the rules API for tests and debugging.

## Checking your work

`bash tools/check.sh` must pass before every commit. It runs:

0. a check that `index.html` is what `src/` builds;
1. a parse check of the game script;
2. **golden replays**: fixed seeds driven by a bot, compared digest-for-digest with `tools/golden.json`;
3. a balance summary (read it, it is not pass/fail);
4. a browser smoke test, if Playwright is installed.

A change that should not alter gameplay (a refactor, a rename, a view-only change) must leave the goldens matching. A change that is meant to alter gameplay re-baselines them in the same commit with `node tools/sim.js golden --write`, and the commit message says gameplay changed.

On a fresh machine the goldens can differ because of the Node version. If they fail on a clean checkout, re-baseline once before you change any code.

You cannot judge feel, fun, readability or difficulty. The checks gate Pete's playtest. They do not replace it.

## How to work

- One increment per ask. Name the files you will touch before you edit.
- Extend, do not rewrite. Rewriting a working system needs Pete's OK and its own session.
- New numbers go in the tunables tables, never inline.
- Gameplay randomness uses the seeded `R()`. `Math.random()` is for effects only. The golden check replays a run with a different `Math.random()` and fails if the result changes.
- When a change breaks things, go back to the last green commit and retry smaller. Do not stack fixes on a broken build.
- Update `STATE.md` at the end of every session. Commit every working change.

## Debug tools

Backquote, or a three-finger tap, toggles an overlay (FPS, seed, state, Surge, Heat, enemy count, cargo weight). Its TUNE button opens a panel with a slider for every number in `T` and a button that copies the changed values as JSON. The panel pauses the run and saves nothing; a reload restores the shipped numbers. To keep a tuned value, put it in `src/rules/tunables.js` and re-baseline. The code is `src/view/debug.js`.

## Text: plain placeholders, no lore (for now)

Pete took the lore out on 5 December 2026 to judge the gameplay on its own. Until he brings it back:

- Every name says what the thing does: weapons by effect (Chain Lightning, Fire Trail), enemies by behaviour (Swarmer, Chaser, Exploder), rigs by stats (Speedster, Bulldozer). `docs/DESIGN.md` has the full old-to-new map.
- In-game text is one plain sentence about the mechanic. No setting names, no factions, no voices, no flavour lines. No exclamation marks.
- A new thing still needs a guide entry (`GUIDE` in `src/rules/text.js`): a name and one line on what it does and what to do about it.
- Do not add lore back piecemeal. The old text is in `docs/archive/v0.5-lore-text/` and the canon is in `docs/LORE.md`; restoring it is its own task, on Pete's say.
- Code identifiers still use the old keys (`tick`, `hound`, `ward`, `gunk`, `ledger`). Leave them; renaming them is churn.
- The art style is untouched and stays that way unless Pete asks. Only the words painted into it changed: the start pad, the ground graffiti and one sprite label.

## Phone constraints

- Portrait, one thumb. Tap targets at least 44 px. Primary buttons bottom right. Safe-area insets respected.
- Target 60 fps on a mid-range phone. Sprites are pre-rendered to canvases once and stamped. Glows are additive blits of pre-rendered gradients; never use `shadowBlur`.
- Do not allocate per frame where you can avoid it.
- Audio starts only after the first tap. The game pauses when the tab is hidden.
