# Roadmap

In order. Each step is its own set of sessions. Do not start a step until the one before it has been played.

## 1. Foundation (no gameplay change)

- Split `index.html` into modules under `src/` with a build that emits one file. Goldens must match.
- Debug overlay and live tuning panel.
- Route the remaining gameplay randomness through the seeded generator.
- Add a `version` field and migrations to the save data.

## 2. Tuning pass

Driven by Pete's playtest notes, one problem per ask. The questions already on the table:

- Is the Ramp hold-out tense or just punishing?
- Does Heat rise at a pace you can feel and steer?
- Do final forms arrive often enough in a three-minute run?
- Is cargo weight noticeable before it is annoying?

## 3. Deploy

An installable page on GitHub Pages, the way Pete's earlier Sump roguelite is deployed: manifest, icons, offline cache. Add save export and import, because Safari can clear a site's storage after a week without a visit.

## 4. The Divisions update

The game gets somewhere to go.

- **Zone map between runs.** Four Consortium divisions, each its own territory with its own ground, hazard, wildlife mix and signature site. You choose where to deploy.
- **Division bosses.** Each territory's Stack has its own manager. Cracking it opens the next territory.
- **Head Office.** The last zone, ending at the WARD core and an empty chair. Needs Pete's decision on the ending (DECISIONS.md).
- **The rig as the stake.** Parts found in the zone bolt onto the rig and stay there until the rig is lost.
- **A passenger seat.** One crew member from a faction, with a perk and a voice on the radio.

Build it one territory at a time. The first territory plus the map screen is a complete, playable step.

## 5. Art and sound

- Everything is drawn and synthesised in code today. Add a sprite-atlas loader with the code-drawn sprites as the fallback, so art can arrive one sprite at a time.
- Top-down sprites needed: four rigs, the rival rig, five wildlife, four WARD units, two bosses, pump, tank farm, Stack, Ramp. Write a style key and prompts for Pete's image pipeline before generating anything, so batches match.
- Pete's earlier roguelite repos already hold front-facing art: about forty crew portraits, twenty-two enemies, three division backgrounds and a set of icons. They are not top-down, but they could serve as crew portraits for the passenger seat and as backdrops for the zone map.
- Log every generated asset (tool, date, prompt) in CREDITS.md.

## 6. Gunk's Garage

The rig-repair prologue as the first-run tutorial, replacing the pop-up hints: restore power, fuel the rig, fix the engine, roll out.

## Not planned

Multiplayer, ads, purchases, accounts, crafting.
