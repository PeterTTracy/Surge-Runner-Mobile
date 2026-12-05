# Decisions

One line per decision, newest last. Changing one needs a new line, not an edit.

## Made

- 2026-12-03 — First mobile build was a turn-based roguelite ("Going Deep"). Pete: it did not pull him in and looked basic. Dropped.
- 2026-12-03 — Rebuilt as a real-time driving action game ("Surge Runner"). Pete: "feels like a somewhat complete playable concept." This is the game.
- 2026-12-03 — Stack: plain JavaScript, canvas 2D, WebAudio, single file, no dependencies. Reason: it had to run as a Claude artifact and be checkable headless.
- 2026-12-03 — Rules and view are split inside the one script; rules run headless in Node.
- 2026-12-05 — v0.3 added nine systems at once (cargo, hot extraction, reactive pools, Heat, final forms, refineries, faction rigs, rivals, Gunk's trail). Pete: "a great improvement."
- 2026-12-05 — The Superintendent is the Heat boss (Heat 4). The Aggregate is the Surge boss (Surge 6). This follows the original two-clock design: one boss per clock.
- 2026-12-05 — Consortium patrols are passive below Heat 1 and only ramming provokes them. Weapons never auto-target a passive unit. Reason: Heat has to be something the player chooses.
- 2026-12-05 — Rival rigs can only be hurt by ramming. Reason: wrecking one must be deliberate, because it costs Ledger.
- 2026-12-05 — Hold-out at the Ramp is 12 seconds (was 18, then 15). The bot died there too often at 15.
- 2026-12-05 — v0.4 legibility update after a lore review. Rule adopted: three voices (Consortium teal, Frequency green, status yellow), and every proper noun gets a two-voice field guide entry. View and text only; replays unchanged.
- 2026-12-05 — Pete accepted every name and line of text written during the build ("all your calls"). They are canon unless he changes them.
- 2026-12-05 — v0.5: Slick is the cargo that sells. Sites, patrol Haulers, bosses and wrecked rivals pay in Slick canisters: 20 scrap each on extraction, heavy, and lost with the rig. Scrap comes only from what you break. This brings the game in line with the bible. Gameplay changed; goldens re-baselined.
- 2026-12-05 — v0.5: CARS is renamed WARD, the Wellness Assurance and Remediation Division. The Sump says Wardens. Reason: "CARS" was confusing in a game about a vehicle, and WARD sits in the same register as the Wellness Adaptation Fund. The world bible still says CARS and needs the same edit.
- 2026-12-05 — Moving development to Claude Code in a repo. Stack stays as it is: keep plain canvas, split into modules, build back to one file. Do not port to an engine. Reason: the game works and the renderer is custom; a port is a rewrite.
- 2026-12-05 — `index.html` is split into `src/` and rebuilt by `tools/build.js`, which concatenates plain script files in a fixed order inside the one closure (not ES modules, no bundler). The built `index.html` stays committed so the repo is playable as it stands. The first build was byte-identical to the v0.5 handoff.
- 2026-12-05 — Hosted on GitHub Pages, deployed by a GitHub Actions workflow on every push to `main`. Only `index.html` is published, so the docs and source are not on the public site. This closes the open hosting question. The installable part of the roadmap's deploy step (manifest, icons, offline cache, save export and import) is not done yet.
- 2026-12-05 — Pete played the deployed build and did not like the lore up front on the start screen. The cold open is removed. Lore arrives as breadcrumbs across a series of runs: the four public notices now turn up one at a time on the results screen (after runs 1, 2, 4 and 6). The spacing is a first guess. View and text only; replays unchanged.
- 2026-12-05 — Lore is on hold. Pete wants to lock down the gameplay before the story, so all in-game lore is removed and every name is a plain placeholder that says what the thing does (weapons by effect, enemies by behaviour, rigs by stats). Removed: the public notices, the two-voice field guide, Gunk's trail text, the radio and boss lines, the faction blurbs. Kept: every mechanic and number, and the art. Gunk's trail stays as a plain collectible counter. The earlier rules about three voices and two-voice guide entries are suspended. Text only; replays unchanged. The lore text is archived in `docs/archive/v0.5-lore-text/`. The placeholder names are mine and are not canon.
- 2026-12-05 — The deployed page is installable: a web manifest, icons drawn from the game's own rig sprite, and a service worker. The worker fetches the page from the network first and falls back to its cache, so new builds reach an installed copy as soon as it is online. The game still works as a single file without any of this. Save export and import are not done.

## Names written during the build (accepted by Pete, 5 December 2026)

None of these is in world bible v0.1 yet. They should be added to it.

- Rigs: Gunk's Tow Rig, The Skimmer, Collective Dozer, Unit 41 Decommissioned.
- Wildlife: Glowhound, Rig Tick, Bloater, Spitter, Brute.
- WARD (was CARS), and its units: Sweeper, Hauler, Sentinel. Also Proxy Contractor. Sump slang: Wardens.
- Slick canister, as the name for refined, sellable Slick.
- Weapons: Arc Coil, Live Bumper, Afterburner, Canister Mortar, Slick Spill, Hangers-On.
- Final forms: Plasma Arc, Tesla Mire, Ion Trail, Napalm Canister, Boiling Slick, Storm Halo.
- Reactions: Detonation, Tar Fire, Live Wire, Full Remediation.
- Strains: Conductive, Volatile, Amorphous (from the June roguelite design).
- Sites: the Ramp, the Stack (short for Refinery Superstructure).
- Rival rig names: Rust Bucket, Miss Direction, The Deductible, Second Opinion, Old Faithless, Tax Write-Off.
- Gunk's trail: all ten fragment texts.
- Field guide: all thirty-one entries, the four cold-open notices, and the Consortium's Heat notices.

## Open

- **The ending.** Pull the plug on WARD, or take the chair. Open since June. Needed for the Divisions update.
- **A named host for the Frequency,** a folklore name for the Aggregate, and Re-me slang for pumps and tank farms (the game already says "the Stack").
- **Division names.** The earlier roguelite build used its own (its art has backgrounds named chemcorp, gridlock, threshold). "Going Deep" invented Brightline Energy, Halcyon Compound Sciences, Verdance AgriSystems, Meridian Fleet & Freight. Pick one set.
- **TypeScript or JSDoc type-checking** once the code is in modules. Not decided.
