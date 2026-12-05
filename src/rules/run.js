function endRun(kind){
  if(S.over||S.mode!=='run')return;const r=S.rig,lv=Math.floor(S.surge),mult=1+T.surgeMult*lv,c=S.contract,done=contractProg()>=c.n,ok=kind==='extract';
  let bank,bonus=0,led=0;
  if(ok){bonus=done?c.pay:0;bank=Math.round((S.haul+S.cans*T.canValue)*mult)+bonus;led=1+(done?1:0)+(lv>=5?1:0)+(S.gunk?1:0)+(S.stackDone?1:0);r.inv=9;ring(r.x,r.y,20,260,.6,'Y',8);burst(r.x,r.y,'Y',40,420,14,.9);S.flash=.7;S.flashCol='Y';sfx('extract')}
  else{bank=Math.round(S.haul*(T.deathKeep+.1*META.up.ins));burst(r.x,r.y,'V',44,460,16,1);burst(r.x,r.y,'Y',26,380,12,.8);burst(r.x,r.y,'S',16,240,12,1.2,2);ring(r.x,r.y,10,240,.6,'V',9);S.shake+=1.6;S.flash=.8;S.flashCol='V';sfx('die');vib(120)}
  led-=2*S.burnt;
  const before=META.ledger|0,after=Math.max(0,before+led),unlock=[];for(const k in RIGS)if(RIGS[k].need>before&&RIGS[k].need<=after)unlock.push(k);
  let gunkLine=null;if(ok&&S.gunk&&META.gunk<GUNK.length){gunkLine=GUNK[META.gunk];META.gunk++}
  S.over={kind,haul:S.haul,cans:S.cans,mult,bonus,done,bank,time:S.t,surge:lv,heat:Math.floor(S.heat),newBest:false,led,ledger:after,unlock,gunkLine,lostGunk:!ok&&!!S.gunk,burnt:S.burnt};
  META.ledger=after;META.bank+=bank;META.runs++;if(ok&&bank>META.best.out){META.best.out=bank;S.over.newBest=true}if(lv>META.best.surge)META.best.surge=lv;
  S.state='ending';S.endT=1.5;S.input.mag=0;
}
function genChoices(){
  const out=[];
  if(S.slots===0){for(const s of['C','V','A']){const ks=Object.keys(W).filter(k=>W[k].s===s);out.push({k:ks[Math.floor(R()*ks.length)],kind:'w'})}return out}
  for(const k in EVO){if(S.w[k]===5&&!S.evo[k]&&Object.keys(S.w).some(x=>W[x].s===EVO[k].need)){out.push({k,kind:'e'});break}}
  const pool=[];
  for(const k in W){const l=S.w[k]||0;if(l>=5||(l===0&&S.slots>=4))continue;pool.push([{k,kind:'w'},l>0?3:2.2])}
  if(S.up.turret<6)pool.push([{k:'turret',kind:'u'},1.6]);
  if(S.up.plate<5)pool.push([{k:'plate',kind:'u'},S.rig.hull<S.rig.max*.6?2.6:1.1]);
  if(S.up.magnet<4)pool.push([{k:'magnet',kind:'u'},.9]);if(S.up.engine<4)pool.push([{k:'engine',kind:'u'},.9]);
  while(out.length<3&&pool.length){const c=wpick(pool);out.push(c);pool.splice(pool.findIndex(p=>p[0]===c),1)}
  for(const k of['patch','cache','juice'])if(out.length<3)out.push({k,kind:'u'});
  return out;
}
function choose(i){
  const c=S.choices&&S.choices[i];if(!c)return false;const r=S.rig;
  if(c.kind==='e'){S.evo[c.k]=1;S.wlv+=2;banner(EVO[c.k].name.toUpperCase(),W[c.k].s);S.flash=.5;S.flashCol=W[c.k].s}
  else if(c.kind==='w'){if(!S.w[c.k]){S.w[c.k]=0;S.slots++}S.w[c.k]++;S.wlv++}
  else switch(c.k){case'turret':S.up.turret++;break;case'plate':S.up.plate++;r.max+=20;r.hull=Math.min(r.max,r.hull+20);break;case'magnet':S.up.magnet++;break;case'engine':S.up.engine++;break;
    case'patch':r.hull=Math.min(r.max,r.hull+35);break;case'cache':S.haul+=25;break;case'juice':S.charge=1;break}
  S.buildV++;S.pendingLv--;
  if(S.pendingLv>0)S.choices=genChoices();else{S.choices=null;S.state='play';r.inv=Math.max(r.inv,.8);ring(r.x,r.y,16,130,.4,c.kind==='u'?'Y':W[c.k].s,6);aoe(r.x,r.y,110,e=>{e.stun=Math.max(e.stun,.5);const dx=e.x-r.x,dy=e.y-r.y,d=Math.hypot(dx,dy)||1;if(!E[e.type].boss){e.vx+=dx/d*220;e.vy+=dy/d*220}})}
  return true;
}
function botInput(){
  const r=S.rig,q=S.ramp;let ax=0,ay=0,near=0;
  for(const e of S.en){if(e.dead)continue;const dx=e.x-r.x,dy=e.y-r.y,d=Math.hypot(dx,dy)||1,rad=140+e.r*2;if(d<rad){const small=e.r<12,w=(rad-d)/rad*(small?(r.sp>170?.25:1.1):2.4);ax-=dx/d*w;ay-=dy/d*w;near++}
    if(e.type==='sentinel'&&e.ph===1){const ca=Math.cos(e.aim),sa=Math.sin(e.aim),pr=(r.x-e.x)*ca+(r.y-e.y)*sa;if(pr>0&&pr<480){const ox=r.x-(e.x+ca*pr),oy=r.y-(e.y+sa*pr),od=Math.hypot(ox,oy)||1;if(od<70){ax+=ox/od*3;ay+=oy/od*3}}}}
  for(const b of S.ebul){const dx=b.x-r.x,dy=b.y-r.y,d=Math.hypot(dx,dy)||1;if(d<110){ax-=dx/d*1.6*(110-d)/110;ay-=dy/d*1.6*(110-d)/110}}
  for(const v of S.rivals){const dx=v.x-r.x,dy=v.y-r.y,d=Math.hypot(dx,dy)||1;if(d<120){ax-=dx/d*2.5;ay-=dy/d*2.5}}
  let gx=0,gy=0,g=null,gw=1.1;
  if(S.mode==='run'&&(r.hull<r.max*.32||S.botLeave||q.hot)){g=q;if(q.hot){g={x:q.x+Math.cos(S.t*1.5)*85,y:q.y+Math.sin(S.t*1.5)*85};gw=2.8}}
  if(!g&&S.botStack&&!S.stack.dr)g=S.stack;
  if(!g){let bd=900;for(const p of nearPumps()){if(p.dr||(p.type==='tank'&&!S.w.spill&&!S.w.orbit))continue;const d=Math.hypot(p.x-r.x,p.y-r.y);if(d<bd){bd=d;g=p}}}
  if(!g||(near>3&&g!==q&&gw<2)){let bd=g?200:340,bp=null;for(const p of S.picks){if(p.t<0)continue;const d=Math.hypot(p.x-r.x,p.y-r.y);if(d<bd){bd=d;bp=p}}if(bp)g=bp}
  if(g){const dx=g.x-r.x,dy=g.y-r.y,d=Math.hypot(dx,dy)||1;if(d>20){gx=dx/d;gy=dy/d}}else{gx=Math.cos(S.t*.4);gy=Math.sin(S.t*.4)}
  const x=ax+gx*gw,y=ay+gy*gw,m=Math.hypot(x,y);
  if(m>.05){S.input.x=x/m;S.input.y=y/m;S.input.mag=1}else S.input.mag=0;
  if(S.charge>=1&&near>=5)redline();
  if(S.wt>.85&&near>=4)dump();
}
function update(dt){
  if(!S||S.state==='over'||S.state==='levelup'||S.state==='pause')return;
  if(S.state==='ending'){S.endT-=dt;dt*=.3;if(S.endT<=0){S.state='over';return}}
  if(S.hitstop>0){S.hitstop-=dt;dt*=.1}
  S.t+=dt;
  if((S.mode==='demo'||S.bot)&&!S.over)botInput();
  stepRig(dt);if(!S.over)addSurge(dt/T.surgeSecs);
  if(!S.over&&S.mode==='run'&&S.surge>=T.corrodeAt){const r=S.rig;if(!S.corr){S.corr=1;toast('The Surge is eating the rig now. Bad for metal. Get to the Ramp.','warn',5)}
    r.hull-=T.corrode*(1+S.surge-T.corrodeAt)*dt;if(Math.random()<dt*14)part(r.x+(Math.random()-.5)*30,r.y+(Math.random()-.5)*30,0,-60,.5,8,'A');if(r.hull<=0){r.hull=0;endRun('dead')}}
  S.fullCd-=dt;stepSpawner(dt);stepWard(dt);stepEnemies(dt);stepRivals(dt);stepWeapons(dt);stepBullets(dt);stepZones(dt);stepPools(dt);stepPicks(dt);stepSites(dt);processReacts();stepFx(dt);
  let j=0;const en=S.en;for(let i=0;i<en.length;i++)if(!en[i].dead)en[j++]=en[i];en.length=j;
  if(S.mode==='demo'){while(S.pendingLv>0){S.choices=genChoices();S.state='levelup';choose(Math.floor(R()*3))}if(S.surge>3.8)S.surge=2.2}
  else if(S.pendingLv>0&&S.state==='play'&&!S.over){S.state='levelup';S.choices=genChoices()}
}

const API={T,E,W,UP,GARAGE,GUIDE,INTRO,RIGS,sitesNear,poolAt,EVO,GUNK,CONTRACTS,dump,rollContracts,get S(){return S},get META(){return META},newRun,update,choose,redline,genChoices,contractProg,garageCost};
globalThis.__SUMP=API;
