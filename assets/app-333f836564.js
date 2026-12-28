'use strict';
const root=document.documentElement;
const toggle=document.getElementById('lang');
let lang='en';
function setLang(v){lang=v;root.lang=v;root.dir=v==='ar'?'rtl':'ltr';toggle.textContent=v==='ar'?'English':'العربية';toggle.setAttribute('aria-label',v==='ar'?'Switch to English':'التبديل إلى العربية');try{sessionStorage.setItem('preview-language',v)}catch{}}
try{if(sessionStorage.getItem('preview-language')==='ar')lang='ar'}catch{}
setLang(lang);toggle.addEventListener('click',()=>setLang(lang==='en'?'ar':'en'));
document.querySelectorAll('[data-choice]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));document.querySelectorAll('[data-panel]').forEach(p=>p.hidden=p.dataset.panel!==btn.dataset.choice)}));
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));document.querySelectorAll('[data-group]').forEach(c=>c.hidden=btn.dataset.filter!=='all'&&btn.dataset.filter!==c.dataset.group)}));

/* Motion is progressive enhancement; no content is hidden without support. */
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver' in window&&!reduceMotion.matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}
 }),{threshold:.08});
 document.querySelectorAll('.reveal').forEach(el=>{el.classList.add('motion-ready');observer.observe(el)});
}
document.querySelectorAll('[data-focus]').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('[data-focus]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
 document.querySelectorAll('[data-focus-panel]').forEach(panel=>panel.hidden=panel.dataset.focusPanel!==btn.dataset.focus);
 const diagram=document.querySelector('.diagram');
 if(diagram)diagram.dataset.active=btn.dataset.focus;
 const count=document.querySelector('.diagram-top > span:last-child');
 if(count)count.textContent='0'+(Number(btn.dataset.focus)+1)+' / 03';
}));
