(function(){
"use strict";
var P = window.LS_PRODUCTS, BASE = window.LS_BASE, OWN = "https://michael-unlikelytechnology.web.app/", FREE = 25;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function money(n){return "£"+(Math.round(n*100)/100).toFixed(n%1?2:0)}
function img(name,w){return BASE+name+"?width="+w}
function srcset(name){return img(name,480)+" 480w, "+img(name,800)+" 800w, "+img(name,1200)+" 1200w"}
function byH(h){return P.filter(function(p){return p.h===h})[0]}
function title(p){return p.t+(p.sub?" – "+p.sub:"")}
function off(p){return p.c?Math.floor((p.c-p.p)/p.c*100):0}

/* cart */
var cart=[]; try{cart=JSON.parse(sessionStorage.getItem("lsbag")||"[]")}catch(e){}
function save(){try{sessionStorage.setItem("lsbag",JSON.stringify(cart))}catch(e){}}
function count(){return cart.reduce(function(a,l){return a+l.q},0)}
function subtotal(){return cart.reduce(function(a,l){return a+byH(l.h).p*l.q},0)}
function add(h,size,q){
  var f=cart.filter(function(l){return l.h===h&&l.s===size})[0];
  if(f) f.q+=q||1; else cart.push({h:h,s:size,q:q||1});
  save(); drawBag(); openBag();
}

/* chrome */
var svg={
  bag:'<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  menu:'<svg viewBox="0 0 24 24"><path d="M3 8h18M3 16h18"/></svg>',
  x:'<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg>',
  search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg>',
  plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  truck:'<svg viewBox="0 0 24 24"><path d="M2 6h11v10H2zM13 10h5l3 3v3h-8"/><circle cx="7" cy="17.5" r="1.7"/><circle cx="17" cy="17.5" r="1.7"/></svg>',
  ret:'<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M4 4v5h5"/></svg>',
  lock:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="1"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'
};
window.LSsvg=svg;
var navLinks=[["shop.html","New in"],["shop.html?c=dresses","Dresses"],["shop.html?c=jumpsuits","Jumpsuits"],["shop.html?c=trousers","Trousers"],["shop.html?c=tops","Tops"]];
function chrome(){
  var top=document.createElement("div");
  top.innerHTML=
   '<div class="concept">Design concept by Unlikely Technology · <a href="'+OWN+'" target="_blank" rel="noopener">michael-unlikelytechnology.web.app</a></div>'+
   '<div class="announce"><b>Free UK delivery</b> over £25 · 10% off when you sign up</div>'+
   '<header class="hdr"><div class="in">'+
     '<div class="l"><button class="ic burger" aria-label="Open menu" id="mb">'+svg.menu+'</button>'+
     '<nav class="desk" aria-label="Main">'+navLinks.map(function(l){return '<a href="'+l[0]+'">'+l[1]+'</a>'}).join("")+'</nav></div>'+
     '<a class="logo" href="index.html" aria-label="Lucky Secret London home"><img src="'+window.LS_LOGO+'&width=400" alt="Lucky Secret London" width="200" height="34"></a>'+
     '<div class="r"><a class="ic" href="shop.html" aria-label="Browse all products">'+svg.search+'</a><button class="ic" id="bb" aria-label="Open bag">'+svg.bag+'<span class="cnt" id="cn" data-n="0">0</span></button></div>'+
   '</div></header>';
  var m=$("main"); while(top.firstChild) document.body.insertBefore(top.firstChild,m);
  var extra=document.createElement("div");
  extra.innerHTML=
   '<div class="menu" id="menu" aria-hidden="true"><div class="top"><a href="index.html"><img src="'+window.LS_LOGO+'&width=300" alt="Lucky Secret London" height="34" style="height:34px;width:auto"></a><button class="ic" id="mc" aria-label="Close menu">'+svg.x+'</button></div>'+
     '<ul>'+navLinks.map(function(l){return '<li><a href="'+l[0]+'">'+l[1]+'</a></li>'}).join("")+'</ul>'+
     '<div class="foot">Questions? <a href="mailto:enquiries@luckysecretlondon.com">enquiries@luckysecretlondon.com</a><a href="'+window.LS_LIVE+'/pages/contact-us" target="_blank" rel="noopener">Contact page on the live store</a></div></div>'+
   '<div class="scrim" id="sc"></div>'+
   '<aside class="bag" id="bag" aria-label="Shopping bag" aria-hidden="true"><header><h3>Your bag</h3><button class="ic" id="bc" aria-label="Close bag">'+svg.x+'</button></header>'+
     '<div class="ship" id="ship"></div><div class="lines" id="lines"></div>'+
     '<footer><div class="tot"><span>Subtotal</span><b id="sub">£0</b></div><button class="btn dark block" id="co">Checkout</button><p class="dn" id="dn"></p></footer></aside>'+
   '<div class="modal" id="mod" role="dialog" aria-modal="true" aria-label="Size guide"><div class="box"><header><h3>Size guide</h3><button class="ic" id="mx" aria-label="Close size guide">'+svg.x+'</button></header><img id="mimg" alt="Lucky Secret London size guide" width="604" height="472"></div></div>';
  while(extra.firstChild) document.body.appendChild(extra.firstChild);

  var foot=document.createElement("footer");
  foot.innerHTML='<div class="wrap"><div class="cols">'+
    '<div><img src="'+window.LS_LOGO+'&width=400" alt="Lucky Secret London" width="260" height="44"><p style="margin-top:14px;max-width:34ch;opacity:.85">Affordable luxury fashion for women. Rooted in London, designed for everywhere.</p></div>'+
    '<div><h4>Shop</h4><ul>'+navLinks.map(function(l){return '<li><a href="'+l[0]+'">'+l[1]+'</a></li>'}).join("")+'</ul></div>'+
    '<div><h4>Help</h4><ul>'+[["delivery","Delivery"],["returns","Returns"],["size-guides","Size guides"],["faq","FAQ"],["contact-us","Contact us"]].map(function(l){return '<li><a href="'+window.LS_LIVE+'/pages/'+l[0]+'" target="_blank" rel="noopener">'+l[1]+'</a></li>'}).join("")+'</ul></div>'+
    '<div><h4>Company</h4><ul>'+[["about-us","About us"],["the-brand","The brand"],["sustainability-ethics","Sustainability and ethics"],["terms-and-conditions","Terms and conditions"],["privacy-notice","Privacy notice"]].map(function(l){return '<li><a href="'+window.LS_LIVE+'/pages/'+l[0]+'" target="_blank" rel="noopener">'+l[1]+'</a></li>'}).join("")+'</ul></div>'+
    '</div><div class="small"><span>Concept by <a href="'+OWN+'" target="_blank" rel="noopener">Unlikely Technology</a> · <a href="'+OWN+'" target="_blank" rel="noopener">michael-unlikelytechnology.web.app</a></span><span>Design concept only. Photos and products belong to Lucky Secret London. Live store: <a href="'+window.LS_LIVE+'" target="_blank" rel="noopener">luckysecretlondon.com</a></span></div></div>';
  document.body.appendChild(foot);

  $("#mb").onclick=function(){$("#menu").classList.add("open");$("#menu").setAttribute("aria-hidden","false")};
  $("#mc").onclick=function(){$("#menu").classList.remove("open");$("#menu").setAttribute("aria-hidden","true")};
  $("#bb").onclick=openBag; $("#bc").onclick=closeBag; $("#sc").onclick=closeBag;
  $("#mx").onclick=function(){$("#mod").classList.remove("open")};
  $("#mod").onclick=function(e){if(e.target===this)this.classList.remove("open")};
  $("#co").onclick=function(){$("#dn").textContent="Concept only. On the live store this button goes to Shopify checkout, so nothing is charged here."};
  document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeBag();$("#mod").classList.remove("open");$("#menu").classList.remove("open")}});
  drawBag();
}
function openBag(){$("#bag").classList.add("open");$("#sc").classList.add("open");$("#bag").setAttribute("aria-hidden","false")}
function closeBag(){$("#bag").classList.remove("open");$("#sc").classList.remove("open");$("#bag").setAttribute("aria-hidden","true")}
function drawBag(){
  var n=count(), st=subtotal(), c=$("#cn"); c.textContent=n; c.setAttribute("data-n",n);
  $("#sub").textContent=money(st);
  var left=FREE-st;
  $("#ship").innerHTML=(left>0?(st===0?'Free UK delivery on orders over £25':'You are <b>'+money(left)+'</b> away from free UK delivery'):'<b>You have unlocked free UK delivery</b>')+'<div class="tr"><i style="width:'+Math.min(100,st/FREE*100)+'%"></i></div>';
  var L=$("#lines");
  if(!cart.length){L.innerHTML='<div class="empty">Your bag is empty.<br><br><a class="btn dark" href="shop.html">Shop new in</a></div>';$("#co").disabled=true;$("#co").style.opacity=.4;return}
  $("#co").disabled=false;$("#co").style.opacity=1;
  L.innerHTML=cart.map(function(l,i){var p=byH(l.h);return '<div class="ln"><a class="im" href="product.html?p='+p.h+'"><img src="'+img(p.i[0],240)+'" alt="'+esc(p.t)+'" width="78" height="104"></a>'+
    '<div><h4>'+esc(p.t)+'</h4><small>'+esc(p.col)+' · Size '+esc(l.s)+'</small><div class="q"><button aria-label="One less" data-a="d" data-i="'+i+'">−</button><span>'+l.q+'</span><button aria-label="One more" data-a="u" data-i="'+i+'">+</button></div><button class="rm" data-a="r" data-i="'+i+'">Remove</button></div>'+
    '<div>'+money(p.p*l.q)+'</div></div>'}).join("");
  $$("button[data-a]",L).forEach(function(b){b.onclick=function(){var i=+b.getAttribute("data-i"),a=b.getAttribute("data-a");
    if(a==="u")cart[i].q++; else if(a==="d"){cart[i].q--; if(cart[i].q<1)cart.splice(i,1)} else cart.splice(i,1);
    save();drawBag()}});
}

