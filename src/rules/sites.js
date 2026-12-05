function siteReward(x,y,xp,scrap,kit,cans){for(let i=0;i<xp;i++)drop(x,y,'x',2,240);if(scrap>0){const n=Math.max(1,Math.ceil(scrap/6));for(let i=0;i<n;i++)drop(x,y,'s',Math.ceil(scrap/n),240)}for(let i=0;i<(cans||0);i++)drop(x,y,'c',1,200);if(kit)drop(x,y,'k',25,120)}
function dropGunk(x,y,ch){if(S.mode!=='run'||S.gunkDropped||META.gunk>=GUNK.length||R()>ch)return;S.gunkDropped=1;S.picks.push({x,y:y-10,vx:0,vy:-50,k:'g',v:1,t:0})}
function swarm(n,type){const r=S.rig;for(let i=0;i<n;i++){const a=R()*TAU;if(S.en.length<T.maxEn)spawn(type,r.x+Math.cos(a)*(S.viewR+40+R()*80),r.y+Math.sin(a)*(S.viewR+40+R()*80))}}
function stepSites(dt){
  const r=S.rig;if(S.over)return;
  for(const p of nearPumps()){if(p.dr)continue;const d=Math.hypot(p.x-r.x,p.y-r.y),tank=p.type==='tank';
    if(tank&&d<T.tankR){S.charge=Math.min(1,S.charge+.12*dt);
      if(!S.w.spill&&!S.w.orbit&&r.red<=0&&S.mode==='run'){r.hull-=6*dt;r.hurtT=Math.max(r.hurtT,.12);tip('tank','Deep Slick eats the rig unless you carry an Amorphous strain. Get in, siphon, get out.','warn',4.5);if(r.hull<=0){r.hull=0;endRun('dead');return}}}
    if(d<(tank?44:T.pumpR)){p.prog+=dt/(tank?T.tankSecs:T.pumpSecs);if(Math.random()<dt*30){const a=Math.random()*TAU;part(p.x+Math.cos(a)*14,p.y+Math.sin(a)*14,(r.x-p.x)*2.2,(r.y-p.y)*2.2,.4,8,'A')}
      if(p.prog>=1){p.dr=true;ring(p.x,p.y,20,170,.45,'A',7);burst(p.x,p.y,'A',26,360,13,.7);S.shake+=.6;S.flash=.3;S.flashCol='A';sfx('surge');
        if(tank){S.tanks++;siteReward(p.x,p.y,10,0,R()<.5,4);if(S.mode==='run')S.pendingLv++;dropGunk(p.x,p.y,.6);if(S.mode!=='demo')toast('Tank farm drained. That compound does not come out of a pump. Free mutation.','warn',3.2);addSurge(.25);addHeat(T.heatPump)}
        else{S.drained++;siteReward(p.x,p.y,8,0,R()<.35,2);if(S.drained>=3)dropGunk(p.x,p.y,.2);if(S.mode!=='demo')toast('Pump drained. The Surge noticed. So did the Consortium.','warn',2.6);addSurge(T.pumpSurge);addHeat(T.heatPump)}
        swarm(4+Math.floor(S.surge*1.5),'hound')}}
    else p.prog=Math.max(0,p.prog-dt*.4)}
  if(S.mode!=='run')return;
  const k=S.stack,ds=Math.hypot(k.x-r.x,k.y-r.y);
  if(!k.woke&&ds<640){k.woke=true;toast('The Superstructure. Highest yield in the zone, and they guard it like they know.','',4.5,'THE FREQUENCY');
    k.guards=[];for(let i=0;i<4;i++){const a=k.a+i/4*TAU,e=spawn('sentinel',k.x+Math.cos(a)*175,k.y+Math.sin(a)*175);e.guard=1;e.hp=e.max=Math.round(e.max*1.8);k.guards.push(e)}
    for(let i=0;i<3;i++){const a=R()*TAU;spawn('hauler',k.x+Math.cos(a)*110,k.y+Math.sin(a)*110)}
    for(let i=0;i<4;i++){const a=R()*TAU;spawn('sweeper',k.x+Math.cos(a)*220,k.y+Math.sin(a)*220)}}
  k.left=k.woke?k.guards.filter(e=>!e.dead).length:4;
  if(!k.dr){if(ds<T.stackR&&k.left===0){k.prog+=dt/T.stackSecs;if(Math.random()<dt*40){const a=Math.random()*TAU;part(k.x+Math.cos(a)*20,k.y+Math.sin(a)*20,(r.x-k.x)*2,(r.y-k.y)*2,.45,9,'Y')}
      if(k.prog>=1){k.dr=true;S.stackDone=1;siteReward(k.x,k.y,18,30,true,10);for(let i=0;i<3;i++){const a=R()*TAU;spawn('contractor',r.x+Math.cos(a)*(S.viewR+60),r.y+Math.sin(a)*(S.viewR+60))}S.pendingLv++;dropGunk(k.x,k.y,1);
        banner('STACK CRACKED','Y');ring(k.x,k.y,30,320,.6,'Y',9);burst(k.x,k.y,'Y',44,460,15,.9);S.shake+=1.2;S.flash=.7;S.flashCol='Y';S.hitstop=.15;sfx('full');toast('Now get it home. All of it weighs something.','warn',4);addSurge(.6);addHeat(1.5)}}
    else k.prog=Math.max(0,k.prog-dt*.3)}
  const q=S.ramp,d=Math.hypot(q.x-r.x,q.y-r.y);
  if(!q.hot){if(d<T.rampR){q.prog+=dt/T.callSecs;if(q.prog>=1){q.hot=1;q.left=T.holdSecs;banner('LIFT CALLED','Y');toast('Hold the Ramp. Everything in the zone heard that.','warn',3.5);sfx('surge');S.flash=.4;S.flashCol='Y';S.shake+=.5;ring(q.x,q.y,30,T.holdR,.5,'Y',7);S.spawnT=0;S.wardT=Math.min(S.wardT,1);swarm(4+Math.floor(S.surge*1.5),'hound')}}else q.prog=Math.max(0,q.prog-dt*.6)}
  else{if(d<T.holdR){q.left-=dt;if(q.left<=0)endRun('extract')}else q.left=Math.min(T.holdSecs,q.left+dt*.6)}
}
function stepRivals(dt){
  if(S.mode!=='run')return;const r=S.rig;
  S.rivalT-=dt;if(S.rivalT<=0&&S.rivals.length<2&&!S.over&&!S.ramp.hot){S.rivalT=40+R()*25;const a=R()*TAU;
    S.rivals.push({x:r.x+Math.cos(a)*(S.viewR+160),y:r.y+Math.sin(a)*(S.viewR+160),vx:0,vy:0,a:a+Math.PI,hp:80,haul:8+Math.floor(R()*10),cans:1+Math.floor(R()*2),tg:null,prog:0,n:0,leave:0,hitCd:0,flash:0,warned:0,la:R()*TAU,name:RNAMES[Math.floor(R()*RNAMES.length)]})}
  for(let i=S.rivals.length-1;i>=0;i--){const v=S.rivals[i];v.hitCd-=dt;if(v.flash>0)v.flash-=dt;
    if(!v.leave&&(!v.tg||v.tg.dr)){v.tg=null;v.prog=0;let bd=1500;if(v.n<3)for(const p of sitesNear(v.x,v.y)){if(p.dr||p.type!=='pump')continue;const d=Math.hypot(p.x-v.x,p.y-v.y);if(d<bd){bd=d;v.tg=p}}if(!v.tg)v.leave=1}
    let tx,ty,slow=false;
    if(v.leave){tx=v.x+Math.cos(v.la)*500;ty=v.y+Math.sin(v.la)*500}
    else{tx=v.tg.x;ty=v.tg.y;const d=Math.hypot(tx-v.x,ty-v.y);
      if(d<56){slow=true;v.prog+=dt/3.6;if(Math.random()<dt*20){const a=Math.random()*TAU;part(tx+Math.cos(a)*14,ty+Math.sin(a)*14,(v.x-tx)*2,(v.y-ty)*2,.4,7,'A')}
        if(v.prog>=1){v.tg.dr=true;v.cans+=2;v.n++;ring(tx,ty,20,140,.4,'A',5);burst(tx,ty,'A',14,280,11,.6);tip('rival','A Collective rig just drained that pump. Fair game for them. Wreck one and the Ledger hears about it.','',5.5,'THE FREQUENCY')}}}
    const da=angd(Math.atan2(ty-v.y,tx-v.x),v.a);v.a+=clamp(da,-3.2*dt,3.2*dt);const sp=slow?18:(Math.abs(da)>1.2?120:225),k=Math.min(1,3*dt);
    v.vx+=(Math.cos(v.a)*sp-v.vx)*k;v.vy+=(Math.sin(v.a)*sp-v.vy)*k;v.x+=v.vx*dt;v.y+=v.vy*dt;
    const dx=r.x-v.x,dy=r.y-v.y,d=Math.hypot(dx,dy)||1;
    if(d<36&&!S.over){const nx=dx/d,ny=dy/d;r.x+=nx*(36-d)*.5;r.y+=ny*(36-d)*.5;v.x-=nx*(36-d)*.5;v.y-=ny*(36-d)*.5;
      if(v.hitCd<=0&&(r.sp>T.ramMin||r.red>0)){v.hitCd=.5;v.hp-=r.sp*T.ramK*(r.red>0?T.redRam:1)*RIGS[S.rk].ram;v.flash=.12;v.vx+=r.vx*.5;v.vy+=r.vy*.5;if(r.red<=0){r.vx*=.5;r.vy*=.5}
        burst(v.x+nx*18,v.y+ny*18,'Y',8,240,7,.35);S.shake+=.3;sfx('ram');
        if(v.hp<=0){S.burnt++;S.rivals.splice(i,1);siteReward(v.x,v.y,0,v.haul,false,v.cans);burst(v.x,v.y,'V',30,380,14,.8);burst(v.x,v.y,'S',10,200,11,1,2);ring(v.x,v.y,10,160,.45,'V',7);S.shake+=.8;sfx('boom');
          toast('Rig wrecked. Their haul is on the ground. That is a burnt Ledger: −2.','warn',4.5);continue}
        if(!v.warned){v.warned=1;toast(v.name+' is a Collective rig. Keep hitting it and the Ledger hears about it.','warn',3.8)}}}
    if(d>1500)S.rivals.splice(i,1);
  }
}
function stepFx(dt){
  const P=S.parts;for(let i=P.length-1;i>=0;i--){const p=P[i];p.life-=dt;if(p.life<=0){P[i]=P[P.length-1];P.pop();continue}p.x+=p.vx*dt;p.y+=p.vy*dt;const f=1-Math.min(1,(p.k===1?2.4:3.5)*dt);p.vx*=f;p.vy*=f}
  for(const k of['texts','bolts','rings','skids','splats']){const A=S[k];for(let i=A.length-1;i>=0;i--){A[i].life-=dt;if(A[i].life<=0)A.splice(i,1)}}
  for(const t of S.texts)t.y-=dt*(t.big?26:44);
  S.shake=Math.max(0,S.shake-dt*3.2*Math.max(1,S.shake));S.flash=Math.max(0,S.flash-dt*2.2);
  const r=S.rig,tx=r.x+r.vx*.22,ty=r.y+r.vy*.22,k=Math.min(1,6*dt);S.cam.x+=(tx-S.cam.x)*k;S.cam.y+=(ty-S.cam.y)*k;
  if(S.comboT>0){S.comboT-=dt;if(S.comboT<=0)S.combo=0}
}
