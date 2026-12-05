/* ---------- art: every sprite is drawn once to its own canvas, then stamped ---------- */
const G={C:[111,230,255],V:[255,122,60],A:[164,240,74],Y:[255,200,50],R:[255,77,66],W:[255,255,255],T:[95,224,208],O:[255,170,60],S:[120,110,100],K:[0,0,0],D:[40,70,24]};
const rgb=(k,a)=>`rgba(${G[k][0]},${G[k][1]},${G[k][2]},${a})`;
const GL={};
function mkGlow(k){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,`rgba(${Math.min(255,G[k][0]+90)},${Math.min(255,G[k][1]+90)},${Math.min(255,G[k][2]+90)},1)`);g.addColorStop(.22,rgb(k,.62));g.addColorStop(.55,rgb(k,.16));g.addColorStop(1,rgb(k,0));x.fillStyle=g;x.fillRect(0,0,128,128);return c}
for(const k of['C','V','A','Y','R','W','T'])GL[k]=mkGlow(k);
const SPR=3;
function mk(w,h,fn){const c=document.createElement('canvas');c.width=w*SPR;c.height=h*SPR;const x=c.getContext('2d');x.scale(SPR,SPR);x.translate(w/2,h/2);fn(x);c.w=w;c.h=h;return c}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();c.fill()}
function circ(c,x,y,r){c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
function ell(c,x,y,a,b){c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.fill()}
function poly(c,p){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill()}
const SP={};
const RIGPAL={
  garage:{b:['#f0b63a','#c98a1e','#8f5d12'],hood:'#e9a92e',roof:'#7a4f12'},
  runner:{b:['#ff8468','#cf3d2c','#7e1d16'],hood:'#e5553f',roof:'#5c1712',narrow:1,spoiler:1},
  scrapper:{b:['#aab58a','#6f7a52','#3f4630'],hood:'#87926a',roof:'#343a26',wide:1,plow:1},
  proxy:{b:['#ffffff','#d5e2de','#9db3ad'],hood:'#eef6f4',roof:'#b9cdc8',stripe:'#5fe0d0',clean:1},
  rival:{b:['#8fc0d9','#3f7391','#22465c'],hood:'#5a93b3',roof:'#1c3a4c'}
};
function rigSprite(p){return mk(72,48,c=>{const hw=p.wide?16:p.narrow?11:13.5;
  c.fillStyle='#090705';for(const x of[-24,9]){rr(c,x,-hw-4.5,13,7,2.5);rr(c,x,hw-2.5,13,7,2.5)}
  c.fillStyle='#3d3a34';for(const x of[-22,-18,-14,11,15,19]){c.fillRect(x,-hw-4.5,1.2,7);c.fillRect(x,hw-2.5,1.2,7)}
  c.fillStyle='#120e09';rr(c,-28,-hw-1,54,hw*2+2,6);
  const g=c.createLinearGradient(0,-hw,0,hw);g.addColorStop(0,p.b[0]);g.addColorStop(.5,p.b[1]);g.addColorStop(1,p.b[2]);c.fillStyle=g;rr(c,-27,-hw,52,hw*2,5);
  c.fillStyle=p.hood;rr(c,7,-hw+2,17,hw*2-4,4);c.fillStyle='rgba(0,0,0,.28)';for(const x of[10,14,18])c.fillRect(x,-hw+5.5,1.2,hw*2-11);
  if(p.stripe){c.fillStyle=p.stripe;c.fillRect(-27,-2.2,52,4.4)}
  c.fillStyle='#0b171a';rr(c,-2,-hw+2.5,9,hw*2-5,2);c.fillStyle='#2b5a60';poly(c,[0,-hw+4.5,4,-hw+4.5,2,hw-4.5,0,hw-4.5]);c.fillStyle='rgba(255,255,255,.35)';poly(c,[3,-hw+4.5,4.5,-hw+4.5,2.5,-2,1,-2]);
  c.fillStyle=p.roof;rr(c,-13,-hw+2,11,hw*2-4,3);c.fillStyle='rgba(0,0,0,.45)';c.fillRect(-11,-hw+2,1.5,hw*2-4);c.fillRect(-6,-hw+2,1.5,hw*2-4);
  c.fillStyle='#1c150d';rr(c,-27,-hw+2.5,14,hw*2-5,2.5);
  const t=c.createLinearGradient(0,-8,0,8);t.addColorStop(0,'#e4ff8a');t.addColorStop(.5,'#a4f04a');t.addColorStop(1,'#4c9a1c');c.fillStyle=t;rr(c,-25,-Math.min(8,hw-4),10,Math.min(16,hw*2-8),4.5);
  c.fillStyle='rgba(255,255,255,.55)';rr(c,-23.5,-5,2,7,1);
  if(p.spoiler){c.fillStyle='#17120c';rr(c,-32,-hw-3,4.5,hw*2+6,1.5)}
  if(p.plow){c.fillStyle='#74746c';poly(c,[23,-hw-5,31,-hw-2,34,0,31,hw+2,23,hw+5]);c.fillStyle='#ffc832';for(let i=-2;i<=2;i++)poly(c,[25,i*7-3,31,i*7-2,31,i*7+1,25,i*7])}
  else{c.fillStyle='#9a9a92';rr(c,24,-hw-2,4.5,hw*2+4,1.5);c.fillStyle=p.clean?'#5fe0d0':'#ffc832';for(let y=-hw-2;y<hw;y+=6.4)poly(c,[24,y,28.5,y,28.5,y+3.2,24,y+1.6])}
  c.fillStyle='#fffbe0';rr(c,21.5,-hw+2,2.6,4.5,1);rr(c,21.5,hw-6.5,2.6,4.5,1);
  if(!p.clean){c.fillStyle='rgba(60,20,0,.35)';circ(c,-8,hw-6,2.4);circ(c,12,-hw+6,1.8);circ(c,-18,-hw+4,1.6)}
})}
SP.rigs={};for(const k in RIGPAL)SP.rigs[k]=rigSprite(RIGPAL[k]);
const RIGURL={};for(const k in RIGPAL){try{RIGURL[k]=SP.rigs[k].toDataURL()}catch(e){RIGURL[k]=''}}
SP.turret=mk(34,16,c=>{c.fillStyle='#0f0c08';circ(c,-6,0,7.5);c.fillStyle='#6a6a62';circ(c,-6,0,6);c.fillStyle='#2a2a26';rr(c,-4,-2.6,19,5.2,1.5);c.fillStyle='#ffc832';c.fillRect(11,-2.6,2.4,5.2);c.fillStyle='#b8b8ae';circ(c,-6,0,2.6)});
SP.hound=mk(40,26,c=>{
  c.fillStyle='#0c1408';for(const[x,y]of[[-8,-9],[-8,9],[6,-9],[6,9]])ell(c,x,y,4.5,2.6);
  c.fillStyle='#1b2a12';ell(c,-1,0,14,7.5);poly(c,[-13,-3,-20,0,-13,3]);c.fillStyle='#243a16';ell(c,12,0,7,5.8);
  c.fillStyle='#a4f04a';for(let i=0;i<5;i++)poly(c,[-10+i*4.6,0,-8+i*4.6,-3.2,-5.6+i*4.6,0,-8+i*4.6,3.2]);
  c.fillStyle='#eaff9a';circ(c,15,-2.8,1.7);circ(c,15,2.8,1.7);c.fillStyle='#f4ecd8';poly(c,[17,-1.5,20.5,-.8,17,0]);poly(c,[17,1.5,20.5,.8,17,0]);
});
SP.tick=mk(28,28,c=>{c.strokeStyle='#1b2a12';c.lineWidth=2;c.lineCap='round';for(const s of[-1,1])for(const a of[-.9,0,.9]){c.beginPath();c.moveTo(0,s*4);c.lineTo(Math.sin(a)*9+2,s*12);c.stroke()}
  c.fillStyle='#14200d';circ(c,0,0,8.5);c.fillStyle='#a4f04a';circ(c,-1.5,0,5);c.fillStyle='#eaff9a';circ(c,-2.5,-1.5,1.8);c.fillStyle='#ff4d42';circ(c,6,-2.4,1.4);circ(c,6,2.4,1.4)});
SP.bloat=mk(46,46,c=>{c.fillStyle='#0c1408';for(const[x,y]of[[-9,-13],[-9,13],[8,-13],[8,13]])ell(c,x,y,5,3);c.fillStyle='#1b2a12';circ(c,0,0,16);
  const g=c.createRadialGradient(-3,-3,2,0,0,14);g.addColorStop(0,'#f2ffb0');g.addColorStop(.5,'#a4f04a');g.addColorStop(1,'#3d7a18');c.fillStyle=g;circ(c,0,0,12.5);
  c.fillStyle='rgba(20,40,10,.5)';circ(c,4,5,3);circ(c,-5,6,2);circ(c,5,-5,2.4);c.fillStyle='#ff4d42';circ(c,13.5,-3,1.5);circ(c,13.5,3,1.5)});
SP.spitter=mk(40,28,c=>{c.fillStyle='#0c1408';for(const[x,y]of[[-8,-9],[-8,9],[3,-10],[3,10]])ell(c,x,y,4.5,2.4);c.fillStyle='#1b2a12';ell(c,-3,0,12,6.5);poly(c,[-13,-2.5,-18,0,-13,2.5]);
  c.fillStyle='#2c4a1a';circ(c,9,0,8);c.fillStyle='#a4f04a';circ(c,12,0,4.6);c.fillStyle='#10200a';circ(c,13,0,2.4);c.fillStyle='#eaff9a';circ(c,6,-5,1.5);circ(c,6,5,1.5);circ(c,3,0,1.3)});
SP.brute=mk(70,58,c=>{c.fillStyle='#0c1408';for(const[x,y]of[[-14,-21],[-14,21],[12,-21],[12,21]])ell(c,x,y,9,5);c.fillStyle='#16240e';ell(c,-2,0,26,19);c.fillStyle='#22380f';ell(c,6,0,17,15);
  c.fillStyle='#a4f04a';for(const sd of[-1,1])for(let i=0;i<4;i++)poly(c,[-18+i*8,sd*10,-14+i*8,sd*17,-10+i*8,sd*10]);
  c.fillStyle='#2c4a1a';ell(c,22,0,9,10);c.fillStyle='#eaff9a';for(const y of[-6,-2,2,6])circ(c,26,y,1.5);c.fillStyle='#f4ecd8';poly(c,[28,-7,33,-4,28,-2]);poly(c,[28,7,33,4,28,2])});
SP.sweeper=mk(42,42,c=>{c.strokeStyle='#c9dad6';c.lineWidth=3.2;c.lineCap='round';for(const[x,y]of[[12,12],[-12,12],[12,-12],[-12,-12]]){c.beginPath();c.moveTo(0,0);c.lineTo(x,y);c.stroke()}
  for(const[x,y]of[[12,12],[-12,12],[12,-12],[-12,-12]]){c.fillStyle='rgba(210,230,226,.26)';circ(c,x,y,7.5);c.fillStyle='#22302e';circ(c,x,y,2)}
  c.fillStyle='#0d1413';circ(c,0,0,9.5);c.fillStyle='#eef6f4';circ(c,0,0,8.5);c.fillStyle='#5fe0d0';c.beginPath();c.arc(0,0,6.4,0,TAU);c.arc(0,0,4.8,0,TAU,true);c.fill();c.fillStyle='#10100c';circ(c,2,0,3.6);c.fillStyle='#ffc832';circ(c,2.6,0,2)});
SP.hauler=mk(70,56,c=>{c.fillStyle='#16181a';rr(c,-27,-26,54,9,3);rr(c,-27,17,54,9,3);c.fillStyle='#3c4244';for(let x=-24;x<26;x+=5){c.fillRect(x,-26,1.6,9);c.fillRect(x,17,1.6,9)}
  c.fillStyle='#0d1413';rr(c,-25,-19.5,50,39,7);const g=c.createLinearGradient(0,-18,0,18);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#b9cdc8');c.fillStyle=g;rr(c,-24,-18.5,48,37,6);
  c.fillStyle='#5fe0d0';c.fillRect(-24,-4,48,8);c.fillStyle='#0d1413';c.font='700 7px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('W A R D',-3,.5);
  c.fillStyle='#d6e4e0';rr(c,-18,-14,16,8,2);rr(c,-18,6,16,8,2);c.fillStyle='#10100c';rr(c,12,-9,9,18,3);c.fillStyle='#ffc832';circ(c,17,0,3);
  c.fillStyle='#565e60';poly(c,[24,-16,34,-20,33,-13,26,-9]);poly(c,[24,16,34,20,33,13,26,9]);
  c.fillStyle='#ffc832';for(let i=0;i<4;i++)poly(c,[-24,-18+i*9.4,-21,-18+i*9.4,-24,-13.5+i*9.4])});
SP.contractor=mk(52,32,c=>{c.fillStyle='#090705';rr(c,-18,-14,11,6,2);rr(c,-18,8,11,6,2);rr(c,8,-14,11,6,2);rr(c,8,8,11,6,2);
  c.fillStyle='#0d1413';rr(c,-22,-11,44,22,7);const g=c.createLinearGradient(0,-10,0,10);g.addColorStop(0,'#fff');g.addColorStop(1,'#b9cdc8');c.fillStyle=g;rr(c,-21,-10,42,20,6);
  c.fillStyle='#5fe0d0';c.fillRect(-21,-1.5,42,3);c.fillStyle='#0b171a';rr(c,3,-8,9,16,2.5);c.fillStyle='#ff4d42';rr(c,-6,-8,3,7,1);c.fillStyle='#6fe6ff';rr(c,-6,1,3,7,1);c.fillStyle='#fffbe0';rr(c,18.5,-8,2.5,4,1);rr(c,18.5,4,2.5,4,1)});
SP.sentinel=mk(52,44,c=>{c.fillStyle='#0d1413';poly(c,[17,0,8.5,14.7,-8.5,14.7,-17,0,-8.5,-14.7,8.5,-14.7]);c.fillStyle='#e6f0ee';poly(c,[15,0,7.5,13,-7.5,13,-15,0,-7.5,-13,7.5,-13]);
  c.fillStyle='#5fe0d0';poly(c,[-15,0,-7.5,13,-5,10,-11,0,-5,-10,-7.5,-13]);c.fillStyle='#10100c';circ(c,0,0,8.5);c.fillStyle='#2a2f2e';rr(c,2,-3.2,20,6.4,2);c.fillStyle='#ff4d42';circ(c,0,0,4.2);c.fillRect(19,-3.2,3,6.4)});
SP.super=mk(100,100,c=>{const oct=r=>{const p=[];for(let i=0;i<8;i++){const a=i/8*TAU+TAU/16;p.push(Math.cos(a)*r,Math.sin(a)*r)}return p};
  c.fillStyle='#565e60';for(const[x,y]of[[30,30],[-30,30],[30,-30],[-30,-30]])circ(c,x,y,9);c.fillStyle='#5fe0d0';for(const[x,y]of[[30,30],[-30,30],[30,-30],[-30,-30]])circ(c,x,y,4);
  c.fillStyle='#0d1413';poly(c,oct(40));const g=c.createLinearGradient(0,-38,0,38);g.addColorStop(0,'#fff');g.addColorStop(1,'#a9c0ba');c.fillStyle=g;poly(c,oct(38));c.fillStyle='#5fe0d0';poly(c,oct(31));c.fillStyle='#e6f0ee';poly(c,oct(28.5));
  c.fillStyle='#07100f';circ(c,0,-2,22);c.strokeStyle='#5fe0d0';c.lineWidth=3.2;c.lineCap='round';c.beginPath();c.arc(0,-4,12,.25*Math.PI,.75*Math.PI);c.stroke();c.fillStyle='#5fe0d0';rr(c,-11,-12,7,3,1.5);rr(c,4,-12,7,3,1.5);
  c.fillStyle='#e9efe9';poly(c,[-7,21,0,29,7,21]);c.fillStyle='#5fe0d0';poly(c,[-2.4,24,2.4,24,4,36,0,40,-4,36])});
SP.cone=(()=>{const c=document.createElement('canvas');c.width=256;c.height=200;const x=c.getContext('2d'),g=x.createRadialGradient(0,100,4,0,100,250);g.addColorStop(0,'rgba(255,246,200,.5)');g.addColorStop(.4,'rgba(255,240,180,.16)');g.addColorStop(1,'rgba(255,240,180,0)');
  x.fillStyle=g;x.beginPath();x.moveTo(0,90);x.lineTo(256,0);x.lineTo(256,200);x.lineTo(0,110);x.closePath();x.fill();return c})();
const GROUND=(()=>{const n=768,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),rnd=mulberry(77);
  x.fillStyle='#1c1812';x.fillRect(0,0,n,n);
  for(let i=0;i<60;i++){const r=40+rnd()*110,px=r+rnd()*(n-2*r),py=r+rnd()*(n-2*r),g=x.createRadialGradient(px,py,0,px,py,r),d=rnd()<.5;g.addColorStop(0,d?'rgba(0,0,0,.28)':'rgba(120,96,60,.07)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(px-r,py-r,2*r,2*r)}
  for(let i=0;i<5200;i++){const l=rnd()<.5;x.fillStyle=l?`rgba(255,236,200,${.03+rnd()*.07})`:`rgba(0,0,0,${.12+rnd()*.25})`;const s=1+rnd()*2.4;x.fillRect(rnd()*n,rnd()*n,s,s)}
  x.lineCap='round';for(let i=0;i<22;i++){let px=60+rnd()*(n-120),py=60+rnd()*(n-120),a=rnd()*TAU;x.strokeStyle=`rgba(0,0,0,${.4+rnd()*.3})`;x.lineWidth=1+rnd()*1.6;x.beginPath();x.moveTo(px,py);
    for(let j=0;j<7;j++){a+=(rnd()-.5)*1.3;px=clamp(px+Math.cos(a)*(10+rnd()*20),8,n-8);py=clamp(py+Math.sin(a)*(10+rnd()*20),8,n-8);x.lineTo(px,py)}x.stroke()}
  x.fillStyle='rgba(255,236,200,.035)';x.fillRect(0,0,n,2);x.fillRect(0,0,2,n);x.fillRect(0,n/2,n,2);x.fillRect(n/2,0,2,n);
  x.fillStyle='rgba(0,0,0,.3)';x.fillRect(0,2,n,2);x.fillRect(2,0,2,n);x.fillRect(0,n/2+2,n,2);x.fillRect(n/2+2,0,2,n);return c})();
let VIG=null,EDGE={};
function mkEdge(k,inner){const c=document.createElement('canvas');c.width=64;c.height=112;const x=c.getContext('2d'),g=x.createRadialGradient(32,56,inner,32,56,72);g.addColorStop(0,rgb(k,0));g.addColorStop(1,rgb(k,1));x.fillStyle=g;x.fillRect(0,0,64,112);return c}
VIG=mkEdge('K',22);EDGE.A=mkEdge('A',26);EDGE.R=mkEdge('R',24);EDGE.Y=mkEdge('Y',26);
const FOG=[];for(let i=0;i<46;i++)FOG.push({x:Math.random(),y:Math.random(),l:.12+Math.random()*.3,s:.25+Math.random()*.6,w:1+Math.random()*2.5});

