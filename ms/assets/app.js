document.documentElement.classList.add('js');
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const money=v=>'$'+Math.round(v).toLocaleString('en-NZ');

const burger=$('.burger');
if(burger)burger.addEventListener('click',()=>{const o=$('nav').classList.toggle('open');burger.setAttribute('aria-expanded',o);$('header').classList.toggle('solid',o||scrollY>40)});

const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function count(el){const to=+el.dataset.count,pre=el.dataset.pre||'',suf=el.dataset.suf||'',from=+el.dataset.from||0;
  if(calm){el.textContent=pre+to+suf;return}
  const t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/1600),e=1-Math.pow(1-p,3);el.textContent=pre+Math.round(from+(to-from)*e)+suf;if(p<1)requestAnimationFrame(f)})(t0)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;io.unobserve(t);t.classList.add('in-view');if(t.dataset.count)count(t)}),{threshold:.01,rootMargin:'0px 0px -10% 0px'});
$$('.rv,.wipe,[data-count]').forEach(el=>io.observe(el));

/* header turns solid once you leave the top */
const head=$('header'),par=$$('.cta>img');
function onScroll(){
  head.classList.toggle('solid',scrollY>40||$('nav').classList.contains('open'));
  if(!calm)par.forEach(i=>{const r=i.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)i.style.transform=`translateY(${((r.top+r.height/2)-innerHeight/2)*-.16}px)`});
}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* hero photographs */
const slides=$$('.slide'),dots=$$('.dots button');
if(slides.length){let k=0,timer;
  const show=i=>{k=i;slides.forEach((s,n)=>s.classList.toggle('on',n===i));dots.forEach((d,n)=>{d.classList.remove('on');void d.offsetWidth;d.classList.toggle('on',n===i)});clearTimeout(timer);if(!calm)timer=setTimeout(()=>show((i+1)%slides.length),6000)};
  dots.forEach((d,n)=>d.addEventListener('click',()=>show(n)));show(0);
}

/* photo panels: open on hover, focus or first tap */
const panels=$$('.panels a');
panels.forEach(a=>{const open=()=>panels.forEach(p=>p.classList.toggle('open',p===a));a.addEventListener('pointerenter',open);a.addEventListener('focus',open)});

/* scroll story */
const steps=$$('.step'),shots=$$('.stage img'),meter=$('.meter');
if(steps.length){
  const set=i=>{steps.forEach((s,n)=>s.classList.toggle('live',n===i));shots.forEach((s,n)=>s.classList.toggle('done',n<=i));meter.style.width=((i+1)/steps.length*100)+'%'};
  const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)set(steps.indexOf(e.target))}),{rootMargin:'-50% 0px -45% 0px'});
  steps.forEach(s=>so.observe(s));set(0);
}

/* client quotes */
const q=$$('.quotes blockquote');
if(q.length){let i=0,t;const go=n=>{i=(n+q.length)%q.length;q.forEach((b,k)=>b.classList.toggle('on',k===i));clearTimeout(t);if(!calm)t=setTimeout(()=>go(i+1),7000)};
  $('.prev').addEventListener('click',()=>go(i-1));$('.next').addEventListener('click',()=>go(i+1));go(0)}

/* repayment maths: standard amortising loan */
function payment(P,annual,years,per){const n=Math.round(years*per),r=annual/100/per;if(P<=0||n<=0)return 0;return r===0?P/n:P*r/(1-Math.pow(1+r,-n))}
function schedule(P,annual,years,per,extra){
  const r=annual/100/per,pay=payment(P,annual,years,per)+extra,n=Math.round(years*per);
  let bal=P,int=0,k=0,pts=[P];
  while(bal>0.005&&k<n+1){const i=bal*r;int+=i;bal=Math.max(0,bal+i-pay);k++;if(k%per===0||bal<=0.005)pts.push(bal)}
  return{periods:k,interest:int,points:pts,pay}
}
const val=(f,n)=>{const el=f.elements[n];const v=parseFloat(el.value);return isFinite(v)?Math.min(Math.max(v,+el.min||0),+el.max||1e9):0};
const shown=new WeakMap();
function tween(el,to,fmt){
  const from=shown.get(el)??to;shown.set(el,to);
  if(from===to||matchMedia('(prefers-reduced-motion:reduce)').matches){el.textContent=fmt(to);return}
  const t0=performance.now();
  (function step(t){const p=Math.min(1,(t-t0)/380);if(shown.get(el)!==to)return;el.textContent=fmt(from+(to-from)*p);if(p<1)requestAnimationFrame(step)})(t0);
}
function chart(cv,series){
  const d=devicePixelRatio||1,w=cv.clientWidth,h=cv.clientHeight;if(!w)return;
  cv.width=w*d;cv.height=h*d;const x=cv.getContext('2d');x.scale(d,d);
  const max=series[0].pts[0],len=Math.max(...series.map(s=>s.pts.length-1),1);
  x.strokeStyle='rgba(255,255,255,.3)';x.beginPath();x.moveTo(0,h-18);x.lineTo(w,h-18);x.stroke();
  series.forEach(s=>{x.beginPath();s.pts.forEach((v,i)=>{const px=i/len*w,py=8+(1-v/max)*(h-26);i?x.lineTo(px,py):x.moveTo(px,py)});x.strokeStyle=s.col;x.lineWidth=3;x.setLineDash(s.dash||[]);x.stroke()});
  x.setLineDash([]);x.fillStyle='#fff';x.font='12px Archivo,sans-serif';x.fillText('Today',0,h-3);const t=len+' years';x.fillText(t,w-x.measureText(t).width,h-3);
}
const FREQ={52:'week',26:'fortnight',12:'month'};
function save(msg){try{sessionStorage.setItem('ms-note',msg)}catch(e){}}

