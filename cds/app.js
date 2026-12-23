
document.documentElement.classList.add('js');
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const menu=$('.menu');menu.onclick=()=>{const o=$('#nav').classList.toggle('open');menu.setAttribute('aria-expanded',o)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);
 $$('[data-count]',e.target).forEach(n=>{const end=+n.dataset.count,t0=performance.now();const f=t=>{const p=Math.min(1,(t-t0)/1200);n.textContent=Math.round(end*p);if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}),{threshold:.12});
$$('[data-rise]').forEach(el=>io.observe(el));
$$('.picks button').forEach(b=>b.onclick=()=>{$$('.picks button').forEach(x=>x.setAttribute('aria-selected',x===b));$$('.answer .a').forEach((a,i)=>a.classList.toggle('on',i==b.dataset.k))});
const road=$('.road');
if(road){const p=$('.spine .go',road);const draw=()=>{const r=road.getBoundingClientRect();const k=Math.max(0,Math.min(1,(innerHeight*.7-r.top)/r.height));p.style.clipPath='inset(0 0 '+(100-k*100)+'% 0)'};addEventListener('scroll',draw,{passive:true});addEventListener('resize',draw);draw()}
const form=$('#sched');
if(form){
 let who='me',day='',time='';
 const days=$('#days'),times=$('#times');let d=new Date(),n=0;
 while(n<10){d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1);if(d.getDay()%6===0||["11-25","0-1","10-26"].includes(d.getMonth()+"-"+d.getDate()))continue;n++;
  const b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed','false');
  b.dataset.v=d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
  b.innerHTML=d.toLocaleDateString('en-US',{weekday:'short'})+'<br>'+d.toLocaleDateString('en-US',{month:'short',day:'numeric'});days.appendChild(b)}
 ['9:00 am','10:30 am','12:00 pm','2:00 pm','3:30 pm','5:00 pm'].forEach(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.dataset.v=t;b.setAttribute('aria-pressed','false');times.appendChild(b)});
 const group=(el,set)=>el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',el).forEach(x=>x.setAttribute('aria-pressed',x===b));set(b.dataset.v)});
 const setWho=v=>{who=v;$('#orgrow').hidden=v!=='org'};
 group($('#who'),setWho);group(days,v=>day=v);group(times,v=>time=v);
 if(location.search.includes('organization'))$('#who [data-v=org]').click();
 form.onsubmit=e=>{e.preventDefault();const f=new FormData(form),err=$('#err');
  if(!day||!time){err.textContent='Choose a day and a time first.';return}
  if(!String(f.get('name')).trim()||!/^\S+@\S+\.\S+$/.test(f.get('email'))){err.textContent='Add your name and a valid email address.';return}
  err.textContent='';$('#sum').textContent=day+' at '+time+' Central, for '+f.get('name')+'.';$('#done').hidden=false};
 $('#again').onclick=()=>$('#done').hidden=true;
}
