(function(){var steps=[].slice.call(document.querySelectorAll(".pstep"));var coins=[].slice.call(document.querySelectorAll("#gc i"));var gt=document.getElementById("gt");
var seen={};function upd(){var c=Object.keys(seen).length;coins.forEach(function(el,i){el.classList.toggle("on",i<c);el.style.height=(10+(i<c?(i+1)*10:0))+"px"});
gt.innerHTML=c===0?"<b>Step 0 of 3.</b> Scroll to begin.":(c===3?"<b>Step 3 of 3.</b> Three books, a solid base.":"<b>Step "+c+" of 3.</b> "+steps[c-1].querySelector("h3").textContent)}
if(!("IntersectionObserver" in window)){steps.forEach(function(s){s.classList.add("in")});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");seen[e.target.getAttribute("data-n")]=1;upd()}})},{threshold:.45});
steps.forEach(function(s){io.observe(s)});upd()})();