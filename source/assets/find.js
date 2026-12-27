'use strict';
const search=document.querySelector('#filter'),list=document.querySelector('.posts'),entries=Array.from(list.children);
document.querySelector('#searchBox').hidden=false;
function refresh(){
 const words=search.value.toLowerCase().trim().split(/\s+/);
 const matches=entries.filter(a=>words.every(w=>a.textContent.toLowerCase().includes(w)));
 list.replaceChildren(...matches);
 document.getElementById('empty').hidden=!!matches.length
}
search.addEventListener('input',refresh);
refresh();
