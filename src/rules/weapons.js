function nearest(x,y,maxd,skip){let best=null,bd=maxd*maxd;for(const e of S.en){if(e.dead||e.passive||(skip&&skip.indexOf(e)>=0))continue;const dx=e.x-x,dy=e.y-y,d=dx*dx+dy*dy;if(d<bd){bd=d;best=e}}return best}
function stepWeapons(dt){
  if(S.over)return;const r=S.rig,cd=S.cd,w=S.w,ev=S.evo;
  // roof gun
  const tl=S.up.turret,tg=nearest(r.x,r.y,340);
  if(tg){const ta=Math.atan2(tg.y-r.y,tg.x-r.x);r.ta+=clamp(angd(ta,r.ta),-14*dt,14*dt)}else r.ta+=clamp(angd(r.a,r.ta),-6*dt,6*dt);
  cd.turret-=dt;
  if(cd.turret<=0&&tg){cd.turret=Math.max(.16,.46-.045*tl);const n=tl>=5?3:tl>=3?2:1,dmg=(8+2.2*tl)*(1+.12*META.up.turret);
    for(let i=0;i<n;i++){const a=r.ta+(i-(n-1)/2)*.11;if(S.bul.length<90)S.bul.push({x:r.x+Math.cos(a)*18,y:r.y+Math.sin(a)*18,vx:Math.cos(a)*640,vy:Math.sin(a)*640,dmg,life:.6})}
    r.mf=.06;sfx('shot')}
  if(w.arc){cd.arc-=dt;if(cd.arc<=0){const l=w.arc;let cur=nearest(r.x,r.y,270);
    if(cur){cd.arc=1.75-.13*l;const seen=[];let px=r.x,py=r.y;for(let i=0;i<2+l+(ev.arc?2:0)&&cur;i++){seen.push(cur);bolt(px,py,cur.x,cur.y,ev.arc?'V':'C');px=cur.x;py=cur.y;hurt(cur,9+4*l,'arc');mark(cur,'charge');if(ev.arc)mark(cur,'hot');burst(px,py,'C',3,160,6,.25);cur=nearest(px,py,160,seen)}sfx('zap')}else cd.arc=.2}}
  if(w.pulse){cd.pulse-=dt;if(cd.pulse<=0){const l=w.pulse,rad=(88+13*l)*(ev.pulse?1.5:1);cd.pulse=2.7-.2*l;ring(r.x,r.y,18,rad,.3,'C',5);if(ev.pulse)ring(r.x,r.y,14,rad,.42,'A',4);
    const pp=poolAt(r.x,r.y);if(pp)poolSet(pp,'charge');
    aoe(r.x,r.y,rad,e=>{hurt(e,7+4*l,'arc');if(ev.pulse)mark(e,'coat');mark(e,'charge');if(!E[e.type].boss){const dx=e.x-r.x,dy=e.y-r.y,d=Math.hypot(dx,dy)||1;e.vx+=dx/d*160;e.vy+=dy/d*160;e.stun=Math.max(e.stun,.2)}});sfx('pulse')}}
  if(w.burner&&r.sp>70){r.trail+=r.sp*dt;if(r.trail>24){r.trail=0;const l=w.burner,ex=ev.burner?1:0;if(S.zones.length<90)S.zones.push({k:'fire',x:r.x-Math.cos(r.a)*22,y:r.y-Math.sin(r.a)*22,r:17+l*1.5+ex*7,life:1.4+.35*l+ex*1.2,max:1.4+.35*l+ex*1.2,dps:12+6*l,tk:Math.random()*.2,ch:ex})}}
  if(w.mortar){cd.mortar-=dt;if(cd.mortar<=0){const l=w.mortar;let any=false;
    for(let s=0;s<(l>=3?2:1);s++){let best=null,bn=-1;for(let i=0;i<5;i++){const e=S.en[Math.floor(R()*S.en.length)];if(!e||e.dead||e.passive)continue;const dx=e.x-r.x,dy=e.y-r.y;if(dx*dx+dy*dy>350*350)continue;let c=0;aoe(e.x,e.y,60,()=>c++);if(c>bn){bn=c;best=e}}
      if(best){any=true;S.mort.push({x0:r.x,y0:r.y,x1:best.x+best.vx*.5,y1:best.y+best.vy*.5,t:0,dur:.55,l})}}
    cd.mortar=any?2.3-.2*l:.25;if(any)sfx('thump')}}
  if(w.spill){cd.spill-=dt;if(cd.spill<=0){const l=w.spill,ex=ev.spill?1:0;cd.spill=3.2-.25*l;if(S.zones.length<90)S.zones.push({k:'puddle',x:r.x-Math.cos(r.a)*10,y:r.y-Math.sin(r.a)*10,r:50+8*l+ex*16,life:5+.5*l,max:5+.5*l,dps:(4+2*l)*(ex?2:1),tk:0,hotp:ex});burst(r.x,r.y,'A',8,180,9,.4);sfx('glop')}}
  if(w.orbit){const l=w.orbit,n=ev.orbit?6:1+Math.ceil(l/2),rad=62+4*l+(ev.orbit?18:0);S.orbA+=3.2*dt;
    for(let i=0;i<n;i++){const a=S.orbA+i/n*TAU,ox=r.x+Math.cos(a)*rad,oy=r.y+Math.sin(a)*rad;
      for(const e of S.en){if(e.dead||e.passive||e.orbCd>0)continue;const dx=e.x-ox,dy=e.y-oy,rr=e.r+11;if(dx*dx+dy*dy<rr*rr){e.orbCd=.45;hurt(e,7+3*l,'orb');mark(e,'coat');burst(ox,oy,'A',4,150,7,.3);
        if(ev.orbit){mark(e,'charge');const o=nearest(e.x,e.y,150,[e]);if(o){bolt(e.x,e.y,o.x,o.y,'C');hurt(o,6+2*l,'arc');mark(o,'charge')}}}}}}
  for(let i=S.mort.length-1;i>=0;i--){const m=S.mort[i];m.t+=dt;if(m.t>=m.dur){S.mort.splice(i,1);const rad=58+7*m.l;aoe(m.x1,m.y1,rad,e=>{hurt(e,16+7*m.l,'mortar');mark(e,'hot')});
    const mp=poolAt(m.x1,m.y1);if(mp)poolSet(mp,'hot');
    if(ev.mortar&&S.zones.length<90)S.zones.push({k:'tar',x:m.x1,y:m.y1,r:54,life:4,max:4,dps:(16+7*m.l)*.8,tk:0});
    ring(m.x1,m.y1,10,rad,.28,'V',5);burst(m.x1,m.y1,'V',16,300,12,.5);burst(m.x1,m.y1,'S',6,160,10,.7,2);S.shake+=.3;sfx('boom')}}
}
function stepBullets(dt){
  const r=S.rig;
  for(let i=S.bul.length-1;i>=0;i--){const b=S.bul[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;let hit=false;
    for(const e of S.en){if(e.dead||e.passive)continue;const dx=e.x-b.x,dy=e.y-b.y,rr=e.r+5;if(dx*dx+dy*dy<rr*rr){hurt(e,b.dmg,'gun');part(b.x,b.y,(Math.random()-.5)*120,(Math.random()-.5)*120,.2,5,'Y');hit=true;break}}
    if(hit||b.life<=0)S.bul.splice(i,1)}
  for(let i=S.ebul.length-1;i>=0;i--){const b=S.ebul[i];
    if(b.h){const dx=r.x-b.x,dy=r.y-b.y,d=Math.hypot(dx,dy)||1;b.vx+=(dx/d*150-b.vx)*Math.min(1,1.6*dt);b.vy+=(dy/d*150-b.vy)*Math.min(1,1.6*dt)}
    b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;const dx=r.x-b.x,dy=r.y-b.y,rr=b.r+T.rigR-3;
    if(dx*dx+dy*dy<rr*rr&&!S.over){if(r.inv<=0)damageRig(b.dmg);if(r.inv>0||r.red>0){burst(b.x,b.y,E.sweeper.col,4,140,5,.25)}S.ebul.splice(i,1);continue}
    if(b.life<=0)S.ebul.splice(i,1)}
}
function stepZones(dt){
  for(let i=S.zones.length-1;i>=0;i--){const z=S.zones[i];z.life-=dt;if(z.life<=0){S.zones.splice(i,1);continue}
    z.tk-=dt;if(z.tk>0)continue;z.tk=.2;
    aoe(z.x,z.y,z.r,e=>{hurt(e,z.dps*.2,'dot');if(e.dead)return;if(z.k==='puddle'){e.slowT=.35;mark(e,'coat');if(z.hotp)mark(e,'hot')}else{mark(e,'hot');if(z.ch)mark(e,'charge')}})}
}
function stepPicks(dt){
  const r=S.rig,mr=T.magnet*(1+.45*S.up.magnet+.15*META.up.magnet),f=Math.exp(-3*dt);S.pickN=Math.max(0,S.pickN-dt*3);
  for(let i=S.picks.length-1;i>=0;i--){const p=S.picks[i];p.t+=dt;const dx=r.x-p.x,dy=r.y-p.y,d=Math.hypot(dx,dy)||1;
    if(d<mr&&p.t>.18&&!S.over){const a=900*dt;p.vx+=dx/d*a;p.vy+=dy/d*a;p.vx*=.94;p.vy*=.94}else{p.vx*=f;p.vy*=f}
    p.x+=p.vx*dt;p.y+=p.vy*dt;
    if(d<T.rigR+8&&p.t>0&&!S.over){S.picks.splice(i,1);S.pickN=Math.min(14,S.pickN+1);
      if(p.k==='x'){addXp(p.v);sfx('pick',S.pickN)}
      else if(p.k==='s'){S.haul+=p.v;S.texts.push({x:r.x+(Math.random()-.5)*20,y:r.y-20,s:'+'+p.v,life:.6,max:.6,col:'Y',size:14,big:0});sfx('coin')}
      else if(p.k==='c'){S.cans+=p.v;S.texts.push({x:r.x+(Math.random()-.5)*20,y:r.y-24,s:'+'+p.v+(p.v>1?' CANS':' CAN'),life:.8,max:.8,col:'A',size:16,big:0});sfx('coin');tip('can','Slick canisters. This is what sells. They are heavy, and they go down with the rig.','',4.5,'THE FREQUENCY · 88.8')}
      else if(p.k==='g'){S.gunk=1;label(r.x,r.y-30,'STAMPED PART','Y',22);ring(r.x,r.y,10,120,.5,'Y',6);S.flash=.3;S.flashCol='Y';sfx('extract');toast("A part stamped with Gunk's mark. It only counts if you get it home.",'warn',4.5)}
      else{const h=Math.min(p.v*(S.rk==='garage'?1.6:1),r.max-r.hull);r.hull+=h;if(h>=1)label(r.x,r.y-26,'+'+Math.round(h)+' HULL','A',18);ring(r.x,r.y,10,60,.3,'A',4);sfx('heal')}
      continue}
    if(d>1300)S.picks.splice(i,1)}
}
