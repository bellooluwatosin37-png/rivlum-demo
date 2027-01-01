(function(){
var A=ABA;
var IC={
 Washer:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="3" width="22" height="26" rx="3"/><circle cx="16" cy="18" r="6.5"/><path d="M10 8h2M15 8h2"/><path d="M12.5 18c1.2-1.4 2.6 1.4 4 0s2.2 0 3 .2"/></svg>',
 Dryer:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="3" width="22" height="26" rx="3"/><circle cx="16" cy="18" r="6.5"/><circle cx="21" cy="8" r="1.2"/><path d="M9 8h6"/></svg>',
 Refrigerator:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="7" y="2.5" width="18" height="27" rx="3"/><path d="M7 13h18M11 8v2M11 17v5"/></svg>',
 Dishwasher:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4.5" y="3" width="23" height="26" rx="3"/><path d="M4.5 9h23"/><circle cx="9" cy="6" r=".6"/><circle cx="13" cy="6" r=".6"/><path d="M10 16h12M10 21h12"/></svg>',
 Stove:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4.5" y="3" width="23" height="26" rx="3"/><circle cx="11" cy="9" r="2.5"/><circle cx="21" cy="9" r="2.5"/><rect x="9" y="15" width="14" height="9" rx="1.5"/></svg>',
 Microwave:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="7" width="26" height="18" rx="3"/><rect x="7" y="11" width="13" height="10" rx="1.5"/><path d="M24 12v1M24 16v1M24 20v1"/></svg>',
 wrench:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0 5 5l-9.4 9.4a2.1 2.1 0 0 1-3-3l9.4-9.4z"/><path d="M14.7 6.3a4 4 0 0 1 5-1.6l-2.6 2.6 1 2.3 2.3 1"/></svg>',
 tag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13l-7 7-9-9V4h7z"/><circle cx="8.5" cy="8.5" r="1.3"/></svg>',
 truck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6h11v10H2zM13 9h4l4 4v3h-8"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
 build:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V4h11v17M15 9h5v12M8 8h3M8 12h3M8 16h3M4 21h16"/></svg>',
 cog:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>',
 shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
 phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
 mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>'
};
window.IC=IC;
var L=A.up;
function img(p){return L+p}
var here=(location.pathname.split('/').pop()||'index.html');
var nav=[['index.html','Home'],['repairs.html','Repairs'],['shop.html','Shop'],['property-managers.html','Property managers'],['about.html','About'],['careers.html','Careers'],['contact.html','Contact']];
var hd='<div class="cs">Concept redesign by <a href="'+A.own+'" target="_blank" rel="noopener">Unlikely Technology</a> &nbsp;|&nbsp; <a href="'+A.own+'" target="_blank" rel="noopener">michael-unlikelytechnology.web.app</a></div>'+
'<header class="h" id="hd"><div class="wrap hb"><a class="lg" href="index.html"><img src="'+A.logo+'" alt="ABA Appliances Sales and Service"></a><nav>'+
nav.map(function(n){var on=(here==n[0]||(here=='repair.html'&&n[0]=='repairs.html'))?' class="on"':'';return '<a href="'+n[0]+'"'+on+'>'+n[1]+'</a>'}).join('')+
'</nav><a class="call" href="'+A.tel+'">Call us<b>'+A.phone+'</b></a><a class="btn o" href="'+A.book+'" target="_blank" rel="noopener">Book a repair</a><button class="burger" aria-label="Menu" id="bg"><i></i><i></i><i></i></button></div></header>';
var ft='<div class="mid">Website redesign concept by <a href="'+A.own+'" target="_blank" rel="noopener">Unlikely Technology</a></div>'+
'<footer><div class="wrap"><div class="fg"><div><a class="lg" href="index.html"><img src="'+A.logo+'" alt="ABA Appliances"></a><p style="font-size:15.5px">Family-owned appliance sales and service in Saskatoon. Repairs, refurbished appliances, installation, delivery and moving.</p></div>'+
'<div><h4>Visit</h4><a href="repairs.html">Repairs</a><a href="shop.html">Shop appliances</a><a href="property-managers.html">Property managers</a><a href="careers.html">Careers</a></div>'+
'<div><h4>Company</h4><a href="about.html">About us</a><a href="contact.html#faq">FAQ</a><a href="contact.html">Contact</a><a href="'+A.book+'" target="_blank" rel="noopener">Book a repair</a></div>'+
'<div><h4>Find us</h4><a href="'+A.tel+'">'+A.phone+'</a><a href="mailto:'+A.email+'">'+A.email+'</a><a style="line-height:1.4">'+A.addr+'</a></div></div>'+
'<div class="fb"><span>Concept design. Not the live ABA Appliances website.</span><span>Built by <a href="'+A.own+'" target="_blank" rel="noopener">Unlikely Technology</a> &middot; <a href="'+A.own+'" target="_blank" rel="noopener">michael-unlikelytechnology.web.app</a></span></div></div></footer>'+
'<div class="mbar"><a class="btn b" href="'+A.tel+'">Call now</a><a class="btn o" href="'+A.book+'" target="_blank" rel="noopener">Book a repair</a></div>';
var h=document.getElementById('hdr'),f=document.getElementById('ftr');
if(h)h.outerHTML=hd; if(f)f.outerHTML=ft;
var hdEl=document.getElementById('hd'),bg=document.getElementById('bg');
if(bg)bg.onclick=function(){hdEl.classList.toggle('open')};
// product cards
window.prodCard=function(p,tag){return '<a class="prod rv" href="'+p.h+'" target="_blank" rel="noopener"><div class="im"><img loading="lazy" src="'+img(p.i)+'" alt="'+p.t+'"></div><div class="tx"><div class="m">'+p.m+(tag?'<span class="badge">'+tag+'</span>':'')+'</div><h4>'+p.t+'</h4><div class="pr">'+p.p+'</div></div></a>'};
var pg=document.getElementById('prods'); if(pg)pg.innerHTML=A.products.map(function(p){return prodCard(p,'Refurbished')}).join('');
var pp=document.getElementById('parts'); if(pp)pp.innerHTML=A.parts.map(function(p){return prodCard(p)}).join('');
var cc=document.getElementById('cats'); if(cc)cc.innerHTML=A.cats.map(function(c){return '<a class="chip" href="https://abaappliances.ca/product-category/'+c[1]+'/" target="_blank" rel="noopener">'+c[0]+'</a>'}).join('');
var br=document.getElementById('brands'); if(br)br.innerHTML=A.brands.map(function(b){return '<span>'+b+'</span>'}).join('');
var mq=document.getElementById('mqi'); if(mq){var t=A.brands.map(function(b){return '<span>'+b+'</span>'}).join(''); mq.innerHTML=t+t;}
var fq=document.getElementById('faq'); if(fq)fq.innerHTML=A.faq.map(function(q){return '<details><summary>'+q[0]+'</summary><p>'+q[1]+'</p></details>'}).join('');
// picker
var S={
 Washer:['Not draining','Not spinning','Leaking water','Loud noise','Will not start'],
 Dryer:['Not heating','Takes too long to dry','Loud noise','Will not start','Door will not latch'],
 Refrigerator:['Not cooling','Freezer not freezing','Leaking water','Loud noise','Ice maker not working'],
 Dishwasher:['Not draining','Not cleaning well','Leaking','Will not start','Door will not latch'],
 Stove:['Burner will not heat','Oven will not heat','Igniter clicks but no flame','Control panel not working','Door or hinge broken'],
 Microwave:['Not heating','Sparking','Turntable stuck','Buttons not working','Will not turn on']
};
var pk=document.getElementById('pick');
if(pk){
 var st={a:null,s:null};
 var draw=function(){
  var n=st.s?3:st.a?2:1,bar='<div class="steps"><i class="on"></i><i class="'+(n>1?'on':'')+'"></i><i class="'+(n>2?'on':'')+'"></i></div>',b='';
  if(n==1){
   b='<h3>What needs fixing?</h3><p class="sub">Pick your appliance. Takes 10 seconds.</p>'+bar+'<div class="opts">'+A.appliances.map(function(x){return '<button class="opt" data-a="'+x[0]+'">'+IC[x[0]]+x[0]+'</button>'}).join('')+'</div>';
  }else if(n==2){
   b='<button class="pback" data-back="1">&larr; Change appliance</button><h3>What is it doing?</h3><p class="sub">'+st.a+'</p>'+bar+'<div class="opts one">'+S[st.a].map(function(x){return '<button class="opt" data-s="'+x+'">'+x+'</button>'}).join('')+'</div>';
  }else{
   b='<button class="pback" data-back="2">&larr; Change problem</button><h3>We can help with that.</h3><p class="sub">'+st.a+': '+st.s.toLowerCase()+'</p>'+bar+'<div class="res"><h4>Book a technician</h4><p>Choose a time online. We will look at your '+st.a.toLowerCase()+' and tell you the fix before any work starts.</p><div class="acts"><a class="btn o" href="'+A.book+'" target="_blank" rel="noopener">Book online</a><a class="btn l" href="'+A.tel+'">Call '+A.phone+'</a></div></div>';
  }
  pk.innerHTML=b;
  pk.querySelectorAll('[data-a]').forEach(function(e){e.onclick=function(){st.a=e.dataset.a;draw()}});
  pk.querySelectorAll('[data-s]').forEach(function(e){e.onclick=function(){st.s=e.dataset.s;draw()}});
  pk.querySelectorAll('[data-back]').forEach(function(e){e.onclick=function(){if(e.dataset.back=='1'){st.a=null;st.s=null}else{st.s=null}draw()}});
 };
 draw();
}
// appliance repair cards + detail
var ag=document.getElementById('appl');
if(ag)ag.innerHTML=A.appliances.map(function(x){return '<a class="card rv" href="repair.html?a='+x[0].toLowerCase()+'"><div class="ic">'+IC[x[0]]+'</div><h3>'+x[0]+' repair</h3><p>'+x[1]+'.</p><span class="go">See what we fix &rarr;</span></a>'}).join('');
var rd=document.getElementById('rdetail');
if(rd){
 var q=(new URLSearchParams(location.search).get('a')||'washer').toLowerCase();
 var it=A.appliances.filter(function(x){return x[0].toLowerCase()==q})[0]||A.appliances[0];
 var nm=it[0];
 document.title=nm+' repair in Saskatoon | ABA Appliances (concept)';
 document.getElementById('rh1').textContent=nm+' repair in Saskatoon';
 document.getElementById('rcr').textContent=nm+' repair';
 document.getElementById('rlead').textContent='A technician comes to your home or business, finds the fault and explains the fix before starting. Repairs come with a warranty.';
 document.getElementById('rsym').innerHTML=S[nm].map(function(s){return '<div>'+s+'<small>Book a visit and we will find the cause.</small></div>'}).join('');
 document.getElementById('rother').innerHTML=A.appliances.filter(function(x){return x[0]!=nm}).map(function(x){return '<a class="chip" href="repair.html?a='+x[0].toLowerCase()+'">'+x[0]+'</a>'}).join('');
 document.getElementById('rname').textContent=nm.toLowerCase();
}
// contact form
var cf=document.getElementById('cform');
if(cf)cf.onsubmit=function(e){e.preventDefault();document.getElementById('ok').style.display='block';cf.style.display='none'};
var af=document.getElementById('aform');
if(af)af.onsubmit=function(e){e.preventDefault();document.getElementById('aok').style.display='block';af.style.display='none'};
// reveal
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12}):null;
document.querySelectorAll('.rv').forEach(function(e){io?io.observe(e):e.classList.add('in')});
})();
