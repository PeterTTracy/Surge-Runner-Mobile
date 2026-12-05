# Design reference — v0.5

**Names are placeholders.** Since the plain-names pass, everything is named for what it does. The lore names are kept in `docs/archive/v0.5-lore-text/` and map like this:

| Was | Now |
|---|---|
| Slick (globs) / Slick canister / Scrap | XP / Fuel can / Scrap |
| Mutation, strain | Upgrade, element |
| Conductive, Volatile, Amorphous | Electric, Fire, Slime |
| Charged, Hot, Coated | Shocked, Burning, Slimed |
| Arc Coil, Live Bumper | Chain Lightning, Shock Ring |
| Afterburner, Canister Mortar | Fire Trail, Fire Bomb |
| Slick Spill, Hangers-On | Slow Puddle, Orbiting Blobs |
| Detonation, Tar Fire, Live Wire, Full Remediation | Explosion, Fire Patch, Chain Stun, Mega Blast |
| Rig Tick, Glowhound, Bloater, Spitter, Brute | Swarmer, Chaser, Exploder, Spitter, Heavy |
| WARD Sweeper, Hauler, Proxy Contractor, Sentinel | Gun Drone, Armored Truck, Pursuit Car, Beam Turret |
| The Superintendent, The Aggregate | Heat Boss, Surge Boss |
| Pump, tank farm, the Stack, the Ramp | Pump, Toxic Tank, Stronghold, Exit |
| Gunk's Tow Rig, The Skimmer, Collective Dozer, Unit 41 | All-Rounder, Speedster, Bulldozer, Low Profile |
| Redline, Ledger, Gunk's trail | Boost, Reputation, Collectibles |

What every system does and the numbers behind it, as built. The code is the source of truth; the table each number lives in is named in brackets. Distances are world units; the rig is about 56 long.

## Driving [T, RIGS]

