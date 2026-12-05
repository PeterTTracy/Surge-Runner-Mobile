function stepSpawner(dt){
  S.spawnT-=dt;if(S.spawnT>0||S.over)return;
  const sl=S.surge,r=S.rig;S.spawnT=Math.max(T.spawnMin,T.spawnBase-T.spawnStep*sl)*(.7+R()*.6)*(S.ramp.hot?.5:1);
  if(S.en.length>=T.maxEn)return;
  const lv=Math.floor(sl),tbl=[['tick',5],['hound',3+lv*.5]];
  if(lv>=1)tbl.push(['bloat',1.1]);if(lv>=2)tbl.push(['spitter',1.5+lv*.2]);if(lv>=3)tbl.push(['brute',1+lv*.15]);
  const type=wpick(tbl);
  const n=type==='tick'?2+Math.floor(R()*(2.2+sl*.7)):type==='hound'?1+Math.floor(R()*(1.8+sl*.6)):1+(R()<sl*.07?1:0);
  let a=R()*TAU;if(r.sp>90&&R()<.4)a=Math.atan2(r.vy,r.vx)+(R()-.5)*1.4;
  const dist=S.viewR+50;
  for(let i=0;i<n;i++){const j=a+(R()-.5)*.5;spawn(type,r.x+Math.cos(j)*(dist+R()*60),r.y+Math.sin(j)*(dist+R()*60))}
}
function stepWard(dt){
  S.wardT-=dt;if(S.wardT>0||S.over)return;const h=Math.floor(S.heat),r=S.rig;
  if(S.en.length>=T.maxEn){S.wardT=1;return}
  if(h<1){S.wardT=12+R()*7;const a=R()*TAU,d=S.viewR+90,x=r.x+Math.cos(a)*d,y=r.y+Math.sin(a)*d,pa=a+Math.PI+(R()<.5?1:-1)*(.35+R()*.3);
    const hl=spawn('hauler',x,y,1);hl.pa=hl.a=pa;hl.freight=1;for(const sd of[-1,1]){const e=spawn('sweeper',x-Math.sin(pa)*46*sd,y+Math.cos(pa)*46*sd,1);e.pa=pa}
    tip('patrol','A Security patrol. It ignores you unless you ram it or drain a site. The Armored Truck is carrying two fuel cans.','',5.5,'TIP');return}
  S.wardT=Math.max(1.1,4.8-h*.8)*(.7+R()*.6)*(S.ramp.hot?.5:1);
  const tbl=[['sweeper',3]];if(h>=2)tbl.push(['contractor',1.6],['hauler',1.1]);if(h>=3)tbl.push(['sentinel',1.2]);
  const type=wpick(tbl),n=type==='sweeper'?1+Math.floor(R()*(1+h*.5)):type==='contractor'&&h>=3&&R()<.5?2:1;
  const a=R()*TAU,dist=type==='sentinel'?250+R()*130:S.viewR+50;
  for(let i=0;i<n;i++){const j=a+(R()-.5)*.5;spawn(type,r.x+Math.cos(j)*(dist+R()*60),r.y+Math.sin(j)*(dist+R()*60))}
}
function stepEnemies(dt){
  const r=S.rig,en=S.en,dm=1+T.dmgScale*S.surge;
  for(let n=0;n<en.length;n++){const e=en[n];if(e.dead)continue;const d=E[e.type];
    if(e.flash>0)e.flash-=dt;e.hitCd-=dt;e.tarCd-=dt;e.wireCd-=dt;e.orbCd-=dt;e.slowT-=dt;e.detCd-=dt;
    if(e.coat>0)e.coat-=dt;if(e.charge>0)e.charge-=dt;
    if(e.hot>0){e.hot-=dt;e.burnT-=dt;if(e.burnT<=0){e.burnT=.5;hurt(e,3+S.wlv*.6,'dot');if(e.dead)continue}}
    let dx=r.x-e.x,dy=r.y-e.y,dist=Math.hypot(dx,dy)||1;const ux=dx/dist,uy=dy/dist;
    if(dist>1150){if(e.guard)continue;if(!d.boss){e.dead=2;continue}const a=R()*TAU;e.x=r.x+Math.cos(a)*(S.viewR+80);e.y=r.y+Math.sin(a)*(S.viewR+80);continue}
    const spd=d.spd*(1+.025*S.surge)*(e.slowT>0?.5:1)*(e.coat>0?.8:1),k=Math.min(1,5*dt);
    if(e.passive){e.vx+=(Math.cos(e.pa)*55-e.vx)*k;e.vy+=(Math.sin(e.pa)*55-e.vy)*k;e.a=e.pa}
    else if(e.stun>0){e.stun-=dt;e.vx*=1-Math.min(1,6*dt);e.vy*=1-Math.min(1,6*dt)}
    else switch(e.type){
      case'tick':case'hauler':case'bloat':case'brute':e.vx+=(ux*spd-e.vx)*k;e.vy+=(uy*spd-e.vy)*k;e.a=Math.atan2(e.vy,e.vx);break;
      case'hound':{const px=r.x+r.vx*.3-e.x,py=r.y+r.vy*.3-e.y,pd=Math.hypot(px,py)||1;e.vx+=(px/pd*spd-e.vx)*k;e.vy+=(py/pd*spd-e.vy)*k;e.a=Math.atan2(e.vy,e.vx);break}
      case'sweeper':case'spitter':{let tx,ty;if(dist>240){tx=ux;ty=uy}else if(dist<150){tx=-ux;ty=-uy}else{tx=-uy*e.dir;ty=ux*e.dir}
        e.vx+=(tx*spd-e.vx)*k;e.vy+=(ty*spd-e.vy)*k;e.a=Math.atan2(uy,ux);e.st-=dt;
        if(e.st<=0&&dist<380&&!S.over){e.st=2.3+R()*.8;shoot(e,e.a,185,6*dm);sfx('pew')}break}
      case'contractor':{const d2=angd(Math.atan2(uy,ux),e.a);e.a+=clamp(d2,-2.5*dt,2.5*dt);e.vx+=(Math.cos(e.a)*spd-e.vx)*k;e.vy+=(Math.sin(e.a)*spd-e.vy)*k;break}
      case'sentinel':{e.vx=e.vy=0;e.st+=dt;const ta=Math.atan2(uy,ux);
        if(e.st<1.3){e.ph=0;e.a+=clamp(angd(ta,e.a),-3*dt,3*dt)}
        else if(e.st<2.3){if(e.ph===0){e.ph=1;sfx('charge')}if(e.st<2)e.a+=clamp(angd(ta,e.a),-1.6*dt,1.6*dt);e.aim=e.a}
        else if(e.st<2.55){if(e.ph!==2){e.ph=2;sfx('beam');S.shake+=.2;
            const ca=Math.cos(e.aim),sa=Math.sin(e.aim),pr=clamp((r.x-e.x)*ca+(r.y-e.y)*sa,0,470),bx=e.x+ca*pr-r.x,by=e.y+sa*pr-r.y;
            if(bx*bx+by*by<(T.rigR+8)*(T.rigR+8)&&r.inv<=0)damageRig(d.dmg*dm)}}
        else{e.st=0;e.ph=0}break}
      case'super':{let tx,ty;if(dist>270){tx=ux;ty=uy}else if(dist<170){tx=-ux;ty=-uy}else{tx=-uy*e.dir;ty=ux*e.dir}
        e.vx+=(tx*spd-e.vx)*k;e.vy+=(ty*spd-e.vy)*k;e.st-=dt;e.st2-=dt;
        if(e.st<=0&&!S.over){e.st=3;e.ph^=1;const base=Math.atan2(uy,ux);
          if(e.ph){for(let i=0;i<14;i++)shoot(e,base+i/14*TAU,150,7*dm)}else{for(let i=-2;i<=2;i++)shoot(e,base+i*.16,210,8*dm)}
          ring(e.x,e.y,e.r,e.r*2,.3,'T',4);sfx('pew')}
        if(e.st2<=0&&!S.over){e.st2=9;for(let i=0;i<3;i++){const a=R()*TAU;spawn('sweeper',e.x+Math.cos(a)*60,e.y+Math.sin(a)*60)}
          R()}   // a random boss line used to be picked here; the draw stays so replays are unchanged
          break}
      case'aggregate':{e.vx+=(ux*spd-e.vx)*k;e.vy+=(uy*spd-e.vy)*k;e.st-=dt;e.st2-=dt;
        if(e.st<=0&&!S.over){e.st=4;for(let i=0;i<5;i++){const a=R()*TAU;if(S.en.length<T.maxEn)spawn('tick',e.x+Math.cos(a)*e.r,e.y+Math.sin(a)*e.r)}ring(e.x,e.y,e.r,e.r*1.6,.4,'A',6)}
        if(e.st2<=0&&!S.over){e.st2=5.5;const b=Math.atan2(uy,ux);for(let i=-1;i<=1;i++)shoot(e,b+i*.5,130,9*dm,1)}break}
    }
    e.x+=e.vx*dt;e.y+=e.vy*dt;
    dx=r.x-e.x;dy=r.y-e.y;dist=Math.hypot(dx,dy)||1;const rr=e.r+T.rigR;
    if(dist<rr&&!S.over){
      const nx=dx/dist,ny=dy/dist,heavy=d.boss||e.r>=24;
      if(heavy){r.x+=nx*(rr-dist);r.y+=ny*(rr-dist)}else{e.x-=nx*(rr-dist);e.y-=ny*(rr-dist)}
      if(e.hitCd<=0){e.hitCd=.4;const red=r.red>0,ram=r.sp*T.ramK*(red?T.redRam:1)*(1+.2*S.up.plate)*RIGS[S.rk].ram*(1+.5*S.wt),wasP=e.passive;
        if(r.sp>T.ramMin*(S.rk==='scrapper'?.7:1)||red){if(e.passive)provoke(e);hurt(e,ram,'ram');if(!heavy){e.vx+=r.vx*.7;e.vy+=r.vy*.7;e.stun=Math.max(e.stun,.18)}
          burst(e.x+nx*e.r,e.y+ny*e.r,'Y',5,220,6,.3);S.shake+=.12;sfx('ram');if(heavy&&!red){r.vx*=.55;r.vy*=.55}}
        if(!e.dead&&!e.passive&&!wasP&&!red&&r.inv<=0){damageRig(d.dmg*dm);r.vx*=.8;r.vy*=.8}}
    }
  }
  for(let i=0;i<en.length;i++){const a=en[i];if(a.dead||a.type==='sentinel')continue;for(let j=i+1;j<en.length;j++){const b=en[j];if(b.dead||b.type==='sentinel')continue;
    const dx=b.x-a.x,dy=b.y-a.y,rr=(a.r+b.r)*.85;if(Math.abs(dx)>rr||Math.abs(dy)>rr)continue;const d2=dx*dx+dy*dy;if(d2>=rr*rr||d2<.01)continue;
    const d=Math.sqrt(d2),p=(rr-d)/d*.5,wa=a.r>b.r*1.5?.1:b.r>a.r*1.5?.9:.5;a.x-=dx*p*wa;a.y-=dy*p*wa;b.x+=dx*p*(1-wa);b.y+=dy*p*(1-wa)}}
}
