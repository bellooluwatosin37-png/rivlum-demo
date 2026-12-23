
document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('[data-rise]').forEach(el=>io.observe(el));
const m=document.querySelector('.menu'),n=document.getElementById('nav');m.onclick=()=>{const o=n.classList.toggle('open');m.setAttribute('aria-expanded',o)};
const F=document.getElementById('fill');
if(F){let got={},used=0;const CAP=30,COL=10,cw=41,ch=49,colors=['#54c12c','#c1278f','#2f3330','#f0b429','#8a8f86'];let k=0;
const lvl=document.getElementById('lvl'),list=document.getElementById('list'),send=document.getElementById('send');
const say=()=>{const names=Object.entries(got).map(([a,b])=>b+' x '+a);list.textContent=names.length?names.join(', '):'Nothing added yet.';const p=used/CAP;lvl.textContent=used===0?'Empty trailer':p<=.25?'About a quarter trailer':p<=.5?'About half a trailer':p<=.75?'About three quarters':p<=1?'About a full trailer':'More than one load';send.href='sms:+17172131127?&body='+encodeURIComponent(names.length?'Hi, I need an estimate for: '+names.join(', ')+'. Photos to follow. My town is: ':'Hi, here are photos for a free estimate. My town is: ')};
document.querySelectorAll('.items button').forEach(b=>b.onclick=()=>{const u=+b.dataset.u,nm=b.dataset.n;got[nm]=(got[nm]||0)+1;const c=colors[k++%colors.length];for(let i=0;i<u;i++){const at=used+i;if(at>=CAP)break;const r=document.createElementNS('http://www.w3.org/2000/svg','rect');r.setAttribute('x',25+(at%COL)*cw);r.setAttribute('y',139-Math.floor(at/COL)*ch);r.setAttribute('width',cw-3);r.setAttribute('height',ch-3);r.setAttribute('rx',4);r.setAttribute('fill',c);r.setAttribute('class','chunk');r.style.animationDelay=(i*50)+'ms';F.appendChild(r)}used+=u;say()});
document.getElementById('clear').onclick=()=>{got={};used=0;F.innerHTML='';say()};}
document.querySelectorAll('.shots button').forEach(b=>b.onclick=()=>{const d=document.createElement('div');d.className='light';const i=new Image();i.src=b.dataset.full;i.alt=b.querySelector('img').alt;d.appendChild(i);d.onclick=()=>d.remove();document.body.appendChild(d)});
addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('.light')?.remove()});
document.querySelectorAll('form[data-demo]').forEach(f=>{const p=f.querySelector('[type=file]');if(p)p.onchange=()=>{const t=document.getElementById('thumbs');t.innerHTML='';[...p.files].slice(0,6).forEach(x=>{const i=new Image();i.src=URL.createObjectURL(x);i.alt='';t.appendChild(i)})};f.onsubmit=e=>{e.preventDefault();f.querySelector('.done').textContent='Preview only: nothing was sent. On the live site this reaches your phone and email.'}});
