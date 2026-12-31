(function(){
var LINK='https://michael-unlikelytechnology.web.app/';
var band=function(t){return '<div class="mband">'+t+' <b>Michael, Unlikely Technology</b> | <a href="'+LINK+'" target="_blank" rel="noopener">'+LINK+'</a></div>'};
var path=location.pathname.split('/').pop()||'index.html';
var head=band('Concept built for Kranti Priya by')+'<div class="annc">Complimentary Shipping On Prepaid Orders</div>'+
'<header class="top"><div class="wrap hd"><a class="logo" href="index.html">Kranti Priya<i>.</i></a>'+
'<nav class="nv"><a href="index.html" class="'+(path=='index.html'?'on':'')+'">Home</a><a href="shop.html" class="'+(path=='shop.html'||path=='product.html'?'on':'')+'">Our Sarees</a><a href="index.html#sisters">About Us</a><a href="track.html" class="'+(path=='track.html'?'on':'')+'">Track order</a></nav>'+
'<div class="ic"><button class="ib" id="sb" aria-label="Search">&#9906;<span class="lb">Search</span></button><button class="ib" id="wlb" aria-label="Wishlist">&#9825;<span class="lb">Wishlist</span><b id="wlc">0</b></button><button class="ib" id="bgb" aria-label="Bag">Bag<b id="bgc">0</b></button></div></div><nav class="mn2"><a href="index.html">Home</a><a href="shop.html">Our Sarees</a><a href="index.html#sisters">About Us</a><a href="track.html">Track order</a></nav></header>';
document.body.insertAdjacentHTML('afterbegin',head);
var foot='<footer><div class="wrap"><div class="big">Kranti Priya.</div><p>From our sisterhood to your wardrobe. Sarees thoughtfully chosen by Kranti and Priyanka.</p>'+
'<div class="fc"><a href="shop.html">All Sarees</a><a href="track.html">Track your order</a><a href="https://krantipriya.com/pages/contact" target="_blank" rel="noopener">Contact</a></div>'+
'<p>Concept built as a working sample for Kranti Priya by <b>Michael, Unlikely Technology</b>: <a href="'+LINK+'" target="_blank" rel="noopener">'+LINK+'</a></p>'+
'<p style="opacity:.6;font-size:12px">Not affiliated with Kranti Priya. Saree names, prices and photos come from the live store. Reviews, delivery checks and order status on this page are demo layouts, and the bag and forms save nothing.</p></div></footer>'+'<div class="mband"><b>Michael, Unlikely Technology</b> | <a href="'+LINK+'" target="_blank" rel="noopener">'+LINK+'</a></div>';
document.body.insertAdjacentHTML('beforeend',foot);
document.body.insertAdjacentHTML('beforeend','<div class="ov" id="ov"></div><aside class="dr" id="dr" aria-label="Bag"><h3>Your bag <button id="dx" aria-label="Close">&times;</button></h3><div class="dl" id="dl"></div><div class="df"><p style="font-size:14px;margin-bottom:10px">Complimentary shipping on prepaid orders.</p><button class="btn" style="width:100%" id="co">Checkout (demo)</button></div></aside><div class="toast" id="ts" role="status"></div><button class="wa" id="wa">WhatsApp us</button>');
// state
var bag=[],wish=[];
var $=function(i){return document.getElementById(i)};
window.toast=function(m){var t=$('ts');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(function(){t.classList.remove('on')},2400)};
function pop(el){el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}
function drawBag(){$('bgc').textContent=bag.length;pop($('bgc'));var h='';if(!bag.length)h='<p style="padding:30px 0;opacity:.7">Your bag is empty.</p>';bag.forEach(function(id,i){var p=P[id];h+='<div class="dli"><div class="t">'+imgTag(p,200)+'</div><div><b style="font-weight:600">'+p.n+'</b><br>'+rs(p.p)+'</div><button data-r="'+i+'" aria-label="Remove">&times;</button></div>'});$('dl').innerHTML=h}
window.addBag=function(id){bag.push(id);drawBag();toast('Added to your bag');};
window.toggleWish=function(id,btn){var i=wish.indexOf(id);if(i<0){wish.push(id);toast('Saved to your wishlist')}else{wish.splice(i,1)}$('wlc').textContent=wish.length;pop($('wlc'));if(btn)btn.classList.toggle('on',i<0)};
window.isWish=function(id){return wish.indexOf(id)>-1};
function open(v){$('dr').classList.toggle('on',v);$('ov').classList.toggle('on',v)}
$('bgb').onclick=function(){open(true)};$('dx').onclick=$('ov').onclick=function(){open(false)};
$('dl').onclick=function(e){var r=e.target.dataset.r;if(r!==undefined){bag.splice(+r,1);drawBag()}};
$('co').onclick=function(){toast('Demo only. Checkout stays on your own Shopify store.')};
$('wlb').onclick=function(){toast(wish.length?wish.length+' saree(s) saved. The full wishlist page stays as it is.':'Tap the heart on any saree to save it.')};
$('wa').onclick=function(){toast('WhatsApp opens your number here once we connect it.')};
var sr=document.createElement('div');sr.className='sr';sr.id='sr';sr.innerHTML='<div class="wrap"><input id="si" placeholder="Search sarees, fabric or colour" autocomplete="off" aria-label="Search sarees"><div class="srr" id="srr"></div></div>';document.querySelector('header.top').appendChild(sr);
$('sb').onclick=function(){sr.classList.toggle('on');if(sr.classList.contains('on'))$('si').focus()};
$('si').oninput=function(){var q=this.value.trim().toLowerCase();if(q.length<2){$('srr').innerHTML='';return}var m=P.filter(function(p){return (p.n+' '+p.f+' '+p.tg+' '+p.sk).toLowerCase().indexOf(q)>-1}).slice(0,6);$('srr').innerHTML=m.length?m.map(function(p){return '<a href="product.html?p='+p.id+'"><span class="st">'+imgTag(p,120)+'</span><span><b>'+p.n+'</b><br>'+rs(p.p)+(p.s?'':' (sold out)')+'</span></a>'}).join(''):'<p>No saree found for "'+this.value+'". Try silk, cotton or a colour.</p>'};
document.addEventListener('keydown',function(e){if(e.key=='Escape')sr.classList.remove('on')});
drawBag();
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.1});
window.observe=function(){document.querySelectorAll('.rv:not(.on)').forEach(function(e){io.observe(e)})};observe();
// card builder
window.card=function(p){var tag=!p.s?'<span class="tg so">Sold out</span>':(pct(p)?'<span class="tg">'+pct(p)+'% off</span>':'');
return '<div class="pc rv"><div class="im">'+cimg(p,600)+'<a href="product.html?p='+p.id+'" aria-label="'+p.n+'"></a>'+tag+'<button class="wl'+(isWish(p.id)?' on':'')+'" data-w="'+p.id+'" aria-label="Save to wishlist">&#9825;</button></div><small class="fl">'+p.f+'</small><h3><a href="product.html?p='+p.id+'">'+p.n+'</a></h3><div class="pr">'+(p.o?'<s>'+rs(p.o)+'</s>':'')+'<b>'+rs(p.p)+'</b></div>'+(p.s?'<button class="q" data-a="'+p.id+'">Add to bag</button>':'<button class="q" data-n="'+p.id+'">Notify me</button>')+'</div>'};
document.addEventListener('click',function(e){var t=e.target.closest('[data-w],[data-a],[data-n]');if(!t)return;if(t.dataset.w!==undefined)toggleWish(+t.dataset.w,t);if(t.dataset.a!==undefined)addBag(+t.dataset.a);if(t.dataset.n!==undefined)toast('Back-in-stock alert: the email box opens here (demo).')});
})();
