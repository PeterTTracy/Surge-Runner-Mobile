# Surge Runner

A one-thumb driving action game for phones. Drive in, grab the loot, get out before the Surge gets you. It is meant for the setting The Sump, but the lore is on hold and the game uses plain placeholder names while the gameplay is locked down.

## Play it

Open `index.html` in a browser, or serve the folder (`npm run serve`) and open it on a phone on the same network. Drag to drive. Keyboard: arrows or WASD, Space for Boost, Q to dump cargo, P to pause. Backquote (or a three-finger tap) opens the debug overlay and tuning panel.

Or play the deployed build at https://peterttracy.github.io/Surge-Runner-Mobile/ once GitHub Pages is switched on (Settings > Pages > Source: GitHub Actions). Every push to `main` republishes `index.html` and nothing else.

## Work on it

- `CLAUDE.md` — rules for working in this repo. Read first.
- `STATE.md` — where the build stands and what is next.
- `docs/DESIGN.md` — every system and number. `docs/LORE.md` — canon. `docs/ROADMAP.md` — where it is going. `docs/KICKOFF.md` — prompts to start Claude Code sessions.
- `src/` — the source. `npm run build` (or `node tools/build.js`) joins it into `index.html`. Edit `src/`, not `index.html`.
- `bash tools/check.sh` — one command that proves the build loads and plays the same. Needs Node 18 or later; the browser smoke test also needs Playwright.
- `npm run artifact` — writes `dist/artifact.html`, the form the game takes as a Claude artifact.
