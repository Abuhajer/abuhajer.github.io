'use strict';
const root=document.documentElement;
const toggle=document.getElementById('lang');
let lang='en';
function setLang(v){lang=v;root.lang=v;root.dir=v==='ar'?'rtl':'ltr';toggle.textContent=v==='ar'?'English':'العربية';toggle.setAttribute('aria-label',v==='ar'?'Switch to English':'التبديل إلى العربية');try{sessionStorage.setItem('preview-language',v)}catch{}}
try{if(sessionStorage.getItem('preview-language')==='ar')lang='ar'}catch{}
setLang(lang);toggle.addEventListener('click',()=>setLang(lang==='en'?'ar':'en'));
document.querySelectorAll('[data-choice]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));document.querySelectorAll('[data-panel]').forEach(p=>p.hidden=p.dataset.panel!==btn.dataset.choice)}));
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));document.querySelectorAll('[data-category]').forEach(c=>c.hidden=btn.dataset.filter!=='all'&&btn.dataset.filter!==c.dataset.category)}));
