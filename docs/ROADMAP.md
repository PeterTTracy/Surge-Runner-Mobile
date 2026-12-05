# Roadmap

In order. Each step is its own set of sessions. Do not start a step until the one before it has been played.

Names here are the plain placeholder names (`docs/DESIGN.md` has the map from the old ones). The guiding rule for new mechanics: add things that sharpen the one decision the game is built on, **when to leave**, before adding more things to shoot.

## Done

- **Foundation.** Source split into `src/` with a build that emits one file; debug overlay and tuning panel; every gameplay path on the seeded generator, so a run replays from its seed.
- **Deploy.** Published to GitHub Pages on every push to `main`, and installable (manifest, icons, offline cache).
- **Lore on hold.** All in-game lore removed and everything renamed for what it does, so the gameplay can be judged on its own.

Left over from those steps:

- Add a `version` field and migrations to the save data.
- Save export and import, because Safari can clear a site's storage after a week without a visit.

## 1. Tuning pass: fix what is not landing

Driven by Pete's playtest notes, one problem per ask (`BUG_REPORT.md` has the template). Do this before adding any mechanic.

Two gaps the bot numbers already show:

- **Final forms almost never happen.** The bot averages 0.05 to 0.2 final forms a run. The element-pairing system pays off there, so most runs never see it. Options: offer the final form at level 4, or let a site reward grant a weapon level. The bot spreads its picks, so a person will do better; check against Pete's runs first.
- **The Exit hold is where runs die.** In 300-run samples about nine in ten deaths happened while holding the Exit. Make the pressure build across the 12 seconds instead of arriving at once.

Questions only a playtest can answer:

- Is the Exit hold tense or just punishing?
- Does Heat rise at a pace you can feel and steer?
- Is cargo weight noticeable before it is annoying?
- Is the Stronghold worth the trip in a three-minute run? When the bot goes straight for it, it loots it about two times in three, in about 85 seconds, but it drains nothing else on the way.
- Which is the fun part: the driving or the build?

## 2. Resources you manage

One small update. Both changes turn a one-way ratchet into a choice.

- **Cargo you can spend mid-run.** Burn a fuel can to repair, refill Boost, or drop Heat by one. Today cargo is only weight and payout.
- **Heat that can fall.** Heat never drops today. Give one or two ways to shed it (lying low, destroying a relay, paying fuel cans) so it is something you steer.

## 3. More to the leave-or-stay decision

- **Multiple exits with trade-offs.** A near exit that is slow and loud against a far one that is quick. "When to leave" becomes "when and where".
- **A visible Surge event schedule.** For example "Surge 4: fuel cans worth double for 20 seconds" or "Surge 5: every pump refills". Known upcoming events are a reason to stay one more level.

## 4. Make the driving matter more

The rig is what sets this apart from other survivors-likes, so reward driving skill.

- **Drift bonus.** Sliding charges Boost or widens the Fire Trail.
- **Ram combos.** Chained ram kills without slowing build a multiplier.
- **Terrain.** Jumps, chokepoints, destructible cover or speed strips. The world is flat and uniform today apart from pools.
- **Rig abilities in place of the shared Boost.** For example a charge for the Bulldozer, a dash for the Speedster, a cloak for the Low Profile, so the choice of rig changes how you play and not only the stats.

## 5. Variety and stakes between runs

- **Run modifiers.** Optional handicaps picked before a run (faster Surge, no roof gun) for bonus Reputation. Cheap to build.
- **Parts that bolt on and are lost with the rig.** Found in the zone, kept until the rig is lost. Raises the stakes of dying more than anything else here.
- **Zones.** A map between runs with several territories, each with its own ground, hazard, enemy mix, signature site and boss. Beating a zone's boss opens the next. Build one territory plus the map screen first; that is a complete, playable step.
- **A passenger seat.** One crew member with a perk.

## 6. Story comes back

On Pete's say, once the gameplay is locked. Not before.

- Restore names and voice from `docs/archive/v0.5-lore-text/` and `docs/LORE.md`, adjusted for whatever the mechanics have become.
- Lore arrives as breadcrumbs across a series of runs, never as a block up front (DECISIONS.md, 5 December 2026).
- Settle the open story items in DECISIONS.md first: the ending, a host for the radio, division names.
- A playable prologue as the first-run tutorial, replacing the pop-up tips.

## 7. Art and sound

The art style is untouched for now and may change later.

- Everything is drawn and synthesised in code today. Add a sprite-atlas loader with the code-drawn sprites as the fallback, so art can arrive one sprite at a time.
- Top-down sprites needed: four rigs, the rival rig, five creatures, four Security units, two bosses, pump, Toxic Tank, Stronghold, Exit. Write a style key and prompts for Pete's image pipeline before generating anything, so batches match.
- Pete's earlier roguelite repos already hold front-facing art: about forty crew portraits, twenty-two enemies, three backgrounds and a set of icons. They are not top-down, but they could serve as crew portraits for the passenger seat and as backdrops for the zone map.
- Log every generated asset (tool, date, prompt) in CREDITS.md.

## Not planned

- More weapons or enemies, until final forms show up in ordinary play. Six weapons with pairings is enough for now.
- Multiplayer, ads, purchases, accounts, crafting.
