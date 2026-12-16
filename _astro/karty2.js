// Okno karty twórcy: galeria zdjęć, opis, linki, przejście do poprzedniej/następnej osoby.
// Otwiera się po kliknięciu karty albo z linku /tworcy#nazwa; wstecz, Esc lub przeciągnięcie w dół zamyka.
(()=>{const raw=document.getElementById('karty-data'),sheet=document.getElementById('karta');if(!raw||!sheet)return;
const D=JSON.parse(raw.textContent),$=s=>sheet.querySelector(s),panel=$('.sh-panel'),track=$('.sh-track'),dots=$('.sh-dots'),gal=$('.sh-gal'),count=$('.sh-count');
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
let open=null,lastFocus=null,pushed=false;
const HOME=!document.querySelector('.pcard'),slugOf=a=>decodeURIComponent((a.getAttribute('href')||'').split('#')[1]||'');
const order=()=>(HOME?[...document.querySelectorAll('#tworcy a[href*="/tworcy#"]')].map(slugOf):[...document.querySelectorAll('.pcard')].filter(c=>!c.hidden).map(c=>c.id)).filter((id,i,a)=>D[id]&&a.indexOf(id)===i);
const fill=slug=>{const p=D[slug];
 $('.sh-kind').textContent=p.kind;$('.sh-name').textContent=p.name;$('.sh-tema').textContent=p.tematyka||'';
 $('.sh-stats').innerHTML=p.stats.map(([v,l])=>`<div><dd>${esc(v)}</dd><dt>${esc(l)}</dt></div>`).join('');
 $('.sh-desc').textContent=p.opis||'';
 $('.sh-cta').href='mailto:kontakt@tooday.pl?subject='+encodeURIComponent('Zaproszenie do kampanii: '+p.name)+'&body='+encodeURIComponent('Cześć,\n\nchcemy porozmawiać o kampanii z udziałem: '+p.name+'.\n\nMarka:\nTermin:\nBudżet:\nKilka słów o pomyśle:\n');
 $('.sh-hl').innerHTML=(p.wyroznienia||[]).map(x=>`<li>${esc(x)}</li>`).join('');
 const f=[['Prawdziwe imię',p.cat],['Platformy',(p.platformy||[]).join(', ')],['Działa od',p.od]].filter(x=>x[1]);
 $('.sh-facts').innerHTML=f.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');$('.sh-facts').hidden=!f.length;
 $('.sh-links').innerHTML=p.links.map(l=>`<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}<span>${esc(l.handle)}</span></a>`).join('');
 track.innerHTML=p.photos.map((ph,i)=>`<img src="${esc(ph.src)}" ${ph.srcset?`srcset="${esc(ph.srcset)}" sizes="(max-width: 820px) 100vw, 540px"`:''} alt="${esc(p.name)}${p.photos.length>1?`, zdjęcie ${i+1}`:''}" decoding="async"${i?' loading="lazy"':''}>`).join('');
 dots.innerHTML=p.photos.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('');count.textContent=`1 / ${p.photos.length}`;
 gal.classList.toggle('single',p.photos.length<2);track.scrollLeft=0;$('.sh-info').scrollTop=0;panel.scrollTop=0;
 const o=order(),k=o.indexOf(slug),prev=o[(k-1+o.length)%o.length],next=o[(k+1)%o.length];
 $('.sh-prevp').dataset.go=prev;$('.sh-prevp b').textContent=D[prev]?.name||'';$('.sh-nextp').dataset.go=next;$('.sh-nextp b').textContent=D[next]?.name||'';
 panel.classList.remove('swap');void panel.offsetWidth;panel.classList.add('swap')};
const idx=()=>Math.round(track.scrollLeft/Math.max(1,track.clientWidth));
track.addEventListener('scroll',()=>{const k=idx();[...dots.children].forEach((d,i)=>d.classList.toggle('on',i===k));count.textContent=`${k+1} / ${track.children.length}`},{passive:true});
const go=d=>{const n=track.children.length;if(n<2)return;const k=(idx()+d+n)%n;track.scrollTo({left:k*track.clientWidth,behavior:'smooth'})};
$('.sh-prev').addEventListener('click',()=>go(-1));$('.sh-next').addEventListener('click',()=>go(1));
const show=(slug,push)=>{if(!D[slug])return;const first=!open;fill(slug);open=slug;
 if(first)lastFocus=document.activeElement;
 const url='#'+slug;if(push&&location.hash!==url){first?(history.pushState({karta:slug},'',url),pushed=true):history.replaceState({karta:slug},'',url)}
 if(first){sheet.hidden=false;document.documentElement.classList.add('sheet-open');requestAnimationFrame(()=>requestAnimationFrame(()=>sheet.classList.add('is-in')));$('.sh-x').focus({preventScroll:true})}
 document.getElementById(slug)?.scrollIntoView({block:'nearest'})};
const hide=fromHistory=>{if(!open)return;const was=open;open=null;sheet.classList.remove('is-in');sheet.style.removeProperty('--drag');document.documentElement.classList.remove('sheet-open');
 setTimeout(()=>{if(!open)sheet.hidden=true},500);
 if(!fromHistory){pushed?history.back():history.replaceState(null,'',location.pathname+location.search);pushed=false}
 (lastFocus&&lastFocus.isConnected?lastFocus:document.getElementById(was)?.querySelector('.pc-hit'))?.focus({preventScroll:true})};
document.querySelectorAll('.pc-hit').forEach(b=>b.addEventListener('click',()=>show(b.dataset.open,true)));
// strona główna: nazwisko w składzie i niebieska karta otwierają okno na miejscu
if(HOME){const byName={};Object.entries(D).forEach(([k,v])=>byName[v.name.trim().toLowerCase()]=k);
 document.querySelectorAll('#tworcy a[href*="/tworcy#"]').forEach(a=>{const k=slugOf(a);if(D[k])byName[a.textContent.trim().toLowerCase()]=k});
 addEventListener('click',e=>{if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;
  const a=e.target.closest?.('#tworcy a[href*="/tworcy#"]'),dock=e.target.closest?.('.is-dock');
  const k=a?slugOf(a):dock?byName[(dock.querySelector('.spot-name')?.textContent||'').trim().toLowerCase()]:null;
  if(!k||!D[k])return;e.preventDefault();e.stopPropagation();show(k,true)},true)}
sheet.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>hide(false)));
sheet.querySelectorAll('.sh-step button').forEach(b=>b.addEventListener('click',()=>show(b.dataset.go,true)));
addEventListener('keydown',e=>{if(!open)return;if(e.key==='Escape')hide(false);if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1);
 if(e.key==='Tab'){const f=[...sheet.querySelectorAll('button,a[href]')].filter(x=>x.offsetParent);if(!f.length)return;const a=f[0],z=f[f.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
addEventListener('popstate',()=>{const s=decodeURIComponent(location.hash.slice(1));if(D[s]){pushed=false;s!==open&&show(s,false)}else hide(true)});
// telefon: przeciągnięcie w dół za uchwyt albo zdjęcie zamyka okno
let y0=null,dy=0;
const down=e=>{if(!matchMedia('(max-width: 820px)').matches||panel.scrollTop>2)return;y0=e.touches[0].clientY;dy=0};
const move=e=>{if(y0===null)return;dy=Math.max(0,e.touches[0].clientY-y0);if(dy>6){sheet.classList.add('dragging');sheet.style.setProperty('--drag',dy+'px')}};
const up=()=>{if(y0===null)return;y0=null;sheet.classList.remove('dragging');if(dy>110)hide(false);else sheet.style.removeProperty('--drag')};
[$('.sh-grab'),gal].forEach(el=>{el.addEventListener('touchstart',down,{passive:true});el.addEventListener('touchmove',move,{passive:true});el.addEventListener('touchend',up)});
const start=decodeURIComponent(location.hash.slice(1));if(D[start]){document.getElementById(start)?.scrollIntoView({block:'center'});setTimeout(()=>show(start,false),350)}
})();
