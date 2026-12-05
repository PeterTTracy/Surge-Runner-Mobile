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
  super:{r:38,hp:850,spd:95,dmg:16,xp:40,scrap:60,boss:1,col:'T',name:'THE SUPERINTENDENT'},
  aggregate:{r:78,hp:2800,spd:54,dmg:28,xp:80,scrap:40,boss:1,col:'A',name:'THE AGGREGATE'}
};
const WARDHEAT={sweeper:.012,hauler:.04,contractor:.025,sentinel:.03};
const RIGS={
  garage:{name:"Gunk's Tow Rig",fac:'Independent Garage',need:0,hull:100,spd:1,grip:1,ram:1,cargo:1,charge:1,heat:1,scrap:1,perk:'Shop Rates. Patches itself up to half hull, and repair kits fix more.'},
  runner:{name:'The Skimmer',fac:'Slick Runners',need:3,hull:78,spd:1.16,grip:1.25,ram:.8,cargo:.5,charge:1.5,heat:1,scrap:1,perk:'Built to carry. Cargo weighs half as much and Redline charges faster. Thin skin.'},
  scrapper:{name:'Collective Dozer',fac:'Scrapper Collective',need:7,hull:145,spd:.9,grip:.9,ram:1.9,cargo:1,charge:1,heat:1,scrap:1.25,perk:"Plough blade. Rams nearly twice as hard and at lower speed. Picker's Eye: +25% scrap."},
  proxy:{name:'Unit 41, Decommissioned',fac:'Consortium Proxies, former',need:12,hull:92,spd:1.04,grip:1,ram:1,cargo:1,charge:1,heat:.5,scrap:1,perk:'Still on the registry. Heat builds half as fast and the roof gun starts upgraded.'}
};
RIGS.garage.who='Garage operators are the neutral ground of the Sump, and its royalty.';
RIGS.runner.who='Smugglers. They sell Slick back to the people who spilled it, and they have jokes about that.';
RIGS.scrapper.who='Crews who pool everything, debts included.';
RIGS.proxy.who='Proxies run extraction for the Consortium. This one stopped.';
const EVO={
  arc:{need:'V',name:'Plasma Arc',d:'Every jump leaves them Hot as well as Charged, and it jumps twice more. The whole chain detonates.'},
  pulse:{need:'A',name:'Tesla Mire',d:'The ring is half again as wide and leaves them Coated too. Live Wires everywhere.'},
  burner:{need:'C',name:'Ion Trail',d:'The trail is wider, lasts longer, and leaves them Charged as well as Hot.'},
  mortar:{need:'A',name:'Napalm Canister',d:'Every canister leaves a pool of burning tar where it lands.'},
  spill:{need:'V',name:'Boiling Slick',d:'Your puddles are already on fire. Bigger, and twice the damage.'},
  orbit:{need:'C',name:'Storm Halo',d:'Six orbs on a wider orbit, and every slap arcs to a second target.'}
};
const GUNK=[
  "Manifold, stamped G. The weld is recent. Somebody is still using Gunk's dies.",
  "Fuel rail, stamped G. Pulled off a WARD Hauler. Haulers do not shop at independent garages.",
  "Shop rag wrapped around a bearing. Gunk's handwriting: 'they pay in parts now.'",
  "Receipt book, one page left. The customer name is a unit number. There are forty-one of them.",
  "Torque wrench, Gunk's. Left on a Superstructure catwalk like someone was coming right back.",
  "A WARD access card. The photo is scratched off. The name field says CONTRACTOR, INDEPENDENT.",
  "Radio log. Gunk called the Frequency every night for a month. Then one call with no talking, eleven minutes long.",
  "Coolant line stamped G, grown over with Slick. It is still warm. Nothing it is attached to is running.",
  "Shop sign, GUNK'S, face down by a tank farm. The bolts were undone, not cut.",
  "A die stamp. The letter G. Brand new. It is not Gunk's. The serif is wrong."
];
const RNAMES=['RUST BUCKET','MISS DIRECTION','THE DEDUCTIBLE','SECOND OPINION','OLD FAITHLESS','TAX WRITE-OFF'];
const HEATMSG=['','Your activity has been logged. Courtesy engagement is now authorised.','Independent partners have been invited to assist with your visit.','Perimeter courtesy systems are being positioned for your wellness.'];
const HEATSAY=['','Translation: the Sweepers shoot now.','Translation: Contractors. Real people, clean trucks. And the Haulers stop yielding.','Translation: Sentinels. Watch for the red line.'];
const STRAIN={C:'Conductive',V:'Volatile',A:'Amorphous'};
const W={
  arc:{s:'C',name:'Arc Coil',d:l=>`Lightning jumps through ${2+l} of them. Leaves them Charged.`},
  pulse:{s:'C',name:'Live Bumper',d:l=>`A shock ring bursts off the rig every ${(2.7-.2*l).toFixed(1)}s. Leaves them Charged.`},
  burner:{s:'V',name:'Afterburner',d:l=>`Your exhaust lays a trail of fire. Drive circles around them. Leaves them Hot.`},
  mortar:{s:'V',name:'Canister Mortar',d:l=>`Lobs ${l>=3?'two volatile canisters':'a volatile canister'} into the thick of it. Leaves them Hot.`},
  spill:{s:'A',name:'Slick Spill',d:l=>`Dumps a puddle that slows them and eats at them. Leaves them Coated.`},
  orbit:{s:'A',name:'Hangers-On',d:l=>`${1+Math.ceil(l/2)} blobs of Slick circle the rig and slap whatever gets close. Leaves them Coated.`}
};
const UP={
  turret:{name:'Turret Work',d:l=>l===3||l===5?'One more barrel, and it hits harder.':'The roof gun fires faster and hits harder.'},
  plate:{name:'Scrap Plating',d:()=>'+20 max hull, 20 patched now, and you ram harder.'},
  magnet:{name:'Slick Magnet',d:()=>'Slick and scrap fly in from much further out.'},
  engine:{name:'Bored-Out Engine',d:()=>'Higher top speed. Speed is armour out here.'},
  patch:{name:'Patch Job',d:()=>'Repair 35 hull.'},
  cache:{name:'Loose Copper',d:()=>'+25 scrap in the haul.'},
  juice:{name:'Full Tank',d:()=>'Redline is ready right now.'}
};
const FREQ=["Somebody out there is having a day.","Caller says the service road is on fire. Caller sounds pleased.","If you are made of metal, be somewhere else.","That glow on the horizon is not the sunrise.","This one goes out to every rig that came back lighter than it left.","The Consortium reminds you your wellness is their priority. Ha.","Three callers saw the Aggregate. Three descriptions. All three were sure.","Company Gold is up again. Somebody in a clean office is smiling."];
const BARKS=["Let's take this offline.","Your feedback has been noted.","We see this as a learning opportunity.","The Consortium values your adaptive journey."];
const GRAF=['GUNK WAS HERE','RE-ME','NO FUND','COMPANY GOLD','STAY GLOWING','WHERE IS GUNK','88.8 THE FREQUENCY','SUMP ROYALTY'];
const STEN=['PROMETHEX PROPERTY','REMEDIATION IN PROGRESS','YOUR WELLNESS IS OUR PRIORITY','LANE 4','AUTHORIZED UNITS ONLY'];
const CONTRACTS=[
  {k:'pumps',n:3,pay:40,s:n=>`Drain ${n} pumps`},{k:'surge',n:4,pay:50,s:n=>`Ride it to Surge ${n}`},
  {k:'kills',n:150,pay:40,s:n=>`Scrap ${n} of them`},{k:'react',n:15,pay:45,s:n=>`Set off ${n} reactions`},{k:'haul',n:90,pay:40,s:n=>`Carry ${n} scrap`},{k:'cans',n:6,pay:60,s:n=>`Bring out ${n} Slick canisters`},
  {k:'stack',n:1,pay:110,s:()=>'Crack the Stack'},{k:'tank',n:1,pay:50,s:()=>'Drain a tank farm'},{k:'cool',n:1,pay:60,s:()=>'Get out under Heat 2'}
];
const GARAGE={
  plate:{name:'Welded Plating',d:'+15 max hull',max:5},engine:{name:'Tuned Engine',d:'+5% top speed',max:4},
  turret:{name:'Better Barrels',d:'+12% turret damage',max:5},magnet:{name:'Wider Intake',d:'+15% pickup range',max:4},
  head:{name:'Pre-Dosed',d:'Start each run with a free mutation',max:2},ins:{name:'Tow Policy',d:'Keep +10% of the scrap when the rig is lost',max:3}
};
