const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const icons={next:'M4 12h16m-7-7 7 7-7 7',menu:'M3 8h18M3 16h18',x:'M5 5l14 14M19 5 5 19',up:'M5 19 19 5H6m13 0v13',down:'M12 4v16m-7-7 7 7 7-7',play:'M6 4v16l14-8z',pause:'M8 5v14M16 5v14',mix:'M3 7h2q3 0 6 5t7 5h3m-4-4 4 4-4 4M3 17h2q2 0 4-3m5-5q2-2 4-2h3m-4-4 4 4-4 4',tick:'M4 12l5 5 11-11',plus:'M4 12h16M12 4v16',minus:'M4 12h16',sound:'M3 9h5l5-5v16l-5-5H3zM17 8q4 4 0 8'};
const icon=n=>'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="'+icons[n]+'"/></svg>';
all('[data-i]').forEach(e=>e.innerHTML=icon(e.dataset.i));const menu=$('.menu');
function closeMenu(){document.body.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.innerHTML=icon('menu')}
menu.onclick=()=>{if(document.body.classList.contains('open'))closeMenu();else{document.body.classList.add('open');menu.setAttribute('aria-expanded','true');menu.innerHTML=icon('x')}};
document.addEventListener('click',e=>{if(!e.composedPath().includes(menu))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
all('dialog').forEach(d=>{d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.x'))d.close()});d.addEventListener('close',()=>document.body.style.overflow='')});
function openDialog(d){closeMenu();d.showModal();document.body.style.overflow='hidden'}
const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');obs.unobserve(e.target)}}),{threshold:.06});
if(!reduce)document.body.classList.add('js');all('.reveal').forEach(el=>obs.observe(el));
let paused=reduce;
function setPause(v){paused=v;document.body.classList.toggle('paused',v);$('.pause').innerHTML=icon(v?'play':'pause');$('.pause').setAttribute('aria-label',v?'Play animation':'Pause animation')}
$('.pause').onclick=()=>setPause(!paused);setPause(paused);