- Drag anywhere to steer; the rig turns toward the thumb and accelerates. Releasing coasts to a stop.
- Acceleration 580, drag 1.95, so top speed is about 297 units a second. Sideways grip 5.5 gives a little drift. Turn rate 6.5 rad/s.
- **Ramming.** Above speed 120, touching an enemy deals speed × 0.085 damage (× the rig's ram stat, +20% per Armor Plating level, up to +50% with a full bed). If that kills it, the rig takes nothing. If not, the rig takes the enemy's contact damage.
- **Boost.** 2.4 seconds: acceleration × 1.9, ram × 4, untouchable. Charges 2% per kill (double for big ones), from XP picked up, and from driving through Slime pools.
- **Cargo.** Two kinds. **Scrap** comes off whatever you break. **Fuel cans** come from sites, patrol Armored Trucks, bosses and wrecked rivals; they are what sells. Weight = (scrap × 0.5 + fuel cans × 25) × rig cargo stat ÷ 320, capped at 1. At full weight: acceleration −30%, grip −42%, turning −20%. Ten fuel cans is most of a full bed. Dump drops half the scrap and half the fuel cans as crates that cannot be picked up for 6 seconds, and gives a speed kick.

## Rigs [RIGS]

| Rig | Faction | Reputation | Hull | Speed | Grip | Ram | Notes |
|---|---|---|---|---|---|---|---|
| All-Rounder | Balanced | 0 | 100 | 100% | 100% | 100% | Repairs itself up to half hull; kits heal 60% more |
| Speedster | Fast and fragile | 3 | 78 | 116% | 125% | 80% | Cargo weighs half; Boost charges 50% faster |
| Bulldozer | Heavy rammer | 7 | 145 | 90% | 90% | 190% | Rams from speed 84; +25% scrap |
| Low Profile | Low Heat | 12 | 92 | 104% | 100% | 100% | Heat builds half as fast; roof gun starts at level 2 |

## Upgrades [W, EVO, UP]

- XP globs fill the tank. Level L needs floor(4 + 3L + 0.4L²) XP. Each level is a pick of one of three cards.
- The first pick always offers one weapon from each element. After that: owned weapons, new weapons while slots remain, and rig work.
- Four weapon slots. Five levels per weapon. Picks are permanent.
- The roof gun is always there: fires at the nearest enemy within 340; two barrels at level 3, three at level 5.

| Weapon | Element | Mark | What it does (level l) |
|---|---|---|---|
| Chain Lightning | Electric | Shocked | Every 1.75 − 0.13l s, lightning through 2 + l enemies, 9 + 4l each |
| Shock Ring | Electric | Shocked | Every 2.7 − 0.2l s, ring of radius 88 + 13l, 7 + 4l, knockback |
| Fire Trail | Fire | Burning | Fire trail behind the rig, 12 + 6l a second, lasting 1.4 + 0.35l s |
| Fire Bomb | Fire | Burning | Every 2.3 − 0.2l s, blast of radius 58 + 7l, 16 + 7l; two shells from level 3 |
| Slow Puddle | Slime | Slimed | Every 3.2 − 0.25l s, puddle of radius 50 + 8l that halves speed, 4 + 2l a second |
| Orbiting Blobs | Slime | Slimed | 1 + ceil(l/2) orbiting blobs, 7 + 3l per slap |

**Final forms.** A weapon at level 5, with any weapon of the partner element aboard, is offered a final form at the next level-up.

| Weapon | Needs | Becomes | Change |
|---|---|---|---|
| Chain Lightning | Fire | Exploding Lightning | Two more jumps; every jump also leaves Burning, so the chain detonates |
| Shock Ring | Slime | Slime Shock Ring | Ring 50% wider; also leaves Slimed |
| Fire Trail | Electric | Electric Fire Trail | Wider, longer trail; also leaves Shocked |
| Fire Bomb | Slime | Sticky Fire Bomb | Each impact leaves a burning tar pool for 4 s |
| Slow Puddle | Fire | Burning Puddle | Bigger puddle, double damage; also leaves Burning |
| Orbiting Blobs | Electric | Lightning Orbs | Six orbs, wider orbit; each slap arcs to a second target |

## Marks and reactions [T, react()]

Marks last 3.5 seconds. Slimed: 20% slower. Burning: burns. Shocked: takes 20% more damage.

Reaction power = 22 + 4 × total weapon levels (a final form counts as two more).

| Reaction | Trigger | Effect |
|---|---|---|
| Explosion | Burning + Shocked | Power in radius 88. Once per enemy per 0.9 s |
| Fire Patch | Slimed + Burning | Burning patch, radius 60, 3.2 s. Once per enemy per 2.6 s |
| Chain Stun | Slimed + Shocked | Arcs to up to 7 Slimed enemies within 230, stuns 0.9 s |
| Mega Blast | All three | 3 × power in radius 185. At most one every 0.7 s |

**Slime pools** on the road: anything Burning ignites a pool for 5 seconds; anything Shocked makes it live for 4 (stuns what stands in it). A pool that is both detonates for 1.8 × power and is spent for 10 seconds. Fire Trail lights pools the rig drives through; Shock Ring charges the pool the rig is in.

## The two clocks

**Surge** [T, stepSpawner]. Rises one level every 40 seconds, plus 0.35 per pump, 0.25 per Toxic Tank, 0.6 for the Stronghold.
- Brings creatures: Swarmers and Chasers from the start, Exploders from 1, Spitters from 2, Heavies from 3. Spawn interval shrinks from about 1.05 s toward 0.26 s.
- Enemy health × (1 + 0.18s + 0.035s²), damage × (1 + 0.08s).
- Haul is worth × (1 + 0.2 per whole level) on extraction.
- Surge 6: the Surge Boss arrives. Surge 9: the Surge itself corrodes the hull, faster each level.

**Heat** [addHeat, stepCars]. Rises 0.5 per pump or Toxic Tank, 1.5 for the Stronghold, 0.34 for ramming a patrol, and a little per Security unit destroyed. Capped just under 6. Never falls.
- Below 1: a passive patrol (a freight Armored Truck and two Gun Drones) crosses every 12 to 19 seconds. Weapons will not target it. Ramming it provokes it. The Armored Truck drops two fuel cans.
- 1: Gun Drones engage. 2: Pursuit Cars and hostile Armored Trucks. 3: Beam Turrets. 4: the Heat Boss arrives.

## Enemies [E]

| Name | Health | Speed | Damage | Behaviour |
|---|---|---|---|---|
| Swarmer | 8 | 80 | 4 | Swarms |
| Chaser | 13 | 152 | 6 | Chases, leads the rig |
| Exploder | 34 | 56 | 8 | Bursts on death: hurts the rig if close, coats and hurts enemies, leaves a puddle |
| Spitter | 18 | 105 | 6 | Keeps its distance and spits |
| Heavy | 110 | 72 | 17 | Heavy; shoves the rig |
| Gun Drone | 20 | 118 | 6 | Orbits and shoots |
| Armored Truck | 95 | 62 | 16 | Heavy; shoves the rig |
| Pursuit Car | 42 | 245 | 11 | Fast car, wide turns; overshoots |
| Beam Turret | 60 | 0 | 20 | Stationary. Telegraphs a beam for a second, then fires |
| Heat Boss | 850 | 95 | 16 | Bullet rings and aimed fans; calls Gun Drones; talks. Drops three fuel cans |
| Surge Boss | 2800 | 54 | 28 | Spawns Swarmers, fires homing globs. Drops eight fuel cans |

## Sites [stepSites]

- **Pump.** Park within 74 for 2.2 seconds. XP, two fuel cans, sometimes a repair kit. Then a pack of Chasers.
- **Toxic Tank.** Deep XP out to 105 costs 6 hull a second unless an Slime weapon is aboard. Park on the valve (44) for 3 seconds. XP, four fuel cans, and a free upgrade.
- **The Stronghold.** 2500 from the start, roughly opposite the Exit. Wakes at 640: four reinforced Beam Turrets, three Armored Trucks, four Gun Drones. The core stays locked until the four Beam Turrets are dead; then park within 62 for 5 seconds. XP, ten fuel cans, 30 scrap, a kit, a free upgrade, and three Pursuit Cars.
- **The Exit.** 760 from the start. Park within 66 for 1.2 seconds to call extraction, then stay within 150 for 12 seconds. Spawns double while you hold. Leaving the ring winds the clock back.

## Rival rigs [stepRivals]

The first arrives at about 26 seconds, then one every 40 to 65, two at most. Each drains up to three pumps (3.6 seconds each) and leaves. Only ramming hurts them (80 health). A wrecked rival drops its haul and costs 2 Reputation.

## Payout, Reputation and meta [endRun, GARAGE, GUNK]

- **Extract:** (scrap + fuel cans × 20) × Surge multiplier + contract bonus. **Rig lost:** 20% of the scrap (+10% per Insurance level) and none of the fuel cans.
- **Reputation:** +1 for extracting, +1 for the contract, +1 for Surge 5 or deeper, +1 for cracking the Stronghold, +1 for a collectible. −2 per rival wrecked. Never below zero.
- **Garage:** six permanent upgrades bought with banked scrap; cost 40 × (level + 1)^1.6, Head Start 120 ×.
- **Collectibles:** ten fragments, in order. One part can drop per run: Stack 100%, Toxic Tank 60%, pumps 20% from the third. It only counts if you extract with it.
- **Contracts** [CONTRACTS]: two are offered before each run. Drain 3 pumps (40), reach Surge 4 (50), scrap 150 (40), 15 reactions (45), carry 90 scrap (40), bring out 6 fuel cans (60), crack the Stronghold (110), drain a Toxic Tank (50), get out under Heat 2 (60).

## How the game explains itself [GUIDE, discover()]

Lore is on hold (see DECISIONS.md). All in-game text is plain placeholder wording that says what a thing does.

- **Guide.** Twenty-three entries in four groups: basics, creatures, Security, places and pickups. Each is a name and one line on what it does and what to do about it. Basics are open from the start; the rest fill in the first time the thing is on screen.
- **First contact.** The first time a creature, unit or site is on screen, its name is tagged above it for seven seconds and its guide line is shown as a toast.
- **Tips.** One-off toasts explain Surge, Heat, cargo weight, pools, patrols and rivals the first time they matter.
- **New weapon** cards say what the element's mark does.

## Save data

`localStorage` key `sump-surge-runner-v1`: bank, garage levels, bests, runs, Reputation, chosen rig, Gunk count, which tips have been shown, which guide entries are open, sound and shake settings. No mid-run save.
