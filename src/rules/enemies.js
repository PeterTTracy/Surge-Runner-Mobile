/* ---------- enemies ---------- */
function spawn(type,x,y,passive){
  const d=E[type],hp=Math.round(d.hp*(1+T.hpScale*S.surge+T.hpScale2*S.surge*S.surge));
  const e={type,x,y,vx:0,vy:0,r:d.r,hp,max:hp,a:0,st:0,st2:0,ph:0,aim:0,dir:R()<.5?1:-1,flash:0,hitCd:0,tarCd:0,wireCd:0,orbCd:0,burnT:0,coat:0,hot:0,charge:0,stun:0,slowT:0,dead:0,born:S.t,detCd:0,passive:passive?1:0,pa:0,freight:0};
  if(type==='sweeper'||type==='spitter')e.st=1+R()*1.5;
  if(type==='sentinel')e.st=-.9;
  if(d.boss){e.st=2.5;e.st2=6;S.boss=e}
  S.en.push(e);return e;
}
function shoot(e,a,spd,dmg,homing){if(S.ebul.length<70)S.ebul.push({x:e.x+Math.cos(a)*e.r,y:e.y+Math.sin(a)*e.r,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,dmg,life:homing?5:3.4,h:homing||0,r:homing?9:5,c:E[e.type].col==='A'?'A':'R'})}
function hurt(e,d,why){
  if(e.dead)return;if(e.charge>0)d*=1.2;
  e.hp-=d;e.flash=.09;
  if(d>=4&&S.texts.length<34)S.texts.push({x:e.x+(Math.random()-.5)*e.r,y:e.y-e.r,s:''+Math.round(d),life:.55,max:.55,col:why==='react'?'Y':why==='ram'?'O':'W',size:why==='react'?19:13,big:0});
  if(e.hp<=0)kill(e);
}
function drop(x,y,k,v,spd){if(S.picks.length>=230){const p=S.picks[Math.floor(Math.random()*S.picks.length)];if(p.k===k){p.v+=v;return}}
  const a=Math.random()*TAU,s=(spd||90)*(.3+Math.random()*.7);S.picks.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,k,v,t:0})}
function kill(e){
  const d=E[e.type];e.dead=1;S.kills++;S.combo++;S.comboT=T.comboHold;if(S.combo>S.bestCombo)S.bestCombo=S.combo;
  S.charge=Math.min(1,S.charge+(d.boss?.6:T.chargeKill*(d.xp>2?2:1)));
  let xp=d.xp;while(xp>0){const v=Math.min(3,xp);drop(e.x,e.y,'x',v,d.boss?260:90);xp-=v}
  let sc=d.scrap*(1+Math.min(S.combo,100)/100)*RIGS[S.rk].scrap;let n=Math.floor(sc)+(R()<sc%1?1:0);
  while(n>0){const v=Math.min(d.boss?10:3,n);drop(e.x,e.y,'s',v,d.boss?240:100);n-=v}
  if(d.boss||(e.type==='hauler'&&R()<.22)||(e.type==='contractor'&&R()<.1))drop(e.x,e.y,'k',25,60);
  if(WARDHEAT[e.type])addHeat(WARDHEAT[e.type]);
  if(e.freight)for(let i=0;i<2;i++)drop(e.x,e.y,'c',1,170);
  if(e.type==='aggregate')for(let i=0;i<8;i++)drop(e.x,e.y,'c',1,260);
  if(e.type==='super')for(let i=0;i<3;i++)drop(e.x,e.y,'c',1,240);
  if(e.type==='bloat'){const r=S.rig,bd=Math.hypot(r.x-e.x,r.y-e.y);ring(e.x,e.y,10,80,.3,'A',6);burst(e.x,e.y,'A',18,300,12,.6);
    if(S.zones.length<90)S.zones.push({k:'puddle',x:e.x,y:e.y,r:46,life:4,max:4,dps:3,tk:0});
    for(const o of S.en){if(o.dead||o===e||o.passive)continue;const dx=o.x-e.x,dy=o.y-e.y;if(dx*dx+dy*dy<80*80){o.coat=T.markT;hurt(o,14,'dot')}}
    if(bd<78+T.rigR&&r.inv<=0&&r.red<=0&&!S.over)damageRig(9*(1+T.dmgScale*S.surge));sfx('glop')}
  const big=e.r>20;
  burst(e.x,e.y,d.col,big?26:9,big?320:200,big?13:8,.55);burst(e.x,e.y,d.col==='A'?'D':'S',big?10:4,big?260:170,3,.6,1);
  ring(e.x,e.y,e.r*.6,e.r*(big?3.4:2.4),.28,d.col,big?5:3);
  S.splats.push({x:e.x,y:e.y,r:e.r*(1.3+Math.random()*.6),col:d.col,life:9,max:9});if(S.splats.length>70)S.splats.shift();
  S.shake+=big?.5:.1;if(big)S.hitstop=Math.max(S.hitstop,.05);
  sfx(big?'boom':'kill');
  if(d.boss){S.bossDone[e.type]=2;S.boss=null;S.shake+=1.2;S.flash=.8;S.flashCol=d.col;S.hitstop=.18;
    banner(e.type==='super'?'DESK CLEARED':'AGGREGATE DOWN',d.col);burst(e.x,e.y,'Y',40,420,14,.9);ring(e.x,e.y,20,300,.6,'W',8);
    toast(e.type==='super'?'The Superintendent has left the building. Take the copper.':'Whatever it was, it came apart. That glow is Aggregate Extract.','warn',4)}
  if(S.combo===25||S.combo===60||S.combo===120||S.combo===200)toast(FREQ[Math.floor(R()*FREQ.length)],'',3.2,'THE FREQUENCY · CHAIN ×'+S.combo);
}
function mark(e,k,np){if(e.dead)return;e[k]=T.markT;S.rq.push(e);if(!np&&k!=='coat'){const p=poolAt(e.x,e.y);if(p)poolSet(p,k)}}
function provoke(e){for(const o of S.en){if(o.passive&&Math.hypot(o.x-e.x,o.y-e.y)<460){o.passive=0;o.st=1}}
  addHeat(.34);if(S.mode==='run')toast('That was Consortium property. They noticed. Heat is up.','',2.8,'THE FREQUENCY · 88.8')}
