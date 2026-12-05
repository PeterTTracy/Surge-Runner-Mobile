/* =====================================================================
   RULES. No DOM below until the VIEW marker. Every number worth tuning is in T.
   ===================================================================== */
const T={
  view:575,surgeSecs:40,markT:3.5,comboHold:2.2,
  rigHull:100,accel:580,drag:1.95,grip:5.5,turn:6.5,rigR:16,
  ramK:.085,ramMin:120,redTime:2.4,redAccel:1.9,redRam:4,chargeKill:.02,chargeXp:.006,
  magnet:82,pumpSecs:2.2,pumpR:74,rampSecs:3,rampR:66,pumpSurge:.35,
  hpScale:.18,hpScale2:.035,corrodeAt:9,corrode:1.6,dmgScale:.08,maxEn:120,reactBase:22,reactPer:4,
  cargoFull:320,canValue:20,canWeight:25,scrapWeight:.5,holdSecs:12,holdR:150,callSecs:1.2,tankSecs:3,tankR:105,stackSecs:5,stackR:62,heatPump:.5,deathKeep:.2,surgeMult:.2,spawnBase:1.05,spawnStep:.09,spawnMin:.26
};
const E={
  tick:{r:9,hp:8,spd:80,dmg:4,xp:1,scrap:.14,col:'A'},
  hound:{r:11,hp:13,spd:152,dmg:6,xp:1,scrap:.22,col:'A'},
  sweeper:{r:12,hp:20,spd:118,dmg:6,xp:2,scrap:.6,col:'T'},
  hauler:{r:24,hp:95,spd:62,dmg:16,xp:6,scrap:4,col:'T'},
  contractor:{r:15,hp:42,spd:245,dmg:11,xp:4,scrap:2.5,col:'T'},
  sentinel:{r:15,hp:60,spd:0,dmg:20,xp:5,scrap:2.5,col:'R'},
  bloat:{r:17,hp:34,spd:56,dmg:8,xp:3,scrap:.5,col:'A'},
  spitter:{r:12,hp:18,spd:105,dmg:6,xp:2,scrap:.4,col:'A'},
  brute:{r:25,hp:110,spd:72,dmg:17,xp:6,scrap:1.5,col:'A'},
  super:{r:38,hp:850,spd:95,dmg:16,xp:40,scrap:60,boss:1,col:'T',name:'HEAT BOSS'},
  aggregate:{r:78,hp:2800,spd:54,dmg:28,xp:80,scrap:40,boss:1,col:'A',name:'SURGE BOSS'}
};
const WARDHEAT={sweeper:.012,hauler:.04,contractor:.025,sentinel:.03};
// Placeholder names: each rig is named for what its stats do. `fac` is the one-line class shown above the name.
const RIGS={
  garage:{name:'All-Rounder',fac:'Balanced',need:0,hull:100,spd:1,grip:1,ram:1,cargo:1,charge:1,heat:1,scrap:1,perk:'Average at everything. Repairs itself up to half hull, and repair kits heal more.'},
  runner:{name:'Speedster',fac:'Fast and fragile',need:3,hull:78,spd:1.16,grip:1.25,ram:.8,cargo:.5,charge:1.5,heat:1,scrap:1,perk:'Fastest and grippiest, thinnest hull, weakest ram. Cargo weighs half as much and Boost charges 50% faster.'},
  scrapper:{name:'Bulldozer',fac:'Heavy rammer',need:7,hull:145,spd:.9,grip:.9,ram:1.9,cargo:1,charge:1,heat:1,scrap:1.25,perk:'Most hull, slowest. Rams nearly twice as hard and from a lower speed. +25% scrap.'},
  proxy:{name:'Low Profile',fac:'Low Heat',need:12,hull:92,spd:1.04,grip:1,ram:1,cargo:1,charge:1,heat:.5,scrap:1,perk:'Average stats. Heat builds half as fast and the roof gun starts at level 2.'}
};
// Placeholder names: weapons and final forms are named for what they do.
const EVO={
  arc:{need:'V',name:'Exploding Lightning',d:'Jumps to two more enemies and leaves them Burning as well as Shocked, so the whole chain explodes.'},
  pulse:{need:'A',name:'Slime Shock Ring',d:'The ring is 50% wider and leaves them Slimed as well as Shocked, setting off Chain Stuns.'},
  burner:{need:'C',name:'Electric Fire Trail',d:'The trail is wider, lasts longer, and leaves them Shocked as well as Burning.'},
  mortar:{need:'A',name:'Sticky Fire Bomb',d:'Every bomb leaves a burning pool where it lands.'},
  spill:{need:'V',name:'Burning Puddle',d:'Puddles are bigger, deal double damage, and leave them Burning as well as Slimed.'},
  orbit:{need:'C',name:'Lightning Orbs',d:'Six orbs on a wider orbit, and every hit arcs to a second enemy.'}
};
// Collectibles: one can drop per run and only counts if you extract with it. The text is a placeholder; only the count matters.
const GUNK=Array.from({length:10},(_,i)=>'Collectible '+(i+1)+' of 10.');
const RNAMES=['RIVAL 1','RIVAL 2','RIVAL 3','RIVAL 4','RIVAL 5','RIVAL 6'];
const HEATMSG=['','Heat 1. Gun Drones attack now.','Heat 2. Pursuit Cars arrive and Armored Trucks turn hostile.','Heat 3. Beam Turrets deploy. Watch for the red line.'];
// The three elements, and the mark each one leaves on an enemy.
const STRAIN={C:'Electric',V:'Fire',A:'Slime'};
const W={
  arc:{s:'C',name:'Chain Lightning',d:l=>`Lightning jumps through ${2+l} enemies. Leaves them Shocked.`},
  pulse:{s:'C',name:'Shock Ring',d:l=>`A shock ring bursts off the rig every ${(2.7-.2*l).toFixed(1)}s and knocks enemies back. Leaves them Shocked.`},
  burner:{s:'V',name:'Fire Trail',d:l=>`Your exhaust lays a trail of fire behind the rig. Circle enemies to burn them. Leaves them Burning.`},
  mortar:{s:'V',name:'Fire Bomb',d:l=>`Lobs ${l>=3?'two bombs':'a bomb'} into the nearest crowd. Leaves them Burning.`},
  spill:{s:'A',name:'Slow Puddle',d:l=>`Drops a puddle that halves enemy speed and damages them. Leaves them Slimed.`},
  orbit:{s:'A',name:'Orbiting Blobs',d:l=>`${1+Math.ceil(l/2)} blobs circle the rig and hit whatever gets close. Leaves them Slimed.`}
};
const UP={
  turret:{name:'Roof Gun Upgrade',d:l=>l===3||l===5?'One more barrel, and it hits harder.':'The roof gun fires faster and hits harder.'},
  plate:{name:'Armor Plating',d:()=>'+20 max hull, 20 repaired now, and you ram harder.'},
  magnet:{name:'Pickup Magnet',d:()=>'XP and scrap fly in from much further out.'},
  engine:{name:'Top Speed',d:()=>'Higher top speed.'},
  patch:{name:'Repair',d:()=>'Repair 35 hull.'},
  cache:{name:'Bonus Scrap',d:()=>'+25 scrap in the haul.'},
  juice:{name:'Boost Refill',d:()=>'Boost is ready right now.'}
};
// Words painted on the ground. Neutral placeholders; the same number of entries as before so the ground looks the same.
const GRAF=['DANGER','KEEP OUT','TURN BACK','FAST LANE','SLOW DOWN','DEAD END','THIS WAY','NO EXIT'];
const STEN=['PRIVATE PROPERTY','RESTRICTED AREA','NO ENTRY','LANE 4','AUTHORIZED UNITS ONLY'];
const CONTRACTS=[
  {k:'pumps',n:3,pay:40,s:n=>`Drain ${n} pumps`},{k:'surge',n:4,pay:50,s:n=>`Reach Surge ${n}`},
  {k:'kills',n:150,pay:40,s:n=>`Destroy ${n} enemies`},{k:'react',n:15,pay:45,s:n=>`Trigger ${n} reactions`},{k:'haul',n:90,pay:40,s:n=>`Carry ${n} scrap`},{k:'cans',n:6,pay:60,s:n=>`Extract with ${n} fuel cans`},
  {k:'stack',n:1,pay:110,s:()=>'Loot the Stronghold'},{k:'tank',n:1,pay:50,s:()=>'Drain a Toxic Tank'},{k:'cool',n:1,pay:60,s:()=>'Extract under Heat 2'}
];
const GARAGE={
  plate:{name:'Max Hull',d:'+15 max hull',max:5},engine:{name:'Top Speed',d:'+5% top speed',max:4},
  turret:{name:'Gun Damage',d:'+12% roof gun damage',max:5},magnet:{name:'Pickup Range',d:'+15% pickup range',max:4},
  head:{name:'Head Start',d:'Start each run with a free upgrade',max:2},ins:{name:'Insurance',d:'Keep +10% of the scrap when the rig is lost',max:3}
};