/* cards */
function card(p,opt){
  var sale=p.c?'<span class="tag">-'+off(p)+'%</span>':"";
  var pr=p.c?'<span class="now">'+money(p.p)+'</span><s>'+money(p.c)+'</s>':money(p.p);
  var b=p.i[1]?'<img class="b" loading="lazy" decoding="async" alt="" src="'+img(p.i[1],600)+'" srcset="'+srcset(p.i[1])+'" sizes="(min-width:1100px) 24vw, 46vw">':"";
  return '<article class="card" data-h="'+p.h+'"><div class="ph">'+sale+
    '<a href="product.html?p='+p.h+'" aria-label="'+esc(title(p))+'" style="position:absolute;inset:0;z-index:1"></a>'+
    '<img loading="'+(opt&&opt.eager?"eager":"lazy")+'" alt="'+esc(title(p)+", front view")+'" src="'+img(p.i[0],600)+'" srcset="'+srcset(p.i[0])+'" sizes="(min-width:1100px) 24vw, 46vw">'+b+
    '<button class="qa" aria-label="Quick add '+esc(p.t)+'" data-q="'+p.h+'">'+svg.plus+'</button>'+
    '<div class="qs"><p><span>Choose a size</span><button data-qc aria-label="Close">'+svg.x.replace('<svg','<svg style="width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:1.5"')+'</button></p><div class="pills">'+
    p.sz.map(function(s){return '<button class="pill" data-s="'+esc(s)+'">'+esc(s)+'</button>'}).join("")+'</div></div></div>'+
    '<div class="meta"><h3><a href="product.html?p='+p.h+'">'+esc(p.t)+'</a></h3>'+(p.sub?'<div class="sub">'+esc(p.sub)+'</div>':'')+'<div class="price">'+pr+'</div></div></article>';
}
function wire(root){
  $$(".card",root).forEach(function(c){
    var h=c.getAttribute("data-h");
    $(".qa",c).onclick=function(){$$(".card.qo").forEach(function(o){if(o!==c)o.classList.remove("qo")});c.classList.toggle("qo")};
    $("[data-qc]",c).onclick=function(){c.classList.remove("qo")};
    $$(".pill",c).forEach(function(b){b.onclick=function(){add(h,b.getAttribute("data-s"),1);c.classList.remove("qo")}});
  });
}
function fill(id,list,opt){var el=$(id);if(!el)return;el.innerHTML=list.map(function(p,i){return card(p,{eager:i<2})}).join("");wire(el)}

