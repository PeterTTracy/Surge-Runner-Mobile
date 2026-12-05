/* ---------- the world: hashed per cell so it is endless and costs nothing ---------- */
function cellFeat(cx,cy){
  const k=cx+','+cy;let f=S.cells[k];if(f)return f;
  const rnd=mulberry(hash2(cx+(S.seed%9973),cy-(S.seed%7919))),ox=cx*CELL,oy=cy*CELL;f={pools:[],txt:null,plate:null};
  const np=rnd()<.55?1:rnd()<.35?2:0;
  for(let i=0;i<np;i++){const p={x:ox+90+rnd()*(CELL-180),y:oy+90+rnd()*(CELL-180),r:34+rnd()*38,b:[]};const nb=4+Math.floor(rnd()*3);
    for(let j=0;j<nb;j++){const a=rnd()*TAU,d=rnd()*p.r*.6;p.b.push({x:p.x+Math.cos(a)*d,y:p.y+Math.sin(a)*d,r:p.r*(.45+rnd()*.4)})}f.pools.push(p)}
  if(rnd()<.45){const g=rnd()<.6,list=g?GRAF:STEN;f.txt={s:list[Math.floor(rnd()*list.length)],x:ox+120+rnd()*(CELL-240),y:oy+80+rnd()*(CELL-160),a:(rnd()-.5)*(g?.8:.2)+(rnd()<.25?Math.PI/2:0),g,size:g?30+rnd()*16:19+rnd()*8,c:rnd()<.5?'A':'Y'}}
  if(rnd()<.28)f.plate={x:ox+rnd()*CELL,y:oy+rnd()*CELL,a:rnd()*TAU,w:80+rnd()*70};
  S.cells[k]=f;return f;
}
function poolAt(x,y){const cx=Math.floor(x/CELL),cy=Math.floor(y/CELL);
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const f=cellFeat(cx+i,cy+j);for(const p of f.pools){if(Math.abs(p.x-x)>p.r*2||Math.abs(p.y-y)>p.r*2)continue;for(const b of p.b){const dx=b.x-x,dy=b.y-y;if(dx*dx+dy*dy<b.r*b.r)return p}}}
  return null}
function poolSet(p,k){
  if(!p||(p.coolT||0)>S.t)return;
  if(k==='hot'){if((p.fireT||0)>S.t)return;p.fireT=S.t+5;burst(p.x,p.y,'V',14,240,13,.6);sfx('fire');tip('poolfire','Slime pools burn. Lure enemies through a pool, then set it on fire.','warn',4)}
  else if(k==='charge'){if((p.liveT||0)>S.t)return;p.liveT=S.t+4;burst(p.x,p.y,'C',12,240,10,.5);sfx('zap');tip('poollive','Slime pools carry a charge. Anything standing in an electrified pool is stunned.','warn',4)}
  else return;
  if(S.apools.indexOf(p)<0)S.apools.push(p);
}
function stepPools(dt){
  const pw=T.reactBase+T.reactPer*S.wlv;
  for(let i=S.apools.length-1;i>=0;i--){const p=S.apools[i],f=(p.fireT||0)>S.t,l=(p.liveT||0)>S.t;
    if(f&&l){p.fireT=p.liveT=0;p.coolT=S.t+10;S.react.det++;S.apools.splice(i,1);
      aoe(p.x,p.y,p.r*1.9,o=>hurt(o,pw*1.8,'react'));ring(p.x,p.y,20,p.r*2.2,.45,'V',8);ring(p.x,p.y,10,p.r*1.6,.35,'C',5);burst(p.x,p.y,'V',26,420,15,.7);burst(p.x,p.y,'C',14,380,11,.6);
      S.shake+=.9;S.flash=Math.max(S.flash,.4);S.flashCol='V';S.hitstop=Math.max(S.hitstop,.08);label(p.x,p.y-30,'POOL EXPLOSION','V',24);sfx('full');continue}
    if(!f&&!l){p.coolT=S.t+5;S.apools.splice(i,1);continue}
    p.tk=(p.tk||0)-dt;if(p.tk>0)continue;p.tk=.25;
    aoe(p.x,p.y,p.r*1.15,e=>{if(f){hurt(e,(12+S.wlv*1.5)*.25,'dot');if(!e.dead)mark(e,'hot',1)}if(l&&!e.dead){hurt(e,(7+S.wlv)*.25,'dot');if(!e.dead){e.stun=Math.max(e.stun,.3);mark(e,'charge',1)}}})}
}
function siteAt(cx,cy){
  const k=cx+','+cy;let p=S.pumps[k];if(p!==undefined)return p;
  const h=hash2(cx*7+(S.seed%8191),cy*13+(S.seed%6151)),rnd=mulberry(h),roll=rnd();p=null;
  if(roll<.54){const x=cx*PCELL+150+rnd()*(PCELL-300),y=cy*PCELL+150+rnd()*(PCELL-300);
    if(Math.hypot(x,y)>320&&Math.hypot(x-S.ramp.x,y-S.ramp.y)>280&&Math.hypot(x-S.stack.x,y-S.stack.y)>400)p={x,y,prog:0,dr:false,a:rnd()*TAU,type:roll<.41?'pump':'tank'}}
  S.pumps[k]=p;return p;
}
function sitesNear(x,y){const cx=Math.floor(x/PCELL),cy=Math.floor(y/PCELL),out=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const p=siteAt(cx+i,cy+j);if(p)out.push(p)}return out}
function nearPumps(){return sitesNear(S.rig.x,S.rig.y)}

