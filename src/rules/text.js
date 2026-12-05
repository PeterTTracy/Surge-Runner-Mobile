// The guide. Plain placeholder text: each entry is a name and one line on what the thing does and what to do about it.
// The lore version of this file is kept in docs/archive/v0.5-lore-text/.
const GUIDE={
  slick:{sec:'word',name:'XP',tip:'Green globs fill the XP bar. Every full bar is an upgrade pick.'},
  scrap:{sec:'word',name:'Scrap',tip:'Drops from everything you destroy. It is the currency, and it only counts if you extract with it.'},
  surge:{sec:'word',name:'Surge',tip:'Danger level. Rises with time and with every site you drain. Each level brings more creatures and multiplies your haul. At 9 it damages the rig.'},
  heat:{sec:'word',name:'Heat',tip:'Security alert level. Rises when you drain sites or attack Security. Under 1, patrols ignore you. It never falls.'},
  ledger:{sec:'word',name:'Reputation',tip:'Earned by extracting and by finishing contracts. It unlocks rigs.'},
  tick:{sec:'zone',name:'Swarmer',tip:'Weak and slow, comes in big groups. Drive through them at speed and they pop.'},
  hound:{sec:'zone',name:'Chaser',tip:'Fast, hunts in packs and cuts your corner. Ram it head-on or keep turning.'},
  bloat:{sec:'zone',name:'Exploder',tip:'Bursts when it dies: hurts you if you are close, and slimes and hurts enemies near it. Kill it at range.'},
  spitter:{sec:'zone',name:'Spitter',tip:'Keeps its distance and shoots. Close the gap.'},
  brute:{sec:'zone',name:'Heavy',tip:'Lots of health, too heavy to ram, and it shoves the rig. Use weapons or drive around it.'},
  aggregate:{sec:'zone',name:'Surge Boss',tip:'Arrives at Surge 6. Spawns Swarmers and fires homing shots. Stay out from under it. Drops eight fuel cans.'},
  sweeper:{sec:'ward',name:'Gun Drone',tip:'Harmless under Heat 1. After that it circles you and shoots.'},
  hauler:{sec:'ward',name:'Armored Truck',tip:'Slow and heavy. On patrol it carries two fuel cans. Ramming it starts a fight and raises Heat.'},
  contractor:{sec:'ward',name:'Pursuit Car',tip:'Very fast but turns wide. Dodge and let it overshoot.'},
  sentinel:{sec:'ward',name:'Beam Turret',tip:'Does not move. The red line shows where the beam lands in one second. Do not be on it.'},
  super:{sec:'ward',name:'Heat Boss',tip:'Arrives at Heat 4. Fires rings of bullets with gaps in them. Keep moving. Drops three fuel cans.'},
  pool:{sec:'place',name:'Slime pool',tip:'Driving through charges Boost. Burning things set it on fire. Shocked things electrify it. Both at once and it explodes.'},
  can:{sec:'place',name:'Fuel can',tip:'Worth 20 scrap each once you extract. Heavy. Lost if you lose the rig.'},
  pump:{sec:'place',name:'Pump',tip:'Park on it to drain it: two fuel cans. Raises Surge and Heat.'},
  tank:{sec:'place',name:'Toxic Tank',tip:'Standing in it damages the hull unless you carry a Slime weapon. The valve gives four fuel cans and a free upgrade.'},
  stack:{sec:'place',name:'Stronghold',tip:'Destroy its four Beam Turrets to unlock the core. Ten fuel cans, and a long drive back.'},
  ramp:{sec:'place',name:'Exit',tip:'Park on it to call extraction, then stay in the ring for 12 seconds.'},
  rival:{sec:'place',name:'Rival rig',tip:'Drains pumps you wanted. Only ramming hurts it. Wrecking one drops its haul and costs 2 Reputation.'}
};
// What each element's mark does, shown on a new weapon's card.
const STRAINSAY={C:'Shocked enemies take 20% more damage',V:'Burning enemies take damage over time',A:'Slimed enemies move 20% slower'};
