/* ---------- the rig ---------- */
function damageRig(d){
  const r=S.rig;if(S.mode==='demo'||S.over)return;d=Math.max(1,Math.round(d));
  r.hull-=d;r.hurtT=.35;r.inv=.35;S.shake+=.55;S.flash=Math.max(S.flash,.22);S.flashCol='R';
  S.texts.push({x:r.x,y:r.y-22,s:'-'+d,life:.7,max:.7,col:'R',size:17,big:0});burst(r.x,r.y,'Y',8,240,7,.4);sfx('hurt');vib(35);
  if(r.hull<=0){r.hull=0;endRun('dead')}
}
function redline(){
  if(!S||S.state!=='play'||S.over||S.charge<1||S.rig.red>0)return false;
  const r=S.rig;S.charge=0;r.red=T.redTime;r.inv=Math.max(r.inv,T.redTime+.2);S.shake+=.6;S.flash=.3;S.flashCol='Y';
  ring(r.x,r.y,20,150,.35,'Y',7);aoe(r.x,r.y,120,o=>{hurt(o,18,'ram');o.stun=Math.max(o.stun,.4)});burst(r.x,r.y,'Y',20,360,11,.5);sfx('red');vib(25);return true;
}
function addXp(v){S.xp+=v;S.charge=Math.min(1,S.charge+T.chargeXp*v);while(S.xp>=S.need){S.xp-=S.need;S.level++;S.need=need(S.level);S.pendingLv++}}
function addSurge(v){const b=Math.floor(S.surge);S.surge+=v;const a=Math.floor(S.surge);if(a>b)onSurge(a)}
function onSurge(n){
  S.flash=Math.max(S.flash,.4);S.flashCol='A';S.shake+=.4;sfx('surge');
  if(S.mode==='demo')return;
  banner('SURGE '+n,'A');
  if(n>=6&&!S.bossDone.aggregate){S.bossDone.aggregate=1;const a=R()*TAU;spawn('aggregate',S.rig.x+Math.cos(a)*(S.viewR+120),S.rig.y+Math.sin(a)*(S.viewR+120));toast('The Frequency has gone quiet. Something very large is glowing.','',4,'THE AGGREGATE')}
  else if(!META.tips.surge1){META.tips.surge1=1;toast('That is the Surge. A Slick storm, and your pumping feeds it. More wildlife now, and your haul is worth more.','',5,'THE FREQUENCY · 88.8')}
  else toast(FREQ[(n+S.seed)%FREQ.length],'',3.2,'THE FREQUENCY · HAUL ×'+(1+T.surgeMult*n).toFixed(1));
}
function addHeat(v){if(S.mode!=='run'||S.over)return;const b=Math.floor(S.heat);S.heat=Math.min(5.95,S.heat+v*RIGS[S.rk].heat);const a=Math.floor(S.heat);if(a>b)onHeat(a)}
function onHeat(n){
  for(const e of S.en)if(e.passive){e.passive=0;e.st=1}
  S.flash=Math.max(S.flash,.3);S.flashCol='T';sfx('charge');banner('HEAT '+n,'T');S.wardT=Math.min(S.wardT,1.5);
  if(n>=4&&!S.bossDone.super){S.bossDone.super=1;const a=R()*TAU;spawn('super',S.rig.x+Math.cos(a)*(S.viewR+60),S.rig.y+Math.sin(a)*(S.viewR+60));toast('"'+BARKS[0]+'"','corp',3.5,'THE SUPERINTENDENT')}
  else{toast(HEATMSG[Math.min(3,n)],'corp',3.2,'CONSORTIUM NOTICE · HEAT '+n);toast(HEATSAY[Math.min(3,n)],'',3.6,'THE FREQUENCY · 88.8')}
}
function dump(){
  if(!S||S.state!=='play'||S.over||(S.haul<10&&S.cans<1)||S.dumpCd>0)return false;
  const r=S.rig,n=Math.floor(S.haul/2),m=Math.ceil(S.cans/2),fx=Math.cos(r.a),fy=Math.sin(r.a);S.haul-=n;S.cans-=m;S.dumpCd=1;let left=n;
  const toss=(k,v)=>{const a=r.a+Math.PI+(Math.random()-.5)*1.2,sp=60+Math.random()*110;S.picks.push({x:r.x-fx*22,y:r.y-fy*22,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,k,v,t:-6,crate:1})};
  while(left>0){const v=Math.min(12,left);left-=v;toss('s',v)}
  for(let i=0;i<m;i++)toss('c',1);
  r.vx+=fx*140;r.vy+=fy*140;label(r.x,r.y-28,m?'DUMPED '+m+(m>1?' CANS':' CAN'):'DUMPED '+n,'Y',20);ring(r.x,r.y,10,70,.3,'Y',4);sfx('thump');return true;
}
function stepRig(dt){
  const r=S.rig,i=S.input,dead=!!S.over,rg=RIGS[S.rk];
  r.inv=Math.max(0,r.inv-dt);r.hurtT=Math.max(0,r.hurtT-dt);r.mf=Math.max(0,r.mf-dt);if(r.red>0)r.red-=dt;S.dumpCd=Math.max(0,S.dumpCd-dt);
  const wt=S.wt=Math.min(1,(S.haul*T.scrapWeight+S.cans*T.canWeight)*rg.cargo/T.cargoFull);if(wt>.5)tip('heavy','The cargo is slowing the rig down. DUMP drops half of it and gives you a kick.','warn',4.5);
  const eng=(1+.07*S.up.engine+.05*META.up.engine)*rg.spd,acc=T.accel*eng*(r.red>0?T.redAccel:1)*(1-.3*wt);
  let th=0;
  if(!dead){
    if(r.red>0)th=1;
    if(i.mag>.12){const ta=Math.atan2(i.y,i.x),d=angd(ta,r.a),tr=T.turn*(.5+.5*Math.min(1,r.sp/110))*(1-.2*wt);r.a+=clamp(d,-tr*dt,tr*dt);th=Math.max(th,Math.min(1,i.mag)*(Math.abs(d)>2?.45:1))}
    if(S.rk==='garage'&&r.hull<r.max*.5)r.hull=Math.min(r.max*.5,r.hull+1.1*dt);
  }
  r.th=th;
  const fx=Math.cos(r.a),fy=Math.sin(r.a);
  r.vx+=fx*acc*th*dt;r.vy+=fy*acc*th*dt;
  let f=r.vx*fx+r.vy*fy,l=-r.vx*fy+r.vy*fx;f*=Math.exp(-T.drag*dt);l*=Math.exp(-T.grip*rg.grip*(1-.42*wt)*dt);r.lat=l;
  r.vx=fx*f-fy*l;r.vy=fy*f+fx*l;r.x+=r.vx*dt;r.y+=r.vy*dt;r.sp=Math.hypot(r.vx,r.vy);
  const pool=poolAt(r.x,r.y);r.pool=pool?1:0;if(pool&&!dead){S.charge=Math.min(1,S.charge+.09*rg.charge*dt);if(S.w.burner&&r.sp>70)poolSet(pool,'hot')}
  // tyre marks and exhaust
  const wx0=r.x-fx*15-fy*9,wy0=r.y-fy*15+fx*9,wx1=r.x-fx*15+fy*9,wy1=r.y-fy*15-fx*9;
  if(r.w&&(Math.abs(l)>50||r.red>0||pool)&&r.sp>40){const col=r.red>0?'Y':pool?'A':'K';S.skids.push({a:r.w[0],b:r.w[1],c:wx0,d:wy0,life:pool||r.red>0?2.2:5,max:pool||r.red>0?2.2:5,col},{a:r.w[2],b:r.w[3],c:wx1,d:wy1,life:pool||r.red>0?2.2:5,max:pool||r.red>0?2.2:5,col});if(S.skids.length>300)S.skids.splice(0,S.skids.length-300)}
  r.w=[wx0,wy0,wx1,wy1];
  if(th>0&&Math.random()<dt*(r.red>0?120:34)){const bx=r.x-fx*24,by=r.y-fy*24,sp=r.red>0?260:110;part(bx,by,-fx*sp+(Math.random()-.5)*60,-fy*sp+(Math.random()-.5)*60,r.red>0?.5:.32,r.red>0?16:8,r.red>0?'Y':S.w.burner?'V':'S')}
  if(pool&&r.sp>80&&Math.random()<dt*40)part(r.x+(Math.random()-.5)*20,r.y+(Math.random()-.5)*20,(Math.random()-.5)*160,(Math.random()-.5)*160,.4,6,'A');
}
