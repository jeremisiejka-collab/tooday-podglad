// Sekcja „Czym się zajmujemy”: obszary podświetlają się po kolei, a karta pod listą pokazuje opis.
// Rusza od pierwszego obszaru, gdy tylko sekcja pojawi się na ekranie; kursor lub stuknięcie wybiera obszar od razu.
(()=>{const box=document.querySelector('[data-areas]'),tile=document.querySelector('.area-tile');if(!box||!tile)return;
const items=[...box.querySelectorAll('[data-area]')],num=tile.querySelector('.area-num'),title=tile.querySelector('.area-title'),desc=tile.querySelector('.area-desc'),bar=tile.querySelector('.area-bar i');
const STEP=1800,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover: hover) and (pointer: fine)').matches;
let cur=0,timer=0,visible=false,held=false;
const pad=n=>String(n).padStart(2,'0');
const show=k=>{items[cur].classList.remove('on');cur=k;const a=items[k];a.classList.add('on');
 num.textContent=pad(k+1);title.textContent=a.dataset.title;desc.textContent=a.dataset.desc;
 tile.classList.remove('swap');void tile.offsetWidth;tile.classList.add('swap')};
const run=()=>{if(reduce||!bar)return;bar.getAnimations().forEach(x=>x.cancel());bar.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:STEP,easing:'linear',fill:'forwards'})};
const stop=()=>{clearInterval(timer);timer=0;bar?.getAnimations().forEach(x=>x.cancel())};
const start=()=>{if(timer||held||!visible||document.hidden)return;run();timer=setInterval(()=>{show((cur+1)%items.length);run()},STEP)};
new IntersectionObserver(([e])=>{const was=visible;visible=e.isIntersecting;if(visible&&!was){stop();show(0);start()}else if(!visible)stop()},{threshold:.4}).observe(box);
document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
items.forEach((a,k)=>{
 if(fine){a.addEventListener('pointerenter',()=>{held=true;stop();show(k)});a.addEventListener('pointerleave',()=>{held=false;setTimeout(start,1200)})}
 else a.addEventListener('click',e=>{if(cur!==k){e.preventDefault();stop();show(k);setTimeout(start,3500)}});
 a.addEventListener('focus',()=>{stop();show(k)})});
})();
