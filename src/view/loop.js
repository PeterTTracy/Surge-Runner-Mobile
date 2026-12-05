let last=0;
function frame(ts){
  const raw=(ts-last)/1000||0,dt=Math.min(.034,raw);last=ts;
  if(S){
    if(S.mode==='run'&&UI.stick.id===null&&S.state==='play'){let x=0,y=0;for(const k in UI.keys)if(UI.keys[k]){x+=KM[k][0];y+=KM[k][1]}const m=Math.hypot(x,y);if(m){S.input.x=x/m;S.input.y=y/m;S.input.mag=1}else S.input.mag=0}
    update(dt);music();render();hud(dt);dbgFrame(raw);
    if(S.mode==='run'){if(S.state==='levelup'&&UI.shown!=='lv'){UI.stick.id=null;S.input.mag=0;vLevel()}
      if(S.state==='over'&&UI.overFor!==S){UI.overFor=S;saveMeta();vOver()}}
    // drop detail if a phone is struggling
    if(raw>.027&&raw<.2)V.slow++;else V.slow=Math.max(0,V.slow-.5);
    if(V.slow>90){V.slow=0;if(V.maxDpr>1.5){V.maxDpr=1.5;resize()}else if(V.maxDpr>1){V.maxDpr=1;resize()}else FXMAX=220}
  }
  requestAnimationFrame(frame);
}
function boot(){resize();startDemo();if(META.intro)vTitle();else{UI.ip=0;vIntro()}try{document.fonts&&document.fonts.load('30px "Rubik Spray Paint"');document.fonts&&document.fonts.load('20px "Saira Stencil One"')}catch(e){}requestAnimationFrame(frame)}
API.view={V,UI,startRun,ACT,DBG,dbgToggle,dbgPanel};
if(window.claude&&window.claude.hot&&window.claude.hot.ready)window.claude.hot.ready(boot);else boot();
