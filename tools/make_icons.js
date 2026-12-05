#!/usr/bin/env node
// Draws the app icons from the game's own code-drawn rig sprite and writes them to icons/.
// Needs Playwright. Re-run only if the rig art or the icon design changes; the PNGs are committed.
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const root=path.join(__dirname,'..'),out=path.join(root,'icons');
// name, size in px, how much of the icon the rig may fill (maskable icons keep to the middle), rounded corners
const ICONS=[['icon-192.png',192,.78,true],['icon-512.png',512,.78,true],['icon-maskable-512.png',512,.56,false],['apple-touch-icon.png',180,.72,false]];
(async()=>{
  const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME,args:['--no-sandbox']}:{});
  const p=await b.newPage({viewport:{width:390,height:760}});
  await p.goto('file://'+path.join(root,'index.html'));await p.waitForTimeout(800);
  await p.click('[data-a="run"]');const src=await p.$eval('.rigc img',e=>e.src);
  fs.mkdirSync(out,{recursive:true});
  for(const[name,size,fill,round]of ICONS){
    const url=await p.evaluate(async({src,size,fill,round})=>{
      const img=new Image();img.src=src;await img.decode();
      const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d'),m=size/2;
      if(round){x.beginPath();x.roundRect(0,0,size,size,size*.2);x.clip()}
      x.fillStyle='#0c0a08';x.fillRect(0,0,size,size);
      const g=x.createRadialGradient(m,m,0,m,m,size*.62);g.addColorStop(0,'rgba(164,240,74,.55)');g.addColorStop(.55,'rgba(164,240,74,.14)');g.addColorStop(1,'rgba(164,240,74,0)');
      x.fillStyle=g;x.fillRect(0,0,size,size);
      x.strokeStyle='#ffc832';x.lineWidth=size*.035;x.setLineDash([size*.09,size*.06]);x.beginPath();x.arc(m,m,size*fill*.56,0,Math.PI*2);x.stroke();
      const w=size*fill,h=w*img.height/img.width;x.translate(m,m);x.rotate(-Math.PI/3);x.imageSmoothingQuality='high';x.drawImage(img,-w/2,-h/2,w,h);
      return c.toDataURL('image/png');
    },{src,size,fill,round});
    fs.writeFileSync(path.join(out,name),Buffer.from(url.split(',')[1],'base64'));console.log('icons/'+name,size+'px');
  }
  await b.close();
})().catch(e=>{console.error('make_icons: FAIL '+e);process.exit(1)});
