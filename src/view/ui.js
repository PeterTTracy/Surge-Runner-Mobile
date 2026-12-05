/* ---------- HUD and screens ---------- */
function set(id,v){if(UI.last[id]!==v){UI.last[id]=v;$(id).textContent=v}}
function hud(dt){
  const run=S.mode==='run'&&(S.state==='play'||S.state==='ending'||S.state==='levelup'||S.state==='pause');
  if($hud.hidden===run)$hud.hidden=!run;if(!run)return;
  const r=S.rig,hp=Math.max(0,r.hull/r.max),lv=Math.floor(S.surge);if(r.pool&&!META.fg.pool)discover('pool');if(S.cans>0&&!META.fg.can)discover('can');
  const hw=Math.round(hp*100)+'%';if(UI.last.hw!==hw){UI.last.hw=hw;$('hull').firstElementChild.style.width=hw;$('hull').classList.toggle('low',hp<.3)}
  set('hulln',Math.ceil(r.hull)+'/'+r.max);
  const xw=Math.round(S.xp/S.need*100)+'%';if(UI.last.xw!==xw){UI.last.xw=xw;$('xp').style.width=xw}
  set('haul',S.haul);set('mult','×'+(1+T.surgeMult*lv).toFixed(1));set('surge',lv);set('heat',Math.floor(S.heat));set('cans',S.cans);
  const hb=Math.round((S.heat%1)*100)+'%';if(UI.last.hb!==hb){UI.last.hb=hb;$('heatbar').style.width=hb}
  const wv=Math.round(S.wt*20)*5+'%';if(UI.last.wv!==wv){UI.last.wv=wv;$('wtbar').style.width=wv;$('cargo').classList.toggle('heavy',S.wt>=.6)}
  const dv=S.haul>=20||S.cans>0;if(UI.last.dv!==dv){UI.last.dv=dv;$('dump').hidden=!dv}
  {const q=S.ramp;set('hold',q.hot?(Math.hypot(q.x-r.x,q.y-r.y)<T.holdR?'EXTRACT IN '+Math.ceil(q.left):'GET BACK IN THE RING'):'')}
  const sw=Math.round((S.surge-lv)*100)+'%';if(UI.last.sw!==sw){UI.last.sw=sw;$('surgebar').style.width=sw}
  const cp=Math.min(S.contract.n,contractProg()),ct='Contract: '+S.contract.s+' · '+cp+'/'+S.contract.n+' · +'+S.contract.pay;if(UI.last.ct!==ct){UI.last.ct=ct;$('contract').textContent=ct;$('contract').classList.toggle('done',cp>=S.contract.n)}
  const cb=S.combo>=5?'×'+S.combo:'';if(UI.last.cb!==cb){UI.last.cb=cb;const el=$('combo');el.textContent=cb;el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}
  const b=S.boss&&!S.boss.dead?S.boss:null;if($('boss').hidden!==!b)$('boss').hidden=!b;if(b){set('bossn',E[b.type].name);$('bossb').style.width=Math.max(0,b.hp/b.max*100)+'%'}
  const ch=Math.round(S.charge*50)/50;if(UI.last.ch!==ch){UI.last.ch=ch;const el=$('red');el.style.setProperty('--c',r.red>0?r.red/T.redTime:ch);el.classList.toggle('ready',ch>=1&&r.red<=0);if(ch>=1&&!META.seenRed&&S.t>3){META.seenRed=true;toast('Boost is ready. Hit the button: two seconds of speed, and nothing can hurt you.','warn',3.4)}}
  if(r.red>0)$('red').style.setProperty('--c',r.red/T.redTime);
  if(UI.last.bv!==S.buildV){UI.last.bv=S.buildV;let h='';for(const k in S.w)h+=S.evo[k]?`<span class="E">${EVO[k].name}</span>`:`<span class="${W[k].s}">${W[k].name} ${S.w[k]}</span>`;$('build').innerHTML=h}
  UI.toastT-=dt;if(UI.toastT<=0&&S.toasts.length){const q=S.toasts.shift(),el=$('toast');el.className='on '+q.cls;el.innerHTML=(q.small?'<small></small>':'')+'<span></span>';if(q.small)el.firstChild.textContent=q.small;el.lastChild.textContent=q.s;UI.toastT=q.dur;UI.toastOn=true}
  else if(UI.toastT<=.3&&UI.toastOn){UI.toastOn=false;$('toast').classList.remove('on')}
  if(S.banner){const el=$('banner');el.textContent=S.banner.s;el.style.color=rgb(S.banner.col,1);el.classList.remove('on');void el.offsetWidth;el.classList.add('on');S.banner=null}
  // first-run pointers
  if(!META.seen&&S.state==='play'){if(S.hint===0&&S.t>.6){S.hint=1;toast('Drag anywhere to drive. Ram small enemies at speed.','',4,'TIP')}
    else if(S.hint===1&&S.t>14){S.hint=2;toast('Park on a pump to drain it. Park on the Exit to call extraction, then stay in the ring.','',5,'TIP')}
    else if(S.hint===2&&S.t>30){S.hint=3;META.seen=true;saveMeta();toast('Lose the rig and you keep a fifth of the scrap and none of the fuel cans. Know when to leave.','',5,'TIP')}}
}
const ICON={
  arc:'<path d="M34 4 14 32h12l-6 22 22-30H30z" fill="currentColor"/>',
  pulse:'<circle cx="28" cy="28" r="8" fill="currentColor"/><circle cx="28" cy="28" r="16" fill="none" stroke="currentColor" stroke-width="3.5"/><circle cx="28" cy="28" r="24" fill="none" stroke="currentColor" stroke-width="2" opacity=".6"/>',
  burner:'<path d="M28 4c4 10 14 14 14 28a14 14 0 0 1-28 0c0-8 5-10 6-18 4 3 5 6 5 10 3-5 4-12 3-20z" fill="currentColor"/>',
  mortar:'<rect x="18" y="18" width="20" height="30" rx="5" fill="currentColor"/><rect x="22" y="10" width="12" height="8" fill="currentColor"/><path d="M28 10V3m-7 3 3 4m11-4-3 4" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  spill:'<path d="M28 4c8 12 16 20 16 30a16 16 0 0 1-32 0c0-10 8-18 16-30z" fill="currentColor"/>',
  orbit:'<circle cx="28" cy="28" r="7" fill="currentColor"/><circle cx="28" cy="28" r="19" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 6"/><circle cx="47" cy="28" r="6" fill="currentColor"/><circle cx="16" cy="12" r="6" fill="currentColor"/><circle cx="16" cy="44" r="6" fill="currentColor"/>',
  turret:'<circle cx="20" cy="28" r="12" fill="currentColor"/><rect x="24" y="23" width="28" height="10" rx="2" fill="currentColor"/>',
  plate:'<path d="M28 4 48 12v16c0 12-8 20-20 24C16 48 8 40 8 28V12z" fill="currentColor"/>',
  magnet:'<path d="M12 8h10v22a6 6 0 0 0 12 0V8h10v22a16 16 0 0 1-32 0z" fill="currentColor"/>',
  engine:'<path d="M6 34h14l6-12h10l-4 8h18l-6 12H8z" fill="currentColor"/><path d="M4 20h12M2 28h8" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  patch:'<path d="M22 8h12v14h14v12H34v14H22V34H8V22h14z" fill="currentColor"/>',cache:'<rect x="10" y="10" width="36" height="36" transform="rotate(12 28 28)" fill="currentColor"/>',juice:'<path d="M28 4 44 28 28 52 12 28z" fill="currentColor"/>'
};
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const pips=(n,m)=>`<span class="pips">${Array.from({length:m},(_,i)=>`<i class="${i<n?'f':''}"></i>`).join('')}</span>`;
function show(name,html,cls){const keep=name&&name===UI.shown?$scr.scrollTop:0;UI.shown=name;$scr.hidden=!name;$scr.className=cls||'';$scr.innerHTML=name?`<div class="in">${html}</div>`:'';if(name)$scr.scrollTop=keep}
const rigImg=k=>`<img src="${RIGURL[k]}" alt="" width="96" height="64">`;
const pct=v=>Math.round(v*100)+'%';
function discover(k){const g=GUIDE[k];if(!g||META.fg[k])return;META.fg[k]=1;UI.tags[k]=S.t+7;if(S.toasts.length<7)S.toasts.push({s:g.tip,cls:'',dur:3.4,small:'NEW · '+g.name.toUpperCase()});saveMeta()}
function guideCount(){let n=0,t=0;for(const k in GUIDE){t++;if(GUIDE[k].sec==='word'||META.fg[k])n++}return[n,t]}
function thumb(k){const src=k==='rival'?SP.rigs.rival:SP[k];if(!src||!src.toDataURL)return'';UI.th=UI.th||{};if(UI.th[k]===undefined){try{UI.th[k]=src.toDataURL()}catch(e){UI.th[k]=''}}return UI.th[k]?`<img src="${UI.th[k]}" alt="">`:''}
function vGuide(){
  const[n,t]=guideCount();let h='';
  for(const[sec,title]of[['word','Basics'],['zone','Creatures · come with the Surge'],['ward','Security · comes with Heat'],['place','Places and pickups']]){h+=`<h2 class="hd sm">${title}</h2><div class="fgl">`;
    for(const k in GUIDE){const g=GUIDE[k];if(g.sec!==sec)continue;
      h+=sec==='word'||META.fg[k]?`<div class="fg ${sec}">${thumb(k)}<div><strong>${esc(g.name)}</strong><p class="tipl">${esc(g.tip)}</p></div></div>`:`<div class="fg no"><div><strong>Not met yet</strong></div></div>`}
    h+='</div>'}
  show('guide',`<span class="corpline">Guide · ${n} of ${t}</span><h2 class="hd">What things do</h2><p class="small note">Entries fill in the first time you meet something in a run.</p>${h}<button class="btn" data-a="title">Back</button>`,'dim');
}
function vTitle(){
  const b=META.best;
  show('title',`<div class="logo"><span class="corpline">Gameplay prototype · placeholder names</span><h1>Surge<br>Runner</h1></div>
  <div class="spacer"></div>
  <p class="pitch">Drive in. Grab the loot. Get out before the Surge gets you.</p>
  <button class="btn go" data-a="run">Start run</button>
  <div class="row"><button class="btn ghost" data-a="garage">Upgrades · <b>${META.bank}</b></button><button class="btn ghost" data-a="board">Progress · <b>${META.ledger|0}</b></button></div>
  <div class="row"><button class="btn ghost" data-a="how">How to play</button><button class="btn ghost" data-a="guide">Guide · <b>${guideCount()[0]}/${guideCount()[1]}</b></button></div>
  <p class="small">${META.runs?`Runs ${META.runs} · Highest Surge ${b.surge} · Best haul ${b.out} · Collectibles ${META.gunk}/${GUNK.length}`:'One thumb drives. Three minutes a run.'}</p>`,'title');
}
function vHow(){
  show('how',`<h2 class="hd">How to play</h2><div class="how">
  <div><b>DRIVE.</b> Drag anywhere. The rig follows your thumb. Ram small enemies at speed and they die. Hit them slowly and they hurt you. The roof gun fires on its own.</div>
  <div><b>LEVEL UP.</b> Green XP globs fill the bar. Every full bar is a pick of one upgrade. You can hold four weapons and picks are permanent. A weapon at level 5, with a weapon of its partner element aboard, can take a final form.</div>
  <div><b>ELEMENTS.</b> Each weapon marks enemies. <span class="C">Electric</span> leaves them Shocked (they take 20% more damage). <span class="V">Fire</span> leaves them Burning. <span class="A">Slime</span> leaves them Slimed (20% slower).</div>
  <div><b>REACTIONS.</b> Two marks on one enemy react. <span class="V">Burning</span> + <span class="C">Shocked</span> is an Explosion. <span class="A">Slimed</span> + <span class="V">Burning</span> is a Fire Patch. <span class="A">Slimed</span> + <span class="C">Shocked</span> is a Chain Stun. All three is a Mega Blast. Slime pools on the road burn and carry a charge too.</div>
  <div><b>TWO CLOCKS.</b> <span class="A">Surge</span> is the danger level. It rises with time and with every site you drain, brings more creatures, and multiplies your haul. <span style="color:var(--corp)">Heat</span> is the Security alert level. It rises when you drain sites or attack Security. Under Heat 1 patrols leave you alone.</div>
  <div><b>SITES.</b> Sites pay in fuel cans, worth 20 scrap each. Pumps are quick. Toxic Tanks give a free upgrade but damage the rig unless you carry a Slime weapon. The Stronghold is far, guarded, and pays the most.</div>
  <div><b>CARGO.</b> Fuel cans are heavy and scrap adds up. A full load slows the rig and loosens the steering. DUMP drops half and gives a burst of speed.</div>
  <div><b>RIVALS.</b> Rival rigs drain pumps too. Ram one until it breaks to take its haul, at a cost of 2 Reputation.</div>
  <div><b>EXTRACT.</b> Park on the Exit to call extraction, then stay in the ring for 12 seconds while everything comes for you. Lose the rig and you keep a fifth of the scrap and none of the fuel cans.</div>
  <div><b>BOOST.</b> Kills charge the button. Hit it for two seconds of speed in which nothing can hurt you and you ram four times as hard.</div>
  <div><b>REPUTATION.</b> Extracting and finishing contracts earns Reputation. Reputation unlocks rigs.</div></div>
  <button class="btn" data-a="title">Got it</button>`,'dim');
}
function vGarage(){
  let h='';for(const k in GARAGE){const g=GARAGE[k],l=META.up[k]||0,cost=garageCost(k,l),full=l>=g.max;
    h+=`<div class="it"><div><strong>${g.name}</strong><span class="U">${pips(l,g.max)}</span><p>${g.d}</p></div><button class="btn" data-a="buy" data-k="${k}" ${full||META.bank<cost?'disabled':''}>${full?'Maxed':cost}</button></div>`}
  show('garage',`<span class="corpline">Permanent upgrades</span><h2 class="hd">Scrap banked: ${META.bank}</h2><p class="small note">These apply to every rig, every run.</p><div class="shop">${h}</div><button class="btn" data-a="title">Back</button>`,'dim');
}
function vRoll(){
  const led=META.ledger|0;if(led<RIGS[META.rig].need)META.rig='garage';
  let h='';for(const k in RIGS){const g=RIGS[k],open=led>=g.need,on=META.rig===k;
    h+=`<button class="rigc ${on?'on':''} ${open?'':'lock'}" data-a="rig" data-k="${k}" ${open?'':'disabled'} aria-pressed="${on}">${rigImg(k)}<div><em>${g.fac}</em><strong>${g.name}</strong><p>${open?g.perk:'Locked. Unlocks at Reputation '+g.need+'. Yours is '+led+'.'}</p><span class="stats">Hull ${g.hull} · Speed ${pct(g.spd)} · Grip ${pct(g.grip)} · Ram ${pct(g.ram)}</span></div></button>`}
  const cs=UI.roll.c.map((ci,i)=>{const c=CONTRACTS[ci];return`<button class="btn ghost ct ${UI.roll.ci===i?'on':''}" data-a="ct" data-i="${i}" aria-pressed="${UI.roll.ci===i}">${c.s(c.n)}<b>pays ${c.pay}</b></button>`}).join('');
  show('roll',`<span class="corpline">Before the run</span><h2 class="hd">Pick a rig</h2><div class="rigs">${h}</div><h2 class="hd sm">Take a contract</h2><div class="row">${cs}</div><button class="btn go" data-a="go">Start</button><button class="btn ghost" data-a="title">Back</button>`,'dim');
}
function vBoard(){
  const led=META.ledger|0;let next=null;for(const k in RIGS)if(RIGS[k].need>led&&(!next||RIGS[k].need<RIGS[next].need))next=k;
  show('board',`<span class="corpline">Progress</span>
  <div class="ledger"><span>Reputation</span><b>${led}</b></div>
  <p class="small note">${next?`${RIGS[next].need-led} more unlocks the ${RIGS[next].name}.`:'Every rig is unlocked.'} +1 for extracting, +1 for the contract, +1 for Surge 5 or higher, +1 for looting the Stronghold, +1 for a collectible. −2 for each rival rig you wreck.</p>
  <h2 class="hd sm">Collectibles · ${META.gunk} of ${GUNK.length}</h2><p class="small note">One can drop per run, and it only counts if you extract with it. The Stronghold always drops one. Toxic Tanks often do. Pumps sometimes do.</p>
  <button class="btn ghost" data-a="guide">Guide · <b>${guideCount()[0]}</b> of ${guideCount()[1]}</button>
  <div class="grid"><div><b>${META.runs}</b>Runs</div><div><b>${META.best.surge}</b>Highest Surge</div><div><b>${META.best.out}</b>Best haul</div></div>
  <button class="btn" data-a="title">Back</button>`,'dim');
}
function vLevel(){
  const own=s=>Object.keys(S.w).some(k=>W[k].s===s);
  const cards=S.choices.map((c,i)=>{
    if(c.kind==='e'){const w=W[c.k],v=EVO[c.k];return`<button class="card E" data-a="pick" data-i="${i}"><svg viewBox="0 0 56 56">${ICON[c.k]}</svg><div><em>Final form · ${w.name} + a ${STRAIN[v.need]} weapon</em><strong>${v.name}</strong><p>${v.d}</p></div></button>`}
    if(c.kind==='w'){const w=W[c.k],l=S.w[c.k]||0,v=EVO[c.k];return`<button class="card ${w.s}" data-a="pick" data-i="${i}"><svg viewBox="0 0 56 56">${ICON[c.k]}</svg><div><em>${l?STRAIN[w.s]+' weapon · level '+(l+1):'New '+STRAIN[w.s]+' weapon · '+STRAINSAY[w.s]}</em><strong>${w.name}${pips(l+1,5)}</strong><p>${w.d(l+1)}</p>${l>=2?`<p class="fin">Final form at level 5 with a ${STRAIN[v.need]} weapon aboard: ${v.name}.</p>`:''}</div></button>`}
    const u=UP[c.k],l=S.up[c.k]||0;return`<button class="card U" data-a="pick" data-i="${i}"><svg viewBox="0 0 56 56">${ICON[c.k]}</svg><div><em>Rig upgrade</em><strong>${u.name}</strong><p>${u.d(l+1)}</p></div></button>`}).join('');
  show('lv',`<div class="lvh"><span>LEVEL UP</span><h2>Upgrade ${S.buildV+1}</h2></div><div class="cards">${cards}</div>
  <div class="legend"><div class="${own('V')&&own('C')?'on':''}"><span class="V">Burning</span> + <span class="C">Shocked</span> = <b>Explosion</b></div><div class="${own('A')&&own('V')?'on':''}"><span class="A">Slimed</span> + <span class="V">Burning</span> = <b>Fire Patch</b></div><div class="${own('A')&&own('C')?'on':''}"><span class="A">Slimed</span> + <span class="C">Shocked</span> = <b>Chain Stun</b></div></div>
  <p class="small">${S.slots>=4?'All four weapon slots are taken. From here you level up what you have.':(4-S.slots)+' weapon slot'+(4-S.slots===1?'':'s')+' left. Picks are permanent.'}</p>`,'lv');
  sfx('lv');
}
function vPause(){
  show('pause',`<h2 class="hd">Paused</h2><button class="btn" data-a="resume">Resume</button>
  <div class="row"><button class="btn ghost" data-a="mute">Sound ${META.muted?'off':'on'}</button><button class="btn ghost" data-a="shake">Shake ${META.shake?'on':'off'}</button></div>
  <button class="btn ghost" data-a="abandon">Abandon run</button><p class="small">Abandoning counts as losing the rig. You keep ${Math.round((T.deathKeep+.1*META.up.ins)*100)}% of ${S.haul} scrap and none of the fuel cans.</p>`,'dim');
}
function vOver(){
  const o=S.over,ok=o.kind==='extract',mm=Math.floor(o.time/60),ss=String(Math.floor(o.time%60)).padStart(2,'0'),rc=S.react;
  const un=o.unlock.map(k=>`<div class="unlock"><small>Rig unlocked · ${RIGS[k].fac}</small><img src="${RIGURL[k]}" alt="" width="120" height="80"><span>${RIGS[k].name}</span></div>`).join('');
  const gk=o.gunkLine?`<div class="frag"><small>Collectible</small>${META.gunk} of ${GUNK.length} found. +1 Reputation.</div>`:o.lostGunk?`<div class="frag lost"><small>Collectible</small>Lost with the rig. It can drop again.</div>`:'';
  show('over',`<h1 class="res ${ok?'ok':'bad'}">${ok?'Extracted':'Rig<br>lost'}</h1>
  <p class="pitch">${ok?'You got out. Everything you carried is banked.':'You keep a share of the scrap and none of the fuel cans.'}</p>
  <div class="tally"><div><span>Scrap</span><span>${o.haul}</span></div><div><span>Fuel cans${ok?' × '+T.canValue:''}</span><span class="${ok?'A':'V'}">${ok?o.cans+' = '+o.cans*T.canValue:o.cans?o.cans+', lost with the rig':'0'}</span></div>
  ${ok?`<div><span>Surge ${o.surge} bonus</span><span>×${o.mult.toFixed(1)}</span></div><div><span>Contract: ${esc(S.contract.s)}</span><span>${o.done?'+'+o.bonus:'missed'}</span></div>`:`<div><span>Scrap kept</span><span>${Math.round((T.deathKeep+.1*META.up.ins)*100)}%</span></div>`}
  <div><span>Reputation${o.burnt?' · '+o.burnt+' rival'+(o.burnt>1?'s':'')+' wrecked':''}</span><span class="${o.led<0?'V':'A'}">${o.led>0?'+':''}${o.led} · now ${o.ledger}</span></div>
  <div class="tot"><span>Banked${o.newBest?' · new best':''}</span><span id="bankn">0</span></div></div>
  ${un}${gk}
  <div class="grid"><div><b>${mm}:${ss}</b>Time</div><div><b>${S.kills}</b>Kills</div><div><b>×${S.bestCombo}</b>Best chain</div><div><b>${rc.det+rc.tar+rc.wire}</b>Reactions</div><div><b>${rc.full}</b>Mega Blasts</div><div><b>${o.heat}</b>Heat</div></div>
  <button class="btn go" data-a="again">Run again</button><div class="row"><button class="btn ghost" data-a="run">Change rig</button><button class="btn ghost" data-a="garage">Upgrades · <b>${META.bank}</b></button></div><button class="btn ghost" data-a="title">Title</button>`,'dim');
  const el=$('bankn'),t0=performance.now();(function tick(){const k=Math.min(1,(performance.now()-t0)/900);if(!el.isConnected)return;el.textContent=Math.round(o.bank*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(tick)})();
}
function startRun(o){auInit();newRun(o||{});resize();UI.last={};UI.tags={};UI.toastT=0;$('toast').classList.remove('on');$('build').innerHTML='';$('hold').textContent='';$('dump').hidden=true;show('');}
function startDemo(){newRun({demo:true});resize()}
function toMenu(){if(!S||S.mode!=='demo')startDemo()}
const ACT={
  run(){toMenu();UI.roll={c:rollContracts(),ci:0};vRoll()},
  go(){const o={rig:META.rig,contract:UI.roll?UI.roll.c[UI.roll.ci]:undefined};UI.roll=null;saveMeta();startRun(o)},
  again(){startRun({rig:META.rig})},
  rig(d){if((META.ledger|0)>=RIGS[d.k].need){META.rig=d.k;vRoll()}},
  ct(d){UI.roll.ci=+d.i;vRoll()},
  title(){toMenu();vTitle()},how(){vHow()},garage(){vGarage()},board(){vBoard()},guide(){toMenu();vGuide()},
  buy(d){const k=d.k,l=META.up[k]||0,cost=garageCost(k,l);if(l<GARAGE[k].max&&META.bank>=cost){META.bank-=cost;META.up[k]=l+1;saveMeta();vGarage()}},
  pick(d){if(S.state!=='levelup')return;sfx('pickc');choose(+d.i);if(S.state==='levelup')vLevel();else show('')},
  resume(){S.state='play';show('')},
  mute(){META.muted=!META.muted;if(AU.out)AU.out.gain.value=META.muted?0:.55;saveMeta();vPause()},
  shake(){META.shake=!META.shake;saveMeta();vPause()},
  abandon(){S.state='play';show('');S.rig.hull=0;endRun('dead')}
};
function pause(){if(S&&S.mode==='run'&&S.state==='play'){S.state='pause';UI.stick.id=null;S.input.mag=0;vPause()}}
$scr.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;auInit();const f=ACT[b.dataset.a];if(f)f(b.dataset)});
$('pause').addEventListener('click',pause);
$('red').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();redline()});
$('dump').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();dump()});
cv.addEventListener('pointerdown',e=>{
  auInit();if(!S||S.mode!=='run'||S.state!=='play')return;e.preventDefault();const j=UI.stick;
  if(j.id===null){j.id=e.pointerId;j.ox=j.x=e.clientX;j.oy=j.y=e.clientY;try{cv.setPointerCapture(e.pointerId)}catch(_){}}else redline();
});
cv.addEventListener('pointermove',e=>{const j=UI.stick;if(e.pointerId!==j.id||!S)return;e.preventDefault();j.x=e.clientX;j.y=e.clientY;const R0=46;let dx=j.x-j.ox,dy=j.y-j.oy,d=Math.hypot(dx,dy);
  if(d>R0){j.ox=j.x-dx/d*R0;j.oy=j.y-dy/d*R0;dx=j.x-j.ox;dy=j.y-j.oy;d=R0}
  if(d>2){S.input.x=dx/d;S.input.y=dy/d;S.input.mag=Math.min(1,d/R0)}else S.input.mag=0});
function stickUp(e){const j=UI.stick;if(e.pointerId!==j.id)return;j.id=null;if(S&&S.mode==='run')S.input.mag=0}
cv.addEventListener('pointerup',stickUp);cv.addEventListener('pointercancel',stickUp);
game.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('touchmove',e=>{if(!$scr.contains(e.target)&&!e.target.closest('.dbgsheet'))e.preventDefault()},{passive:false});
const KM={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};
document.addEventListener('keydown',e=>{if(KM[e.code]){UI.keys[e.code]=1;e.preventDefault()}
  if(e.code==='Space'){e.preventDefault();if(UI.shown==='title')ACT.run();else if(UI.shown==='roll')ACT.go();else redline()}
  if(e.code==='KeyQ')dump();
  if(e.code==='Escape'||e.code==='KeyP'){if(S&&S.state==='pause')ACT.resume();else pause()}
  if(S&&S.state==='levelup'&&/^Digit[123]$/.test(e.code))ACT.pick({i:+e.code.slice(5)-1})});
document.addEventListener('keyup',e=>{if(KM[e.code])UI.keys[e.code]=0});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
window.addEventListener('resize',resize);

