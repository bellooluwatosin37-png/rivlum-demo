(function(){
// ---- the runtime, same shape as the GHL widget ----
var PRESETS=[
 {name:'Rivlum Partners',page:'Rivlum Partners | Space Planning & Capital',logo:'',pri:'#3c3836',acc:'#ae7b66',sur:'#f7f5f2',font:"'Cormorant Garamond',Georgia,serif"},
 {name:'Hartwell Realty Group',page:'Hartwell Realty Group | Investor Services',logo:'',pri:'#13283c',acc:'#c08a2e',sur:'#f4f6f8',font:"'Playfair Display',Georgia,serif"},
 {name:'Meridian Property Co.',page:'Meridian Property Co. | Plan & Fund',logo:'',pri:'#1f3029',acc:'#4f8a6a',sur:'#f3f6f3',font:"'DM Sans',system-ui,sans-serif"}
];
var F={name:'Your Brokerage',page:'Your Brokerage',pri:'#3c3836',acc:'#ae7b66',sur:'#f7f5f2',font:"'Cormorant Garamond',Georgia,serif"};
var $=function(i){return document.getElementById(i)};
function apply(v){
  var r=document.documentElement.style;
  r.setProperty('--wl-primary',v.pri||F.pri);
  r.setProperty('--wl-accent',v.acc||F.acc);
  r.setProperty('--wl-surface',v.sur||F.sur);
  r.setProperty('--wl-font-head',v.font||F.font);
  var nm=(v.name||'').trim()||F.name;
  [].forEach.call(document.querySelectorAll('[data-wl="name"]'),function(e){e.textContent=nm});
  var lg=$('logo'),url=(v.logo||'').trim();
  if(url){lg.innerHTML='<img alt="'+nm.replace(/"/g,'&quot;')+'">';var im=lg.querySelector('img');im.onerror=function(){lg.textContent=nm};im.src=url}
  else lg.textContent=nm;
  var t=(v.page||'').trim()||nm;document.title=t;$('tabv').textContent=t;
}
function read(){return{name:$('v_name').value,page:$('v_page').value,logo:$('v_logo').value,pri:$('v_pri').value,acc:$('v_acc').value,sur:$('v_sur').value,font:$('v_font').value}}
function sync(){$('h_pri').textContent=$('v_pri').value;$('h_acc').textContent=$('v_acc').value;$('h_sur').textContent=$('v_sur').value;apply(read())}
['v_name','v_page','v_logo','v_pri','v_acc','v_sur','v_font'].forEach(function(i){$(i).addEventListener('input',sync);$(i).addEventListener('change',sync)});
[].forEach.call(document.querySelectorAll('.presets button'),function(b){b.onclick=function(){
  var p=PRESETS[+b.dataset.p];
  [].forEach.call(document.querySelectorAll('.presets button'),function(x){x.classList.remove('on')});b.classList.add('on');
  $('v_name').value=p.name;$('v_page').value=p.page;$('v_logo').value=p.logo;$('v_pri').value=p.pri;$('v_acc').value=p.acc;$('v_sur').value=p.sur;$('v_font').value=p.font;sync();
}});
var NAMES=['Step 1 of 10 — Home','Step 2 of 10 — Property details','Step 3 of 10 — Plan select'];
[].forEach.call(document.querySelectorAll('.steps button'),function(b){b.onclick=function(){
  var n=+b.dataset.s;
  [].forEach.call(document.querySelectorAll('.steps button'),function(x){x.classList.remove('on')});b.classList.add('on');
  [0,1,2].forEach(function(i){$('s'+i).hidden=(i!==n)});
  $('stepname').textContent=NAMES[n];
}});
sync();
})();
