(function(){
var A=LC,here=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'');
var nav=[['portraits','Portraits'],['weddings','Weddings'],['locations','Locations'],['about','About'],['contact','Contact']];
var solid=document.body.hasAttribute('data-solid');
var hd='<div class="cs">Concept redesign by <a href="'+A.own+'" target="_blank" rel="noopener">Unlikely Technology</a> &nbsp;|&nbsp; <a href="'+A.own+'" target="_blank" rel="noopener">michael-unlikelytechnology.web.app</a></div>'+
'<header class="h'+(solid?' solid':'')+'" id="hd"><div class="wrap hb"><a class="lg" href="index.html">Leigh <i>Castelli</i></a><nav>'+
nav.map(function(n){return '<a href="'+n[0]+'.html"'+(here==n[0]||(here=='location'&&n[0]=='locations')?' class="on"':'')+'>'+n[1]+'</a>'}).join('')+
'<a class="cta" href="contact.html">Inquire</a></nav><button class="burger" id="bg" aria-label="Menu"><i></i><i></i></button></div></header>';
var ft='<div class="mid">Website concept by <a href="'+A.own+'" target="_blank" rel="noopener">Unlikely Technology</a> &middot; <a href="'+A.own+'" target="_blank" rel="noopener">michael-unlikelytechnology.web.app</a></div>'+
'<footer><div class="wrap"><div class="fg"><div><div class="lg">Leigh Castelli</div><p style="margin-top:14px;font-size:16px">Natural light family, wedding and portrait photography in San Diego and the surrounding coast.</p></div>'+
'<div><h4>Explore</h4><a href="portraits.html">Portraits</a><a href="weddings.html">Weddings</a><a href="about.html">About Leigh</a><a href="contact.html">Inquire</a></div>'+
'<div><h4>Locations</h4>'+Object.keys(A.cities).map(function(k){return '<a href="location.html?c='+k+'">'+A.cities[k].n+'</a>'}).join('')+'</div>'+
'<div><h4>Say hello</h4><a href="'+A.tel+'">'+A.phone+'</a><a href="mailto:'+A.email+'" style="word-break:break-all">'+A.email+'</a></div></div>'+
'<div class="fb"><span>Concept design. Not the live leighcastelliphotography.com. Photographs belong to Leigh Castelli Photography.</span><span>Built by <a href="'+A.own+'" target="_blank" rel="noopener">Unlikely Technology</a> &middot; <a href="'+A.own+'" target="_blank" rel="noopener">michael-unlikelytechnology.web.app</a></span></div></div></footer>'+
'<div class="mbar"><a href="'+A.tel+'">Call</a><a href="contact.html">Inquire</a></div>'+
'<div class="lb" id="lb"><button aria-label="Close">&times;</button><img alt=""></div>';
var h=document.getElementById('hdr'),f=document.getElementById('ftr');
if(h)h.outerHTML=hd; if(f)f.outerHTML=ft;
var hdEl=document.getElementById('hd');
document.getElementById('bg').onclick=function(){hdEl.classList.toggle('open')};
// where
var w=document.getElementById('where');
if(w)w.innerHTML=Object.keys(A.cities).map(function(k){var c=A.cities[k];return '<a class="rv" href="location.html?c='+k+'"><h3>'+c.n+'</h3><p>'+c.t+'</p></a>'}).join('');
// location page
var lh=document.getElementById('locname');
if(lh){
 var k=new URLSearchParams(location.search).get('c')||'encinitas';var c=A.cities[k]||A.cities.encinitas;
 document.title=c.n+' family and wedding photographer | Leigh Castelli (concept)';
 lh.textContent=c.n+' family and wedding photographer';
 document.getElementById('loct').textContent=c.t;
 document.getElementById('locp').textContent=c.p;
 document.getElementById('locn').textContent=c.n;
 document.querySelectorAll('.locn').forEach(function(e){e.textContent=c.n});
 var im=document.getElementById('locimg');im.src=A.cdn+'1600/'+A.ph[c.img];im.alt='Family photographed near '+c.n;
 document.getElementById('locother').innerHTML=Object.keys(A.cities).filter(function(x){return x!=k}).map(function(x){return '<a class="lnk" style="margin-right:22px;display:inline-block;margin-bottom:12px" href="location.html?c='+x+'">'+A.cities[x].n+'</a>'}).join('');
}
// lightbox
var lb=document.getElementById('lb'),li=lb.querySelector('img');
document.querySelectorAll('.gal a').forEach(function(a){a.onclick=function(e){e.preventDefault();li.src=a.href;lb.classList.add('on')}});
lb.onclick=function(){lb.classList.remove('on')};
document.addEventListener('keydown',function(e){if(e.key=='Escape')lb.classList.remove('on')});
// form
var cf=document.getElementById('cform');
if(cf)cf.onsubmit=function(e){e.preventDefault();document.getElementById('ok').style.display='block';cf.style.display='none'};
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1}):null;
document.querySelectorAll('.rv').forEach(function(e){io?io.observe(e):e.classList.add('in')});
})();
