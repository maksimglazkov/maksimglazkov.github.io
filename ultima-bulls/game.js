$('.banner>div').innerHTML=['Tap','Level up','Unlock','Ultima Bulls'].map(t=>'<b>'+t+'</b>').join('').repeat(6);
for(let i=0;i<44;i++){
 const sp=document.createElement('i'),size=(1+Math.random()*2.4)+'px';
 Object.assign(sp.style,{left:(Math.random()*74+22)+'%',top:(Math.random()*90+15)+'%',width:size,height:size,animationDelay:-Math.random()*6+'s',animationDuration:Math.random()*4+3+'s'});
 $('.sparks').appendChild(sp)
}
const screenEl=$('#screen'),tap=$('#tap'),phone=$('#phone'),rank=['Rookie','Upgrade','Golden bull'],screens=[10,11,12];let taps=0;
screens.forEach(n=>{const img=new Image;img.src='assets/screen'+n+'.webp'});
$('.power').innerHTML='<i></i>'.repeat(8);
function update(){
 const stage=Math.floor(taps/4);
 $('#score').textContent=taps+' / 8 TAPS';$('#rank').textContent='0'+(stage+1)+'  ·  '+rank[stage];
 all('.power i').forEach((e,i)=>e.classList.toggle('on',i<taps));
 tap.innerHTML=taps===8?'Play again '+icon('next'):'Tap the bull '+icon('plus');
 phone.setAttribute('aria-label',taps===8?'Play again':'Tap the bull');
 if(taps%4===0){
 screenEl.src='assets/screen'+screens[stage]+'.webp';screenEl.alt=rank[stage];
 if(!paused)screenEl.animate([{opacity:.6,transform:'scale(1.12)'},{opacity:1,transform:'none'}],{duration:390})
 }
}
function play(){
 taps=taps===8?0:taps+1;update();
 if(taps&&!paused){
 const fly=document.createElement('b');fly.textContent='+1';fly.style.top='48%';fly.style.left=25+Math.random()*30+'%';$('#fly').append(fly);setTimeout(()=>fly.remove(),820)
 }
}
tap.onclick=phone.onclick=play;$('#reset').onclick=()=>{taps=0;update()};
$('#guide').onclick=()=>openDialog($('dialog'));$('dialog a').onclick=()=>$('dialog').close();
