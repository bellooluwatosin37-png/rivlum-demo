(function(){
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* mobile menu */
  var burger = document.querySelector(".burger"), menu = document.querySelector(".menu");
  if (burger && menu) {
    burger.addEventListener("click", function(){
      var o = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", o ? "true" : "false");
    });
    menu.addEventListener("click", function(e){ if (e.target.tagName === "A") menu.classList.remove("open"); });
  }

  /* reveal on scroll (only for a few marked blocks) */
  var rv = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: .15 });
    rv.forEach(function(el){ io.observe(el); });
  } else { rv.forEach(function(el){ el.classList.add("in"); }); }

  if (reduce) document.querySelectorAll("animateMotion").forEach(function(a){ a.parentNode.removeChild(a); });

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
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(done, fallback); } else { fallback(); }
      function fallback(){
        var ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); done(); } catch (err) { toast.textContent = "Select the text above and copy it."; }
        document.body.removeChild(ta);
      }
    });
  }
  var y = document.getElementById("yr"); if (y) y.textContent = new Date().getFullYear();
})();
