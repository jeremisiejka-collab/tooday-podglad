// Po odświeżeniu strona zawsze startuje od góry (poza linkiem do karty twórcy) i nie da się jej powiększać.
(()=>{try{history.scrollRestoration='manual'}catch(e){}
const top=()=>{const h=decodeURIComponent(location.hash.slice(1));if(h&&document.getElementById('karty-data')&&JSON.parse(document.getElementById('karty-data').textContent)[h])return;if(!location.hash)window.scrollTo(0,0)};
addEventListener('DOMContentLoaded',top);addEventListener('load',()=>{top();setTimeout(top,60)});addEventListener('pageshow',e=>e.persisted||top());
['gesturestart','gesturechange','gestureend'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
document.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
let last=0;document.addEventListener('touchend',e=>{const n=Date.now();if(n-last<300&&!e.target.closest('a,button,input,textarea,select'))e.preventDefault();last=n},{passive:false})})();
;(function(){var v=document.querySelectorAll('.studio-vid video');if(!v.length||!('IntersectionObserver'in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(e){var x=e.target;if(e.isIntersecting){var p=x.play();p&&p.catch&&p.catch(function(){})}else x.pause()})},{rootMargin:'200px'});v.forEach(function(x){io.observe(x)})})();
