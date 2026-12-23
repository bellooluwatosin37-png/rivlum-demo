
const n=document.querySelector('nav'),m=document.getElementById('m');m.onclick=()=>m.setAttribute('aria-expanded',n.classList.toggle('open'));
const R=[...document.querySelectorAll('.reel img')],D=[...document.querySelectorAll('.dots button')];
if(R.length){let i=0,t;const show=k=>{i=k;R.forEach((e,j)=>e.classList.toggle('on',j==k));D.forEach((e,j)=>e.setAttribute('aria-current',j==k))};const run=()=>{clearInterval(t);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)t=setInterval(()=>show((i+1)%R.length),3800)};D.forEach((d,j)=>d.onclick=()=>{show(j);run()});run()}
const C=[...document.querySelectorAll('.chips button')];
C.forEach(b=>b.onclick=()=>{C.forEach(x=>x.setAttribute('aria-selected',x===b));const o=document.getElementById('pt'),p=o.cloneNode();p.textContent=b.dataset.t;o.replaceWith(p);});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('go');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv,.steps').forEach(e=>io.observe(e));
