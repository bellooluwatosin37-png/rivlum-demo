(function(){
var LINK='https://michael-unlikelytechnology.web.app/';
var LOGO='https://taxadvocatesolution.com/wp-content/uploads/2025/05/logo-removebg-preview-1-1.png';
var PH='(240) 528-8011',PHT='+12405288011',EM='contactus@taxadvocatesolution.com';
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var I={
ph:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5"/><path d="M12 3v12"/></svg>',
ap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M12 18h.01"/></svg>',
ml:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 6L2 7"/></svg>',
pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
ck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
us:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/></svg>',
tag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.5"/></svg>',
fn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>'};
window.I=I;
var page=document.body.dataset.p||'home';
var nav=[['index.html','Home','home'],['about.html','About Us','about'],['services.html','Services','services'],['pricing.html','Pricing','pricing'],['contact.html','Contact Us','contact']];
function band(t){return '<div class="mband">'+t+' <b>Michael, Unlikely Technology</b> | <a href="'+LINK+'" target="_blank" rel="noopener">'+LINK+'</a></div>'}
var hd=band('Concept sample made for you by')+
'<header class="top"><div class="wrap hd"><a class="brand" href="index.html" aria-label="Tax Advocate Solutions home"><img src="'+LOGO+'" alt="Tax Advocate Solutions logo" width="44" height="44" onerror="this.outerHTML=\'<svg width=44 height=44 viewBox=&quot;0 0 44 44&quot;><path d=&quot;M22 3l5 12 13 1-10 9 3 13-11-7-11 7 3-13L4 16l13-1z&quot; fill=&quot;#28338f&quot;/></svg>\'"><span>Tax Advocate Solutions<small>IRS letter help &middot; La Plata, MD</small></span></a>'+
'<nav class="nv" aria-label="Main">'+nav.map(function(n){return '<a href="'+n[0]+'"'+(n[2]===page?' class="on" aria-current="page"':'')+'>'+n[1]+'</a>'}).join('')+'</nav>'+
'<div class="hcta"><a class="btn app sm" href="#app" data-app>'+I.ap+'Download the TaxesToGo App</a><a class="btn sm" href="upload.html">'+I.up+'Upload letter</a></div></div>'+
'<nav class="mn2" aria-label="Pages">'+nav.map(function(n){return '<a href="'+n[0]+'"'+(n[2]===page?' class="on"':'')+'>'+n[1]+'</a>'}).join('')+'<a href="upload.html"'+(page==='upload'?' class="on"':'')+'>Upload letter</a></nav></header>';
var h=$('#hdr');if(h)h.outerHTML=hd;
var mid=$$('.mid');mid.forEach(function(m){m.outerHTML=band('Sample design by')});
var ft='<footer><div class="wrap"><div class="fg"><div><div class="lg"><img src="'+LOGO+'" alt="" width="46" height="46" onerror="this.style.display=\'none\'"><b>Tax Advocate<br>Solutions</b></div><p>Affordable, transparent guidance for IRS tax issues. Helping clients in all 50 states with federal IRS matters.</p></div>'+
'<div><h4>Pages</h4>'+nav.map(function(n){return '<a href="'+n[0]+'">'+n[1]+'</a>'}).join('')+'<a href="upload.html">Upload letter</a></div>'+
'<div><h4>Services</h4><a href="services.html">IRS letter response</a><a href="services.html">Wage garnishment relief</a><a href="services.html">Offer in compromise</a><a href="services.html">Payment plans</a><a href="services.html">Penalty abatement</a><a href="services.html">Personal tax preparation</a></div>'+
'<div><h4>Contact</h4><a href="tel:'+PHT+'">'+PH+'</a><a href="mailto:'+EM+'" style="word-break:break-word">'+EM+'</a><a href="contact.html" style="color:#aab3e6">PO Box 280<br>La Plata, MD 20646</a></div></div>'+
'<p class="fine">We do not offer legal representation or act as your authorized representative before the IRS. We prepare supporting forms and help you communicate directly with the IRS when needed. This page is a sample design made for Tax Advocate Solutions by Unlikely Technology. Business details, services and numbers come from your live site. The upload, forms and app button on this sample are demos, so nothing is sent or saved.</p></div></footer>'+band('Sample design by');
var f=$('#ftr');if(f)f.outerHTML=ft;
var dk='<div class="dock"><a href="tel:'+PHT+'">'+I.ph+'Call</a><a href="upload.html">'+I.up+'Upload</a><a class="p" href="#app" data-app>'+I.ap+'Get the app</a></div>';
document.body.insertAdjacentHTML('beforeend',dk+'<div class="toast" id="tst" role="status"></div><div class="sp" id="sp"></div>');
function toast(t){var e=$('#tst');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove('on')},3600)}
document.addEventListener('click',function(e){var a=e.target.closest('[data-app]');if(a){e.preventDefault();toast('Demo button. The real TaxesToGo app link goes here once you send it.')}});
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.12});
$$('.rv,.steps').forEach(function(e){io.observe(e)});
// scroll bar
function sc(){var d=document.documentElement.scrollHeight-innerHeight;$('#sp').style.transform='scaleX('+(d>0?Math.min(1,scrollY/d):0)+')'}
addEventListener('scroll',sc,{passive:true});sc();
// hero letter
var hero=$('.stage');if(hero){var go=function(){hero.classList.add('go')};if(document.fonts&&document.fonts.ready){document.fonts.ready.then(function(){setTimeout(go,150)});setTimeout(go,1200)}else go();
function pos(){[1,2,3].forEach(function(i){var m=$('.m'+i),n=$('.n'+i);if(m&&n&&n.offsetParent){n.style.top=Math.max(40,m.offsetTop+m.offsetHeight/2-n.offsetHeight/2)+'px'}})}pos();addEventListener('resize',pos);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(pos);
if(matchMedia('(hover:hover)').matches&&!RM){var L=$('.letter');hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;L.style.transform='rotate(-2.2deg) rotateY('+(x*7).toFixed(2)+'deg) rotateX('+(-y*6).toFixed(2)+'deg)'});hero.addEventListener('pointerleave',function(){L.style.transform=''})}}
// counters
var cs=$$('[data-c]');if(cs.length){var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.unobserve(e.target);var el=e.target,to=+el.dataset.c,pre=el.dataset.pre||'',suf=el.dataset.suf||'',t0=performance.now(),d=RM?1:1600;(function st(n){var p=Math.min(1,(n-t0)/d),v=Math.round(to*(1-Math.pow(1-p,3)));el.textContent=pre+v.toLocaleString('en-US')+suf;if(p<1)requestAnimationFrame(st)})(t0)})},{threshold:.5});cs.forEach(function(c){cio.observe(c)})}
// finder
var F=[
['CP14','Balance due','CP14 · Balance due notice','Usually the first letter. It says the IRS believes you owe tax.',['Is the amount right, for the right year?','Were penalties and interest added correctly?','Did you already pay or file something that crossed in the mail?'],['The letter, front and back','Any return for that year','Proof of payment, if you paid']],
['CP504','Final notice','CP504 · Final notice','A stronger letter. It says earlier notices were not answered and warns about collection.',['The deadline printed on the letter','Whether a payment plan or another option fits','What the IRS can and cannot do next'],['All earlier IRS letters','Your latest pay stubs','A list of monthly bills']],
['CP90','Intent to levy','CP90 · Intent to levy','A serious warning that the IRS plans to take money or property. It carries a deadline.',['The date you must act by','If you can ask for a hearing','Which option stops the problem growing'],['The full letter, today','Bank statements from the last months','Any proof of hardship']],
['Garnishment','Wages or bank','Wage garnishment','Money is already coming out of your paycheck or your bank account.',['The levy notice and who sent it','Your real income and costs','Options such as a payment plan or hardship request'],['The garnishment notice','Pay stubs','Bank statements']],
['Penalties','Late fees','Penalties and interest','Late filing or late payment fees that keep growing on top of the tax.',['If First-Time Abatement could apply','If a Reasonable Cause reason fits your story','The proof you would need to back it up'],['The notice with the penalty','Dates and records that explain the delay','Any letters from a doctor or other proof']],
['Not sure','Send it anyway','Not sure which letter you have?','That is fine. Many people cannot tell what a letter means. Upload it and we will read it for you.',['What kind of letter it is','What it wants from you and by when','The first step to take'],['A clear photo or scan of every page','Your name and a phone number','Nothing else for now']]];
var fc=$('#fchips');if(fc){fc.innerHTML=F.map(function(x,i){return '<button class="chip'+(i?'':' on')+'" data-i="'+i+'"><span>'+x[0]+'<small>'+x[1]+'</small></span></button>'}).join('');
function showF(i){var x=F[i],c=$('#fcard');c.classList.remove('flip');void c.offsetWidth;c.classList.add('flip');c.innerHTML='<p class="tag">'+x[1]+'</p><h3>'+x[2]+'</h3><p style="font-size:18px;max-width:34em">'+x[3]+'</p><div class="cols"><div><h4>What we check for you</h4><ul>'+x[4].map(function(t){return '<li>'+t+'</li>'}).join('')+'</ul></div><div><h4>What to have ready</h4><ul>'+x[5].map(function(t){return '<li>'+t+'</li>'}).join('')+'</ul></div></div><div class="go2"><a class="btn" href="upload.html">'+I.up+'Upload this letter for a free review</a></div>'}
showF(0);fc.addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;$$('.chip',fc).forEach(function(c){c.classList.remove('on')});b.classList.add('on');showF(+b.dataset.i)})}
// accordion
$$('.row button').forEach(function(b){b.addEventListener('click',function(){var r=b.parentNode,on=r.classList.contains('on');$$('.row.on').forEach(function(x){x.classList.remove('on');x.firstElementChild.setAttribute('aria-expanded','false')});if(!on){r.classList.add('on');b.setAttribute('aria-expanded','true')}})});
var r0=$('.row[data-open]');if(r0){r0.classList.add('on');r0.firstElementChild.setAttribute('aria-expanded','true')}
// drop zones
$$('.drop').forEach(function(d){var inp=$('input',d);
function take(f){if(!f)return;$('.fn',d).textContent=f.name;d.classList.add('done');toast('Demo only. Your file is not uploaded from this sample.')}
d.addEventListener('click',function(e){if(d.classList.contains('done'))return;inp.click()});
d.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&!d.classList.contains('done')){e.preventDefault();inp.click()}});
inp.addEventListener('change',function(){take(inp.files[0])});
['dragenter','dragover'].forEach(function(t){d.addEventListener(t,function(e){e.preventDefault();d.classList.add('ov')})});
['dragleave','drop'].forEach(function(t){d.addEventListener(t,function(e){e.preventDefault();d.classList.remove('ov')})});
d.addEventListener('drop',function(e){take(e.dataTransfer.files[0])})});
// forms
$$('form.f').forEach(function(fm){fm.addEventListener('submit',function(e){e.preventDefault();var o=$('.ok',fm);o.classList.add('on');o.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'});fm.querySelectorAll('input,textarea').forEach(function(x){x.value=''})})});
})();
