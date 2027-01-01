(function(){
// Colours read from the customiser screenshots. Names and codes to be replaced with MTM's exact list.
var COL=[['White','#fefefe'],['Yellow','#fcf302'],['Orange','#ff6404'],['Red','#e70000'],['Hot Pink','#f00a85'],['Forest Green','#026411'],['Green','#21b813'],['Lime','#84fd00'],['Purple','#4800a4'],['Blue','#0e00d4'],['Sky Blue','#07ace7'],['Cyan','#00e8ff'],['Brown','#582c03'],['Tan','#906f38'],['Grey','#808080'],['Charcoal','#404040'],['Black','#000000'],['Gold','#c09400'],['Silver','#c0c0c0'],['Navy (swatch to confirm)','#0b1f4d']];
var PARTS=[['body','Main body'],['waist','Waistband'],['centre','Centre waistband'],['side','Side panels'],['lining','Lining'],['bow','Bows']];
var S={body:16,waist:3,centre:0,side:17,lining:16,bow:17};
var cur='body',fin='Satin',size='M',view='f';
var FIN=[['Satin','Shiny'],['Microfibre','Matte']];
var FONTS=[['Bebas Neue','Block'],['Anton','Heavy'],['Yellowtail','Script'],['Permanent Marker','Marker']];
var FA={'Bebas Neue':"'Bebas Neue',sans-serif",'Anton':"'Anton',sans-serif",'Yellowtail':"'Yellowtail',cursive",'Permanent Marker':"'Permanent Marker',cursive"};
var font=1,bemb=true,badge=false;
var L={1:{sz:1,al:'center',col:0},2:{sz:1,al:'center',col:17,under:16}};
var bcol=0,clogo=null,clogoName='';
var BASE=100;
function $(i){return document.getElementById(i)}
function hex(k){return S[k]<0?null:COL[S[k]][1]}
function nm(k){return S[k]<0?'None':COL[S[k]][0]}
function cname(i){return i<0?'None':COL[i][0]}
function chex(i){return i<0?null:COL[i][1]}
function val(id){return $(id).value.trim()}
function st3(){return {finish:fin,body:hex('body'),waist:hex('waist'),centre:hex('centre'),side:hex('side'),lining:hex('lining'),bow:hex('bow'),badge:badge,
 l1:{t:val('t1'),sz:L[1].sz,al:L[1].al,col:chex(L[1].col)},l2:{t:val('t2'),sz:L[2].sz,al:L[2].al,col:chex(L[2].col),under:chex(L[2].under)},
 cfont:"100px 'Anton',sans-serif",clogo:clogo,bname:val('bn'),bfont:'100px '+FA[FONTS[font][0]],bcol:chex(bcol),bemb:bemb}}
var I3=null,H3=null,boot=false;
function fallback(el,small){
 var b=hex('body'),w=hex('waist'),s=hex('side');
 el.innerHTML='<svg viewBox="0 0 400 380" role="img" aria-label="Custom shorts preview"><path d="M80 78H320L330 190 342 340H208L200 214 192 340H58L70 190Z" fill="'+b+'"/><path d="M70 78H112L96 340H58L70 190Z" fill="'+s+'"/><path d="M330 78H288L304 340H342L330 190Z" fill="'+s+'"/><path d="M76 40H324L330 84H70Z" fill="'+w+'"/></svg>'}
function draw(){
 if(window.MTM3D&&MTM3D.ok()){
  if(!boot){boot=true;
   $('stage').innerHTML='<div class="v3" id="v3"></div>';
   I3=MTM3D.create($('v3'),{interactive:true});H3=MTM3D.create($('hero'),{interactive:false});
   if(I3)$('h3').style.display='block';
   if(document.fonts&&document.fonts.load){Promise.all(["Anton","Bebas Neue","Yellowtail","Permanent Marker"].map(function(f){return document.fonts.load("100px '"+f+"'")})).then(function(){draw()},function(){})}
  }
  var o=st3();if(I3)I3.update(o);if(H3)H3.update(o);return}
 fallback($('stage'));fallback($('hero'));
}
function sheet(){
 var rows=[['Fabric',fin+(fin==='Satin'?' (shiny)':' (matte)')]];
 PARTS.forEach(function(p){var h=hex(p[0]);rows.push([p[1],h?'<i style="background:'+h+'"></i>'+nm(p[0])+' <span style="color:#777">'+h.toUpperCase()+'</span>':'None'])});
 rows.push(['Side panel badges',badge?'Yes':'No']);
 rows.push(['Front waistband logo','Fixed MTM logo']);
 var cl=clogo?clogoName:'None';rows.push(['Centre logo',cl]);
 [1,2].forEach(function(n){var t=val('t'+n);var d=L[n];rows.push(['Centre text line '+n,t?t.toUpperCase()+' <span style="color:#777">size '+Math.round(d.sz*100)+'%, '+d.al+', '+cname(d.col)+(n===2&&d.under>=0?', underlay '+cname(d.under):'')+'</span>':'None'])});
 var bn=val('bn');rows.push(['Back waistband name',bn?bn.toUpperCase()+' <span style="color:#777">'+FONTS[font][1]+' font, '+cname(bcol)+', '+(bemb?'embroidered':'printed')+'</span>':'None']);
 rows.push(['Size',size]);
 var h='<h4>Production sheet</h4><table>';rows.forEach(function(r){h+='<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>'});h+='</table>';
 h+='<div class="tot"><span>From</span><span id="tt">&pound;'+BASE+'</span></div><p style="font-size:12.5px;color:#555;margin-top:4px">&pound;'+BASE+' is the base price on your live page. Prices for extras are set by MTM and are not shown in this concept. Made to order.</p>';
 h+='<div class="acts2"><button class="btn" id="cpy">Copy production sheet</button><button class="btn o" style="color:#000;border-color:#000" id="add">Add to bag (demo)</button></div>';
 $('sheet').innerHTML=h;
 $('bp').innerHTML='&pound;'+BASE;
 $('bs').textContent=fin+', '+nm('body')+' body, '+nm('waist')+' waistband';
 $('cpy').onclick=function(){var b=this;var t='MTM SPORT Essentials shorts\n'+rows.map(function(r){return r[0]+': '+r[1].replace(/<[^>]+>/g,'')}).join('\n')+'\nBase price: GBP '+BASE;
  var done=function(){var o=b.textContent;b.textContent='Copied';b.classList.add('ok');setTimeout(function(){b.textContent=o;b.classList.remove('ok')},1400)};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,function(){fb(t);done()})}else{fb(t);done()}};
 $('add').onclick=function(){var b=this,o=b.textContent;b.textContent='Added (demo)';setTimeout(function(){b.textContent=o},1400)};
}
function fb(t){var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}document.body.removeChild(a)}
function render(){draw();sheet()}
function swHTML(sel,none){var h='';COL.forEach(function(c,i){h+='<button data-c="'+i+'" aria-label="'+c[0]+'" title="'+c[0]+'" style="background:'+c[1]+'" class="'+(sel===i?'on':'')+'"></button>'});if(none)h+='<button data-c="-1" aria-label="None" title="None" class="none '+(sel===-1?'on':'')+'"></button>';return h}
function ui(){
 var ph='';PARTS.forEach(function(p){ph+='<button data-p="'+p[0]+'" class="'+(p[0]===cur?'on':'')+'">'+p[1]+'</button>'});$('parts').innerHTML=ph;
 $('sw').innerHTML=swHTML(S[cur],cur==='bow');
 $('cn').textContent=PARTS.filter(function(p){return p[0]===cur})[0][1]+': '+nm(cur);
 var bd=$('bd');bd.style.display=cur==='side'?'flex':'none';
 bd.innerHTML=[['No badge',false],['Side panel badge',true]].map(function(o){return '<button data-b="'+(o[1]?1:0)+'" class="'+(badge===o[1]?'on':'')+'">'+o[0]+'</button>'}).join('');
 $('c1').innerHTML=swHTML(L[1].col);$('c2').innerHTML=swHTML(L[2].col);$('cu').innerHTML=swHTML(L[2].under,true);$('cb').innerHTML=swHTML(bcol);
}
function pick(e,fn){var b=e.target.closest('button');if(!b)return;fn(b)}
$('parts').onclick=function(e){pick(e,function(b){cur=b.dataset.p;ui()})};
$('sw').onclick=function(e){pick(e,function(b){S[cur]=+b.dataset.c;ui();render()})};
$('bd').onclick=function(e){pick(e,function(b){badge=b.dataset.b==='1';ui();render()})};
$('c1').onclick=function(e){pick(e,function(b){L[1].col=+b.dataset.c;ui();render()})};
$('c2').onclick=function(e){pick(e,function(b){L[2].col=+b.dataset.c;ui();render()})};
$('cu').onclick=function(e){pick(e,function(b){L[2].under=+b.dataset.c;ui();render()})};
$('cb').onclick=function(e){pick(e,function(b){bcol=+b.dataset.c;ui();render()})};
var fh='';FIN.forEach(function(f){fh+='<button data-f="'+f[0]+'" class="'+(f[0]===fin?'on':'')+'">'+f[0]+'<small>'+f[1]+'</small></button>'});$('fin').innerHTML=fh;
$('fin').onclick=function(e){pick(e,function(b){fin=b.dataset.f;[].forEach.call($('fin').children,function(x){x.classList.toggle('on',x===b)});render()})};
var ft='';FONTS.forEach(function(f,i){ft+='<button data-i="'+i+'" class="'+(i===font?'on':'')+'" style="font-family:'+FA[f[0]]+'">'+f[1]+'</button>'});$('fonts').innerHTML=ft;
$('fonts').onclick=function(e){pick(e,function(b){font=+b.dataset.i;[].forEach.call($('fonts').children,function(x){x.classList.toggle('on',x===b)});render()})};
var be='';[['Embroidered',true],['Printed',false]].forEach(function(m){be+='<button data-e="'+(m[1]?1:0)+'" class="'+(m[1]===bemb?'on':'')+'">'+m[0]+'</button>'});$('be').innerHTML=be;
$('be').onclick=function(e){pick(e,function(b){bemb=b.dataset.e==='1';[].forEach.call($('be').children,function(x){x.classList.toggle('on',x===b)});render()})};
[].forEach.call(document.querySelectorAll('.al'),function(el){var n=+el.dataset.l;el.innerHTML=[['left','L'],['center','C'],['right','R']].map(function(a){return '<button data-a="'+a[0]+'" aria-label="Align '+a[0]+'" class="'+(L[n].al===a[0]?'on':'')+'">'+a[1]+'</button>'}).join('');
 el.onclick=function(e){pick(e,function(b){L[n].al=b.dataset.a;[].forEach.call(el.children,function(x){x.classList.toggle('on',x===b)});render()})}});
