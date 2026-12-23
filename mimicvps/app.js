
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.08});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
const lanes=[...document.querySelectorAll('.lane')];
if(lanes.length){let s=performance.now();const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
(function f(t){lanes.forEach(l=>{const d=+l.dataset.dur,w=l.querySelector('.track').clientWidth-42;let p=((t-s)%d)/d;if(still)p=1;
l.querySelector('.dot').style.transform=`translateX(${p*w}px)`;});if(!still)requestAnimationFrame(f)})(s);}
document.querySelectorAll('.tog button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tog button').forEach(x=>x.classList.toggle('on',x===b));
document.querySelectorAll('[data-m]').forEach(p=>p.textContent=b.dataset.t==='y'?p.dataset.y:p.dataset.m);});
document.querySelectorAll('.sites button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.sites button').forEach(x=>x.classList.toggle('on',x===b));
document.querySelectorAll('.pin').forEach(p=>{const on=p.dataset.k===b.dataset.k;p.querySelector('circle').setAttribute('r',on?11:6);p.querySelector('circle').setAttribute('fill',on?'#ffb347':'#94a8dc')});
document.querySelector('.cap').textContent=b.dataset.cap;});
const f=document.querySelector('form');if(f)f.onsubmit=e=>{e.preventDefault();f.querySelector('.ok').style.display='block';f.reset()};