function aoe(x,y,rad,fn){for(const e of S.en){if(e.dead||e.passive)continue;const dx=e.x-x,dy=e.y-y,rr=rad+e.r;if(dx*dx+dy*dy<rr*rr)fn(e)}}
function react(e){
  const pw=T.reactBase+T.reactPer*S.wlv,x=e.x,y=e.y;
  if(e.hot>0&&e.charge>0&&e.coat>0&&e.detCd<=0&&S.fullCd<=0){e.detCd=.9;S.fullCd=.7;e.hot=e.charge=e.coat=0;S.react.full++;
    aoe(x,y,185,o=>hurt(o,pw*3,'react'));ring(x,y,20,200,.5,'A',9);ring(x,y,10,150,.4,'W',5);burst(x,y,'A',34,460,15,.8);burst(x,y,'C',14,380,10,.6);burst(x,y,'V',14,380,10,.6);
    S.shake+=1.1;S.flash=.55;S.flashCol='A';S.hitstop=.13;banner('FULL REMEDIATION','A');sfx('full');vib(60);return}
  if(e.hot>0&&e.charge>0&&e.detCd<=0){e.detCd=.9;e.hot=e.charge=0;S.react.det++;
    aoe(x,y,88,o=>hurt(o,pw,'react'));ring(x,y,10,100,.3,'V',6);ring(x,y,6,70,.22,'C',3);burst(x,y,'V',16,340,12,.5);burst(x,y,'C',8,300,8,.4);
    S.shake+=.45;S.hitstop=Math.max(S.hitstop,.04);label(x,y-24,'DETONATION','V',20);sfx('boom');return}
  if(e.coat>0&&e.hot>0&&e.tarCd<=0){e.tarCd=2.6;e.coat=0;S.react.tar++;
    if(S.zones.length<90)S.zones.push({k:'tar',x,y,r:60,life:3.2,max:3.2,dps:pw*.7,tk:0});
    burst(x,y,'V',12,220,12,.6);ring(x,y,10,70,.3,'V',4);label(x,y-24,'TAR FIRE','V',20);sfx('fire');return}
  if(e.coat>0&&e.charge>0&&e.wireCd<=0){e.wireCd=2.6;S.react.wire++;let n=0;
    for(const o of S.en){if(o===e||o.dead||o.coat<=0||n>=7)continue;const dx=o.x-x,dy=o.y-y;if(dx*dx+dy*dy>230*230)continue;n++;
      bolt(x,y,o.x,o.y,'C');o.wireCd=2.6;o.stun=Math.max(o.stun,.9);o.charge=T.markT;hurt(o,pw*.5,'react');if(!o.dead&&o.hot>0)S.rq.push(o)}
    e.stun=Math.max(e.stun,.9);hurt(e,pw*.5,'react');ring(x,y,6,60,.25,'C',4);burst(x,y,'C',10,260,9,.4);label(x,y-24,'LIVE WIRE','C',20);sfx('zap')}
}
function processReacts(){let n=0;while(S.rq.length&&n++<40){const e=S.rq.shift();if(!e.dead)react(e)}S.rq.length=0}

