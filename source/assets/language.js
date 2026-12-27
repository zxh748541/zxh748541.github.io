'use strict';
(()=>{
 const root=document.documentElement;
 const read=()=>{try{return localStorage.getItem('camera.1.language')==='zh'}catch{return false}};
 let chinese=read();
 root.lang=chinese?'zh-CN':'en';
 function paint(){
  root.lang=chinese?'zh-CN':'en';
  renderChoices();
  const btn=document.getElementById('switchLanguage');
  btn.textContent=chinese?'English':'中文';
  btn.setAttribute('aria-label',chinese?'Switch to English':'切换到中文');
  const input=document.getElementById('filter');
  if(input){input.placeholder=chinese?'搜索笔记':'Search notes';input.setAttribute('aria-label',input.placeholder)}
  for(const time of document.querySelectorAll('time[datetime]')){
   time.textContent=new Date(time.dateTime+'T12:00:00Z').toLocaleDateString(chinese?'zh-CN':'en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
  }
  const cover=document.querySelector('.hero img');
  if(cover)cover.alt=chinese?'相机内部的芯片和存储器':'A diagram of a camera with a processor and memory';
  const page=document.querySelector('main h1')?.innerText;
  const brand=document.querySelector('.brand')?.innerText;
  document.title=(!cover&&page?page+' · ':'')+brand+' · Camera Lab';
 }
 document.addEventListener('DOMContentLoaded',()=>{
  paint();document.getElementById('switchLanguage').onclick=()=>{
   chinese=!chinese;
   try{localStorage.setItem('camera.1.language',chinese?'zh':'en')}catch{}
   paint()
  };
  window.addEventListener('storage',e=>{if(e.key==='camera.1.language'){chinese=read();paint()}});
  window.addEventListener('pageshow',e=>{if(e.persisted){chinese=read();paint()}});
 })
})();

/* Player choices */
let player='campus';
try{if(localStorage.getItem('notes.player')==='github')player='github'}catch{}
function renderChoices(){
 const choice=document.querySelector('.playback');
 if(!choice)return;
 const lang=document.documentElement.lang==='zh-CN'?'zh':'en';
 choice.setAttribute('aria-label',lang==='zh'?'视频线路':'Video source');
 const host=player==='campus'?'https://camera-lab-teaching-notes.humanemuffin10.chatgpt.site':'https://zxh748541.github.io';
 for(const anchor of document.querySelectorAll('main a[href*="/os-camera-class/"]')){
  const link=new URL(anchor.href);
  anchor.href=host+'/os-camera-class/?v=6&ui='+lang+link.hash
 }
 for(const button of choice.querySelectorAll('button')){
  button.setAttribute('aria-pressed',String(button.dataset.player===player));
  button.onclick=()=>{
   player=button.dataset.player;
   try{localStorage.setItem('notes.player',player)}catch{}
   renderChoices()
  }
 }
}
