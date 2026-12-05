#!/usr/bin/env node
// Builds index.html from src/. The game is one closure, so "modules" are source files
// concatenated in the order below; a file may use anything declared in a file above it.
//   node tools/build.js            write index.html
//   node tools/build.js --check    fail if index.html is not what src/ builds (does not write)
const fs=require('fs'),path=require('path'),cp=require('child_process');
const ROOT=path.join(__dirname,'..'),SRC=path.join(ROOT,'src'),OUT=path.join(ROOT,'index.html');
// RULES: no DOM, runs headless in Node. Order matters.
const RULES=['base','tunables','text','state','world','enemies','rig','threats','weapons','sites','run'];
// VIEW: everything after the headless cut.
const VIEW=['base','sound','art','render','ui','debug','loop','install'];
const read=f=>fs.readFileSync(path.join(SRC,f),'utf8');
const files=[...RULES.map(n=>'rules/'+n+'.js'),...VIEW.map(n=>'view/'+n+'.js')];
// Every file under src/rules and src/view must be listed, so a new file cannot be silently left out.
for(const d of ['rules','view'])for(const f of fs.readdirSync(path.join(SRC,d)))if(f.endsWith('.js')&&!files.includes(d+'/'+f)){console.error('build: src/'+d+'/'+f+' is not in the order list in tools/build.js');process.exit(1)}
// Each file must parse on its own, so a syntax error is reported against the file it is in.
for(const f of files){try{cp.execFileSync(process.execPath,['--check',path.join(SRC,f)],{stdio:'pipe'})}catch(e){console.error('build: syntax error in src/'+f+'\n'+e.stderr);process.exit(1)}}
const script="(function(){\n'use strict';\n"+RULES.map(n=>read('rules/'+n+'.js')).join('')+'if(HEADLESS)return;\n'+VIEW.map(n=>read('view/'+n+'.js')).join('')+'})();\n';
const fill=(s,k,v)=>{const i=s.indexOf('{{'+k+'}}\n');if(i<0){console.error('build: src/page.html has no {{'+k+'}} line');process.exit(1)}return s.slice(0,i)+v+s.slice(i+k.length+5)};
let html=read('page.html');html=fill(html,'CSS',read('style.css'));html=fill(html,'MARKUP',read('markup.html'));html=fill(html,'SCRIPT',script);
if(process.argv.includes('--check')){
  if(!fs.existsSync(OUT)||fs.readFileSync(OUT,'utf8')!==html){console.error('build: index.html is not what src/ builds. Edit src/, then run: node tools/build.js');process.exit(1)}
  console.log('build: ok, index.html matches src/ ('+files.length+' script files)');
}else{fs.writeFileSync(OUT,html);console.log('build: wrote index.html, '+html.length+' bytes from '+files.length+' script files')}
