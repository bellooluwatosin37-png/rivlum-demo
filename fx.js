(function(){
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches,FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
// scroll progress
var sp=document.createElement('div');sp.className='sp';document.body.appendChild(sp);
// page curtain
if(!RM){var c=document.createElement('div');c.className='crt';c.innerHTML='<span>Kranti Priya<i>.</i></span>';document.body.appendChild(c);
setTimeout(function(){if(!c.classList.contains('go'))c.style.display='none'},1700);
document.addEventListener('click',function(e){var a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||a.target==='_blank')return;var h=a.getAttribute('href');if(!h||h.charAt(0)=='#'||/^(https?:|mailto:|tel:)/.test(h))return;var u=new URL(a.href,location.href);if(u.pathname===location.pathname&&u.search===location.search)return;e.preventDefault();c.style.display='';c.className='crt go';setTimeout(function(){location.href=a.href},520)});
addEventListener('pageshow',function(e){if(e.persisted){c.style.display='none';c.className='crt'}})}
// word reveal on section headings
$$('.sec h2.rv,.hzs h2').forEach(function(h){if(h.children.length)return;var w=h.textContent.trim().split(/\s+/);h.setAttribute('aria-label',h.textContent.trim());h.innerHTML=w.map(function(x,i){return '<span class="w" aria-hidden="true" style="--i:'+i+'"><span>'+x+'</span></span>'}).join('');h.classList.add('wr');if(!h.classList.contains('rv'))h.classList.add('rv');observe()});
// pinned walk-through
var hz=$('#hz'),ht=$('#hzt'),hn=$('#hzn'),hb=$('#hzb'),last=-1;
if(hz&&ht){ht.innerHTML=[0,8,9,2,6,11,7,10,4,5].map(function(i){var p=P[i];return '<a class="hzc" data-i="'+i+'" href="product.html?p='+i+'"><div class="im">'+imgTag(p,500)+'</div><h3>'+p.n+'</h3><div class="pr">'+(p.o?'<s style="opacity:.6;margin-right:6px">'+rs(p.o)+'</s>':'')+'<b>'+rs(p.p)+'</b></div></a>'}).join('')}
// scroll frame
var tick=false;
function frame(){tick=false;var y=scrollY,H=innerHeight,dh=document.documentElement.scrollHeight-H;sp.style.transform='scaleX('+(dh>0?Math.min(1,y/dh):0)+')';
if(hz&&ht&&!RM){var r=hz.getBoundingClientRect(),tot=hz.offsetHeight-H,pr=Math.max(0,Math.min(1,-r.top/tot)),mx=Math.max(0,ht.scrollWidth-innerWidth);ht.style.transform='translateX('+(-pr*mx)+'px)';hb.style.transform='scaleX('+pr+')';
var cs=$$('.hzc',ht),idx=Math.min(cs.length-1,Math.round(pr*(cs.length-1)));if(idx!==last&&hn){last=idx;var p=P[+cs[idx].dataset.i];hn.textContent=p.f+': '+p.n}}
if(!RM)$$('[data-sp]').forEach(function(el){var b=el.getBoundingClientRect();el.style.translate='0 '+(((b.top+b.height/2)-H/2)*parseFloat(el.dataset.sp)*-1).toFixed(1)+'px'});
heroPar()}
function req(){if(!tick){tick=true;requestAnimationFrame(frame)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);
// hero parallax (mouse + scroll)
var arches=$$('.arch'),mx0=0,my0=0;
function heroPar(){if(RM||!arches.length)return;var y=Math.min(scrollY,700);arches.forEach(function(a,i){var f=i?1:-1;a.style.translate=(mx0*18*f)+'px '+(my0*14*f-y*(i?.12:.2))+'px'})}
if(FINE&&arches.length){addEventListener('pointermove',function(e){mx0=e.clientX/innerWidth-.5;my0=e.clientY/innerHeight-.5;req()},{passive:true})}
// custom cursor
if(FINE&&!RM){var cu=document.createElement('div');cu.className='cur2';cu.innerHTML='<span>View</span>';document.body.appendChild(cu);
addEventListener('pointermove',function(e){cu.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';cu.classList.add('on');var t=e.target.closest&&e.target.closest('.pc .im,.hzc .im,.gal .mn');cu.classList.toggle('big',!!t);if(t)cu.firstChild.textContent=t.closest('.gal')?'Zoom':'View'},{passive:true});
document.addEventListener('mouseleave',function(){cu.classList.remove('on')})}
// card tilt, product zoom, magnetic buttons
if(FINE&&!RM){document.addEventListener('pointermove',function(e){var im=e.target.closest&&e.target.closest('.pc .im');$$('.pc .im.tl').forEach(function(x){if(x!==im){x.style.transform='';x.classList.remove('tl')}});
if(im){var r=im.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;im.classList.add('tl');im.style.transform='perspective(800px) rotateX('+(-y*7).toFixed(2)+'deg) rotateY('+(x*7).toFixed(2)+'deg)'}
var m=e.target.closest&&e.target.closest('.mn');if(m){var q=m.getBoundingClientRect(),a=m.querySelector('.art'),i2=m.querySelector('img');var o=((e.clientX-q.left)/q.width*100)+'% '+((e.clientY-q.top)/q.height*100)+'%';if(a){a.style.transformOrigin=o;a.style.transform='scale(1.55)'}if(i2){i2.style.transformOrigin=o}}
$$('.mn .art').forEach(function(a){if(!a.closest('.mn').matches(':hover')){a.style.transform=''}});
var b=e.target.closest&&e.target.closest('.btn');$$('.btn.mg').forEach(function(x){if(x!==b){x.style.translate='';x.classList.remove('mg')}});if(b){var s=b.getBoundingClientRect();b.classList.add('mg');b.style.translate=((e.clientX-s.left-s.width/2)*.18)+'px '+((e.clientY-s.top-s.height/2)*.28)+'px'}},{passive:true})}
// fly to bag
document.addEventListener('click',function(e){if(RM)return;var t=e.target.closest('[data-a],#ab');if(!t)return;var src=t.closest('.pc')?t.closest('.pc').querySelector('.im .ph'):($('#mn .ph')||null);var bag=$('#bgb');if(!src||!bag)return;
var s=src.getBoundingClientRect(),b=bag.getBoundingClientRect(),f=document.createElement('div');f.className='fly';f.style.left=(s.left+s.width/2-40)+'px';f.style.top=(s.top+s.height/2-40)+'px';f.appendChild(src.cloneNode(true));document.body.appendChild(f);
var an=f.animate([{transform:'scale(1)',opacity:1},{transform:'translate('+(b.left+b.width/2-s.left-s.width/2)*.5+'px,'+((b.top+b.height/2-s.top-s.height/2)*.5-80)+'px) scale(.8)',opacity:1,offset:.5},{transform:'translate('+(b.left+b.width/2-s.left-s.width/2)+'px,'+(b.top+b.height/2-s.top-s.height/2)+'px) scale(.12)',opacity:.6}],{duration:850,easing:'cubic-bezier(.5,0,.3,1)'});an.onfinish=function(){f.remove()}},true);
frame();
})();
