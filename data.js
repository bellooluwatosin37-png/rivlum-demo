var IMG='https://krantipriya.com/cdn/shop/files/';
var P=[
{id:0,n:'Metallic Tissue Silk Saree',h:'kps-014',p:4200,o:6000,f:'Tissue Silk',s:1,i:'DSC_1366copy.jpg?v=1790854772',c:'#c9a15b'},
{id:1,n:'Kora Silk Saree',h:'kps-013',p:4199,o:5999,f:'Kora Silk',s:0,i:'DSC_1901_copy.jpg?v=1791196321',c:'#e6d3a8'},
{id:2,n:'Crushed Tissue Saree',h:'kps-061',p:2480,o:3550,f:'Tissue Silk',s:1,i:'DSC_1002copy.jpg?v=1791543861',c:'#b5527a'},
{id:3,n:'Premium Tissue Organza Saree',h:'kps-060',p:3450,o:3835,f:'Organza',s:0,i:'DSC_1334copy.jpg?v=1791543866',c:'#d9a3b4'},
{id:4,n:'Premium Tissue Silk Saree with Metallic Finish',h:'kps-058',p:3850,o:4530,f:'Tissue Silk',s:0,i:'DSC_1843copy2_d86c1b03-21f1-431f-ba44-6984847faf56.jpg?v=1790855774',c:'#8e6a3a'},
{id:5,n:'Soft Tissue Silk Saree with Pichwai Style Lotus Motif',h:'kps-030',p:1980,o:2329,f:'Tissue Silk',s:0,i:'DSC_0243_copy.jpg?v=1790849750',c:'#e7b7b0'},
{id:6,n:'Banarasi Silk Cotton Saree',h:'kps-012',p:4350,o:5220,f:'Banarasi',s:1,i:'DSC_1154copy.jpg?v=1790854595',c:'#0e5a55'},
{id:7,n:'Tussar Silk Saree',h:'kps-021',p:1350,o:0,f:'Tussar Silk',s:1,i:'DSC_0494copy.jpg?v=1790856588',c:'#c8a36a'},
{id:8,n:'Tussar Silk Saree with Zari Woven Elephant Motifs',h:'kps-011',p:3750,o:0,f:'Tussar Silk',s:1,i:'DSC_1522copy.jpg?v=1790854101',c:'#a8203f'},
{id:9,n:'Linen Tissue Silk Saree with Gold Zari Jacquard Weaving',h:'kps-010',p:3850,o:5133,f:'Tissue Silk',s:1,i:'DSC_1432copy_b37240e9-fafa-4e06-aa6a-b896a0c0408a.jpg?v=1790854015',c:'#7a8c6a'},
{id:10,n:'Silk Linen Tissue Blend Paithani Saree',h:'kps-008',p:1750,o:0,f:'Tissue Silk',s:1,i:'DSC_0287copy.jpg?v=1791197924',c:'#6b3a7a'},
{id:11,n:'Tissue Silk Saree',h:'kps-037',p:1650,o:1950,f:'Tissue Silk',s:1,i:'DSC_0435copy.jpg?v=1790855361',c:'#d28a4a'}
];
function rs(n){return 'Rs. '+n.toLocaleString('en-IN')+'.00'}
function pim(p,w){return IMG+p.i+'&width='+(w||800)}
function pct(p){return p.o?Math.round((1-p.p/p.o)*100):0}
var _aid=0;
function lum(h){return (0.299*parseInt(h.substr(1,2),16)+0.587*parseInt(h.substr(3,2),16)+0.114*parseInt(h.substr(5,2),16))/255}
function sh(h,f){function m(v){return ('0'+Math.max(0,Math.min(255,Math.round(v*f))).toString(16)).slice(-2)}return '#'+m(parseInt(h.substr(1,2),16))+m(parseInt(h.substr(3,2),16))+m(parseInt(h.substr(5,2),16))}
function kind(n){n=n.toLowerCase();var k=[['lotus','lotus'],['elephant','ele'],['paithani','pai'],['banarasi','ban'],['jacquard','jac'],['organza','org'],['metallic','met'],['kora','kor'],['tussar','tus']];for(var i=0;i<k.length;i++)if(n.indexOf(k[i][0])>-1)return k[i][1];return 'tis'}
function art(p){
var k=kind(p.n),c=p.c,u='a'+(++_aid),L=lum(c),zi=L>.7?'#b98a2a':'#e8c15a',zh='#fff2c2',bc=L>.62?'#a8203f':sh(c,.55),mc=L>.7?(k=='lotus'?'#a8203f':'#b98a2a'):'#e8c15a',sym,mo=.92;
var star='<path d="M20 6 L22.5 17.5 L34 20 L22.5 22.5 L20 34 L17.5 22.5 L6 20 L17.5 17.5Z" fill="'+mc+'"/>';
if(k=='lotus')sym='<g fill="'+mc+'"><ellipse cx="20" cy="19" rx="5" ry="11"/><ellipse cx="20" cy="19" rx="5" ry="11" transform="rotate(-36 20 30)"/><ellipse cx="20" cy="19" rx="5" ry="11" transform="rotate(36 20 30)"/><ellipse cx="20" cy="21" rx="4" ry="9" transform="rotate(-68 20 30)" opacity=".85"/><ellipse cx="20" cy="21" rx="4" ry="9" transform="rotate(68 20 30)" opacity=".85"/><path d="M6 33 Q20 40 34 33" fill="none" stroke="'+mc+'" stroke-width="1.6"/></g>';
else if(k=='ele')sym='<g fill="'+mc+'"><ellipse cx="22" cy="19" rx="12" ry="7.5"/><circle cx="9.5" cy="15" r="5.2"/><path d="M5.5 17 Q2.5 25 6 30" fill="none" stroke="'+mc+'" stroke-width="2.6" stroke-linecap="round"/><rect x="13" y="22" width="3.2" height="9"/><rect x="18" y="23" width="3.2" height="8"/><rect x="25" y="23" width="3.2" height="8"/><rect x="30" y="22" width="3.2" height="9"/><path d="M33 15 Q38 14 37 22" fill="none" stroke="'+mc+'" stroke-width="1.4"/><rect x="15" y="14" width="14" height="6" rx="2" fill="'+bc+'"/></g>';
else if(k=='pai'||k=='ban')sym='<g fill="'+mc+'"><path d="M20 3 C32 14 34 30 20 37 C6 30 8 14 20 3Z"/><path d="M20 12 C26 19 26 28 20 31 C14 28 14 19 20 12Z" fill="'+bc+'"/><circle cx="20" cy="22" r="2.4"/></g>';
else if(k=='jac')sym='<g fill="none" stroke="'+mc+'" stroke-width="1.4"><path d="M20 2 L38 20 L20 38 L2 20Z"/><path d="M20 12 L28 20 L20 28 L12 20Z" fill="'+mc+'"/></g>';
else if(k=='tus'){sym='<g stroke="'+mc+'" stroke-width="1.2" opacity=".7"><path d="M8 4 V16 M20 8 V20 M32 2 V14 M14 24 V36 M28 26 V38"/></g>';mo=.55}
else{sym=star;mo=.5}
var g='<linearGradient id="'+u+'l"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".26"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="'+u+'d"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#000" stop-opacity=".24"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><radialGradient id="'+u+'v" cx=".5" cy=".4" r=".75"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient><linearGradient id="'+u+'h"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>';
var pats='<pattern id="'+u+'m" width="80" height="80" patternUnits="userSpaceOnUse"><use href="#'+u+'s"/><use href="#'+u+'s" transform="translate(40 40)"/></pattern><pattern id="'+u+'w" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="2" fill="#000" opacity=".08"/><rect width="2" height="4" fill="#fff" opacity=".07"/></pattern><pattern id="'+u+'z" width="26" height="30" patternUnits="userSpaceOnUse"><path d="M13 3 L23 15 L13 27 L3 15Z" fill="none" stroke="'+zi+'" stroke-width="1.6"/><circle cx="13" cy="15" r="2.4" fill="'+zh+'"/></pattern>';
var s='<svg class="art" viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><g id="'+u+'s">'+sym+'</g>'+g+pats+'</defs>';
s+='<rect width="400" height="520" fill="'+c+'"/><rect width="400" height="520" fill="url(#'+u+'m)" opacity="'+mo+'"/><rect width="400" height="520" fill="url(#'+u+'w)"/>';
s+='<rect width="400" height="14" fill="'+bc+'"/><rect y="14" width="400" height="3" fill="'+zi+'"/>';
s+='<rect y="430" width="400" height="90" fill="'+bc+'"/><rect y="430" width="400" height="5" fill="'+zi+'"/><rect y="438" width="400" height="2" fill="'+zh+'" opacity=".8"/><rect y="446" width="400" height="38" fill="url(#'+u+'z)"/><rect y="490" width="400" height="2" fill="'+zh+'" opacity=".8"/><rect y="497" width="400" height="6" fill="'+zi+'"/><rect y="430" width="400" height="90" fill="url(#'+u+'w)"/>';
s+='<g class="f1"><path d="M60 0 Q20 260 90 520 L200 520 Q130 260 170 0Z" fill="url(#'+u+'l)"/><path d="M230 0 Q290 250 220 520 L330 520 Q400 250 340 0Z" fill="url(#'+u+'d)"/></g><g class="f2"><path d="M150 0 Q110 240 160 520 L250 520 Q210 240 260 0Z" fill="url(#'+u+'d)" opacity=".7"/><path d="M300 0 Q340 260 290 520 L360 520 Q390 260 390 0Z" fill="url(#'+u+'l)"/></g>';
s+='<rect width="400" height="520" fill="url(#'+u+'v)"/>';
if(k!='tus'&&k!='ban')s+='<g transform="skewX(-18)"><rect class="shn" style="animation-delay:-'+(_aid%5)+'s" x="-140" width="80" height="520" fill="url(#'+u+'h)"/></g>';
return s+'</svg>'}
function imgTag(p,w,cls){return '<span class="ph">'+art(p)+'<img class="'+(cls||'')+'" src="'+pim(p,w)+'" alt="'+p.n+'" loading="lazy" onload="this.classList.add(\'ld\')" onerror="this.style.display=\'none\'"></span>'}