[].forEach.call(document.querySelectorAll('.stp'),function(el){var n=+el.dataset.l;el.onclick=function(e){pick(e,function(b){L[n].sz=Math.max(.5,Math.min(1.3,Math.round((L[n].sz+(+b.dataset.d)*.1)*10)/10));render()})}});
['t1','t2','bn'].forEach(function(i){$(i).oninput=render});
var sz='';['XS','S','M','L','XL','XXL','XXXL'].forEach(function(s){sz+='<button data-s="'+s+'" class="'+(s==='M'?'on':'')+'">'+s+'</button>'});$('szs').innerHTML=sz;
$('szs').onclick=function(e){pick(e,function(b){size=b.dataset.s;[].forEach.call($('szs').children,function(x){x.classList.toggle('on',x===b)});sheet()})};
$('lg').onchange=function(){var f=this.files&&this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){clogo=r.result;clogoName=f.name;$('lgn').textContent=f.name;$('lgx').style.display='';render()};r.readAsDataURL(f)};
$('lgx').onclick=function(){clogo=null;clogoName='';$('lg').value='';$('lgn').textContent='PNG or JPG. Stays on your device.';this.style.display='none';render()};
$('vw').onclick=function(e){pick(e,function(b){view=b.dataset.v;[].forEach.call($('vw').children,function(x){x.classList.toggle('on',x===b)});if(I3)I3.snap(view)})};
ui();render();
})();
