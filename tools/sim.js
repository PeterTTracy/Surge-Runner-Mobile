#!/usr/bin/env node
// Headless runner for the RULES half of index.html. No browser needed.
//   node tools/sim.js syntax                      parse check of the game script
//   node tools/sim.js golden [--write]            replay fixed seeds, compare digests with tools/golden.json
//   node tools/sim.js balance [runs] [leaveAtSurge] [rig] [stack]   bot-driven balance summary
const fs=require('fs'),path=require('path'),cp=require('child_process');
const ROOT=path.join(__dirname,'..'),HTML=path.join(ROOT,'index.html'),GOLD=path.join(__dirname,'golden.json');
const html=fs.readFileSync(HTML,'utf8'),m=html.match(/<script>([\s\S]*)<\/script>/);
if(!m){console.error('sim: no <script> block found in index.html');process.exit(2)}
const mode=process.argv[2]||'balance';
if(mode==='syntax'){const tmp=path.join(__dirname,'.tmp_game.js');fs.writeFileSync(tmp,m[1]);try{cp.execFileSync(process.execPath,['--check',tmp],{stdio:'inherit'});console.log('syntax: ok')}finally{fs.unlinkSync(tmp)}process.exit(0)}
(0,eval)(m[1]);
const G=globalThis.__SUMP;
function mulberry(a){return function(){a=(a+0x6D2B79F5)|0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const realRandom=Math.random;
function resetMeta(){const M=G.META;M.bank=0;M.ledger=0;M.gunk=0;M.runs=0;M.tips={};M.rig='garage';for(const k in M.up)M.up[k]=0;M.best.surge=0;M.best.out=0}
function playRun(seed,rig,o){
  o=o||{};resetMeta();Math.random=mulberry((seed^0x5bd1e995^(o.fx||0))>>>0);   // effects RNG pinned too, so runs replay exactly
  G.newRun({seed,bot:true,rig});const S=G.S;let steps=0;S.botStack=!!o.stack;
  while(S.state!=='over'&&steps<60*60*12){
    if(S.state==='levelup'){let best=0,bs=-1;S.choices.forEach((c,j)=>{let sc=c.kind==='e'?9:c.kind==='w'?(S.w[c.k]?2:3):1;if(c.k==='plate'&&S.rig.hull<S.rig.max*.5)sc=4;if(sc>bs){bs=sc;best=j}});G.choose(best);continue}
    if(o.leaveAt&&S.surge>=o.leaveAt)S.botLeave=true;
    if(o.stack&&S.stack.dr)S.botLeave=true;
    G.update(1/60);steps++;
    if(!isFinite(S.rig.x)||!isFinite(S.rig.hull)||!isFinite(S.heat))throw new Error('NaN in run seed '+seed+' at t='+S.t);
  }
  Math.random=realRandom;return S;
}
const digest=S=>[S.over?S.over.kind:'timeout',S.t.toFixed(2),S.kills,S.haul,S.cans,S.level,S.surge.toFixed(3),S.heat.toFixed(3),S.rig.x.toFixed(1),S.rig.y.toFixed(1),S.drained,S.tanks,S.react.det,S.react.tar,S.react.wire,S.react.full,S.over?S.over.bank:0].join('|');
if(mode==='golden'){
  const out={};for(const rig of Object.keys(G.RIGS))for(let i=1;i<=4;i++)out[rig+'#'+i]=digest(playRun(i*7919,rig,{leaveAt:3}));
  // A run must depend on its seed alone: replay with a different effects RNG and expect the same digest.
  for(const rig of Object.keys(G.RIGS)){const k=rig+'#1',d=digest(playRun(7919,rig,{leaveAt:3,fx:0x2545F491}));if(d!==out[k]){console.error('seed replay MISMATCH '+k+': the run changed when only Math.random() changed, so a gameplay path is not using R()\n  seeded  '+out[k]+'\n  varied  '+d);process.exit(1)}}
  if(process.argv.includes('--write')){fs.writeFileSync(GOLD,JSON.stringify({node:process.version,runs:out},null,1)+'\n');console.log('golden: wrote '+Object.keys(out).length+' digests ('+process.version+')');process.exit(0)}
  if(!fs.existsSync(GOLD)){console.error('golden: tools/golden.json is missing. Run: node tools/sim.js golden --write');process.exit(1)}
  const g=JSON.parse(fs.readFileSync(GOLD,'utf8'));let bad=0;
  for(const k in out)if(g.runs[k]!==out[k]){bad++;console.error('golden MISMATCH '+k+'\n  want '+g.runs[k]+'\n  got  '+out[k])}
  if(bad){console.error('golden: '+bad+' of '+Object.keys(out).length+' replays differ. Gameplay changed.'+(g.node!==process.version?' (Goldens were written on Node '+g.node+', this is '+process.version+'; on a clean checkout, re-baseline once with --write.)':''));process.exit(1)}
  console.log('golden: ok, '+Object.keys(out).length+' replays identical');process.exit(0)}
// balance
const N=+process.argv[3]||30,leaveAt=+process.argv[4]||0,rig=process.argv[5]||'garage',stack=process.argv[6]==='stack',res=[];
for(let i=1;i<=N;i++){const S=playRun(i*7919,rig,{leaveAt,stack}),o=S.over||{kind:'timeout',bank:0,led:0};
  res.push({kind:o.kind,t:S.t,surge:S.surge,heat:S.heat,kills:S.kills,lvl:S.level,haul:S.haul,cans:S.cans,bank:o.bank,led:o.led,react:S.react,evo:Object.keys(S.evo).length,pumps:S.drained,tanks:S.tanks,stack:S.stackDone,gunk:S.gunk,hot:S.ramp.hot,burnt:S.burnt})}
const avg=k=>res.reduce((a,r)=>a+(+r[k]),0)/res.length,med=k=>res.map(r=>r[k]).sort((a,b)=>a-b)[res.length>>1];
console.log(`balance [${rig}${leaveAt?' leave@'+leaveAt:' greedy'}${stack?' stack':''}] runs ${N} | extract ${res.filter(r=>r.kind==='extract').length} dead ${res.filter(r=>r.kind==='dead').length} timeout ${res.filter(r=>r.kind==='timeout').length} | died holding the Exit ${res.filter(r=>r.kind==='dead'&&r.hot).length}`);
console.log(`  time med ${med('t').toFixed(0)}s (${Math.min(...res.map(r=>r.t)).toFixed(0)}-${Math.max(...res.map(r=>r.t)).toFixed(0)}) | surge ${med('surge').toFixed(1)} heat ${med('heat').toFixed(1)} | kills ${avg('kills').toFixed(0)} level ${avg('lvl').toFixed(1)} final forms ${avg('evo').toFixed(2)} | scrap ${avg('haul').toFixed(0)} cans ${avg('cans').toFixed(1)} banked ${avg('bank').toFixed(0)} ledger ${avg('led').toFixed(2)} | pumps ${avg('pumps').toFixed(1)} tanks ${avg('tanks').toFixed(2)} stack ${avg('stack').toFixed(2)} gunk ${avg('gunk').toFixed(2)}`);
console.log('  reactions det/tar/wire/full '+['det','tar','wire','full'].map(k=>(res.reduce((a,r)=>a+r.react[k],0)/N).toFixed(1)).join(' / '));
