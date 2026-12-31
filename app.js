(function(){
var LINK='https://michael-unlikelytechnology.web.app/';
var LOGO='https://ocr-australia.com/assets/ocr-logo.jpg';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var page=document.body.dataset.p||'home';
var T={
en:{hotel:'Hotel delivery in Surfers Paradise',excess:'Reduce excess to $0',same:'Pick-up and return at the same branch',home:'Home',airport:'Airport',surfers:'Surfers Paradise',system:'Design system',h1a:'More Australia.',h1b:'Less complicated.',lead:'Family-owned Gold Coast car hire. Collect from Gold Coast Airport (Coolangatta) or Surfers Paradise.',tk:'Find your perfect car',pick:'Pick-up date',ret:'Return date',ptime:'Pickup time',rtime:'Return time',age:'Youngest driver',a25:'25 or older',u25:'Under 25',search:'Search cars',shuttle:'Free airport shuttle',avail:'Check availability'},
zh:{hotel:'冲浪者天堂酒店送车',excess:'可将免赔额降至$0',same:'同一分店取车和还车',home:'首页',airport:'机场',surfers:'冲浪者天堂',system:'设计系统',h1a:'更多澳洲。',h1b:'更少麻烦。',lead:'家族经营的黄金海岸租车。可在黄金海岸机场或冲浪者天堂取车。',tk:'找到适合您的车',pick:'取车日期',ret:'还车日期',ptime:'取车时间',rtime:'还车时间',age:'最年轻的驾驶员',a25:'25岁及以上',u25:'25岁以下',search:'搜索车辆',shuttle:'免费机场接驳',avail:'查看可用性'},
zt:{hotel:'衝浪者天堂酒店送車',excess:'可將自負額降至$0',same:'同一分店取車與還車',home:'首頁',airport:'機場',surfers:'衝浪者天堂',system:'設計系統',h1a:'更多澳洲。',h1b:'更少麻煩。',lead:'家族經營的黃金海岸租車。可在黃金海岸機場或衝浪者天堂取車。',tk:'找到適合您的車',pick:'取車日期',ret:'還車日期',ptime:'取車時間',rtime:'還車時間',age:'最年輕的駕駛員',a25:'25歲以上',u25:'25歲以下',search:'搜尋車輛',shuttle:'免費機場接駁',avail:'查看可用性'},
ja:{hotel:'サーファーズパラダイスのホテル配車',excess:'免責額を$0に軽減',same:'同じ店舗で受け取り・返却',home:'ホーム',airport:'空港',surfers:'サーファーズパラダイス',system:'デザインシステム',h1a:'もっと、オーストラリア。',h1b:'もっと、シンプルに。',lead:'家族経営のゴールドコースト・レンタカー。ゴールドコースト空港またはサーファーズパラダイスで受け取れます。',tk:'ぴったりの車を探す',pick:'受取日',ret:'返却日',ptime:'受取時刻',rtime:'返却時刻',age:'最年少のドライバー',a25:'25歳以上',u25:'25歳未満',search:'車を検索',shuttle:'無料空港シャトル',avail:'空車を確認'},
ko:{hotel:'서퍼스 파라다이스 호텔 배달',excess:'자기부담금 $0로 낮추기',same:'같은 지점에서 픽업 및 반납',home:'홈',airport:'공항',surfers:'서퍼스 파라다이스',system:'디자인 시스템',h1a:'더 많은 호주.',h1b:'더 간단하게.',lead:'가족이 운영하는 골드코스트 렌터카. 골드코스트 공항 또는 서퍼스 파라다이스에서 픽업하세요.',tk:'나에게 맞는 차량 찾기',pick:'픽업 날짜',ret:'반납 날짜',ptime:'픽업 시간',rtime:'반납 시간',age:'최연소 운전자',a25:'25세 이상',u25:'25세 미만',search:'차량 검색',shuttle:'무료 공항 셔틀',avail:'예약 가능 확인'},
fr:{hotel:"Livraison à l'hôtel à Surfers Paradise",excess:'Franchise réduite à 0 $',same:'Retrait et retour dans la même agence',home:'Accueil',airport:'Aéroport',surfers:'Surfers Paradise',system:'Système de design',h1a:"Plus d'Australie.",h1b:'Moins de complications.',lead:"Location de voiture familiale sur la Gold Coast. Retrait à l'aéroport de Gold Coast ou à Surfers Paradise.",tk:'Trouvez votre voiture',pick:'Date de retrait',ret:'Date de retour',ptime:'Heure de retrait',rtime:'Heure de retour',age:'Conducteur le plus jeune',a25:'25 ans ou plus',u25:'Moins de 25 ans',search:'Rechercher',shuttle:'Navette aéroport gratuite',avail:'Voir les disponibilités'}};
var LN=[['en','English','en'],['zh','简体中文','zh-Hans'],['zt','繁體中文','zh-Hant'],['ja','日本語','ja'],['ko','한국어','ko'],['fr','Français','fr']];
function band(t){return '<div class="mband">'+t+' <b>Michael, Unlikely Technology</b> | <a href="'+LINK+'" target="_blank" rel="noopener">'+LINK+'</a></div>'}
var nav=[['index.html','home','home'],['airport.html','airport','airport'],['surfers.html','surfers','surfers'],['system.html','system','system']];
var navh=nav.map(function(n){return '<a href="'+n[0]+'" data-t="'+n[1]+'"'+(n[2]===page?' class="on" aria-current="page"':'')+'>'+T.en[n[1]]+'</a>'}).join('');
var hd=band('Concept design direction made for you by')+
'<div class="strip"><div class="wrap"><span class="hide">Australian owned &amp; operated</span><span><a class="ph" href="tel:+61733273444">07 3327 3444</a> &nbsp;&middot;&nbsp; <a href="mailto:admin@ocr-australia.com">admin@ocr-australia.com</a></span></div></div>'+
'<header class="top"><div class="wrap hd"><a class="logo" href="index.html" aria-label="OCR Car Rentals home"><img src="'+LOGO+'" alt="OCR Car Rentals" width="127" height="46"></a><nav class="nv" aria-label="Main">'+navh+'</nav>'+
'<div class="lg"><label class="sr" for="lang" style="position:absolute;left:-9999px">Language</label><select id="lang" aria-label="Language">'+LN.map(function(l){return '<option value="'+l[0]+'">'+l[1]+'</option>'}).join('')+'</select></div>'+
'<a class="btn sm" href="index.html#book" data-t="avail">Check availability</a></div>'+
'<nav class="mn2" aria-label="Pages">'+navh+'</nav></header>';
var h=$('#hdr');if(h)h.outerHTML=hd;
$$('.mid').forEach(function(m){m.outerHTML=band('Design direction by')});
var ft='<footer><div class="wrap"><div class="fg"><div><div class="lgo"><img src="https://ocr-australia.com/assets/ocr-logo-footer.png" alt="OCR Car Rentals" width="102" height="34"></div><p>Family-owned Gold Coast car rental. Australian owned and operated.</p><p style="margin-top:12px"><a href="tel:+61733273444" style="display:inline;color:#fff;font-weight:700">07 3327 3444</a><br><a href="mailto:admin@ocr-australia.com">admin@ocr-australia.com</a></p></div>'+
'<div><h4>Pages</h4><a href="index.html">Home</a><a href="airport.html">Gold Coast Airport</a><a href="surfers.html">Surfers Paradise</a><a href="system.html">Design system</a></div>'+
'<div><h4>Gold Coast Airport</h4><a href="airport.html">27 Traders Way<br>Currumbin Waters QLD 4223</a><a href="airport.html" style="font-size:14px">Sun–Wed 7am–5pm<br>Thu–Sat 7am–7pm</a></div>'+
'<div><h4>Surfers Paradise</h4><a href="surfers.html">70 Appel Street<br>Surfers Paradise QLD 4217</a><a href="surfers.html" style="font-size:14px">Mon–Fri 7:30am–5pm</a></div></div>'+
'<p class="fine">This is a concept design direction made for OCR Australia by Unlikely Technology. Business details, hours, branch facts and vehicle photos are taken from ocr-australia.com. Booking, prices and availability are not shown here because they come from your real booking system. The search box and buttons in this preview are demos, so nothing is booked or saved.</p></div></footer>'+band('Design direction by');
var f=$('#ftr');if(f)f.outerHTML=ft;
document.body.insertAdjacentHTML('beforeend','<div class="dock"><a href="tel:+61733273444">07 3327 3444</a><a class="p" href="index.html#book" data-t="avail">Check availability</a></div><div class="toast" id="tst" role="status"></div>');
function toast(t){var e=$('#tst');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove('on')},4200)}
// language
function setLang(c){var d=T[c]||T.en,l=LN.filter(function(x){return x[0]===c})[0]||LN[0];document.documentElement.lang=l[2];$$('[data-t]').forEach(function(e){var k=e.dataset.t;if(d[k])e.textContent=d[k];else if(T.en[k])e.textContent=T.en[k]});var s=$('#lang');if(s)s.value=c;try{localStorage.setItem('ocrlang',c)}catch(e){}}
var q=(location.search.match(/lang=(\w+)/)||[])[1],saved;try{saved=localStorage.getItem('ocrlang')}catch(e){}
var s=$('#lang');s.addEventListener('change',function(){setLang(s.value)});
if(q&&T[q])setLang(q);else if(saved&&T[saved])setLang(saved);
// ticket
var tk=$('#tk');if(tk){var dd=new Date();dd.setDate(dd.getDate()+3);var d2=new Date(dd);d2.setDate(d2.getDate()+7);var fmt=function(d){return d.toISOString().slice(0,10)};$('#d1').value=fmt(dd);$('#d2').value=fmt(d2);$('#d1').min=fmt(new Date());
var H={OOL:'27 Traders Way, Currumbin Waters · free shuttle from the airport',SPR:'70 Appel Street, Surfers Paradise · Mon–Fri 7:30am–5pm'};
$$('input[name=loc]',tk).forEach(function(r){r.addEventListener('change',function(){$('#hint').textContent=H[r.value]})});
$('#d1').addEventListener('change',function(){var a=new Date($('#d1').value),b=new Date($('#d2').value);if(b<=a){a.setDate(a.getDate()+1);$('#d2').value=fmt(a)}$('#d2').min=$('#d1').value});
tk.addEventListener('submit',function(e){e.preventDefault();var el=$('#fleet');if(el)el.scrollIntoView({behavior:'smooth'});toast('Preview only. On the live site this opens your real availability and prices.')})}
// tabs
var tb=$$('.tabs button');tb.forEach(function(b){b.addEventListener('click',function(){tb.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});b.classList.add('on');b.setAttribute('aria-pressed','true');var c=b.dataset.c;$$('.car').forEach(function(x){x.hidden=!(c==='all'||x.dataset.c===c)})})});
$$('.car .btn').forEach(function(b){b.addEventListener('click',function(){toast('Preview only. This button opens the booking step for that car.')})});
// faq
$$('.fq .q button').forEach(function(b){b.addEventListener('click',function(){var q=b.parentNode,on=q.classList.contains('on');$$('.fq .q.on').forEach(function(x){x.classList.remove('on');x.firstElementChild.setAttribute('aria-expanded','false')});if(!on){q.classList.add('on');b.setAttribute('aria-expanded','true')}})});
var f0=$('.fq .q[data-open]');if(f0){f0.classList.add('on');f0.firstElementChild.setAttribute('aria-expanded','true')}
document.addEventListener('click',function(e){var a=e.target.closest('[data-demo]');if(a){e.preventDefault();toast('Preview only. On the live site this goes to your real page.')}});
})();
