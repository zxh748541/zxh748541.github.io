const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root='public';
const files=fs.readdirSync(root,{recursive:true}).map(s=>s.replaceAll('\\','/'));
for(const target of ['index.html','course/index.html','labs/index.html','assets/blog.css','assets/find.js','assets/camera.svg','atom.xml'])assert(files.includes(target),target);
let count=0;
for(const f of files.filter(x=>x.endsWith('.html'))){
 const html=fs.readFileSync(path.join(root,f),'utf8');
 for(const m of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)){
  let url=decodeURIComponent(m[1].split(/[?#]/)[0].slice(1));
  if(!url||url.endsWith('/'))url+='index.html';
  assert(files.includes(url),f+' link to '+url)
 }
 if(f.startsWith('notes/'))count++
}
console.log('Verified '+count+' posts and site navigation.');
