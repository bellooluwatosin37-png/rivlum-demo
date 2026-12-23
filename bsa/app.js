
document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('[data-rise]').forEach(el=>io.observe(el));
const m=document.querySelector('.menu'),n=document.getElementById('nav');m.onclick=()=>{const o=n.classList.toggle('open');m.setAttribute('aria-expanded',o)};
const D={'Refrigerator':[135,['Not cooling','Leaking','Frost building up','Ice maker stopped']],'Washer':[98,['Will not spin','Will not drain','Leaking','Stops mid-cycle']],'Dryer':[98,['No heat','Takes too long','Noisy drum','Will not start']],'Dishwasher':[98,['Not draining','Dishes still dirty','Leaking','Will not start']],'Oven':[98,['No heat','Uneven baking','Door problem']],'Wall oven':[135,['No heat','Uneven baking','Door problem']],'Cooktop':[98,['Burner will not light','No heat','Controls not working']],'Microwave':[125,['Not heating','Turntable stuck','Keypad dead']]};
const A=document.getElementById('apps');
if(A){const S=document.getElementById('syms'),F=document.getElementById('fee'),Y=document.getElementById('say');let a='Refrigerator',s=D[a][1][0];
const chip=(box,t,on,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed',on);b.onclick=fn;box.appendChild(b)};
const draw=()=>{A.innerHTML='';S.innerHTML='';Object.keys(D).forEach(k=>chip(A,k,k===a,()=>{a=k;s=D[k][1][0];draw()}));D[a][1].forEach(k=>chip(S,k,k===s,()=>{s=k;draw()}));F.textContent='$'+D[a][0];F.classList.remove('pop');void F.offsetWidth;F.classList.add('pop');Y.textContent=a+', '+s.toLowerCase()+'. The fee is credited toward the repair if you approve it.';};draw();
document.getElementById('book').addEventListener('click',()=>{const f=document.querySelector('form[data-demo]');if(!f)return;const sel=f.appliance;const map={'Wall oven':'Oven','Cooktop':'Range or cooktop'};sel.value=map[a]||a;f.msg.value=s});}
const Z=document.getElementById('zipf');
if(Z){const ok={'Arlington, VA':['22201','22202','22203','22204','22205','22206','22207','22209','22211','22213'],'Bethesda, MD':['20814','20816','20817']};
Z.onsubmit=e=>{e.preventDefault();const v=document.getElementById('zipi').value.trim(),r=document.getElementById('zipr');if(!/^\d{5}$/.test(v)){r.textContent='Enter a 5 digit ZIP code.';return}const t=Object.keys(ok).find(k=>ok[k].includes(v));r.textContent=t?'Yes, we serve '+v+' ('+t+').':'Not in this preview list. Call to confirm '+v+'.'}}
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-selected',x===b));document.querySelectorAll('.panel').forEach((p,i)=>p.hidden=i!=b.dataset.i)});
document.querySelectorAll('form[data-demo]').forEach(f=>f.onsubmit=e=>{e.preventDefault();f.querySelector('.done').textContent='Preview only: nothing was sent. On the live site this goes to your booking system.'});
