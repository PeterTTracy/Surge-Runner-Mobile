/* ---------- sound: all synthesised, nothing to download ---------- */
const AU={ctx:null,out:null,noise:null,last:{},musT:0,step:0};
function auInit(){
  if(AU.ctx){if(AU.ctx.state==='suspended')AU.ctx.resume();return}
  try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const a=AU.ctx=new C();AU.out=a.createGain();AU.out.gain.value=META.muted?0:.55;
    const comp=a.createDynamicsCompressor();AU.out.connect(comp);comp.connect(a.destination);
    const b=a.createBuffer(1,a.sampleRate,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AU.noise=b}catch(e){AU.ctx=null}
}
function tone(type,f0,f1,dur,vol,when){const a=AU.ctx,t=when||a.currentTime,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(AU.out);o.start(t);o.stop(t+dur+.02)}
function hiss(dur,vol,fc,when,type){const a=AU.ctx,t=when||a.currentTime,s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=AU.noise;f.type=type||'lowpass';f.frequency.value=fc;
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);g.connect(AU.out);s.start(t,Math.random()*.5,dur+.02)}
const GAP={shot:.07,kill:.04,pick:.035,coin:.05,ram:.06,zap:.09,boom:.07,pew:.1,hurt:.12,fire:.15,pulse:.1,glop:.2,thump:.1};
sfx=function(n,p){
  if(!AU.ctx||META.muted||!S||S.mode==='demo')return;const t=AU.ctx.currentTime;if(t-(AU.last[n]||0)<(GAP[n]||.03))return;AU.last[n]=t;
  try{switch(n){
    case'shot':tone('square',760,300,.05,.035);break;
    case'kill':hiss(.09,.13,1800);tone('triangle',240,90,.09,.07);break;
    case'pick':tone('sine',520+(p||0)*46,700+(p||0)*46,.07,.06);break;
    case'coin':tone('square',1180,1560,.06,.03);break;
    case'ram':hiss(.1,.16,900);tone('sawtooth',140,60,.1,.08);break;
    case'zap':tone('sawtooth',1500,180,.14,.06);hiss(.08,.05,5000,0,'highpass');break;
    case'boom':hiss(.34,.28,700);tone('sine',150,38,.32,.22);break;
    case'full':hiss(.9,.4,900);tone('sine',200,30,.8,.3);tone('sawtooth',80,640,.5,.08);break;
    case'pew':tone('square',420,210,.1,.035);break;
    case'hurt':hiss(.16,.24,500);tone('square',110,48,.18,.14);break;
    case'fire':hiss(.3,.14,1400);break;
    case'pulse':tone('sine',300,90,.2,.1);break;
    case'glop':tone('sine',180,70,.18,.08);break;
    case'thump':tone('sine',220,100,.1,.08);break;
    case'charge':tone('sawtooth',200,900,.9,.03);break;
    case'beam':hiss(.25,.2,3000,0,'highpass');tone('sawtooth',900,300,.25,.07);break;
    case'red':tone('sawtooth',90,520,.6,.12);hiss(.5,.14,2400);break;
    case'surge':tone('sawtooth',60,180,.7,.1);hiss(.8,.12,600);break;
    case'heal':tone('sine',440,880,.2,.08);break;
    case'lv':[0,4,7,12].forEach((s,i)=>tone('triangle',330*Math.pow(2,s/12),330*Math.pow(2,s/12),.16,.08,t+i*.06));break;
    case'pickc':tone('triangle',660,990,.14,.08);break;
    case'extract':[0,7,12,19].forEach((s,i)=>tone('square',262*Math.pow(2,s/12),262*Math.pow(2,s/12),.3,.06,t+i*.09));break;
    case'die':hiss(1.2,.4,500);tone('sawtooth',160,24,1.1,.22);break;
  }}catch(e){}
};
vib=function(ms){try{if(META.shake&&navigator.vibrate)navigator.vibrate(ms)}catch(e){}};
const BASS=[0,0,12,0,3,0,12,10,0,0,12,0,7,5,3,10];
function music(){
  if(!AU.ctx||META.muted||!S||S.mode!=='run'||S.state!=='play'){AU.musT=0;return}
  const a=AU.ctx,now=a.currentTime;if(AU.musT<now)AU.musT=now+.05;
  const lv=Math.min(10,S.surge),sd=60/(104+lv*5)/4;
  try{while(AU.musT<now+.18){const t=AU.musT,s=AU.step++%16;
    if(s%4===0||(lv>=4&&s===14))tone('sine',130,40,.16,.2,t);
    tone('sawtooth',55*Math.pow(2,BASS[s]/12),55*Math.pow(2,BASS[s]/12),sd*.9,S.rig.red>0?.07:.045,t);
    if(s%2===1)hiss(.03,lv>=2?.05:.03,7000,t,'highpass');
    if(lv>=3&&s%8===4)hiss(.12,.1,2200,t,'bandpass');
    AU.musT+=sd}}catch(e){}
}

