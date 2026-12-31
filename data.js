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
function imgTag(p,w,cls){return '<span class="ph" style="background:'+p.c+'"><img class="'+(cls||'')+'" src="'+pim(p,w)+'" alt="'+p.n+'" loading="lazy" onerror="this.style.display=\'none\'"></span>'}
