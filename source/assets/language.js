'use strict';
(()=>{
 const root=document.documentElement;
 const read=()=>{try{return localStorage.getItem('camera.1.language')==='zh'}catch{return false}};
 let chinese=read();
 root.lang=chinese?'zh-CN':'en';
 function paint(){
  root.lang=chinese?'zh-CN':'en';
  for(const anchor of document.querySelectorAll('main a[href^="https://zxh748541.github.io/os-camera-class/"]')){
   const lesson=new URL(anchor.href);
   lesson.searchParams.set('ui',chinese?'zh':'en');
   anchor.href=lesson.href;
  }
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
