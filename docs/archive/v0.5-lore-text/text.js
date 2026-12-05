// The field guide. Every entry is written twice: how the Consortium words it, and how the Sump does.
const GUIDE={
  sump:{sec:'word',name:'The Sump',they:'The Residual Zone.',we:'Where we live. The lowest point of an engine, where everything collects. We kept the name.'},
  reme:{sec:'word',name:"Re-me's",they:'Remediated persons.',we:'Us. The Slick changed us and we kept going. Short for Remediated, said with a grin.'},
  remediation:{sec:'word',name:'The Remediation',they:'A period of biological transition.',we:'What their fuel additive did to everything. Nobody went to prison.'},
  consortium:{sec:'word',name:'The Consortium',they:'Promethex Fuel Systems. Seven companies, one brand.',we:'The responsible parties. Never here. Always felt.'},
  slick:{sec:'word',name:'The Slick',they:'Promethex Compound B.',we:'The glowing stuff. Fuel, poison, medicine and money.',tip:'Loose green globs fill the tank, and every full tank mutates the rig. Canisters are the part you sell.'},
  scrap:{sec:'word',name:'Scrap',they:'Unrecovered assets.',we:'Money. Everything drops it and everything costs it.',tip:'Comes off whatever you break. It only counts if you carry it out.'},
  ward:{sec:'word',name:'WARD',they:'The Wellness Assurance and Remediation Division.',we:'Wardens. Their machines. White and teal. They do not negotiate and they do not explain.'},
  surge:{sec:'word',name:'The Surge',they:'Localised atmospheric variance.',we:'A Slick storm. Pumping brings it on. Bad for metal.',tip:'Each level brings more wildlife and multiplies your haul. At 9 it starts eating the rig.'},
  heat:{sec:'word',name:'Heat',they:'Consortium Response Level.',we:'How much they have noticed you.',tip:'Rises when you take what is theirs. Under 1, their patrols ignore you.'},
  ledger:{sec:'word',name:'The Ledger',they:'Not recognised.',we:'What the Sump thinks of you. Everyone keeps it. Nobody can buy it.',tip:'Getting out earns it. It is what gets you lent a better rig.'},
  frequency:{sec:'word',name:'The Frequency',they:'An unlicensed broadcast.',we:'Pirate radio. Where the news comes from. Some of it is even true.'},
  fund:{sec:'word',name:'The Fund',they:'The Wellness Adaptation Fund.',we:'Forty-two dollars and a coupon for Promethex motor oil.'},
  gunk:{sec:'word',name:'Gunk',they:'No record.',we:'Ran the best garage in the Sump. This garage. Left in a hurry, or did not leave.'},
  tick:{sec:'zone',name:'Rig Tick',they:'Promethex-adapted arthropod. A nuisance to equipment.',we:'They come in handfuls and they eat metal. The rig is metal.',tip:'Drive through them at speed. They pop.'},
  hound:{sec:'zone',name:'Glowhound',they:'Adapted canid. Monitoring is ongoing.',we:'Hunts in packs and cuts your corner.',tip:'Ram them head-on or keep turning. Slow, and they bite.'},
  bloat:{sec:'zone',name:'Bloater',they:'Gas-retaining organism. Avoid agitation.',we:'A bag of Slick with legs.',tip:'It bursts when it dies. Kill it at range, or let it coat its friends for you.'},
  spitter:{sec:'zone',name:'Spitter',they:'Projectile-capable organism. Exposure risk: moderate.',we:'Keeps its distance and its aim.',tip:'Close the gap. It cannot spit and run.'},
  brute:{sec:'zone',name:'Brute',they:'Large adapted organism. Do not approach.',we:'Nobody agrees what it used to be.',tip:'Too heavy to ram. Burn it, shock it, or drive around it.'},
  aggregate:{sec:'zone',name:'The Aggregate',they:'The Consortium has no record of this phenomenon.',we:'The Slick, organised. Whether it is alive is an argument, not an answer.',tip:'Comes at Surge 6. Stay out from under it. What it leaves behind is worth the trouble.'},
  sweeper:{sec:'ward',name:'WARD Sweeper',they:'Aerial monitoring unit. Deployed for your wellness.',we:'A camera with a gun.',tip:'Harmless under Heat 1. After that it circles and shoots.'},
  hauler:{sec:'ward',name:'WARD Hauler',they:'Asset relocation unit.',we:'Carries their Slick out.',tip:'On patrol it is hauling two canisters. Ramming it starts a fight and raises Heat.'},
  contractor:{sec:'ward',name:'Proxy Contractor',they:'Independent extraction partner.',we:'A person in a clean truck, paid to do this.',tip:'Fast, turns wide. Let it overshoot.'},
  sentinel:{sec:'ward',name:'WARD Sentinel',they:'Perimeter courtesy system.',we:'Does not move. Does not need to.',tip:'The red line is where the beam lands in one second. Do not be on it.'},
  super:{sec:'ward',name:'The Superintendent',they:'Regional Superintendent. Here to listen.',we:'Talks like a memo and hits like a truck.',tip:'Comes at Heat 4. The bullet rings have gaps. Keep moving.'},
  pool:{sec:'place',name:'Slick pool',they:'Residual surface accumulation. Within tolerance.',we:'The Slick, sitting in the road.',tip:'Driving through charges Redline. Hot things light it. Charged things make it live. Both, and it goes up.'},
  can:{sec:'place',name:'Slick canister',they:'Recovered product. Property of Promethex Fuel Systems.',we:'Company Gold. Refined Slick. They buy it back through three shell companies and never say why.',tip:'Worth 20 scrap each once you are out. Heavy. Lost if you lose the rig.'},
  pump:{sec:'place',name:'Pump Station',they:'Recovery infrastructure. Authorised units only.',we:'They are still pulling Slick out of the ground. Nobody will say what for.',tip:'Park on it to drain it: two canisters. Feeds the Surge and raises Heat.'},
  tank:{sec:'place',name:'Tank farm',they:'Sub-surface storage. Access restricted for your safety.',we:'Half sunk in the good stuff.',tip:'Deep Slick eats the hull unless you carry an Amorphous strain. The valve gives four canisters and a free mutation.'},
  stack:{sec:'place',name:'The Stack',they:'Refinery Superstructure. A landmark of our continued commitment.',we:'You can see it from anywhere, and it can see you.',tip:'Kill its four Sentinels to open the core. Ten canisters, and a long drive home.'},
  ramp:{sec:'place',name:'The Ramp',they:'Unlisted.',we:'The way out. Call the lift and the whole zone hears it.',tip:'Park to call it, then stay in the ring for 12 seconds.'},
  rival:{sec:'place',name:'Collective rig',they:'Unauthorised extraction activity.',we:'Scrapper Collective. Same job as you, more friends.',tip:'They drain pumps you wanted. Wrecking one pays, and burns your Ledger.'}
};
const STRAINSAY={C:'crystalline, holds a charge',V:'runs hot',A:'spreads and reshapes'};
// Public notices. Not shown up front: one turns up on the results screen once the player has finished `at` runs.
const INTRO=[
  {at:1,they:'Promethex Fuel Systems remains committed to supporting all affected communities through this period of biological transition.',we:'Their fuel additive got into every engine on earth. Then it got into us. They call that the Remediation.'},
  {at:2,they:'The Residual Zone is closed to the public pending remediation.',we:"We call it the Sump. We are the Re-me's. Nobody remediated anything, so we stayed."},
  {at:4,they:'The Wellness Assurance and Remediation Division is deployed throughout the Zone for your comfort.',we:'WARD. We say Wardens. Their machines. They still pump the Slick, and they guard it. The Slick is fuel, poison, medicine and money.'},
  {at:6,they:'Unauthorised extraction is strongly discouraged.',we:"That is the job. You have Gunk's garage and Gunk's rig. Nobody has Gunk. Drive in, fill the tank, get out."}
];
