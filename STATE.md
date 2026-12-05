# STATE — 5 December 2026

## Build

v0.5. On top of the v0.3 "depth update" and v0.4 "legibility update", it makes Slick canisters the cargo that sells and renames CARS to WARD. Playable end to end. It is in source control at `PeterTTracy/Surge-Runner-Mobile`. The source is split into `src/` and built into `index.html` by `tools/build.js`; the first build was byte-identical to the v0.5 handoff, so nothing about the game changed.

## What is in the game

- Driving with drift, ramming, a roof gun, Redline boost.
- Six strain weapons across three strains, four slots, five levels each, six final forms.
- Four reactions between strains, plus Slick pools on the road that burn, go live and detonate.
- Two clocks: the Surge (wildlife, haul multiplier) and Heat (Consortium response).
- Sites: pumps, tank farms, the Stack (locked until its four Sentinels are dead).
- Two kinds of cargo: scrap from kills and Slick canisters from sites. Canisters sell for far more, weigh far more, and are lost with the rig. A Dump button drops half.
- Hot extraction: call the lift at the Ramp, hold the ring for 12 seconds.
- Rival Collective rigs that drain pumps and can be wrecked at a Ledger cost.
- WARD (the Consortium's machines) and wildlife as separate threats.
- Bosses: the Superintendent (Heat 4) and the Aggregate (Surge 6).
- Explaining the world: a four-notice cold open on first launch, a 30-entry field guide that fills in on first contact, name tags on first sight, and two voices (Consortium in teal, the Frequency in green).
- Between runs: four faction rigs unlocked by Ledger, a choice of two contracts, six permanent garage upgrades, the Board, and Gunk's trail (ten parts).

## Never checked by a person

- Whether the cold open and field guide land, or get skipped, and whether canister weight is tense or just slow. v0.4 and v0.5 have not been played by anyone.
- Feel and difficulty of everything added in v0.3. Nine systems landed on bot testing alone. Pete has played v0.2 and v0.3 and liked both, but has not given tuning notes yet.
- The display fonts. The test browser could not reach Google Fonts, so every screenshot used fallbacks.
- Sound, haptics, and frame rate on a real mid-range phone.

## Bot numbers at handoff

`node tools/sim.js balance`, Tow Rig, bot driver:

| Strategy | Runs | Got out | Median length | Banked | Ledger per run |
|---|---|---|---|---|---|
| Leave at Surge 3 | 40 | 34 | 90 s | 272 | 1.6 |
| Leave at Surge 4 | 40 | 33 | 117 s | 364 | 1.8 |
| Never leave unless hurt | 40 | 24 | 135 s | 332 | 1.5 |

The bot carries out five or six canisters on a typical run, which is a little under half of what it banks. It finds a Gunk part on about half its runs, reaches a final form in about a third of two-minute runs, and cracks the Stack on a little over half its attempts. It does not focus one weapon, so a person will see final forms sooner.

## Known debts

1. **Rules and view still share one closure.** The source is now 17 script files under `src/`, but they are concatenated, not real modules, and many lines are still very long. Nothing but convention stops a rules file touching the DOM.
2. **Gameplay paths that use `Math.random()`**: pickup scatter in `drop()`, crate scatter in `dump()`, fire-zone tick offsets, the pickup-merge choice. The test harness pins `Math.random` so replays are exact, but the game itself is not replayable from a seed alone.
3. **No debug overlay or tuning panel.** The `__SUMP` global is the only handle.
4. **Save data has no version field.** Key `sump-surge-runner-v1`, merged over defaults on load.
5. **Balance is tuned against a bot**, not a person.
6. **Names invented without Pete's sign-off** are listed in DECISIONS.md.

## Next, in order

1. Done: split into `src/` with a build that emits the same single file.
2. Tuning pass from Pete's playtest notes, with a debug overlay and a live tuning panel.
3. Deploy as an installable page on GitHub Pages, the way Pete's earlier Sump roguelite is deployed.
4. The Divisions update (`docs/ROADMAP.md`).
