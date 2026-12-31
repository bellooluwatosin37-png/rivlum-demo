(function(){
var S='<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0" aria-hidden="true"><defs>'+
'<symbol id="s-candy" viewBox="0 0 100 100"><path d="M6 30 L26 50 L6 70 Z" fill="var(--c2,#fff)" stroke="#25124f" stroke-width="4" stroke-linejoin="round"/><path d="M94 30 L74 50 L94 70 Z" fill="var(--c2,#fff)" stroke="#25124f" stroke-width="4" stroke-linejoin="round"/><ellipse cx="50" cy="50" rx="30" ry="24" fill="var(--c1,#ff7ac6)" stroke="#25124f" stroke-width="4"/><path d="M38 30 Q50 52 38 70 M52 27 Q64 52 52 73" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/></symbol>'+
'<symbol id="s-chips" viewBox="0 0 100 100"><path d="M24 12 L30 18 L36 12 L42 18 L48 12 L54 18 L60 12 L66 18 L72 12 L76 16 L80 90 Q50 98 20 90 L24 16 Z" fill="var(--c1,#ff4b2b)" stroke="#25124f" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="52" r="20" fill="var(--c2,#ffd23f)" stroke="#25124f" stroke-width="4"/><path d="M42 52 Q50 40 58 52 Q50 64 42 52" fill="#25124f"/></symbol>'+
'<symbol id="s-cup" viewBox="0 0 100 100"><path d="M30 6 Q36 16 30 24 M50 4 Q56 14 50 22 M70 6 Q76 16 70 24" fill="none" stroke="#25124f" stroke-width="4" stroke-linecap="round" opacity=".5"/><rect x="14" y="28" width="72" height="12" rx="6" fill="#fff" stroke="#25124f" stroke-width="4"/><path d="M18 40 L28 92 L72 92 L82 40 Z" fill="var(--c1,#17d1a0)" stroke="#25124f" stroke-width="4" stroke-linejoin="round"/><path d="M24 58 H76 M26 72 H74" stroke="var(--c2,#ffd23f)" stroke-width="8"/></symbol>'+
'<symbol id="s-can" viewBox="0 0 100 100"><rect x="26" y="12" width="48" height="80" rx="12" fill="var(--c1,#5bc8ff)" stroke="#25124f" stroke-width="4"/><ellipse cx="50" cy="14" rx="22" ry="6" fill="#fff" stroke="#25124f" stroke-width="4"/><rect x="26" y="40" width="48" height="26" fill="var(--c2,#fff)" stroke="#25124f" stroke-width="4"/><circle cx="50" cy="53" r="7" fill="#ff4b2b" stroke="#25124f" stroke-width="3"/></symbol>'+
'<symbol id="s-stick" viewBox="0 0 100 100"><rect x="34" y="6" width="32" height="88" rx="10" fill="var(--c1,#ffd23f)" stroke="#25124f" stroke-width="4"/><rect x="34" y="30" width="32" height="40" fill="var(--c2,#ff4b2b)" stroke="#25124f" stroke-width="4"/><circle cx="50" cy="50" r="9" fill="#fff" stroke="#25124f" stroke-width="3"/></symbol>'+
'<symbol id="s-box" viewBox="0 0 100 100"><path d="M50 8 L90 28 L90 72 L50 92 L10 72 L10 28 Z" fill="var(--c1,#ffd23f)" stroke="#25124f" stroke-width="4" stroke-linejoin="round"/><path d="M10 28 L50 48 L90 28 M50 48 V92" fill="none" stroke="#25124f" stroke-width="4" stroke-linejoin="round"/><path d="M50 8 L70 18 L30 38 L10 28 Z" fill="var(--c2,#ff7ac6)" stroke="#25124f" stroke-width="4" stroke-linejoin="round"/><text x="68" y="76" font-family="Bagel Fat One,Arial Rounded MT Bold,sans-serif" font-size="30" fill="#25124f" text-anchor="middle" transform="rotate(-18 68 70)">?</text></symbol>'+
'<symbol id="s-lolly" viewBox="0 0 100 100"><rect x="46" y="50" width="8" height="46" rx="4" fill="#fff" stroke="#25124f" stroke-width="4"/><circle cx="50" cy="34" r="28" fill="var(--c1,#17d1a0)" stroke="#25124f" stroke-width="4"/><path d="M50 34 m0 -4 a5 5 0 1 1 -5 5 a11 11 0 1 1 11 11 a17 17 0 1 1 -17 -17" fill="none" stroke="var(--c2,#fff)" stroke-width="5" stroke-linecap="round"/></symbol>'+
'<symbol id="s-gummy" viewBox="0 0 100 100"><circle cx="50" cy="26" r="16" fill="var(--c1,#ff4b2b)" stroke="#25124f" stroke-width="4"/><circle cx="36" cy="14" r="7" fill="var(--c1,#ff4b2b)" stroke="#25124f" stroke-width="4"/><circle cx="64" cy="14" r="7" fill="var(--c1,#ff4b2b)" stroke="#25124f" stroke-width="4"/><rect x="30" y="38" width="40" height="40" rx="18" fill="var(--c1,#ff4b2b)" stroke="#25124f" stroke-width="4"/><rect x="18" y="42" width="16" height="30" rx="8" fill="var(--c1,#ff4b2b)" stroke="#25124f" stroke-width="4" transform="rotate(14 26 56)"/><rect x="66" y="42" width="16" height="30" rx="8" fill="var(--c1,#ff4b2b)" stroke="#25124f" stroke-width="4" transform="rotate(-14 74 56)"/><circle cx="44" cy="26" r="2.6" fill="#25124f"/><circle cx="56" cy="26" r="2.6" fill="#25124f"/><path d="M44 32 Q50 37 56 32" fill="none" stroke="#25124f" stroke-width="3" stroke-linecap="round"/></symbol>'+
'<symbol id="s-choc" viewBox="0 0 100 100"><rect x="14" y="26" width="72" height="48" rx="8" fill="var(--c1,#8a4b2a)" stroke="#25124f" stroke-width="4"/><path d="M38 26 V74 M62 26 V74 M14 50 H86" stroke="#25124f" stroke-width="3" opacity=".6"/><rect x="14" y="26" width="72" height="14" rx="6" fill="var(--c2,#ff7ac6)" stroke="#25124f" stroke-width="4" opacity=".0"/></symbol>'+
'</defs></svg>';
var d=document.createElement('div');d.innerHTML=S;document.body.insertBefore(d.firstChild,document.body.firstChild);
window.sn=function(id,c1,c2){return '<svg viewBox="0 0 100 100" style="'+(c1?'--c1:'+c1+';':'')+(c2?'--c2:'+c2+';':'')+'"><use href="#s-'+id+'"/></svg>'};
// fill floaters
document.querySelectorAll('[data-sn]').forEach(function(el){var p=el.dataset.sn.split(',');el.innerHTML=sn(p[0],p[1],p[2])});
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(e){io.observe(e)});
// mouse parallax on floaters
var fls=[].slice.call(document.querySelectorAll('.fl svg'));
if(fls.length&&matchMedia('(pointer:fine)').matches){addEventListener('mousemove',function(e){var x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);fls.forEach(function(s,i){var k=(i%3+1)*14;s.style.transform='translate('+(x*k)+'px,'+(y*k)+'px)'})})}
// email stamp
var pass=document.getElementById('pass');
if(pass){var f=pass.querySelector('form'),m=pass.querySelector('.msg');
f.addEventListener('submit',function(e){e.preventDefault();var v=f.email.value.trim();if(!/^\S+@\S+\.\S+$/.test(v)){m.textContent='Please type a full email, like name@mail.com';f.email.focus();return}
m.textContent='';pass.classList.add('done');m.style.color='#17a07a';m.textContent="You're in the draw. (Demo only: nothing was saved or sent.)";m.style.opacity=1})}
// mystery box
var box=document.getElementById('bigbox');
if(box){var items=[['Matcha cream sticks','Japan','stick','#17d1a0','#fff'],['Spicy seaweed crisps','South Korea','chips','#ff4b2b','#ffd23f'],['Cherry cola gummies','United States','gummy','#ff4b2b'],['Salted caramel chews','United Kingdom','candy','#ffd23f','#fff'],['Tamarind chili candy','Mexico','lolly','#ff7ac6','#fff'],['Yuzu fizz soda','Japan','can','#ffd23f','#fff'],['Cheese ramen cup','South Korea','cup','#ff7ac6','#ffd23f'],['Peanut butter bar','United States','choc','#8a4b2a']];
var pops=document.querySelector('.pops'),rev=document.getElementById('reveal'),busy=false;
function open(){if(busy)return;busy=true;box.classList.remove('shake');void box.offsetWidth;box.classList.add('shake');pops.innerHTML='';
 var pick=items.slice().sort(function(){return Math.random()-.5}).slice(0,4);
 setTimeout(function(){pick.forEach(function(it,i){var p=document.createElement('div');p.className='pp';var a=(i/4)*Math.PI*2+Math.random()*.6-.9,r=Math.min(150,innerWidth/4+60);p.style.setProperty('--tx',Math.cos(a)*r+'px');p.style.setProperty('--ty',Math.sin(a)*r*.8-20+'px');p.style.setProperty('--tr',(Math.random()*40-20)+'deg');p.innerHTML=sn(it[2],it[3],it[4]);pops.appendChild(p);setTimeout(function(){p.classList.add('go')},i*90)});
 rev.innerHTML='<b>Your sample box has:</b>'+pick.map(function(i){return i[0]+' ('+i[1]+')'}).join(', ')+'.';busy=false},650)}
box.addEventListener('click',open)}
// store pieces
var P=[
['Japan','Matcha cream sticks','Smooth green tea cream in a crisp biscuit stick.','stick','#17d1a0','#fff','#d9fff3'],
['Japan','Yuzu fizz soda','Bright citrus fizz in a tall can.','can','#ffd23f','#fff','#fff2b8'],
['Japan','Strawberry gummies','Soft, chewy and very fruity.','gummy','#ff4b2b',null,'#ffd9d2'],
['Japan','Seaweed crisps','Light, salty and crunchy.','chips','#17d1a0','#ffd23f','#d9fff3'],
['South Korea','Spicy cup ramen','Hot noodles ready in three minutes.','cup','#ff4b2b','#ffd23f','#ffd9d2'],
['South Korea','Honey butter chips','Sweet, salty and hard to stop.','chips','#ffd23f','#ff7ac6','#fff2b8'],
['South Korea','Peach jelly candy','Juicy peach in a wrapped sweet.','candy','#ff7ac6','#fff','#ffd6ee'],
['South Korea','Banana milk drink','Creamy and sweet. Best cold.','can','#ffd23f','#fff','#fff2b8'],
['United States','Cherry cola gummies','Fizzy cola flavour with a cherry kick.','gummy','#ff4b2b',null,'#ffd9d2'],
['United States','Peanut butter bar','Rich, nutty and chocolatey.','choc','#8a4b2a',null,'#ffe2cc'],
['United States','Cheddar corn puffs','Cheesy and crunchy.','chips','#ff9a2b','#fff','#ffe6c2'],
['United States','Root beer soda','Old school fizz in a can.','can','#8a4b2a','#fff','#ffe2cc'],
['United Kingdom','Salted caramel chews','Buttery and soft with a salty finish.','candy','#ffd23f','#fff','#fff2b8'],
['United Kingdom','Cheese and onion crisps','The classic British crisp.','chips','#5bc8ff','#fff','#d8f1ff'],
['United Kingdom','Fruit pastilles','Chewy, fruity and sugar dusted.','gummy','#17d1a0',null,'#d9fff3'],
['United Kingdom','Ginger beer','Spicy, sharp and fizzy.','can','#ffd23f','#ff4b2b','#fff2b8'],
['Mexico','Tamarind chili candy','Sweet, sour and spicy together.','lolly','#ff7ac6','#fff','#ffd6ee'],
['Mexico','Chili lime chips','Zingy lime with a chili kick.','chips','#17d1a0','#ff4b2b','#d9fff3'],
['Mexico','Mango gummies','Juicy mango with a hint of chili.','gummy','#ff9a2b',null,'#ffe6c2'],
['Mexico','Jamaica fizz','Hibiscus flower soda, tart and red.','can','#ff4b2b','#fff','#ffd9d2']];
var pg=document.getElementById('pg');
if(pg){var cur='All';
 function draw(){pg.innerHTML='';P.filter(function(p){return cur=='All'||p[0]==cur}).slice(0,8).forEach(function(p,i){var c=document.createElement('div');c.className='pc';c.style.animationDelay=i*50+'ms';c.style.setProperty('--bg',p[6]);c.innerHTML='<div class="im">'+sn(p[3],p[4],p[5])+'</div><div class="bd"><span class="tag">'+p[0]+'</span><h3>'+p[1]+'</h3><p>'+p[2]+'</p><button type="button">Add to bag</button></div>';pg.appendChild(c)})}
 var cb=document.getElementById('cartb'),n=0;
 pg.addEventListener('click',function(e){if(e.target.tagName=='BUTTON'){n++;cb.querySelector('b').textContent=n;cb.classList.remove('pop');void cb.offsetWidth;cb.classList.add('pop');e.target.textContent='Added';setTimeout(function(){e.target.textContent='Add to bag'},900)}});
 document.querySelectorAll('.tab').forEach(function(t){t.addEventListener('click',function(){document.querySelectorAll('.tab').forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});t.classList.add('on');t.setAttribute('aria-pressed','true');cur=t.dataset.c;draw()})});
 draw()}
document.querySelectorAll('.size').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.size').forEach(function(x){x.classList.remove('on')});b.classList.add('on')})});
document.querySelectorAll('.chip').forEach(function(b){b.addEventListener('click',function(){b.classList.toggle('on')})});
})();
