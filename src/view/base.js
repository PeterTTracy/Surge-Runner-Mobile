
/* =====================================================================
   VIEW. Reads S, paints it, turns thumbs into input.
   ===================================================================== */
const $=id=>document.getElementById(id);
const game=$('game'),cv=$('cv'),ctx=cv.getContext('2d'),$hud=$('hud'),$scr=$('scr');
const V={w:0,h:0,dpr:1,maxDpr:2,scale:1,slow:0};
const UI={shown:'',toastT:0,last:{},keys:{},stick:{id:null,ox:0,oy:0,x:0,y:0}};
UI.tags={};
const MKEY='sump-surge-runner-v1';
function saveMeta(){try{localStorage.setItem(MKEY,JSON.stringify(META))}catch(e){}}
try{const m=JSON.parse(localStorage.getItem(MKEY));if(m&&m.up){META=Object.assign(META,m,{up:Object.assign(META.up,m.up),best:Object.assign(META.best,m.best||{})})}}catch(e){}
try{if(!localStorage.getItem(MKEY)&&matchMedia('(prefers-reduced-motion:reduce)').matches)META.shake=false}catch(e){}

