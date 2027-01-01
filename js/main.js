(function(){
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function(s, c){ return Array.prototype.slice.call((c||document).querySelectorAll(s)); };

  /* header turns solid after the hero */
  var hd = document.querySelector(".hd");
  function hdState(){ if (hd) hd.classList.toggle("solid", window.scrollY > 40); }
  hdState(); window.addEventListener("scroll", hdState, { passive: true });

  /* mobile menu */
  var burger = document.querySelector(".burger"), menu = document.querySelector(".menu");
  if (burger && menu) {
    burger.addEventListener("click", function(){
      var o = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", o ? "true" : "false");
      if (o && hd) hd.classList.add("solid"); else hdState();
    });
    menu.addEventListener("click", function(e){ if (e.target.tagName === "A") menu.classList.remove("open"); });
  }

  /* scroll reveals (clipped photos are watched through their parent) */
  var targets = $(".rv,.rvi,.why>div");
  function watch(el){ return el.classList.contains("rvi") ? (el.parentElement || el) : el; }
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){
        if (!e.isIntersecting) return;
        var list = e.target.__rv || [e.target];
        list.forEach(function(x){ x.classList.add("in"); });
        io.unobserve(e.target);
      });
    }, { threshold: .1, rootMargin: "0px 0px -6% 0px" });
    var seen = [];
    targets.forEach(function(el){
      var w = watch(el);
      if (w === el) { io.observe(el); return; }
      if (seen.indexOf(w) < 0) { seen.push(w); w.__rv = []; io.observe(w); }
      w.__rv.push(el);
    });
  } else { targets.forEach(function(el){ el.classList.add("in"); }); }

  /* gentle parallax */
  var par = $("[data-p]");
  if (par.length && !reduce) {
    var ticking = false;
    function run(){
      var vh = window.innerHeight;
      par.forEach(function(el){
        var r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        var k = parseFloat(el.getAttribute("data-p")) || .1;
        var off = (r.top + r.height / 2 - vh / 2) * k * -1;
        el.style.transform = "translate3d(0," + off.toFixed(1) + "px,0)";
      });
      ticking = false;
    }
    window.addEventListener("scroll", function(){ if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
    window.addEventListener("resize", run); run();
  }

  /* background videos: fade in once they actually play, fall back to the photo otherwise */
  $("video[data-bg]").forEach(function(v){
    v.muted = true;
    v.addEventListener("playing", function(){ v.classList.add("on"); });
    if (reduce) { v.removeAttribute("autoplay"); v.pause(); return; }
    var p = v.play && v.play(); if (p && p.catch) p.catch(function(){});
  });

  /* drifting glitter on hero (Petite Luxe, Reveal) */
  var cv = document.querySelector("canvas.glit");
  if (cv && !reduce) {
    var cx = cv.getContext("2d"), W, H, dots = [];
    function size(){ W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight; }
    size(); window.addEventListener("resize", size);
    var n = W < 700 ? 38 : 80, cols = ["227,206,214","201,166,107","255,255,255","203,136,153"];
    for (var i = 0; i < n; i++) dots.push({ x: Math.random()*W, y: Math.random()*H, r: Math.random()*2.2+.5, s: Math.random()*.35+.1, t: Math.random()*6.28, c: cols[i % cols.length] });
    (function tick(){
      cx.clearRect(0,0,W,H);
      dots.forEach(function(d){
        d.y -= d.s; d.t += .02; d.x += Math.sin(d.t) * .3;
        if (d.y < -6) { d.y = H + 6; d.x = Math.random()*W; }
        var a = .35 + Math.sin(d.t * 2) * .35;
        cx.beginPath(); cx.fillStyle = "rgba(" + d.c + "," + Math.max(.05,a).toFixed(2) + ")"; cx.arc(d.x, d.y, d.r, 0, 6.283); cx.fill();
      });
      requestAnimationFrame(tick);
    })();
  }

  /* flip cards: tap to open on touch screens */
  $(".flip").forEach(function(f){
    f.setAttribute("tabindex","0");
    f.addEventListener("click", function(){ f.classList.toggle("open"); });
    f.addEventListener("keydown", function(e){ if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f.classList.toggle("open"); } });
  });

  /* brief builder: turns the answers into a message Tracy can read */
  var form = document.querySelector("form[data-brief]");
  if (form) {
    var kind = form.getAttribute("data-brief");
    var out = document.getElementById("out"), pre = document.getElementById("brief"), toast = document.getElementById("toast");
    function v(id){ var el = document.getElementById(id); return el && el.value.trim() ? el.value.trim() : ""; }
    function line(label, val){ return val ? label + ": " + val : ""; }
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var rows;
      if (kind === "travel") {
        rows = ["Hi Tracy, I would like help planning a trip.", "",
          line("Name", v("f-name")), line("Email", v("f-email")), line("Phone", v("f-phone")),
          line("Travelers", v("f-travelers")), line("Trip style", v("f-style")),
          line("Where I am thinking of going", v("f-where")), line("Dates or season", v("f-dates")),
          line("What would make this trip special", v("f-notes"))];
      } else if (kind === "luxe") {
        rows = ["Hi Tracy, I would like to talk about a Petite Luxe tree.", "",
          line("Name", v("f-name")), line("Email", v("f-email")), line("Phone", v("f-phone")),
          line("What I need", v("f-need")), line("Where it will go", v("f-space")),
          line("Colours or mood", v("f-mood")), line("Needed by", v("f-dates")),
          line("More detail", v("f-notes"))];
      } else {
        rows = ["Hi Tracy, I would like to plan a Reveal gift box.", "",
          line("Name", v("f-name")), line("Email", v("f-email")), line("Phone", v("f-phone")),
          line("Occasion", v("f-occasion")), line("Who it is for", v("f-who")),
          line("What should be revealed", v("f-reveal")), line("Needed by", v("f-dates")),
          line("More detail", v("f-notes"))];
      }
      pre.textContent = rows.filter(function(r, i){ return r !== "" || i === 1; }).join("\n");
      out.classList.add("on");
      out.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
    });
    var copy = document.getElementById("copy");
    if (copy) copy.addEventListener("click", function(){
      var t = pre.textContent;
      function done(){ toast.textContent = "Copied. Paste it in the booking notes or a message."; }
      function fallback(){
        var ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); done(); } catch (err) { toast.textContent = "Select the text above and copy it."; }
        document.body.removeChild(ta);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(done, fallback); } else { fallback(); }
    });
  }
  var y = document.getElementById("yr"); if (y) y.textContent = new Date().getFullYear();
})();
