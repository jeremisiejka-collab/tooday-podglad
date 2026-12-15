// Karta twórcy: kliknięcie w kartę na liście (albo wejście z linkiem #nazwa) otwiera kartę ze zdjęciami i opisem.
(()=>{const raw=document.getElementById('karty-data'),sheet=document.getElementById('karta');if(!raw||!sheet)return;
const D=JSON.parse(raw.textContent),$=s=>sheet.querySelector(s),track=$('.sh-track'),dots=$('.sh-dots'),gal=$('.sh-gal');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
let open=null,lastFocus=null,pushed=false;
const fill=slug=>{const p=D[slug];
 $('.sh-kind').textContent=[p.kind,p.cat].filter(Boolean).join(' · ');
 $('.sh-name').textContent=p.name;
 $('.sh-stats').innerHTML=p.stats.map(([v,l])=>`<div><dd>${esc(v)}</dd><dt>${esc(l)}</dt></div>`).join('');
 $('.sh-desc').textContent=p.opis||'';
 const f=[['Tematyka',p.tematyka],['Platformy',(p.platformy||[]).join(', ')],['Działa od',p.od]].filter(x=>x[1]);
 $('.sh-facts').innerHTML=f.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
 $('.sh-facts').hidden=!f.length;
 $('.sh-links').innerHTML=p.links.map(l=>`<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}<span>${esc(l.handle)}</span></a>`).join('');
 track.innerHTML=p.photos.map((ph,i)=>`<img src="${esc(ph.src)}" srcset="${esc(ph.srcset)}" sizes="(max-width: 820px) 100vw, 520px" alt="${esc(p.name)}${p.photos.length>1?`, zdjęcie ${i+1}`:''}" decoding="async">`).join('');
 dots.innerHTML=p.photos.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('');
 gal.classList.toggle('single',p.photos.length<2);track.scrollLeft=0};
const idx=()=>Math.round(track.scrollLeft/Math.max(1,track.clientWidth));
track.addEventListener('scroll',()=>{const k=idx();[...dots.children].forEach((d,i)=>d.classList.toggle('on',i===k))},{passive:true});
const go=d=>{const n=track.children.length;if(n<2)return;const k=(idx()+d+n)%n;track.scrollTo({left:k*track.clientWidth,behavior:'smooth'})};
$('.sh-prev').addEventListener('click',()=>go(-1));$('.sh-next').addEventListener('click',()=>go(1));
const show=(slug,push)=>{if(!D[slug])return;fill(slug);open=slug;lastFocus=document.activeElement;
 if(push&&location.hash!=='#'+slug){history.pushState({karta:slug},'','#'+slug);pushed=true}
 sheet.hidden=false;document.documentElement.classList.add('sheet-open');
 requestAnimationFrame(()=>requestAnimationFrame(()=>sheet.classList.add('is-in')));$('.sh-x').focus({preventScroll:true})};
const hide=fromHistory=>{if(!open)return;const was=open;open=null;sheet.classList.remove('is-in');document.documentElement.classList.remove('sheet-open');
 setTimeout(()=>{if(!open)sheet.hidden=true},420);
 if(!fromHistory){pushed?history.back():history.replaceState(null,'',location.pathname+location.search);pushed=false}
 const card=document.getElementById(was);(lastFocus&&lastFocus.isConnected?lastFocus:card?.querySelector('.pc-hit'))?.focus({preventScroll:true})};
document.querySelectorAll('.pc-hit').forEach(b=>b.addEventListener('click',()=>show(b.dataset.open,true)));
sheet.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>hide(false)));
addEventListener('keydown',e=>{if(!open)return;if(e.key==='Escape')hide(false);if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1);
 if(e.key==='Tab'){const f=[...sheet.querySelectorAll('button:not([hidden]),a[href]')].filter(x=>x.offsetParent);if(!f.length)return;const a=f[0],z=f[f.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
addEventListener('popstate',()=>{const s=location.hash.slice(1);if(D[s]){pushed=false;s!==open&&show(s,false)}else hide(true)});
// wejście z linkiem (np. z kafelka na stronie głównej): przewiń do karty i ją otwórz
const start=decodeURIComponent(location.hash.slice(1));if(D[start]){document.getElementById(start)?.scrollIntoView({block:'center'});setTimeout(()=>show(start,false),350)}
})();
