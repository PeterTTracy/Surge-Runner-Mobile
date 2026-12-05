let META={bank:0,up:{plate:0,engine:0,turret:0,magnet:0,head:0,ins:0},best:{surge:0,out:0},runs:0,muted:false,shake:true,seen:false,ledger:0,rig:'garage',gunk:0,tips:{},fg:{},intro:false};
let S=null,R=Math.random;
let FXMAX=420;

const clamp=(v,a,b)=>v<a?a:v>b?b:v;
function angd(a,b){let d=a-b;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;return d}
function hash2(x,y){let h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263))^0x5bd1e995;h=Math.imul(h^(h>>>13),1274126177);return(h^(h>>>16))>>>0}
function mulberry(a){return function(){a=(a+0x6D2B79F5)|0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function wpick(tbl){let s=0;for(const t of tbl)s+=t[1];let x=R()*s;for(const t of tbl){x-=t[1];if(x<=0)return t[0]}return tbl[0][0]}
const need=L=>Math.floor(4+L*3+L*L*.4);
const garageCost=(k,l)=>Math.round((k==='head'?120:40)*Math.pow(l+1,1.6));

function sfx(){} function vib(){}            // the view swaps these in
function toast(s,cls,dur,small){if(S.toasts.length<5)S.toasts.push({s,cls:cls||'',dur:dur||2.4,small:small||''})}
function banner(s,col){S.banner={s,col}}
function label(x,y,s,col,size){if(S.texts.length<40)S.texts.push({x,y,s,life:.8,max:.8,col,size,big:1})}
function part(x,y,vx,vy,life,size,col,k){if(S.parts.length<FXMAX)S.parts.push({x,y,vx,vy,life,max:life,size,col,k:k||0})}
function burst(x,y,col,n,spd,size,life,k){for(let i=0;i<n;i++){const a=Math.random()*TAU,s=spd*(.25+Math.random()*.75);part(x,y,Math.cos(a)*s,Math.sin(a)*s,life*(.5+Math.random()*.5),size*(.5+Math.random()),col,k)}}
function ring(x,y,r0,r1,life,col,w){if(S.rings.length<40)S.rings.push({x,y,r0,r1,life,max:life,col,w:w||3})}
function bolt(x1,y1,x2,y2,col){if(S.bolts.length>36)return;const n=Math.max(2,Math.floor(Math.hypot(x2-x1,y2-y1)/22)),p=[x1,y1];for(let i=1;i<n;i++){const t=i/n;p.push(x1+(x2-x1)*t+(Math.random()-.5)*20,y1+(y2-y1)*t+(Math.random()-.5)*20)}p.push(x2,y2);S.bolts.push({p,life:.2,max:.2,col})}

function rollContracts(){const a=Math.floor(Math.random()*CONTRACTS.length);let b=Math.floor(Math.random()*(CONTRACTS.length-1));if(b>=a)b++;return[a,b]}
function tip(k,s,cls,dur,small){if(!S||S.mode!=='run'||META.tips[k])return;META.tips[k]=1;toast(s,cls,dur,small)}
function newRun(o){
  o=o||{};const seed=(o.seed!==undefined?o.seed:(Date.now()^(Math.random()*2**31)))>>>0;
  R=mulberry(seed);
  const rk=o.rig&&RIGS[o.rig]?o.rig:RIGS[META.rig]?META.rig:'garage',rg=RIGS[rk];
  const max=rg.hull+15*META.up.plate,ra=R()*TAU,sa=ra+Math.PI+(R()-.5)*1.6;
  S={mode:o.demo?'demo':'run',state:'play',t:0,seed,rk,viewR:o.viewR||480,bot:!!o.bot,
    rig:{x:0,y:0,vx:0,vy:0,a:-Math.PI/2,hull:max,max,inv:1.2,red:0,hurtT:0,mf:0,ta:-Math.PI/2,sp:0,lat:0,th:0,pool:0,trail:0,w:null},
    input:{x:0,y:0,mag:0},level:0,xp:0,need:need(0),haul:0,cans:0,wt:0,dumpCd:0,kills:0,combo:0,comboT:0,bestCombo:0,surge:0,heat:0,charge:.4,pickN:0,
    w:{},evo:{},slots:0,wlv:0,up:{turret:rk==='proxy'?2:1,plate:0,magnet:0,engine:0},cd:{turret:.3,arc:1,pulse:1.5,mortar:1,spill:.6},orbA:0,buildV:0,fullCd:0,
    en:[],bul:[],ebul:[],picks:[],zones:[],mort:[],rq:[],rivals:[],apools:[],
    parts:[],texts:[],bolts:[],rings:[],skids:[],splats:[],toasts:[],banner:null,
    cells:{},pumps:{},drained:0,tanks:0,stackDone:0,gunk:0,gunkDropped:0,burnt:0,
    ramp:{x:Math.cos(ra)*760,y:Math.sin(ra)*760,prog:0,hot:0,left:0},stack:{x:Math.cos(sa)*2500,y:Math.sin(sa)*2500,prog:0,dr:false,woke:false,left:4,guards:[],a:R()*TAU},
    spawnT:1,wardT:7,rivalT:26,bossDone:{},boss:null,
    shake:0,hitstop:0,flash:0,flashCol:'W',pendingLv:META.up.head|0,choices:null,react:{det:0,tar:0,wire:0,full:0},
    contract:null,over:null,endT:0,cam:{x:0,y:0},hint:0};
  const ci=o.contract!==undefined?o.contract:Math.floor(R()*CONTRACTS.length),c=CONTRACTS[ci];S.contract={k:c.k,n:c.n,pay:c.pay,s:c.s(c.n)};
  if(!o.demo){banner('GO DEEP','Y');for(let i=0;i<7;i++){const a=-Math.PI/2+(R()-.5)*1.5;spawn('tick',Math.cos(a)*(230+R()*120),Math.sin(a)*(230+R()*120))}}
  if(o.demo){const ks=Object.keys(RIGS);S.rk=ks[Math.floor(Math.random()*ks.length)];S.w={arc:2,burner:2,spill:2,mortar:1};S.slots=4;S.wlv=7;S.surge=2.2;S.heat=2.4;S.pendingLv=0;S.up.turret=3}
  return S;
}
function contractProg(){const c=S.contract;switch(c.k){case'pumps':return S.drained;case'surge':return Math.floor(S.surge);case'kills':return S.kills;case'react':return S.react.det+S.react.tar+S.react.wire+S.react.full;case'haul':return S.haul;case'cans':return S.cans;case'stack':return S.stackDone;case'tank':return S.tanks;case'cool':return S.heat<2?1:0}return 0}

