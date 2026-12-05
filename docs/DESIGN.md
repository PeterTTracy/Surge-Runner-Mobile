# Design reference — v0.5

What every system does and the numbers behind it, as built. The code is the source of truth; the table each number lives in is named in brackets. Distances are world units; the rig is about 56 long.

## Driving [T, RIGS]

- Drag anywhere to steer; the rig turns toward the thumb and accelerates. Releasing coasts to a stop.
- Acceleration 580, drag 1.95, so top speed is about 297 units a second. Sideways grip 5.5 gives a little drift. Turn rate 6.5 rad/s.
- **Ramming.** Above speed 120, touching an enemy deals speed × 0.085 damage (× the rig's ram stat, +20% per Scrap Plating level, up to +50% with a full bed). If that kills it, the rig takes nothing. If not, the rig takes the enemy's contact damage.
- **Redline.** 2.4 seconds: acceleration × 1.9, ram × 4, untouchable. Charges 2% per kill (double for big ones), from Slick picked up, and from driving through Slick pools.
- **Cargo.** Two kinds. **Scrap** comes off whatever you break. **Slick canisters** come from sites, patrol Haulers, bosses and wrecked rivals; they are what sells. Weight = (scrap × 0.5 + canisters × 25) × rig cargo stat ÷ 320, capped at 1. At full weight: acceleration −30%, grip −42%, turning −20%. Ten canisters is most of a full bed. Dump drops half the scrap and half the canisters as crates that cannot be picked up for 6 seconds, and gives a speed kick.

## Rigs [RIGS]

| Rig | Faction | Ledger | Hull | Speed | Grip | Ram | Notes |
|---|---|---|---|---|---|---|---|
| Gunk's Tow Rig | Independent Garage | 0 | 100 | 100% | 100% | 100% | Repairs itself up to half hull; kits heal 60% more |
| The Skimmer | Slick Runners | 3 | 78 | 116% | 125% | 80% | Cargo weighs half; Redline charges 50% faster |
| Collective Dozer | Scrapper Collective | 7 | 145 | 90% | 90% | 190% | Rams from speed 84; +25% scrap |
| Unit 41, Decommissioned | Consortium Proxies, former | 12 | 92 | 104% | 100% | 100% | Heat builds half as fast; roof gun starts at level 2 |

## Mutation [W, EVO, UP]

- Slick globs fill the tank. Level L needs floor(4 + 3L + 0.4L²) Slick. Each level is a pick of one of three cards.
- The first pick always offers one weapon from each strain. After that: owned weapons, new weapons while slots remain, and rig work.
- Four weapon slots. Five levels per weapon. Picks are permanent.
- The roof gun is always there: fires at the nearest enemy within 340; two barrels at level 3, three at level 5.

| Weapon | Strain | Mark | What it does (level l) |
|---|---|---|---|
| Arc Coil | Conductive | Charged | Every 1.75 − 0.13l s, lightning through 2 + l enemies, 9 + 4l each |
| Live Bumper | Conductive | Charged | Every 2.7 − 0.2l s, ring of radius 88 + 13l, 7 + 4l, knockback |
| Afterburner | Volatile | Hot | Fire trail behind the rig, 12 + 6l a second, lasting 1.4 + 0.35l s |
| Canister Mortar | Volatile | Hot | Every 2.3 − 0.2l s, blast of radius 58 + 7l, 16 + 7l; two shells from level 3 |
| Slick Spill | Amorphous | Coated | Every 3.2 − 0.25l s, puddle of radius 50 + 8l that halves speed, 4 + 2l a second |
| Hangers-On | Amorphous | Coated | 1 + ceil(l/2) orbiting blobs, 7 + 3l per slap |

**Final forms.** A weapon at level 5, with any weapon of the partner strain aboard, is offered a final form at the next level-up.

| Weapon | Needs | Becomes | Change |
|---|---|---|---|
| Arc Coil | Volatile | Plasma Arc | Two more jumps; every jump also leaves Hot, so the chain detonates |
| Live Bumper | Amorphous | Tesla Mire | Ring 50% wider; also leaves Coated |
| Afterburner | Conductive | Ion Trail | Wider, longer trail; also leaves Charged |
| Canister Mortar | Amorphous | Napalm Canister | Each impact leaves a burning tar pool for 4 s |
| Slick Spill | Volatile | Boiling Slick | Bigger puddle, double damage; also leaves Hot |
| Hangers-On | Conductive | Storm Halo | Six orbs, wider orbit; each slap arcs to a second target |

## Marks and reactions [T, react()]

Marks last 3.5 seconds. Coated: 20% slower. Hot: burns. Charged: takes 20% more damage.

Reaction power = 22 + 4 × total weapon levels (a final form counts as two more).

| Reaction | Trigger | Effect |
|---|---|---|
| Detonation | Hot + Charged | Power in radius 88. Once per enemy per 0.9 s |
| Tar Fire | Coated + Hot | Burning patch, radius 60, 3.2 s. Once per enemy per 2.6 s |
| Live Wire | Coated + Charged | Arcs to up to 7 Coated enemies within 230, stuns 0.9 s |
| Full Remediation | All three | 3 × power in radius 185. At most one every 0.7 s |

**Slick pools** on the road: anything Hot ignites a pool for 5 seconds; anything Charged makes it live for 4 (stuns what stands in it). A pool that is both detonates for 1.8 × power and is spent for 10 seconds. Afterburner lights pools the rig drives through; Live Bumper charges the pool the rig is in.

## The two clocks

**Surge** [T, stepSpawner]. Rises one level every 40 seconds, plus 0.35 per pump, 0.25 per tank farm, 0.6 for the Stack.
- Brings wildlife: Rig Ticks and Glowhounds from the start, Bloaters from 1, Spitters from 2, Brutes from 3. Spawn interval shrinks from about 1.05 s toward 0.26 s.
- Enemy health × (1 + 0.18s + 0.035s²), damage × (1 + 0.08s).
- Haul is worth × (1 + 0.2 per whole level) on extraction.
- Surge 6: the Aggregate arrives. Surge 9: the Surge itself corrodes the hull, faster each level.

**Heat** [addHeat, stepCars]. Rises 0.5 per pump or tank farm, 1.5 for the Stack, 0.34 for ramming a patrol, and a little per Consortium unit destroyed. Capped just under 6. Never falls.
- Below 1: a passive patrol (a freight Hauler and two Sweepers) crosses every 12 to 19 seconds. Weapons will not target it. Ramming it provokes it. The Hauler drops two canisters.
- 1: Sweepers engage. 2: Contractors and hostile Haulers. 3: Sentinels. 4: the Superintendent arrives.

## Enemies [E]

| Name | Health | Speed | Damage | Behaviour |
|---|---|---|---|---|
| Rig Tick | 8 | 80 | 4 | Swarms |
| Glowhound | 13 | 152 | 6 | Chases, leads the rig |
| Bloater | 34 | 56 | 8 | Bursts on death: hurts the rig if close, coats and hurts enemies, leaves a puddle |
| Spitter | 18 | 105 | 6 | Keeps its distance and spits |
| Brute | 110 | 72 | 17 | Heavy; shoves the rig |
| WARD Sweeper | 20 | 118 | 6 | Orbits and shoots |
| WARD Hauler | 95 | 62 | 16 | Heavy; shoves the rig |
| Proxy Contractor | 42 | 245 | 11 | Fast car, wide turns; overshoots |
| WARD Sentinel | 60 | 0 | 20 | Stationary. Telegraphs a beam for a second, then fires |
| The Superintendent | 850 | 95 | 16 | Bullet rings and aimed fans; calls Sweepers; talks. Drops three canisters |
| The Aggregate | 2800 | 54 | 28 | Spawns Ticks, fires homing globs. Drops eight canisters |

## Sites [stepSites]

- **Pump.** Park within 74 for 2.2 seconds. Slick, two canisters, sometimes a repair kit. Then a pack of Glowhounds.
- **Tank farm.** Deep Slick out to 105 costs 6 hull a second unless an Amorphous weapon is aboard. Park on the valve (44) for 3 seconds. Slick, four canisters, and a free mutation.
- **The Stack.** 2500 from the start, roughly opposite the Ramp. Wakes at 640: four reinforced Sentinels, three Haulers, four Sweepers. The core stays locked until the four Sentinels are dead; then park within 62 for 5 seconds. Slick, ten canisters, 30 scrap, a kit, a free mutation, and three Contractors.
- **The Ramp.** 760 from the start. Park within 66 for 1.2 seconds to call the lift, then stay within 150 for 12 seconds. Spawns double while you hold. Leaving the ring winds the clock back.

## Rival rigs [stepRivals]

The first arrives at about 26 seconds, then one every 40 to 65, two at most. Each drains up to three pumps (3.6 seconds each) and leaves. Only ramming hurts them (80 health). A wrecked rival drops its haul and costs 2 Ledger.

## Payout, Ledger and meta [endRun, GARAGE, GUNK]

- **Extract:** (scrap + canisters × 20) × Surge multiplier + contract bonus. **Rig lost:** 20% of the scrap (+10% per Tow Policy level) and none of the canisters.
- **Ledger:** +1 for extracting, +1 for the contract, +1 for Surge 5 or deeper, +1 for cracking the Stack, +1 for a Gunk part. −2 per rival wrecked. Never below zero.
- **Garage:** six permanent upgrades bought with banked scrap; cost 40 × (level + 1)^1.6, Pre-Dosed 120 ×.
- **Gunk's trail:** ten fragments, in order. One part can drop per run: Stack 100%, tank farm 60%, pumps 20% from the third. It only counts if you extract with it.
- **Contracts** [CONTRACTS]: two are offered before each run. Drain 3 pumps (40), reach Surge 4 (50), scrap 150 (40), 15 reactions (45), carry 90 scrap (40), bring out 6 canisters (60), crack the Stack (110), drain a tank farm (50), get out under Heat 2 (60).

## How the world is explained [GUIDE, INTRO, discover()]

- **Public notices.** There is no cold open; first launch goes straight to the title. Four Consortium public notices, each followed by what it means in the Sump's words, arrive one at a time on the results screen once the player has finished 1, 2, 4 and 6 runs (the `at` field in `INTRO`). The ones already received can be re-read from the title ("Public notices"), which appears after the first.
- **Field guide.** Thirty-one entries in four groups: words, the zone, the Consortium, places. Every entry is written three ways: *They say* (Consortium wording), *We say* (the Sump's), *Do* (what it means for play). Words are open from the start. Everything else fills in the first time it is on screen.
- **First contact.** The first time a creature, unit or site is on screen, its name is tagged above it for seven seconds and the Frequency reads out the "Do" line.
- **Three voices.** Teal messages are the Consortium, green are the Frequency, yellow are the rig's own status. Each Heat level is announced as a Consortium notice in euphemism, then translated by the Frequency.
- **Rig select** carries one line on who each faction is. **New strain** cards carry what the strain is physically.

## Save data

`localStorage` key `sump-surge-runner-v1`: bank, garage levels, bests, runs, Ledger, chosen rig, Gunk count, which tips have been shown, which field guide entries are open, how many public notices have arrived, sound and shake settings. No mid-run save.
