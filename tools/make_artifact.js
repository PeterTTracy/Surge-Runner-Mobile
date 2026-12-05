#!/usr/bin/env node
// Writes dist/artifact.html: the game as a Claude artifact fragment (no doctype/html/head/body, no host reset).
const fs=require('fs'),path=require('path');const root=path.join(__dirname,'..');
let s=fs.readFileSync(path.join(root,'index.html'),'utf8');
s=s.replace(/<!-- host-reset:start[\s\S]*?host-reset:end -->\n?/,'').replace(/<!-- install:start[\s\S]*?install:end -->\n?/,'').replace(/<!doctype html>\n?/i,'').replace(/<\/?html[^>]*>\n?/g,'').replace(/<\/?head>\n?/g,'').replace(/<\/?body>\n?/g,'')
 .replace(/<meta charset="utf-8">\n?/,'').replace(/<meta name="viewport"[^>]*>\n?/,'').replace(/<meta name="theme-color"[^>]*>\n?/,'');
fs.mkdirSync(path.join(root,'dist'),{recursive:true});fs.writeFileSync(path.join(root,'dist','artifact.html'),s.trim()+'\n');console.log('dist/artifact.html',s.length,'bytes');