const calcs={
  repay(f,o){
    const P=val(f,'amount'),rate=val(f,'rate'),yrs=val(f,'years'),per=+f.elements.per.value;
    const pay=payment(P,rate,yrs,per),total=pay*yrs*per,int=Math.max(0,total-P);
    tween($('.big',o),pay,money);
    $('.unit',o).textContent='every '+FREQ[per]+', principal and interest';
    $('.bar i',o).style.width=(total?P/total*100:0)+'%';
    $('.lp',o).textContent='Borrowed '+money(P);$('.li',o).textContent='Interest '+money(int);
    const cv=$('canvas',o);if(cv)chart(cv,[{pts:schedule(P,rate,yrs,per,0).points,col:'#fff'}]);
    save(`I used the repayment calculator: ${money(P)} over ${yrs} years at ${rate}%, about ${money(pay)} a ${FREQ[per]}.`);
  },
  extra(f,o){
    const P=val(f,'amount'),rate=val(f,'rate'),yrs=val(f,'years'),per=+f.elements.per.value,x=val(f,'extra');
    const a=schedule(P,rate,yrs,per,0),b=schedule(P,rate,yrs,per,x);
    const saved=Math.max(0,a.interest-b.interest),ys=Math.max(0,(a.periods-b.periods)/per);
    tween($('.big',o),saved,money);
    $('.unit',o).textContent=`less interest, and the loan ends about ${ys.toFixed(1)} years sooner`;
    chart($('canvas',o),[{pts:a.points,col:'rgba(255,255,255,.65)',dash:[6,6]},{pts:b.points,col:'#fff'}]);
    save(`I used the extra repayment calculator: ${money(P)} at ${rate}% with ${money(x)} extra a ${FREQ[per]}.`);
  },
  refi(f,o){
    const P=val(f,'amount'),yrs=val(f,'years'),now=val(f,'now'),nu=val(f,'new'),cost=val(f,'cost');
    const a=payment(P,now,yrs,12),b=payment(P,nu,yrs,12),s=a-b;
    tween($('.big',o),Math.abs(s),money);
    $('.unit',o).textContent=s>0.5?'less each month at the new rate':s<-0.5?'more each month at the new rate':'difference each month';
    $('.verdict',o).textContent=s>0.5?(cost>0?`Your switching costs are covered after about ${Math.ceil(cost/s)} months. If you expect to sell or refix before then, switching may not pay.`:'Add any break fee, legal cost or cashback you would repay, to see when switching pays for itself.'):'On these numbers, switching does not save money on repayments.';
    save(`I used the refinance calculator: ${money(P)}, ${yrs} years left, ${now}% now against ${nu}%.`);
  },
  dep(f,o){
    const price=val(f,'price'),cash=val(f,'cash'),ks=val(f,'ks');
    const have=cash+Math.max(0,ks-1000);
    tween($('.big',o),have,money);
    $('.unit',o).textContent='you could put towards a deposit';
    $('tbody',o).innerHTML=[5,10,20].map(p=>{const need=price*p/100,gap=need-have;return`<tr><td>${p}% deposit</td><td>${money(need)}</td><td>${gap>0?money(gap)+' to go':'Covered'}</td></tr>`}).join('');
    save(`I used the deposit calculator: a ${money(price)} home with about ${money(have)} towards the deposit.`);
  }
};
$$('form[data-calc]').forEach(f=>{
  const o=f.closest('.calc').querySelector('.out');
  const run=()=>calcs[f.dataset.calc](f,o);
  f.addEventListener('input',e=>{const t=e.target;if(t.type==='range')f.elements[t.dataset.for].value=t.value;else{const r=f.querySelector(`[data-for="${t.name}"]`);if(r)r.value=t.value}run()});
  f.addEventListener('submit',e=>e.preventDefault());
  f._run=run;run();
});

const tabs=$$('.tabs button[role=tab]');
function select(id){
  tabs.forEach(b=>{const on=b.dataset.tab===id;b.setAttribute('aria-selected',on);$('#'+b.dataset.tab).hidden=!on});
  $$('#'+id+' form[data-calc]').forEach(f=>f._run());
}
tabs.forEach(b=>b.addEventListener('click',()=>{select(b.dataset.tab);history.replaceState(null,'','#'+b.dataset.tab)}));
if(tabs.length){const h=location.hash.slice(1);select(tabs.some(b=>b.dataset.tab===h)?h:tabs[0].dataset.tab)}
addEventListener('resize',()=>$$('form[data-calc]').forEach(f=>{if(f.offsetParent)f._run()}));

const cf=$('#enquiry');
if(cf){
  let note='';try{note=sessionStorage.getItem('ms-note')||''}catch(e){}
  if(note)cf.elements.message.value=note+'\n\n';
  cf.addEventListener('submit',e=>{e.preventDefault();$('.sent',cf).style.display='block'});
}
