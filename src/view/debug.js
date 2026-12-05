/* ---------- debug tools: off by default, cost nothing until opened ---------- */
// Backquote key or a three-finger tap toggles the overlay. Its TUNE button opens the tuning panel.
// The panel edits T in place. It never saves, so a reload restores the shipped numbers.
const DBG={on:false,panel:false,fps:60,acc:0,box:null,txt:null,sheet:null,rows:{},base:Object.assign({},T)};
function dbgEl(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e}
function dbgBuild(){
  const box=dbgEl('div','dbg');DBG.txt=dbgEl('pre');
  const tune=dbgEl('button','dbgbtn','TUNE');tune.addEventListener('click',()=>dbgPanel(!DBG.panel));
  box.append(DBG.txt,tune);game.append(box);DBG.box=box;
}
function dbgToggle(){
  if(!DBG.box)dbgBuild();
  DBG.on=!DBG.on;DBG.box.hidden=!DBG.on;DBG.acc=1;
  if(!DBG.on)dbgPanel(false);
}
// Called once per frame from frame(). Does nothing unless the overlay is open; redraws the text four times a second.
function dbgFrame(raw){
  if(!DBG.on)return;
  if(raw>0&&raw<1)DBG.fps+=(1/raw-DBG.fps)*.1;
  DBG.acc+=raw;if(DBG.acc<.25)return;DBG.acc=0;
  DBG.txt.textContent=S?
    'fps    '+DBG.fps.toFixed(0)+'\n'+
    'seed   '+S.seed+'\n'+
    'state  '+S.mode+'/'+S.state+'\n'+
    'surge  '+S.surge.toFixed(2)+'\n'+
    'heat   '+S.heat.toFixed(2)+'\n'+
    'enemy  '+S.en.length+'\n'+
    'cargo  '+Math.round(S.wt*100)+'% ('+S.haul+' scrap, '+S.cans+' cans)'
    :'fps    '+DBG.fps.toFixed(0);
}
function dbgChanged(){const o={};for(const k in DBG.base)if(T[k]!==DBG.base[k])o[k]=T[k];return o}
function dbgFmt(v){return String(+v.toPrecision(4))}
function dbgSet(k,v){
  const d=DBG.base[k];v=Math.abs(v-d)<=1e-9*Math.max(1,Math.abs(d))?d:+v.toPrecision(6);   // snap back to the shipped value; trim float noise
  T[k]=v;const row=DBG.rows[k];row.val.textContent=dbgFmt(v);row.el.classList.toggle('chg',v!==DBG.base[k]);
  if(+row.sl.value!==v)row.sl.value=v;
}
function dbgBuildPanel(){
  const sheet=dbgEl('div','dbgsheet');
  const head=dbgEl('div','dbghead');
  const copy=dbgEl('button','dbgbtn','COPY CHANGES'),reset=dbgEl('button','dbgbtn','RESET'),close=dbgEl('button','dbgbtn','CLOSE');
  const out=dbgEl('textarea','dbgout');out.readOnly=true;out.hidden=true;out.rows=3;
  copy.addEventListener('click',()=>{
    const json=JSON.stringify(dbgChanged(),null,1);out.value=json;out.hidden=false;
    const done=()=>{copy.textContent='COPIED';setTimeout(()=>{copy.textContent='COPY CHANGES'},1200)};
    // The text box stays visible either way, so the values can be copied by hand if the clipboard is blocked.
    try{navigator.clipboard.writeText(json).then(done,()=>{out.select()})}catch(e){out.select()}
  });
  reset.addEventListener('click',()=>{for(const k in DBG.base)dbgSet(k,DBG.base[k]);out.hidden=true});
  close.addEventListener('click',()=>dbgPanel(false));
  head.append(copy,reset,close);
  const list=dbgEl('div','dbglist');
  for(const k in DBG.base){
    const d=DBG.base[k];if(typeof d!=='number')continue;
    // Slider range: zero to three times the shipped value, in steps of a hundredth of it (steps of one for whole numbers of ten or more).
    const whole=Number.isInteger(d)&&d>=10,step=whole?1:d/100||.01;
    const el=dbgEl('label','dbgrow'),name=dbgEl('span','dbgname',k),sl=dbgEl('input'),val=dbgEl('span','dbgval',dbgFmt(d));
    sl.type='range';sl.min=0;sl.max=d?d*3:1;sl.step=step;sl.value=d;
    sl.addEventListener('input',()=>dbgSet(k,+sl.value));
    el.append(name,sl,val);list.append(el);DBG.rows[k]={el,sl,val};
  }
  sheet.addEventListener('keydown',e=>{if(e.code!=='Backquote')e.stopPropagation()});   // arrow keys move the sliders, not the rig
  sheet.append(head,out,list);game.append(sheet);DBG.sheet=sheet;
}
function dbgPanel(open){
  if(open&&!DBG.sheet)dbgBuildPanel();
  DBG.panel=open;if(DBG.sheet)DBG.sheet.hidden=!open;
  if(open)pause();          // sliders need the thumb, so the run waits
}
document.addEventListener('keydown',e=>{if(e.code==='Backquote'){e.preventDefault();dbgToggle()}});
document.addEventListener('touchstart',e=>{if(e.touches.length===3)dbgToggle()},{passive:true});
