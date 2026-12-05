#!/usr/bin/env node
// Browser smoke test: boot, start a run, let the bot drive, fail on any page error.
// Needs Playwright (npm i -D playwright). Set CHROME=/path/to/chrome to use a system browser.
const path=require('path');const {chromium}=require('playwright');
(async()=>{
  const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME,args:['--no-sandbox']}:{});
  const p=await b.newPage({viewport:{width:390,height:760}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(1500);
  if(await p.$('[data-a="skip"]'))await p.click('[data-a="skip"]');
  await p.click('[data-a="run"]');await p.click('[data-a="go"]');await p.evaluate(()=>{__SUMP.S.bot=true});
  for(let i=0;i<24;i++){await p.waitForTimeout(500);if(await p.evaluate(()=>__SUMP.S.state)==='levelup')await p.click('.card')}
  const r=await p.evaluate(()=>({kills:__SUMP.S.kills,t:__SUMP.S.t,state:__SUMP.S.state,sw:document.documentElement.scrollWidth}));
  // debug tools: backquote opens the overlay, TUNE opens the panel, a slider writes to T
  await p.keyboard.press('Backquote');await p.waitForTimeout(400);const dbg=await p.textContent('.dbg pre');
  await p.click('.dbg .dbgbtn');const rows=await p.$$eval('.dbgrow',x=>x.length);
  await p.$eval('.dbgrow input',el=>{el.value=+el.max;el.dispatchEvent(new Event('input',{bubbles:true}))});
  const tuned=await p.evaluate(()=>{const D=__SUMP.view.DBG,k=Object.keys(D.base)[0];return __SUMP.T[k]===D.base[k]*3});
  await b.close();
  const fail=[];if(errs.length)fail.push('page errors: '+errs.join(' ; '));if(!(r.kills>0))fail.push('no kills after 12s');if(!(r.t>5))fail.push('game clock did not advance');if(r.sw>390)fail.push('page scrolls sideways ('+r.sw+'px)');
  if(!/seed/.test(dbg)||!/fps/.test(dbg))fail.push('debug overlay did not show');if(!(rows>20))fail.push('tuning panel has '+rows+' sliders');if(!tuned)fail.push('a slider did not change T');
  if(fail.length){console.error('smoke: FAIL\n  '+fail.join('\n  '));process.exit(1)}
  console.log('smoke: ok ('+r.kills+' kills in '+r.t.toFixed(0)+'s, state '+r.state+')');
})().catch(e=>{console.error('smoke: FAIL '+e);process.exit(1)});
