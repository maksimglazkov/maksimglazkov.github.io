const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],money=x=>x.toLocaleString('en-US',{style:'currency',currency:'USD'});
const paths={eye:'M2 12Q12 -4 22 12Q12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',hide:'M3 3l18 18M9 5q8-2 13 7l-3 4M5 8l-3 4q5 8 13 7',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',moon:'M21 14A9 9 0 0 1 10 3a9.4 9.4 0 1 0 11 11Z',menu:'M3 7h18M3 17h18',x:'M5 5l14 14M5 19 19 5',plus:'M4 12h16M12 4v16',info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 16v-4M12 8v.2',up:'M5 19 19 5H6m13 0v13',right:'M3 12h18m-7-7 7 7-7 7',left:'M21 12H3m7-7-7 7 7 7',down:'M12 3v18m-6-6 6 6 6-6',chevron:'M10 6l6 6-6 6'};
const icon=k=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
all('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
for(const [b,c,on,off,yes,no] of [['theme','light','moon','sun','Dark theme','Light theme'],['privacy','hidden','hide','eye','Show balances','Hide balances']]){
 $('#'+b).onclick=e=>{const v=document.body.classList.toggle(c);e.currentTarget.innerHTML=icon(v?on:off);e.currentTarget.setAttribute('aria-label',v?yes:no)}
}
function menu(v){document.body.classList.toggle('open',v);$('.menu').innerHTML=icon(v?'x':'menu');$('.menu').setAttribute('aria-expanded',v)}
$('.menu').onclick=()=>menu(!document.body.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.composedPath().includes($('.menu'))&&document.body.classList.contains('open'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const links=all('nav a');window.addEventListener('scroll',()=>{
 let n=0;links.forEach((a,i)=>{if($(a.hash).getBoundingClientRect().top<innerHeight*.4)n=i});if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)n=3;
 links.forEach((a,i)=>a.classList.toggle('active',n===i))
},{passive:true});
const dlg=$('dialog'),panel=$('#modal');
function show(title,body){panel.innerHTML='<h2>'+title+'</h2>'+body;if(!dlg.open){dlg.showModal();document.body.style.overflow='hidden'}dlg.scrollTop=0}
$('#close').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};dlg.onclose=()=>document.body.style.overflow='';
const detail=(label,value)=>'<div class="line"><span>'+label+'</span><b class="private">'+value+'</b></div>';
$('.avatar').onclick=()=>show('Demo workspace','<p>This local preview uses sample balances and transactions. Reload to reset the workspace.</p><a class="primary" href="case.html">Portfolio case '+icon('up')+'</a>');
$('#info').onclick=()=>show('Net profit','<p>Simulated net profit for the selected pair and time period. The percentage shows the change from the preceding period. Move across the chart or use the arrow keys to inspect a date.</p>');
$('#cap').onclick=()=>show('Bot capacity',detail('Demo limit','$24,000.00')+detail('Used','$16,400.01')+detail('Available','$7,599.99')+'<p>The gauge shows the share of the demo limit in use. Adding or pausing a bot does not move funds.</p>');
let ticks='';
for(let j=0;j<=72;j++){
 const a=Math.PI*(j/72+1),r=j===49?85:j%6?112:104;
 ticks+='<path d="M'+(160+Math.cos(a)*r)+' '+(163+Math.sin(a)*r)+' L'+(160+Math.cos(a)*152)+' '+(163+Math.sin(a)*152)+'" stroke="'+(j<=49?'#172612':'#18251038')+'" stroke-width="'+(j===49?5:3.4)+'" style="animation:fade .33s '+j*.011+'s backwards"/>'
}
$('#gauge').innerHTML=ticks;
let period=1,pair=0,series=[],cursor=120;
const periods=all('.periods button'),pairs=all('.pairs button'),visual=$('.visual');
function pseudo(s){return ()=>((s=s*16807%2147483647)/2147483647)}
function graph(){
 const total=[4811.09,20236.52,53731.62,197120.68][period],share=[.67,15181.49/20236.52,.59,.7][period],value=total*[1,share,1-share][pair],ceiling=Math.ceil(value/3600)*4000;
 $('#profit').textContent=money(value);$('#delta').innerHTML=icon('up')+[[3.59,2.9,5.02],[15.10,14.12,18.15],[22.47,21.3,24.21],[35.23,32.48,42.08]][period][pair].toFixed(2)+'%';
 periods.forEach((el,i)=>el.setAttribute('aria-pressed',i===period));pairs.forEach((el,i)=>el.setAttribute('aria-pressed',i===pair));
 const rand=pseudo(6539+pair*53+period*351),knots=[.12,.18,.14,.32,.22,.26,.44,.39,.57,.54,.48,.46,.29,.35,.34,.55,.62,.57,.77,.75,.87,.65,.74,.79,.84,.97,.83,.92,.89,1.02,1].map((x,i)=>i===30?1:x+(rand()-.5)*(period===1&&!pair?.08:.29));
 const days=[7,30,90,365][period];
 series=Array.from({length:121},(_,i)=>{
 const n=Math.floor(i/4),z=i/4-n,v=i===120?value:value*Math.max(.03,knots[n]*(1-z)+knots[n+1]*z+(rand()-.5)*.085);
 const date=new Date(2026,5,30-(Math.round(days*(1-i/120))));
 return {v,date:date.toLocaleDateString('en-US',{month:'short',day:'numeric'}),x:i*6.75,y:236*(1-v/ceiling)}
 });
 let d='M0 '+series[0].y;
 for(let j=1;j<=120;j++){
 const a=series[j-1],b=series[j];d+=' C'+(a.x+3)+' '+a.y+' '+(b.x-3)+' '+b.y+' '+b.x+' '+b.y
 }
 $('#chart').innerHTML='<defs><linearGradient id="shade" x1="0" x2="0" y1="0" y2="1"><stop stop-color="var(--linear)" stop-opacity=".29"/><stop offset="1" stop-color="var(--linear)" stop-opacity=".005"/></linearGradient></defs>'+[0,59,118,177,236].map(y=>'<path d="M0 '+y+'H810" stroke="var(--edge)" stroke-dasharray="5 5"/>').join('')+'<path class="area" d="'+d+' L810 236 H0Z" fill="url(#shade)"/><path class="trace" pathLength="1" d="'+d+'"/>';
 $('.numbers').innerHTML=[4,3,2,1,0].map(i=>'<span>$'+(i?ceiling*i/4000+'k':'0')+'</span>').join('');
 $('.dates').innerHTML=series.filter((_,i)=>i%20===0).map(a=>'<span>'+a.date+'</span>').join('');point(120,false)
}
function point(i,active=true){
 cursor=Math.min(120,Math.max(0,i));const p=series[cursor],x=cursor/120*100+'%',y=p.y/236*100+'%';
 visual.classList.toggle('inspect',active);visual.setAttribute('aria-valuenow',cursor);visual.setAttribute('aria-valuetext',p.date+' '+money(p.v));
 $('.dot').style.left=$('.cross').style.left=x;$('.dot').style.top=y;
 $('.bubble').innerHTML=p.date+'<b class="private">'+money(p.v)+'</b>';$('.bubble').style.left='clamp(0px, calc('+x+' - 70px), 100% - 140px)';$('.bubble').style.top='calc('+y+(p.y<70?' + 16px)':' - 78px)')
}
visual.onpointermove=visual.onpointerdown=e=>point(Math.round((e.clientX-visual.getBoundingClientRect().left)/visual.offsetWidth*120));
visual.onpointerleave=visual.onblur=()=>point(120,false);
visual.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();point(cursor+(e.key==='ArrowLeft'?-1:1))}};
periods.forEach((b,i)=>b.onclick=()=>{period=i;graph()});pairs.forEach((b,i)=>b.onclick=()=>{pair=i;graph()});graph();
const names=['Little','Basic','Starter','Medium','Plus','Pro','Premium','Exclusive'],hues=['#a6dfef','#f9bf7f','#ad99fc','#ff9fb5','#96f0ce','#ffc988','#a6bcff','#ccfa8b'];
function bot(n){
 const c=hues[n];
 return '<svg viewBox="0 0 48 48" class="robot" aria-hidden="true"><rect width="48" height="48" rx="15" fill="'+c+'" opacity=".16"/><path d="M24 9v7M10 21v9m28-9v9" stroke="'+c+'" stroke-width="4" stroke-linecap="round"/><rect x="10" y="13" width="28" height="24" rx="'+[12,6,9,4][n%4]+'" fill="'+c+'"/><rect x="13" y="18" width="22" height="14" rx="6" fill="#151821"/><path d="M19 23v4m10-4v4" stroke="'+c+'" stroke-width="3" stroke-linecap="round"/></svg>'
}
const items=[77326.82,53403.32,49869.23,23179.31,19207.74,18767.81,13019.47,2298.14].map((profit,i)=>({profit,name:[5,2,4,6,0,1,3,7][i],pair:i%2?'BTC':'ULTIMA',rate:[41.84,135.47,208.61,35.7,49.03,99.98,184.72,210.96][i]}));
function spark(n){
 const r=pseudo(n*1721+832),pts=Array.from({length:24},(_,j)=>[j*5,29-(.86*j+Math.cos(.42*j+n)*5+r()*10)].join(',')).join(' ');
 return '<svg viewBox="0 0 115 36" class="spark" aria-hidden="true"><polyline stroke="var(--positive)" stroke-width="2" fill="none" points="'+pts+'"/></svg>'
}
const tile=a=>'<span class="flex">'+bot(a.name)+'<span>'+names[a.name]+'<small>'+a.pair+'/USDT</small></span></span>';
let expand=false,asc=false;
function leaders(){
 const data=items.filter(a=>$('#pair').value==='All'||$('#pair').value===a.pair).sort((a,b)=>(a.profit-b.profit)*(asc?1:-1));
 $('#rows').innerHTML=data.slice(0,expand?8:4).map((a,i)=>'<button class="row"><span>0'+(i+1)+'</span>'+tile(a)+'<span class="private">'+money(a.profit)+'</span><span class="pos">+'+a.rate+'%</span>'+spark(a.name)+icon('chevron')+'</button>').join('');
 $('#more').style.display=data.length>4?'flex':'none';$('#more').textContent=expand?'Show fewer':'View all bots';
 all('#rows button').forEach((e,i)=>e.onclick=()=>{const a=data[i];show(names[a.name]+' · '+a.pair+'/USDT',detail('Net profit',money(a.profit))+detail('Return',a.rate+'%')+'<p>Sample leaderboard entry. These figures are illustrative and do not predict returns.</p><button id="compare" class="primary">Compare with another bot</button>');
 $('#compare').onclick=()=>{panel.innerHTML='<h2>Compare bots</h2><label for="second">Second bot</label><select id="second">'+items.map((b,j)=>a===b?'':'<option value="'+j+'">'+names[b.name]+' · '+b.pair+'</option>').join('')+'</select><div id="comparison"></div>';
 $('#second').onchange=()=>{const b=items[$('#second').value];$('#comparison').innerHTML=[a,b].map(o=>'<p>'+names[o.name]+' · '+o.pair+'/USDT</p>'+detail('Profit',money(o.profit))+detail('Return',o.rate+'%')).join('')};$('#second').onchange()}
 })
}
$('#sort').onclick=()=>{asc=!asc;$('#sort').innerHTML='Profit '+icon('down');$('#sort svg').style.transform=asc?'rotate(180deg)':'';leaders()};
$('#more').onclick=()=>{expand=!expand;leaders()};$('#pair').onchange=()=>{expand=false;leaders()};leaders();
const own=[{name:5,pair:'ULTIMA',run:true},{name:2,pair:'BTC',run:true},{name:1,pair:'ULTIMA',run:false}],entries=[['Trades','Trade closed','ULTIMA / USDT','+$342.52','Jun 30'],['Trades','Trade closed','BTC / USDT','−$16.32','Jun 29'],['Payouts','Demo payout','USDT','$154.00','Jun 28']];
function log(){
 const filtered=entries.filter(e=>$('#type').value==='All activity'||e[0]===$('#type').value);
 $('#log').innerHTML=filtered.map(([type,name,desc,value,date])=>'<div class="entry"><span>'+name+'<small>'+desc+'</small></span><time>'+date+'</time><span class="'+(type==='Bots'?'':'private ')+(value.startsWith('+')?'pos':value.startsWith('−')?'neg':'')+'">'+value+'</span></div>').join('')||'<p class="empty">No bot changes yet.</p>'
}
$('#type').onchange=log;log();
function changed(a,title){entries.unshift(['Bots',title,names[a.name]+' · '+a.pair,a.run?'Active':'Paused','Just now']);$('#type').value='All activity';log();refresh();dlg.close()}
function refresh(){
 $('#count').textContent=own.filter(a=>a.run).length+' active';
 $('#own').innerHTML=own.map(a=>'<button class="line bot">'+tile(a)+'<em class="'+(a.run?'':'off')+'">'+(a.run?'Active':'Paused')+'</em></button>').join('');
 all('#own button').forEach((b,i)=>b.onclick=()=>{const a=own[i];show(names[a.name]+' · '+a.pair+'/USDT','<p>Change this demo bot’s status. The change will appear in Activity.</p><button class="primary" id="toggle">'+(a.run?'Pause':'Resume')+' bot</button>');$('#toggle').onclick=()=>{a.run=!a.run;changed(a,a.run?'Bot resumed':'Bot paused')}})
}
refresh();
function add(n=0){show('Add a demo bot','<label for="model">Bot tier</label><select id="model">'+names.map((name,i)=>'<option value="'+i+'">'+name+'</option>').join('')+'</select><label for="market">Trading pair</label><select id="market"><option>ULTIMA</option><option>BTC</option></select><p>Runs locally for this session. No trades will be placed.</p><button class="primary" id="save">Add bot</button>');
 $('#model').value=n;$('#save').onclick=()=>{const a={name:+$('#model').value,pair:$('#market').value,run:true};own.unshift(a);changed(a,'Bot added');$('#bots').scrollIntoView()}
}
$('#add').onclick=$('#manage').onclick=()=>add();
function plans(start){
 $('#prev').disabled=!start;$('#next').disabled=!!start;
 const rates=['€110','€550','€1,100','€5,500','€11,000','€27,500','€55,000','Custom'];
 $('#plans').innerHTML=names.slice(start,start+4).map((name,i)=>'<button class="plan">'+bot(i+start)+'<span class="line">'+name+icon('up')+'</span><small>Demo license</small><strong>'+rates[start+i]+'</strong></button>').join('');
 all('.plan').forEach((btn,i)=>btn.onclick=()=>{const n=start+i;show(names[n]+' license',detail('Sample price',rates[n])+detail('ULUCKY',['11,000','55,000','110,000','550,000','1,100,000','2,750,000','5,500,000','Custom'][n])+'<p>Preview this tier in your demo workspace. No purchase is required.</p><button id="trial" class="primary">Try this bot</button>');$('#trial').onclick=()=>add(n)})
}
$('#prev').onclick=()=>plans(0);$('#next').onclick=()=>plans(4);plans(0);
