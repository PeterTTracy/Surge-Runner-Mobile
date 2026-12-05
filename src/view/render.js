function resize(){
  V.w=game.clientWidth||innerWidth;V.h=game.clientHeight||innerHeight;V.dpr=Math.min(window.devicePixelRatio||1,V.maxDpr);
  cv.width=Math.max(1,Math.round(V.w*V.dpr));cv.height=Math.max(1,Math.round(V.h*V.dpr));V.scale=clamp(Math.sqrt(V.w*V.h)/T.view,.62,1.75);
  if(S)S.viewR=Math.hypot(V.w,V.h)/2/V.scale;
}
function render(){
  const c=ctx,w=cv.width,h=cv.height,sc=V.scale*V.dpr,r=S.rig,t=S.t;
  const sh=META.shake?Math.min(1.5,S.shake):0,cx=S.cam.x+(Math.random()-.5)*sh*13,cy=S.cam.y+(Math.random()-.5)*sh*13;
  const vw=w/sc,vh=h/sc,x0=cx-vw/2,y0=cy-vh/2,bx=w/2-cx*sc,by=h/2-cy*sc;
  const base=()=>c.setTransform(sc,0,0,sc,bx,by);
  const vis=(x,y,m)=>x>x0-m&&x<x0+vw+m&&y>y0-m&&y<y0+vh+m;
  const add=()=>{c.globalCompositeOperation='lighter'},nor=()=>{c.globalCompositeOperation='source-over';c.globalAlpha=1};
  const glow=(k,x,y,rad,a)=>{c.globalAlpha=a;c.drawImage(GL[k],x-rad,y-rad,rad*2,rad*2)};
  const cone=(x,y,a,k)=>{const co=Math.cos(a)*sc,si=Math.sin(a)*sc;c.setTransform(co,si,-si,co,bx+x*sc,by+y*sc);c.drawImage(SP.cone,0,-100*k,256*k,200*k)};
  const spr=(s,x,y,a,k)=>{const co=Math.cos(a)*sc,si=Math.sin(a)*sc;c.setTransform(co,si,-si,co,bx+x*sc,by+y*sc);c.drawImage(s,-s.w/2*k,-s.h/2*k,s.w*k,s.h*k)};
  base();nor();
  for(let gx=Math.floor(x0/CELL);gx*CELL<x0+vw;gx++)for(let gy=Math.floor(y0/CELL);gy*CELL<y0+vh;gy++)c.drawImage(GROUND,gx*CELL,gy*CELL,CELL+.6,CELL+.6);
  // painted road furniture, graffiti, and the Slick itself
  const feats=[];for(let i=Math.floor((x0-120)/CELL);i*CELL<x0+vw+120;i++)for(let j=Math.floor((y0-120)/CELL);j*CELL<y0+vh+120;j++)feats.push(cellFeat(i,j));
  for(const f of feats){
    if(f.plate&&vis(f.plate.x,f.plate.y,120)){const p=f.plate;c.translate(p.x,p.y);c.rotate(p.a);c.globalAlpha=.3;c.fillStyle='#ffc832';c.fillRect(-p.w/2,-9,p.w,18);c.fillStyle='#0c0a08';for(let s=-p.w/2;s<p.w/2;s+=18){c.beginPath();c.moveTo(s,9);c.lineTo(s+9,9);c.lineTo(s+18,-9);c.lineTo(s+9,-9);c.closePath();c.fill()}c.globalAlpha=1;base()}
    if(f.txt&&vis(f.txt.x,f.txt.y,260)){const q=f.txt;c.translate(q.x,q.y);c.rotate(q.a);c.textAlign='center';c.textBaseline='middle';
      if(q.g){c.font=`${q.size}px "Rubik Spray Paint",Impact,sans-serif`;c.globalAlpha=.4;c.fillStyle=rgb(q.c,1);c.fillText(q.s,0,0)}else{c.font=`${q.size}px "Saira Stencil One","Arial Narrow",sans-serif`;c.globalAlpha=.17;c.fillStyle='#f4ecd8';c.fillText(q.s,0,0)}
      c.globalAlpha=1;base()}
  }
  if(vis(0,0,160)){c.globalAlpha=.45;c.strokeStyle='#ffc832';c.lineWidth=3;c.setLineDash([14,10]);c.strokeRect(-70,-50,140,100);c.setLineDash([]);c.font='34px "Saira Stencil One","Arial Narrow",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffc832';c.fillText('START',0,0);c.globalAlpha=1}
  for(const f of feats)for(const p of f.pools){if(!vis(p.x,p.y,p.r*2.4))continue;c.fillStyle='#0d1c08';for(const b of p.b)circ(c,b.x,b.y,b.r);c.fillStyle='#1c3a10';for(const b of p.b)circ(c,b.x,b.y,b.r*.72);
    const pf=(p.fireT||0)>t,pl=(p.liveT||0)>t,spent=(p.coolT||0)>t&&!pf&&!pl;add();const pu=.7+.3*Math.sin(t*2+p.x);
    if(!spent){for(const b of p.b)glow('A',b.x,b.y,b.r*1.9,.2*pu);glow('A',p.x,p.y,p.r*.7,.5*pu)}
    if(pf){const fl=.7+.3*Math.sin(t*26+p.x);for(const b of p.b){glow('V',b.x,b.y,b.r*2.5,.7*fl);glow('Y',b.x,b.y-3,b.r*1.1,.6*fl)}}
    if(pl){for(const b of p.b)glow('C',b.x,b.y,b.r*2.3,.5+.35*Math.random());c.globalAlpha=.9;c.strokeStyle='#dffaff';c.lineWidth=1.6;c.beginPath();for(let i=0;i<4;i++){const a=p.b[Math.floor(Math.random()*p.b.length)],b2=p.b[Math.floor(Math.random()*p.b.length)];c.moveTo(a.x+(Math.random()-.5)*a.r,a.y+(Math.random()-.5)*a.r);c.lineTo(b2.x+(Math.random()-.5)*b2.r,b2.y+(Math.random()-.5)*b2.r)}c.stroke()}
    nor()}
  // what the fight leaves behind
  for(const s of S.splats){if(!vis(s.x,s.y,60))continue;const a=Math.min(1,s.life/3);if(s.col==='A'){c.globalAlpha=.75*a;c.fillStyle='#17300c';circ(c,s.x,s.y,s.r);add();glow('A',s.x,s.y,s.r*2,.3*a);nor()}else{c.globalAlpha=.5*a;c.fillStyle='#050403';circ(c,s.x,s.y,s.r*1.1);c.globalAlpha=1}}
  c.lineCap='round';for(const k of S.skids){const a=k.life/k.max;if(k.col==='K'){c.globalAlpha=.5*a;c.strokeStyle='#050403';c.lineWidth=4}else{add();c.globalAlpha=.55*a;c.strokeStyle=rgb(k.col,1);c.lineWidth=k.col==='Y'?5:4}c.beginPath();c.moveTo(k.a,k.b);c.lineTo(k.c,k.d);c.stroke();nor()}
  for(const z of S.zones){if(!vis(z.x,z.y,z.r+30))continue;const a=Math.min(1,z.life/.5)*Math.min(1,(z.max-z.life)/.15+.3);
    if(z.k==='puddle'){c.globalAlpha=.8*a;c.fillStyle='#12260a';circ(c,z.x,z.y,z.r);c.fillStyle='#2c5a14';circ(c,z.x,z.y,z.r*.8);add();glow('A',z.x,z.y,z.r*1.5,.42*a);c.globalAlpha=.6*a;c.strokeStyle=rgb('A',1);c.lineWidth=2;c.beginPath();c.arc(z.x,z.y,z.r,0,TAU);c.stroke();if(z.hotp){const fl=.6+.4*Math.sin(t*28+z.x);glow('V',z.x,z.y,z.r*1.5,.5*a*fl)}nor()}
    else{if(z.k==='tar'){c.globalAlpha=.85*a;c.fillStyle='#070503';circ(c,z.x,z.y,z.r)}add();const fl=.7+.3*Math.sin(t*30+z.x);glow('V',z.x,z.y,z.r*(z.k==='tar'?1.7:2.3),(z.k==='tar'?.6:.75)*a*fl);glow('Y',z.x,z.y-2,z.r*(z.k==='tar'?.8:1.1),.6*a*fl);if(z.ch)glow('C',z.x,z.y,z.r*1.7,.55*a);nor()}}
  // refineries, the Stack and the ramp
  c.textAlign='center';c.textBaseline='middle';
  for(const p of nearPumps()){if(!vis(p.x,p.y,180))continue;if(S.mode==='run'&&!META.fg[p.type]&&vis(p.x,p.y,-30))discover(p.type);
    if(p.type==='tank'){const R0=T.tankR;c.fillStyle='#0b1907';circ(c,p.x,p.y,R0);c.fillStyle=p.dr?'#10200a':'#1c3a10';circ(c,p.x,p.y,R0*.86);
      if(!p.dr){add();const pu=.7+.3*Math.sin(t*2.4+p.x);glow('A',p.x,p.y,R0*1.7,.5*pu);nor()}
      for(let i=0;i<3;i++){const a=p.a+i/3*TAU,tx=p.x+Math.cos(a)*68,ty=p.y+Math.sin(a)*68;c.strokeStyle='#4b4032';c.lineWidth=5;c.beginPath();c.moveTo(tx,ty);c.lineTo(p.x,p.y);c.stroke();c.fillStyle='rgba(0,0,0,.45)';circ(c,tx+4,ty+5,24);c.fillStyle='#3a342a';circ(c,tx,ty,24);c.fillStyle='#57503f';circ(c,tx,ty,20);c.fillStyle=p.dr?'#1d2416':'#7fc238';circ(c,tx,ty,12)}
      c.fillStyle='#16110b';circ(c,p.x,p.y,18);c.fillStyle=p.dr?'#1d2416':'#eaff9a';circ(c,p.x,p.y,10);
      if(!p.dr){add();glow('A',p.x,p.y,50,.9);c.globalAlpha=.7;c.strokeStyle=rgb('A',1);c.lineWidth=2.5;c.setLineDash([8,8]);c.lineDashOffset=-t*30;c.beginPath();c.arc(p.x,p.y,44,0,TAU);c.stroke();c.setLineDash([]);
        if(p.prog>0){c.globalAlpha=1;c.lineWidth=7;c.beginPath();c.arc(p.x,p.y,44,-Math.PI/2,-Math.PI/2+TAU*p.prog);c.stroke()}nor();
        c.font='700 12px "Barlow Condensed","Arial Narrow",sans-serif';c.fillStyle=rgb('A',.9);c.fillText(p.prog>0?'DRAINING':'TOXIC TANK · PARK ON THE VALVE',p.x,p.y+R0+14)}
      continue}
    c.fillStyle='rgba(0,0,0,.4)';circ(c,p.x+4,p.y+5,30);c.fillStyle='#2b241b';c.beginPath();for(let i=0;i<6;i++){const a=p.a+i/6*TAU;c.lineTo(p.x+Math.cos(a)*29,p.y+Math.sin(a)*29)}c.closePath();c.fill();
    c.strokeStyle='#4b4032';c.lineWidth=6;for(let i=0;i<3;i++){const a=p.a+i/3*TAU;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x+Math.cos(a)*40,p.y+Math.sin(a)*40);c.stroke()}
    c.fillStyle='#16110b';circ(c,p.x,p.y,16);c.fillStyle=p.dr?'#1d2416':'#a4f04a';circ(c,p.x,p.y,11);
    if(!p.dr){c.fillStyle='#eaff9a';circ(c,p.x-3,p.y-3,4);add();const pu=.75+.25*Math.sin(t*4);glow('A',p.x,p.y,70*pu,.8);c.globalAlpha=.55;c.strokeStyle=rgb('A',1);c.lineWidth=2.5;c.setLineDash([10,9]);c.lineDashOffset=-t*30;c.beginPath();c.arc(p.x,p.y,T.pumpR,0,TAU);c.stroke();c.setLineDash([]);
      if(p.prog>0){c.globalAlpha=1;c.lineWidth=7;c.beginPath();c.arc(p.x,p.y,T.pumpR,-Math.PI/2,-Math.PI/2+TAU*p.prog);c.stroke()}nor();
      c.font='700 12px "Barlow Condensed","Arial Narrow",sans-serif';c.fillStyle=rgb('A',.9);c.fillText(p.prog>0?'DRAINING':'PUMP · PARK TO DRAIN',p.x,p.y+T.pumpR+15)}}
  {const k=S.stack;if(S.mode==='run'&&vis(k.x,k.y,320)){if(!META.fg.stack)discover('stack');
    const oct=(rad,ox,oy)=>{c.beginPath();for(let i=0;i<8;i++){const a=k.a+i/8*TAU;c.lineTo(k.x+ox+Math.cos(a)*rad,k.y+oy+Math.sin(a)*rad)}c.closePath()};
    c.fillStyle='rgba(0,0,0,.45)';oct(158,8,10);c.fill();c.fillStyle='#231d15';oct(155,0,0);c.fill();c.strokeStyle='#ffc832';c.lineWidth=4;c.setLineDash([16,12]);c.stroke();c.setLineDash([]);
    c.fillStyle='#322a1f';oct(118,0,0);c.fill();
    c.strokeStyle='#4b4032';c.lineWidth=9;for(let i=0;i<4;i++){const a=k.a+i/4*TAU+TAU/8;c.beginPath();c.moveTo(k.x,k.y);c.lineTo(k.x+Math.cos(a)*112,k.y+Math.sin(a)*112);c.stroke()}
    for(let i=0;i<4;i++){const a=k.a+i/4*TAU+TAU/8,tx=k.x+Math.cos(a)*112,ty=k.y+Math.sin(a)*112;c.fillStyle='#17120c';circ(c,tx,ty,26);c.fillStyle='#57503f';circ(c,tx,ty,21);c.fillStyle='#17120c';circ(c,tx,ty,11);
      add();const fl=.6+.4*Math.sin(t*18+i*2);glow('V',tx,ty,62*fl,.85);glow('Y',tx,ty,24,.9);nor()}
    const lock=k.left>0&&!k.dr;
    c.fillStyle='#17120c';circ(c,k.x,k.y,36);c.fillStyle=k.dr?'#2a241b':lock?'#7a2a22':'#ffc832';circ(c,k.x,k.y,24);
    if(!k.dr){add();const pu=.75+.25*Math.sin(t*4),col=lock?'R':'Y';glow(col,k.x,k.y,150*pu,.7);c.globalAlpha=.75;c.strokeStyle=rgb(col,1);c.lineWidth=3;c.setLineDash([10,9]);c.lineDashOffset=-t*30;c.beginPath();c.arc(k.x,k.y,T.stackR,0,TAU);c.stroke();c.setLineDash([]);
      if(k.prog>0){c.globalAlpha=1;c.lineWidth=8;c.beginPath();c.arc(k.x,k.y,T.stackR,-Math.PI/2,-Math.PI/2+TAU*k.prog);c.stroke()}nor()}
    c.font='24px "Saira Stencil One","Arial Narrow",sans-serif';c.fillStyle=lock?'#ff4d42':'#ffc832';c.fillText(k.dr?'STRONGHOLD · LOOTED':lock?'LOCKED · DESTROY '+k.left+' BEAM TURRET'+(k.left>1?'S':''):'STRONGHOLD · PARK ON THE CORE',k.x,k.y+180)}}
  {const q=S.ramp;if(S.mode==='run'&&vis(q.x,q.y,280)){if(!META.fg.ramp&&vis(q.x,q.y,-40))discover('ramp');
    c.fillStyle='#1c1710';c.fillRect(q.x-52,q.y-52,104,104);c.strokeStyle='#ffc832';c.lineWidth=4;c.strokeRect(q.x-52,q.y-52,104,104);
    c.fillStyle='#ffc832';for(let i=0;i<3;i++){const o=((t*40+i*30)%90)-45;c.globalAlpha=.9-Math.abs(o)/60;poly(c,[q.x-26,q.y+o+10,q.x,q.y+o-8,q.x+26,q.y+o+10,q.x+26,q.y+o+18,q.x,q.y+o,q.x-26,q.y+o+18])}c.globalAlpha=1;
    add();const pu=.7+.3*Math.sin(t*(q.hot?11:5));glow('Y',q.x,q.y,q.hot?230:150,.45*pu);for(const[a,b]of[[-52,-52],[52,-52],[-52,52],[52,52]])glow('Y',q.x+a,q.y+b,18,.9);
    cone(q.x,q.y,t*(q.hot?4:1.6),.9);cone(q.x,q.y,t*(q.hot?4:1.6)+Math.PI,.9);base();
    const rad=q.hot?T.holdR:T.rampR,pg=q.hot?1-q.left/T.holdSecs:q.prog;
    c.globalAlpha=.7;c.strokeStyle=rgb('Y',1);c.lineWidth=3;c.setLineDash([12,10]);c.lineDashOffset=t*36;c.beginPath();c.arc(q.x,q.y,rad,0,TAU);c.stroke();c.setLineDash([]);
    if(pg>0){c.globalAlpha=1;c.lineWidth=8;c.beginPath();c.arc(q.x,q.y,rad,-Math.PI/2,-Math.PI/2+TAU*pg);c.stroke()}nor();
    c.font='20px "Saira Stencil One","Arial Narrow",sans-serif';c.fillStyle='#ffc832';c.fillText(q.hot?'STAY INSIDE THE RING':q.prog>0?'CALLING EXTRACTION':'EXIT · PARK TO CALL EXTRACTION',q.x,q.y+rad+24)}}
  // pickups
  add();for(const p of S.picks){if(!vis(p.x,p.y,20))continue;const b=1+.2*Math.sin(t*9+p.x);if(p.k==='x')glow('A',p.x,p.y,(9+p.v*2.5)*b,.95);else if(p.k==='s')glow('Y',p.x,p.y,13*b,.8);else if(p.k==='c'){glow('A',p.x,p.y,26*b,.9);glow('Y',p.x,p.y,12,.7)}else if(p.k==='g'){glow('Y',p.x,p.y,48*b,.9);glow('W',p.x,p.y,20,.8)}else glow('W',p.x,p.y,22*b,.8)}nor();
  for(const p of S.picks){if(!vis(p.x,p.y,20))continue;if(p.k==='s'){c.fillStyle='#ffc832';c.translate(p.x,p.y);c.rotate(p.crate?p.x:p.x+t*3);const z=p.crate?6:3.4;if(p.crate)c.fillStyle='#b8893c';c.fillRect(-z,-z,z*2,z*2);c.fillStyle=p.crate?'#e0b25a':'#fff3b0';c.fillRect(-z,-z,z*2,z*.65);base()}
    else if(p.k==='k'){c.fillStyle='#f4ecd8';rr(c,p.x-7,p.y-7,14,14,3);c.fillStyle='#ff4d42';c.fillRect(p.x-1.6,p.y-5,3.2,10);c.fillRect(p.x-5,p.y-1.6,10,3.2)}
    else if(p.k==='c'){c.fillStyle='#17120c';rr(c,p.x-5.5,p.y-8,11,16,3);c.fillStyle='#a4f04a';rr(c,p.x-4.5,p.y-7,9,14,2.5);c.fillStyle='#ffc832';c.fillRect(p.x-4.5,p.y-1.5,9,3);c.fillStyle='#eaff9a';c.fillRect(p.x-3,p.y-5.5,1.6,3)}
    else if(p.k==='g'){c.fillStyle='#17120c';rr(c,p.x-12,p.y-9,24,18,3);c.fillStyle='#c9c2b0';rr(c,p.x-10.5,p.y-7.5,21,15,2);c.fillStyle='#1a1408';c.font='700 13px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('G',p.x,p.y+.5)}}
  // sentinel beams sit under the bodies
  add();for(const e of S.en){if(e.type!=='sentinel'||e.ph===0)continue;const ca=Math.cos(e.aim),sa=Math.sin(e.aim);
    if(e.ph===1){c.globalAlpha=.35+.45*Math.abs(Math.sin(t*24));c.strokeStyle=rgb('R',1);c.lineWidth=1.6+2.4*(e.st-1.3);c.beginPath();c.moveTo(e.x,e.y);c.lineTo(e.x+ca*470,e.y+sa*470);c.stroke()}
    else{c.globalAlpha=.9;c.strokeStyle=rgb('R',1);c.lineWidth=20;c.beginPath();c.moveTo(e.x,e.y);c.lineTo(e.x+ca*470,e.y+sa*470);c.stroke();c.strokeStyle='#fff';c.lineWidth=7;c.stroke();glow('R',e.x,e.y,50,1)}}nor();
  // enemies
  for(const e of S.en){if(!vis(e.x,e.y,e.r+60))continue;
    if(e.type==='aggregate'){if(S.mode==='run'&&!META.fg.aggregate)discover('aggregate');add();glow('A',e.x,e.y,e.r*2.6,.5);nor();c.fillStyle='#0f2408';for(let i=0;i<9;i++){const a=i/9*TAU+t*.3,d=e.r*.5*(1+.15*Math.sin(t*2+i));circ(c,e.x+Math.cos(a)*d,e.y+Math.sin(a)*d,e.r*.62)}
      c.fillStyle='#2f6a14';for(let i=0;i<7;i++){const a=i/7*TAU-t*.5,d=e.r*.36*(1+.2*Math.sin(t*3+i*2));circ(c,e.x+Math.cos(a)*d,e.y+Math.sin(a)*d,e.r*.42)}
      add();for(let i=0;i<7;i++){const a=i/7*TAU-t*.5,d=e.r*.36*(1+.2*Math.sin(t*3+i*2));glow('A',e.x+Math.cos(a)*d,e.y+Math.sin(a)*d,e.r*.6,.7)}glow('W',e.x,e.y,e.r*.7,.55+.25*Math.sin(t*6));if(e.flash>0)glow('W',e.x,e.y,e.r*2,.6);nor();continue}
    c.fillStyle='rgba(0,0,0,.38)';ell(c,e.x+3,e.y+5,e.r*1.05,e.r*.8);
    const k=e.type==='sentinel'&&e.st<0?clamp(1+e.st/.9,.05,1):e.type==='bloat'?1+.07*Math.sin(t*6+e.x):1;
    spr(SP[e.type],e.x,e.y,e.type==='sweeper'||e.type==='super'?0:e.a,k);base();
    add();if(e.passive)glow('T',e.x,e.y,e.r*2.6,.35+.2*Math.sin(t*3));if(E[e.type].col==='A')glow('A',e.x,e.y,e.r*2.4,.5);else if(e.type!=='sweeper')glow('T',e.x,e.y,e.r*1.8,.22);if(e.type==='sweeper')glow('Y',e.x,e.y,9,.8);
    if(e.coat>0)glow('A',e.x,e.y,e.r*2.1,.6);if(e.hot>0)glow('V',e.x,e.y-1,e.r*2.3,.55+.3*Math.sin(t*40+e.x));
    if(e.charge>0){glow('C',e.x,e.y,e.r*2,.5);c.globalAlpha=.9;c.strokeStyle='#dffaff';c.lineWidth=1.4;c.beginPath();for(let i=0;i<3;i++){const a=Math.random()*TAU;c.moveTo(e.x+Math.cos(a)*e.r*.4,e.y+Math.sin(a)*e.r*.4);c.lineTo(e.x+Math.cos(a+.6)*e.r*1.3,e.y+Math.sin(a+.6)*e.r*1.3)}c.stroke()}
    if(e.flash>0)glow('W',e.x,e.y,e.r*1.9,.95);nor();
    if(S.mode==='run'&&GUIDE[e.type]){if(!META.fg[e.type]&&vis(e.x,e.y,-20))discover(e.type);
      if((UI.tags[e.type]||0)>t&&!(e.freight&&e.passive)){c.font='700 11px "Barlow Condensed","Arial Narrow",sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=3;c.strokeStyle='rgba(0,0,0,.85)';const nm=GUIDE[e.type].name.toUpperCase();c.strokeText(nm,e.x,e.y-e.r-16);c.fillStyle=rgb(GUIDE[e.type].sec==='ward'?'T':'A',1);c.fillText(nm,e.x,e.y-e.r-16)}}
    if(e.freight&&e.passive){c.font='700 11px "Barlow Condensed","Arial Narrow",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=rgb('T',.95);c.fillText('PATROL · 2 FUEL CANS',e.x,e.y-e.r-10)}
    if(e.hp<e.max&&e.r>=15&&!E[e.type].boss){c.fillStyle='rgba(0,0,0,.7)';c.fillRect(e.x-e.r,e.y-e.r-8,e.r*2,3.5);c.fillStyle='#ff4d42';c.fillRect(e.x-e.r,e.y-e.r-8,e.r*2*e.hp/e.max,3.5)}}
  // other people's rigs
  for(const v of S.rivals){if(!vis(v.x,v.y,90))continue;if(!META.fg.rival)discover('rival');c.fillStyle='rgba(0,0,0,.45)';c.translate(v.x+4,v.y+7);c.rotate(v.a);ell(c,0,0,30,17);base();
    spr(SP.rigs.rival,v.x,v.y,v.a,1);base();add();glow('Y',v.x+Math.cos(v.a)*24,v.y+Math.sin(v.a)*24,16,.7);if(v.flash>0)glow('W',v.x,v.y,50,.9);nor();
    c.font='700 11px "Barlow Condensed","Arial Narrow",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#8fc0d9';c.fillText(v.name,v.x,v.y-32);
    if(v.hp<80){c.fillStyle='rgba(0,0,0,.7)';c.fillRect(v.x-20,v.y-25,40,3.5);c.fillStyle='#8fc0d9';c.fillRect(v.x-20,v.y-25,40*Math.max(0,v.hp)/80,3.5)}
    if(v.tg&&v.prog>0&&!v.tg.dr){add();c.globalAlpha=.9;c.strokeStyle='#8fc0d9';c.lineWidth=5;c.beginPath();c.arc(v.tg.x,v.tg.y,T.pumpR-8,-Math.PI/2,-Math.PI/2+TAU*v.prog);c.stroke();nor()}}
  // the rig
  if(!(S.over&&S.over.kind==='dead')){
    c.fillStyle='rgba(0,0,0,.45)';c.translate(r.x+4,r.y+7);c.rotate(r.a);ell(c,0,0,30,17);base();
    add();c.globalAlpha=1;cone(r.x+Math.cos(r.a)*20,r.y+Math.sin(r.a)*20,r.a,1.15);base();
    if(r.red>0){glow('Y',r.x,r.y,90,.75);glow('W',r.x,r.y,44,.5)}if(r.pool)glow('A',r.x,r.y,60,.5);nor();
    if(r.inv<=0||r.red>0||Math.floor(t*22)%2===0||S.mode==='demo'){spr(SP.rigs[S.rk]||SP.rigs.garage,r.x,r.y,r.a,1);if(S.wt>.04){const n=Math.ceil(S.wt*4);for(let i=0;i<n;i++){const px=-12+(i>>1)*6,py=i%2?1:-9;c.fillStyle='#17120c';c.fillRect(px-.6,py-.6,6.2,9.2);const cn=i<S.cans;c.fillStyle=cn?'#7fc238':'#b8893c';c.fillRect(px,py,5,8);c.fillStyle=cn?'#ffc832':'#e0b25a';c.fillRect(px,py+(cn?3:0),5,2.2)}}spr(SP.turret,r.x-Math.cos(r.a)*3,r.y-Math.sin(r.a)*3,r.ta,1);base()}
    add();const fx=Math.cos(r.a),fy=Math.sin(r.a);glow('A',r.x-fx*20,r.y-fy*20,13+10*S.charge,.5+.5*S.charge);
    if(r.th>0)glow(r.red>0?'Y':S.w.burner?'V':'Y',r.x-fx*30,r.y-fy*30,r.red>0?34:16,.9);
    if(S.w.arc||S.w.pulse){glow('C',r.x+fx*6-fy*12,r.y+fy*6+fx*12,9,.9);glow('C',r.x+fx*6+fy*12,r.y+fy*6-fx*12,9,.9)}
    if(S.w.burner||S.w.mortar){glow('V',r.x-fx*12-fy*13,r.y-fy*12+fx*13,8,.9);glow('V',r.x-fx*12+fy*13,r.y-fy*12-fx*13,8,.9)}
    if(r.mf>0)glow('Y',r.x+Math.cos(r.ta)*20,r.y+Math.sin(r.ta)*20,20,1);if(r.hurtT>0)glow('R',r.x,r.y,70,r.hurtT*2.4);nor();
    if(S.w.orbit){const n=S.evo.orbit?6:1+Math.ceil(S.w.orbit/2),rad=62+4*S.w.orbit+(S.evo.orbit?18:0);for(let i=0;i<n;i++){const a=S.orbA+i/n*TAU,ox=r.x+Math.cos(a)*rad,oy=r.y+Math.sin(a)*rad;c.fillStyle='#2f6a14';circ(c,ox,oy,9);c.fillStyle='#a4f04a';circ(c,ox,oy,6.5);c.fillStyle='#eaff9a';circ(c,ox-2,oy-2,2.4);add();glow('A',ox,oy,24,.8);nor()}}
  }
  // everything that is made of light
  add();
  for(const m of S.mort){const k=m.t/m.dur,x=m.x0+(m.x1-m.x0)*k,y=m.y0+(m.y1-m.y0)*k-Math.sin(k*Math.PI)*70;glow('V',x,y,16+Math.sin(k*Math.PI)*10,1);glow('R',m.x1,m.y1,(58+7*m.l)*.5,.25+.3*k)}
  for(const b of S.bul){glow('Y',b.x,b.y,11,1);c.globalAlpha=.9;c.strokeStyle='#fff6c0';c.lineWidth=2.6;c.beginPath();c.moveTo(b.x,b.y);c.lineTo(b.x-b.vx*.028,b.y-b.vy*.028);c.stroke()}
  for(const b of S.ebul){glow(b.c||'R',b.x,b.y,b.r*3.2,1);glow('W',b.x,b.y,b.r*1.2,.9)}
  for(const g of S.rings){const k=1-g.life/g.max,rad=g.r0+(g.r1-g.r0)*(1-(1-k)*(1-k));c.globalAlpha=(1-k)*.95;c.strokeStyle=rgb(g.col,1);c.lineWidth=g.w*(1-k*.6);c.beginPath();c.arc(g.x,g.y,rad,0,TAU);c.stroke()}
  c.lineJoin='round';for(const b of S.bolts){const a=b.life/b.max;c.globalAlpha=a*.8;c.strokeStyle=rgb(b.col,1);c.lineWidth=7;c.beginPath();c.moveTo(b.p[0],b.p[1]);for(let i=2;i<b.p.length;i+=2)c.lineTo(b.p[i],b.p[i+1]);c.stroke();c.globalAlpha=a;c.strokeStyle='#fff';c.lineWidth=2.2;c.stroke()}
  for(const p of S.parts){if(p.k)continue;const a=p.life/p.max;if(p.col==='S'||p.col==='D')continue;glow(p.col,p.x,p.y,p.size*(.6+a*.9),a)}
  nor();
  for(const p of S.parts){const a=p.life/p.max;if(p.k===1){c.globalAlpha=a;c.fillStyle=p.col==='D'?'#3d6a22':'#c9d4d0';c.fillRect(p.x-p.size/2,p.y-p.size/2,p.size,p.size)}else if(p.k===2||p.col==='S'){c.globalAlpha=a*.3;c.fillStyle='#5a5148';circ(c,p.x,p.y,p.size*(1.8-a))}}
  c.globalAlpha=1;c.textAlign='center';c.textBaseline='middle';
  for(const q of S.texts){const a=Math.min(1,q.life/q.max*2.2),pop=q.big?1+.5*Math.max(0,(q.life/q.max-.75)*4):1;c.globalAlpha=a;c.font=q.big?`${q.size*pop}px "Rubik Spray Paint",Impact,sans-serif`:`700 ${q.size}px "Barlow Condensed","Arial Narrow",sans-serif`;
    c.lineWidth=3.5;c.strokeStyle='rgba(0,0,0,.85)';c.strokeText(q.s,q.x,q.y);c.fillStyle=rgb(q.col,1);c.fillText(q.s,q.x,q.y)}
  c.globalAlpha=1;
  // weather: the Surge rolls in from the edges
  c.setTransform(1,0,0,1,0,0);const lv=S.surge;
  add();if(lv>.5){const n=Math.min(FOG.length,Math.floor(lv*6)),wx=-(cx*.0016),wy=-(cy*.0016);c.strokeStyle=rgb('A',1);
    for(let i=0;i<n;i++){const f=FOG[i],px=(((f.x+t*f.s*.5+wx)%1.3+1.3)%1.3-.15)*w,py=(((f.y+t*f.s*.16+wy)%1.2+1.2)%1.2-.1)*h;c.globalAlpha=.1+.05*Math.min(6,lv)*f.s;c.lineWidth=f.w*V.dpr;c.beginPath();c.moveTo(px,py);c.lineTo(px+f.l*w,py+f.l*w*.3);c.stroke()}
    c.globalAlpha=Math.min(.5,lv*.055)*(.8+.2*Math.sin(t*1.4));c.drawImage(EDGE.A,0,0,w,h)}
  if(r.red>0){c.globalAlpha=.4;c.drawImage(EDGE.Y,0,0,w,h)}
  if(S.mode==='run'&&r.hull<r.max*.3&&!S.over){c.globalAlpha=.3+.25*Math.sin(t*7);c.drawImage(EDGE.R,0,0,w,h)}
  nor();c.globalAlpha=.7;c.drawImage(VIG,0,0,w,h);c.globalAlpha=1;
  if(S.flash>0){add();c.globalAlpha=Math.min(.6,S.flash);c.fillStyle=rgb(S.flashCol,1);c.fillRect(0,0,w,h);nor()}
  // signposts for things off screen, and the thumb stick
  if(S.mode==='run'&&S.state!=='over'){
    c.setTransform(V.dpr,0,0,V.dpr,0,0);
    const arrow=(wx,wy,col,txt)=>{const sx=(wx-cx)*V.scale+V.w/2,sy=(wy-cy)*V.scale+V.h/2,m=34,top=128,bot=V.h-124;if(sx>m&&sx<V.w-m&&sy>top&&sy<bot)return;
      const ax=clamp(sx,m,V.w-m),ay=clamp(sy,top,bot),a=Math.atan2(sy-ay,sx-ax),d=Math.round(Math.hypot(wx-r.x,wy-r.y)/10);
      c.translate(ax,ay);c.rotate(a);add();c.globalAlpha=.9;c.drawImage(GL[col],-26,-26,52,52);nor();c.fillStyle=rgb(col,1);poly(c,[16,0,-8,-11,-3,0,-8,11]);c.rotate(-a);
      c.font='700 12px "Barlow Condensed","Arial Narrow",sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=3;c.strokeStyle='rgba(0,0,0,.9)';const ty=ay<V.h/2?20:-20;c.strokeText(txt+' '+d+'m',0,ty);c.fillStyle=rgb(col,1);c.fillText(txt+' '+d+'m',0,ty);c.translate(-ax,-ay)};
    arrow(S.ramp.x,S.ramp.y,'Y','EXIT');
    if(!S.stack.dr)arrow(S.stack.x,S.stack.y,'W','STRONGHOLD');
    for(const p of S.picks)if(p.k==='g')arrow(p.x,p.y,'Y','COLLECTIBLE');
    let bp=null,bd=1e9;for(const p of nearPumps()){if(p.dr)continue;const d=Math.hypot(p.x-r.x,p.y-r.y);if(d<bd){bd=d;bp=p}}if(bp)arrow(bp.x,bp.y,'A',bp.type==='tank'?'TANK':'PUMP');
    if(S.boss&&!S.boss.dead)arrow(S.boss.x,S.boss.y,'T','BOSS');
    const j=UI.stick;if(j.id!==null){c.globalAlpha=.3;c.strokeStyle='#f4ecd8';c.lineWidth=3;c.beginPath();c.arc(j.ox,j.oy,46,0,TAU);c.stroke();c.globalAlpha=.6;c.fillStyle='#ffc832';circ(c,j.x,j.y,20);c.globalAlpha=1}
  }
}

