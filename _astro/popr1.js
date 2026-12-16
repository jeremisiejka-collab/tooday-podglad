// Po odświeżeniu strona zawsze startuje od góry (poza linkiem do karty twórcy) i nie da się jej powiększać.
(()=>{try{history.scrollRestoration='manual'}catch(e){}
const nav=(performance.getEntriesByType&&performance.getEntriesByType('navigation')[0])||{};
// Odświeżenie: zawsze góra strony, bez kotwicy w adresie.
if(nav.type==='reload'&&location.hash){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
const isCard=h=>{const d=document.getElementById('karty-data');try{return !!(d&&JSON.parse(d.textContent)[h])}catch(e){return false}};
const sec=h=>{if(!h||isCard(h))return null;const el=document.getElementById(h);return el&&el.matches('section,.band,[data-header],footer')?el:null};
const rad=el=>parseFloat(getComputedStyle(el).borderTopLeftRadius)||0;
const yOf=el=>el.getBoundingClientRect().top+scrollY+rad(el);
const goTo=(el,smooth)=>{const y=yOf(el),L=window.__lenis;if(smooth&&L){L.scrollTo(y,{duration:1.1,force:true})}else{if(L)L.scrollTo(y,{immediate:true,force:true});window.scrollTo(0,y)}};
let arrived=false;
const top=()=>{const h=decodeURIComponent(location.hash.slice(1));if(h&&isCard(h))return;const el=sec(h);
 if(el){goTo(el,false);if(!arrived){arrived=true;setTimeout(()=>{goTo(el,false);try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}},350)}return}
 window.scrollTo(0,0);window.__lenis&&window.__lenis.scrollTo(0,{immediate:true,force:true})};
addEventListener('DOMContentLoaded',top);addEventListener('load',()=>{top();setTimeout(top,60)});addEventListener('pageshow',e=>e.persisted||0);
// Kliknięcie w kategorię na tej samej stronie: przewiń tak, żeby sekcja wypełniała cały ekran.
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href*="#"]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey)return;let u;try{u=new URL(a.href)}catch(_){return}
 if(u.pathname.replace(/\/$/,'')!==location.pathname.replace(/\/$/,''))return;const el=sec(decodeURIComponent(u.hash.slice(1)));if(!el)return;e.preventDefault();setTimeout(()=>goTo(el,true),30)},true);
['gesturestart','gesturechange','gestureend'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
document.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
let last=0;document.addEventListener('touchend',e=>{const n=Date.now();if(n-last<300&&!e.target.closest('a,button,input,textarea,select'))e.preventDefault();last=n},{passive:false})})();
;(function(){var v=document.querySelectorAll('.studio-vid video');if(!v.length||!('IntersectionObserver'in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(e){var x=e.target;if(e.isIntersecting){var p=x.play();p&&p.catch&&p.catch(function(){})}else x.pause()})},{rootMargin:'200px'});v.forEach(function(x){io.observe(x)})})();