/* pages */
function home(){
  var order=["aurelia-cream-paisley-gold-lurex-midi-dress","red-stripe-wide-leg-trousers","amara-black-satin-midi-dress","navy-polka-dot-wide-leg-trousers","azure-leaf-wide-leg-jumpsuit","s-elara-burgundy-pleated-midi-dress","celeste-velvet-shirred-mini-dress","ls-nova-button-hem-oversized-sweatshirt-black"];
  fill("#rail",order.map(byH));
  var tile={dresses:["aurelia-cream-paisley-gold-lurex-midi-dress",0],jumpsuits:["azure-leaf-wide-leg-jumpsuit",0],trousers:["red-stripe-wide-leg-trousers",0],tops:["ls-nova-button-hem-oversized-sweatshirt-black",0]};
  $("#tiles").innerHTML=window.LS_CATS.map(function(c){var p=byH(tile[c.k][0]),n=P.filter(function(x){return x.cat===c.k}).length;
    return '<a class="tile" href="shop.html?c='+c.k+'"><img loading="lazy" alt="'+esc(c.n+": "+p.t)+'" src="'+img(p.i[tile[c.k][1]],600)+'" srcset="'+srcset(p.i[tile[c.k][1]])+'" sizes="(min-width:900px) 24vw, 48vw"><span>'+c.n+'<small>'+n+' styles</small></span></a>'}).join("");
  var u=P.filter(function(p){return p.p<30});
  $("#under").innerHTML=u.map(function(p,i){return card(p)}).join("")+'<a class="tile" href="shop.html" style="aspect-ratio:auto;min-height:100%;display:grid;place-items:center;background:var(--bone);color:var(--ink)"><span style="position:static;text-align:center;padding:20px;font-size:28px">See every style<small style="margin-top:8px;font-size:13.5px;letter-spacing:.1em;text-transform:uppercase">Shop new in</small></span></a>';
  wire($("#under"));
  var f=byH("aurelia-cream-paisley-gold-lurex-midi-dress");
  $("#fimg").src=img(f.i[1],1000); $("#fimg").srcset=srcset(f.i[1]); $("#fprice").textContent=money(f.p);
  $("#nlf").onsubmit=function(e){e.preventDefault();var v=$("#nle").value.trim();$("#nlo").textContent=/\S+@\S+\.\S+/.test(v)?"Thank you. On the live store this joins the Klaviyo list and sends the 10% code.":"Please enter a valid email address."};
}
function shop(){
  var q=new URLSearchParams(location.search), cat=q.get("c")||"all", sort="featured";
  function draw(){
    var l=P.filter(function(p){return cat==="all"||p.cat===cat});
    if(sort==="lh")l=l.slice().sort(function(a,b){return a.p-b.p}); if(sort==="hl")l=l.slice().sort(function(a,b){return b.p-a.p});
    fill("#grid",l); $("#cnt").textContent=l.length+" styles";
    $$(".chip").forEach(function(c){var on=c.getAttribute("data-c")===cat;c.setAttribute("aria-pressed",on);if(on&&c.parentNode.scrollWidth>c.parentNode.clientWidth){c.parentNode.scrollLeft=c.offsetLeft-16}});
    var n=cat==="all"?"New in":window.LS_CATS.filter(function(c){return c.k===cat})[0].n; $("#ttl").textContent=n; document.title=n+" | Lucky Secret London (concept)";
  }
  $("#chips").innerHTML='<button class="chip" data-c="all">All</button>'+window.LS_CATS.map(function(c){return '<button class="chip" data-c="'+c.k+'">'+c.n+'</button>'}).join("");
  $$(".chip").forEach(function(c){c.onclick=function(){cat=c.getAttribute("data-c");history.replaceState(null,"",cat==="all"?"shop.html":"shop.html?c="+cat);draw()}});
  $("#sort").onchange=function(){sort=this.value;draw()};
  draw();
}
var SW={"Gold":"#c6a255","Black":"#141210","Burgundy":"#6b1f2b","Beige":"#cdbba0","Leopard":"#a8783f","Dark Navy":"#1c2150","White":"#f5f5f2","Multicolour":"conic-gradient(#2a9d8f,#f3efe8,#e9b949,#c9572b,#2a9d8f)"};
function product(){
  var h=new URLSearchParams(location.search).get("p")||"navy-polka-dot-wide-leg-trousers", p=byH(h)||byH("navy-polka-dot-wide-leg-trousers");
  document.title=p.t+" | Lucky Secret London (concept)";
  $("#crumb").innerHTML='<a href="index.html">Home</a> / <a href="shop.html?c='+p.cat+'">'+window.LS_CATS.filter(function(c){return c.k===p.cat})[0].n+'</a> / '+esc(p.t);
  $("#pt").textContent=p.t; $("#ps").textContent=p.sub||""; if(!p.sub)$("#ps").style.display="none";
  $("#pp").innerHTML=p.c?'<span class="now">'+money(p.p)+'</span><s>'+money(p.c)+'</s> <span class="tag" style="position:static;display:inline-block;margin-left:8px">-'+off(p)+'%</span>':money(p.p);
  $("#pd").textContent=p.d;
  $("#trk").innerHTML=p.i.map(function(n,i){return '<div class="slide"><img '+(i?'loading="lazy" ':'')+'alt="'+esc(p.t+", photo "+(i+1)+" of "+p.i.length)+'" src="'+img(n,900)+'" srcset="'+img(n,600)+' 600w, '+img(n,1000)+' 1000w, '+img(n,1500)+' 1500w" sizes="(min-width:900px) 46vw, 100vw"></div>'}).join("");
  $("#th").innerHTML=p.i.map(function(n,i){return '<button aria-label="Show photo '+(i+1)+'"'+(i===0?' aria-current="true"':'')+'><img alt="" loading="lazy" src="'+img(n,160)+'"></button>'}).join("");
  $("#dots").innerHTML=p.i.map(function(n,i){return '<i'+(i===0?' class="on"':'')+'></i>'}).join("");
  var trk=$("#trk");
  function cur(){return Math.round(trk.scrollLeft/trk.clientWidth)}
  trk.addEventListener("scroll",function(){var c=cur();$$("#dots i").forEach(function(d,i){d.classList.toggle("on",i===c)});$$("#th button").forEach(function(d,i){d.setAttribute("aria-current",i===c)})},{passive:true});
  $$("#th button").forEach(function(b,i){b.onclick=function(){trk.scrollTo({left:i*trk.clientWidth,behavior:"smooth"})}});
  $("#sw").innerHTML='<i style="--sw:'+(SW[p.col]||"#444")+';background:var(--sw)"></i>'+esc(p.col);
  var sel=null,qty=1;
  $("#sizes").innerHTML=p.sz.map(function(s){return '<button class="pill" aria-pressed="false" data-s="'+esc(s)+'">'+esc(s)+'</button>'}).join("");
  $$("#sizes .pill").forEach(function(b){b.onclick=function(){sel=b.getAttribute("data-s");$$("#sizes .pill").forEach(function(x){x.setAttribute("aria-pressed",x===b)});$("#err").textContent="";$("#chosen").textContent="Size "+sel}});
  $("#qm").onclick=function(){qty=Math.max(1,qty-1);$("#qv").textContent=qty}; $("#qp").onclick=function(){qty=Math.min(9,qty+1);$("#qv").textContent=qty};
  function go(){if(!sel){$("#err").textContent="Please choose a size first.";$("#sizes").scrollIntoView({behavior:"smooth",block:"center"});return}add(p.h,sel,qty)}
  $("#atc").onclick=go; $("#satc").onclick=go;
  $("#sgb").onclick=function(){$("#mimg").src=img(window.LS_SIZEGUIDE[p.guide],900);$("#mod").classList.add("open")};
  $("#sn").innerHTML="<b>"+esc(p.t)+"</b>"+money(p.p);
  var st=$("#stk"), io=new IntersectionObserver(function(e){var r=e[0];st.classList.toggle("show",!r.isIntersecting&&r.boundingClientRect.top<0)},{threshold:0}); io.observe($("#atc"));
  var rel=P.filter(function(x){return x.h!==p.h}).sort(function(a,b){return (a.cat===p.cat?0:1)-(b.cat===p.cat?0:1)}).slice(0,4);
  fill("#rel",rel);
}

window.addEventListener("DOMContentLoaded",function(){
  chrome();
  var pg=document.body.getAttribute("data-page");
  if(pg==="home")home(); if(pg==="shop")shop(); if(pg==="product")product();
});
})();
