(function(){
var LINK='https://michael-unlikelytechnology.web.app/';
var LOGO='https://www.thearkmusicstudios.com/wp-content/uploads/2026/12/Logo-3-278x93.png';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var page=document.body.dataset.p||'home';
function band(t){return '<div class="mband">'+t+' <b>Michael, Unlikely Technology</b> | <a href="'+LINK+'" target="_blank" rel="noopener">'+LINK+'</a></div>'}
var nav=[['index.html','Home','home'],['studios.html','Studios','studios'],['agency.html','Music Agency','agency'],['contact.html','Contact','contact']];
var navh=nav.map(function(n){return '<a href="'+n[0]+'"'+(n[2]===page||(page==='talent'&&n[2]==='agency')?' class="on" aria-current="page"':'')+'>'+n[1]+'</a>'}).join('');
var hd=band('Concept design made for you by')+'<header class="top"><div class="wrap hd"><a class="logo" href="index.html" aria-label="The Ark Music Studios home"><img src="'+LOGO+'" alt="The Ark Music Studios" width="138" height="46"></a><nav class="nv" aria-label="Main">'+navh+'</nav><a class="btn sm" href="book.html">Book a Session</a></div><nav class="mn2" aria-label="Pages">'+navh+'</nav><div class="tri"></div></header>';
var h=$('#hdr');if(h)h.outerHTML=hd;
$$('.mid').forEach(function(m){m.outerHTML=band('Design by')});
var ft='<footer><div class="tri"></div><div class="wrap" style="padding-top:56px"><div class="fgr"><div><img src="'+LOGO+'" alt="The Ark Music Studios" width="138" height="46" style="margin-bottom:14px"><p>An independent recording, rehearsal and production hub in London, influenced by Jamaican musical roots.</p></div>'+
'<div><h4>Pages</h4><a href="index.html">Home</a><a href="studios.html">Studios</a><a href="agency.html">Music Agency</a><a href="book.html">Book a Session</a><a href="contact.html">Contact</a></div>'+
'<div><h4>Studio</h4><a href="studios.html">Recording</a><a href="studios.html">Rehearsal</a><a href="studios.html">Production &amp; Mixing</a><a href="agency.html">Talent directory</a></div>'+
'<div><h4>Find us</h4><a href="contact.html">1 Argall Avenue<br>London E10 7QE</a><a href="tel:+447801756573">07801 756573</a><a href="mailto:greetings@thearkmusicstudios.com" style="word-break:break-word">greetings@thearkmusicstudios.com</a></div></div>'+
'<p class="fine">This is a concept design made for The Ark Music Studios by Unlikely Technology. The photos, logo, session types, rooms and contact details come from thearkmusicstudios.com. Talent profiles, availability and the booking steps are samples to show the design. Nothing is booked, sent or saved.</p></div></footer>'+band('Design by');
var f=$('#ftr');if(f)f.outerHTML=ft;
document.body.insertAdjacentHTML('beforeend','<div class="dock"><a href="tel:+447801756573">Call</a><a class="p" href="book.html">Book a Session</a></div><div class="toast" id="tst" role="status"></div>');
function toast(t){var e=$('#tst');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove('on')},4200)}
window.toast=toast;
// talent data
var G=['linear-gradient(135deg,#8a1f17,#c8372d)','linear-gradient(135deg,#a8741a,#e0a526)','linear-gradient(135deg,#1c5a29,#2e8b3f)','linear-gradient(135deg,#3b2a6b,#6a4fc4)','linear-gradient(135deg,#7a3b12,#d27a2c)','linear-gradient(135deg,#124a52,#2a9aa8)','linear-gradient(135deg,#6b1f4a,#c4478d)','linear-gradient(135deg,#333,#777)'];
var TAL=[
['Lead vocalist','LV','vocals','Lead vocals, harmonies, songwriting','Reggae, soul, R&B'],
['Session drummer','SD','drums','Live drums, click track, studio tracking','Roots, dub, rock'],
['Producer','PR','production','Beat making, arrangement, mixing','Dancehall, hip hop, afrobeats'],
['Bassist','BA','bass','Electric bass, upright, bass lines','Reggae, funk, jazz'],
['Keys player','KP','keys','Piano, organ, synths','Gospel, lovers rock, soul'],
['Mix engineer','ME','production','Mixing, mastering, vocal tuning','All genres'],
['Guitarist','GT','guitar','Rhythm, lead, acoustic','Reggae, blues, pop'],
['Selector and MC','SM','vocals','Sound system sets, MC, live hosting','Reggae, dancehall, bashment']];
function wave(){var s='<svg viewBox="0 0 200 60" preserveAspectRatio="none" fill="#fff"><path d="M0 60V38l8-6 8 10 8-18 8 22 8-14 8 6 8-20 8 24 8-12 8 4 8-22 8 26 8-10 8 6 8-24 8 20 8-8 8 4 8-18 8 22 8-12 8 4 8-14 8 12 8-6 8 4V60z"/></svg>';return s}
var tl=$('#tl');if(tl){var lim=+tl.dataset.n||TAL.length;tl.innerHTML=TAL.slice(0,lim).map(function(t,i){return '<a class="tc" href="talent.html?id='+i+'" data-r="'+t[2]+'" data-t="'+(t[0]+' '+t[3]+' '+t[4]).toLowerCase()+'"><div class="av" style="background:'+G[i%G.length]+'"><span class="smp">Sample profile</span><b>'+t[1]+'</b>'+wave()+'</div><div class="bd"><small>'+t[0]+'</small><h3>Artist name</h3><p>'+t[4]+'</p></div></a>'}).join('')}
var tb=$$('.tabs button');var q=$('#q');
function flt(){var r=($('.tabs button.on')||{dataset:{r:'all'}}).dataset.r,v=q?q.value.toLowerCase().trim():'',n=0;$$('.tc').forEach(function(c){var ok=(r==='all'||c.dataset.r===r)&&(!v||c.dataset.t.indexOf(v)>-1);c.hidden=!ok;if(ok)n++});var e=$('#empty');if(e)e.hidden=n>0}
tb.forEach(function(b){b.addEventListener('click',function(){tb.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});b.classList.add('on');b.setAttribute('aria-pressed','true');flt()})});
if(q)q.addEventListener('input',flt);
// profile
var pf=$('#pf');if(pf){var id=+((location.search.match(/id=(\d+)/)||[])[1]||0);if(!TAL[id])id=0;var t=TAL[id];document.title=t[0]+' | The Ark Music Agency (sample profile)';$('#pa').style.background=G[id%G.length];$('#pi').textContent=t[1];$('#pr').textContent=t[0];$('#ps').textContent=t[3];$('#pg').textContent=t[4];
var w=$('#wv'),bars='';for(var i=0;i<46;i++){bars+='<i style="height:'+(18+Math.abs(Math.sin(i*1.3)*44+Math.cos(i*.7)*18))+'px;animation-delay:'+(i%9)*.09+'s"></i>'}w.insertAdjacentHTML('beforeend',bars);$('#pl').addEventListener('click',function(){w.classList.toggle('on');toast('Sample player. The real profile plays this artist\'s audio or video.')})}
// forms
$$('form[data-demo]').forEach(function(fm){fm.addEventListener('submit',function(e){e.preventDefault();var o=$('.ok',fm);if(o){o.classList.add('on');o.scrollIntoView({block:'nearest',behavior:'smooth'})}})});
// quick book
var qb=$('#qb');if(qb)qb.addEventListener('submit',function(e){e.preventDefault();location.href='book.html?c='+encodeURIComponent($('#qc').value)+'&l='+encodeURIComponent($('#ql').value)+'&d='+encodeURIComponent($('#qd').value)});
if($('#qd')){var n=new Date();n.setDate(n.getDate()+2);$('#qd').value=n.toISOString().slice(0,10);$('#qd').min=new Date().toISOString().slice(0,10)}
// booking
var bk=$('#bk');if(bk){
var SV={Recording:['2-Hour Session','4-Hour Session','6-Hour Session','8-Hour Session','4-Hour Live Room Recording Session','6-Hour Live Room Recording Session','8-Hour Live Room Recording Session'],Rehearsal:['2-Hour Session','4-Hour Session','6-Hour Session','8-Hour Session'],'Production & Mixing':['2-Hour Session','4-Hour Session','6-Hour Session','8-Hour Session']};
var cat=$('#bc'),len=$('#bl'),room=$('#br'),dt=$('#bd'),tr=$('#tr'),sel=null;
function fillLen(keep){len.innerHTML=SV[cat.value].map(function(s){return '<option>'+s+'</option>'}).join('');if(keep)len.value=keep}
function L(){return +len.value.match(/(\d)-Hour/)[1]}
function hr(h){return (h%12||12)+(h<12?' am':' pm')}
function hash(s){var x=2166136261;for(var i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619)}return x>>>0}
function booked(){var seed=hash(dt.value+room.value+cat.value),b={},r=seed;for(var h=8;h<23;h++){r=(Math.imul(r,1103515245)+12345)>>>0;b[h]=((r>>>16)%100)<24}return b}
var B={};
function draw(){B=booked();var l=L(),o='';for(var h=8;h<23;h++){o+='<button type="button" data-h="'+h+'" style="--h:'+(24+(h*37%50))+'%"'+(B[h]?' disabled':'')+' aria-label="'+hr(h)+(B[h]?' (booked)':'')+'">'+hr(h).replace(' ','')+'</button>'}tr.innerHTML=o;sel=null;sum()}
function ok(h,l){if(h+l>23)return false;for(var i=h;i<h+l;i++)if(B[i])return false;return true}
function rng(h,c){var l=L();$$('button',tr).forEach(function(b){var x=+b.dataset.h;b.classList.toggle(c,h!==null&&x>=h&&x<h+l)})}
tr.addEventListener('mouseover',function(e){var b=e.target.closest('button');if(!b||b.disabled)return;var h=+b.dataset.h;rng(null,'pv');if(ok(h,L()))rng(h,'pv')});
tr.addEventListener('mouseleave',function(){rng(null,'pv')});
tr.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||b.disabled)return;var h=+b.dataset.h;if(!ok(h,L())){toast('That start time does not fit the session length. Pick an earlier time or a shorter session.');return}sel=h;rng(null,'sel');rng(h,'sel');sum()});
function sum(){var d=new Date(dt.value+'T12:00:00');$('#sc').textContent=cat.value;$('#ss').textContent=len.value;$('#sr').textContent=room.value;$('#sd').textContent=isNaN(d)?'Pick a date':d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'});$('#st').textContent=sel===null?'Pick a start time':hr(sel)+' to '+hr(sel+L());$('#go').disabled=sel===null}
[cat,len,room,dt].forEach(function(e){e.addEventListener('change',function(){if(e===cat)fillLen();draw()})});
var p=new URLSearchParams(location.search),n2=new Date();n2.setDate(n2.getDate()+2);dt.min=new Date().toISOString().slice(0,10);dt.value=p.get('d')||n2.toISOString().slice(0,10);if(p.get('c')&&SV[p.get('c')])cat.value=p.get('c');fillLen(p.get('l'));draw();
$('#go').addEventListener('click',function(){var dtl=$('#dtl');dtl.hidden=false;$$('.steps div').forEach(function(s,i){s.classList.toggle('on',i<3)});dtl.scrollIntoView({behavior:'smooth',block:'center'})});
$('#dtl').addEventListener('submit',function(e){e.preventDefault();$$('.steps div').forEach(function(s,i){s.classList.toggle('on',i<4)});toast('Preview only. The next step is payment, set up in your Bookly and Stripe or PayPal settings.')})}
})();
