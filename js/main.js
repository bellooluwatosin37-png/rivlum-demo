(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var page = document.body.getAttribute('data-page');
  var qs = new URLSearchParams(location.search);
  var IC = {
    cam: '<rect x="3" y="7" width="13" height="10" rx="2"/><path d="M16 11l5-3v8l-5-3"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M9 14c1 2 5 2 6 0M9 9.5h.01M15 9.5h.01"/>',
    leaf: '<path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15"/><path d="M5 19c3-5 6-8 10-10"/>',
    fire: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>',
    hall: '<path d="M3 20h18M5 20V9l7-5 7 5v11"/><path d="M10 20v-6h4v6"/>',
    pool: '<path d="M3 17c2 0 2-1.500 4.500-1.500S10 17 12 17s2-1.500 4.500-1.500S19 17 21 17"/><path d="M8 13V6a2 2 0 0 1 4 0M14 13V6a2 2 0 0 1 4 0M8 9h6"/>',
    gym: '<path d="M3 10v4M6 8v8M18 8v8M21 10v4M6 12h12"/>'
  };
  function ico(n) { return '<svg viewBox="0 0 24 24">' + IC[n] + '</svg>'; }
  function amenHTML(idx) {
    return '<div class="amen">' + idx.map(function (i) { var a = NY.amen[i]; return '<div>' + ico(a[1]) + a[0] + '</div>'; }).join('') + '</div>';
  }
  function pcard(p) {
    return '<a class="pc" data-type="' + p.type + '" data-area="' + p.area + '" href="project.html?p=' + p.id + '"><div class="im"><img loading="lazy" src="' + p.cover + '" alt="' + p.short + ', ' + p.where + '"><span class="tag">' + p.coverTag + '</span></div><div class="bd"><div class="ty">' + p.typeLabel.toUpperCase() + '</div><h3>' + p.short + '</h3><div class="wh">' + p.offset + '</div><div class="mo">View project <i class="arr"></i></div></div></a>';
  }
  function nav(cur) {
    var items = [['index.html', 'Home', 'home'], ['projects.html', 'Projects', 'projects'], ['apartments.html', 'Apartments', 'apartments'], ['about.html', 'About', 'about'], ['contact.html', 'Contact', 'contact']];
    return items.map(function (i) { return '<a href="' + i[0] + '" class="' + (cur === i[2] || (cur === 'project' && i[2] === 'projects') ? 'on' : '') + '">' + i[1] + '</a>'; }).join('');
  }
  function chrome() {
    var top = document.createElement('div');
    top.innerHTML =
      '<div class="cbar">Design concept by Unlikely Technology \u00b7 <a href="' + NY.own + '" target="_blank" rel="noopener">michael-unlikelytechnology.web.app</a></div>' +
      '<header class="hd"><div class="wrap in"><a class="logo" href="index.html"><img src="' + NY.logo + '" alt="9 Yards Realtors"></a><nav class="nav">' + nav(page) + '</nav><div class="r"><a class="ph" href="' + NY.tel + '">' + NY.phone + '</a><a class="btn gold" href="contact.html#visit">Book a site visit</a><button class="burger" aria-label="Menu" id="bg"><i></i></button></div></div></header>' +
      '<div class="mm" id="mm"><div class="top"><img src="' + NY.logo + '" alt="" style="height:44px"><button class="x" id="mx" aria-label="Close">\u00d7</button></div>' +
      [['index.html', 'Home'], ['projects.html', 'Projects'], ['apartments.html', 'Apartments'], ['about.html', 'About'], ['contact.html', 'Contact']].map(function (i) { return '<a class="l" href="' + i[0] + '">' + i[1] + '</a>'; }).join('') +
      '<a class="btn gold" href="contact.html#visit">Book a site visit</a></div>';
    while (top.firstChild) document.body.insertBefore(top.firstChild, document.body.firstChild);
    var ft = document.createElement('footer');
    ft.className = 'ft';
    ft.innerHTML = '<div class="wrap"><div class="g"><div><img src="' + NY.logo + '" alt="9 Yards Realtors"><p>A secure haven, a life of luxury. Plots, gated communities and apartment residences in Dehradun.</p></div>' +
      '<div><h4>EXPLORE</h4><a href="projects.html">All projects</a><a href="apartments.html">Apartments, launching soon</a><a href="about.html">About us</a><a href="contact.html">Contact</a></div>' +
      '<div><h4>PROJECTS</h4>' + NY.projects.map(function (p) { return '<a href="project.html?p=' + p.id + '">' + p.short + '</a>'; }).join('') + '</div>' +
      '<div><h4>VISIT OR CALL</h4><a href="' + NY.tel + '">' + NY.phone + '</a><a href="mailto:' + NY.mail + '">' + NY.mail + '</a><span>' + NY.addr + '</span></div></div>' +
      '<div class="cp"><span>\u00a9 Nine Yards Realtor Pvt. Ltd. Design concept, not the live website.</span><span>Concept by <a href="' + NY.own + '" target="_blank" rel="noopener">Unlikely Technology \u00b7 michael-unlikelytechnology.web.app</a></span></div></div>';
    document.body.appendChild(ft);
    var mb = document.createElement('div');
    mb.className = 'mbar';
    mb.innerHTML = '<a href="' + NY.tel + '">Call now</a><a href="contact.html#visit">Book a site visit</a>';
    document.body.appendChild(mb);
    var lb = document.createElement('div');
    lb.className = 'lb'; lb.id = 'lb';
    lb.innerHTML = '<button class="cl" aria-label="Close">\u00d7</button><button class="pv" aria-label="Previous">\u2039</button><img alt=""><button class="nx" aria-label="Next">\u203a</button><div class="cnt"></div>';
    document.body.appendChild(lb);
    $('#bg').onclick = function () { $('#mm').classList.add('open'); };
    $('#mx').onclick = function () { $('#mm').classList.remove('open'); };
    $$('#mm a').forEach(function (a) { a.onclick = function () { $('#mm').classList.remove('open'); }; });
  }
  function forms() {
    $$('form.demo').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!f.checkValidity()) { f.reportValidity(); return; }
        var ok = $('.ok', f) || f.parentNode.querySelector('.ok');
        if (ok) { ok.textContent = 'Thank you. This is a design concept, so nothing was sent. On the live site this enquiry goes to ' + NY.mail + ' and the sales team calls back.'; ok.classList.add('show'); }
        f.reset();
      });
    });
  }
  function visitForm(sel, extra) {
    var opts = '<option value="">Select a project</option>' + NY.projects.map(function (p) { return '<option' + (extra === p.id ? ' selected' : '') + '>' + p.short + '</option>'; }).join('');
    return '<form class="form demo"><div class="two"><div><label>NAME</label><input required placeholder="Your name"></div><div><label>PHONE</label><input required type="tel" placeholder="Mobile number"></div></div><div><label>PROJECT</label><select>' + opts + '</select></div><div><label>PREFERRED VISIT DATE</label><input type="date"></div><div><label>MESSAGE</label><textarea rows="3" placeholder="Anything you would like us to know"></textarea></div><button class="btn gold" type="submit">Request a site visit</button><div class="ok"></div></form>';
  }
  function observe(sel, cb, th) {
    var els = $$(sel);
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { cb(e); }); return; }
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { cb(x.target); io.unobserve(x.target); } }); }, { threshold: th || .18 });
    els.forEach(function (e) { io.observe(e); });
  }
  function countups() {
    observe('[data-count]', function (el) {
      var t = +el.getAttribute('data-count'), s = el.getAttribute('data-suf') || '', t0 = performance.now();
      (function tick(n) { var k = Math.min(1, (n - t0) / 1400), v = Math.round(t * (1 - Math.pow(1 - k, 3))); el.textContent = v + s; if (k < 1) requestAnimationFrame(tick); })(t0);
    }, .5);
  }
  function parallax() {
    var imgs = $$('.feat .ph img');
    if (!imgs.length) return;
    function f() { imgs.forEach(function (im) { var r = im.parentNode.getBoundingClientRect(), k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; im.style.transform = 'translateY(' + (k * -60).toFixed(1) + 'px)'; }); }
    addEventListener('scroll', f, { passive: true }); f();
  }
  function lightbox(list) {
    var lb = $('#lb'), im = $('img', lb), cnt = $('.cnt', lb), i = 0;
    function show() { im.src = list[i]; cnt.textContent = (i + 1) + ' / ' + list.length; }
    window.openLB = function (n) { i = n; show(); lb.classList.add('open'); };
    $('.cl', lb).onclick = function () { lb.classList.remove('open'); };
    $('.pv', lb).onclick = function () { i = (i + list.length - 1) % list.length; show(); };
    $('.nx', lb).onclick = function () { i = (i + 1) % list.length; show(); };
    lb.onclick = function (e) { if (e.target === lb) lb.classList.remove('open'); };
    addEventListener('keydown', function (e) { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') lb.classList.remove('open'); if (e.key === 'ArrowRight') $('.nx', lb).click(); if (e.key === 'ArrowLeft') $('.pv', lb).click(); });
    var sx = 0; lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }); lb.addEventListener('touchend', function (e) { var d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) (d < 0 ? $('.nx', lb) : $('.pv', lb)).click(); });
  }
  function faqHTML() { return '<div class="faq">' + NY.faq.map(function (f) { return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('') + '</div>'; }

  /* HOME */
  function home() {
    var sl = [NY.img.hero1, NY.img.hero2, NY.img.hero3];
    $('#slides').innerHTML = sl.map(function (s, i) { return '<div class="s' + (i ? '' : ' on') + '" style="background-image:url(' + NY.un(s, 1800) + ')"></div>'; }).join('');
    $('#dots').innerHTML = sl.map(function (s, i) { return '<i class="' + (i ? '' : 'on') + '"></i>'; }).join('');
    var c = 0; setInterval(function () { var s = $$('#slides .s'), d = $$('#dots i'); s[c].classList.remove('on'); d[c].classList.remove('on'); c = (c + 1) % s.length; s[c].classList.add('on'); d[c].classList.add('on'); }, 7000);
    var areas = []; NY.projects.forEach(function (p) { if (areas.indexOf(p.area) < 0) areas.push(p.area); });
    $('#fa').innerHTML = '<option value="">Any area</option>' + areas.map(function (a) { return '<option>' + a + '</option>'; }).join('');
    $('#fs').onclick = function () { var t = $('#ft').value, a = $('#fa').value; location.href = 'projects.html?' + (t ? 't=' + t + '&' : '') + (a ? 'a=' + encodeURIComponent(a) : ''); };
    var cor = NY.projects.filter(function (p) { return !p.flagship; });
    $('#cor').innerHTML = '<div class="road"><i></i></div>' + cor.map(function (p) { return '<div class="pin"><a class="card" href="project.html?p=' + p.id + '"><img loading="lazy" src="' + p.cover + '" alt="' + p.short + '"><div><b>' + p.short + '</b><span>' + p.typeLabel + '</span><br><span class="chip">' + p.offset + '</span></div></a></div>'; }).join('') +
      '<div class="expy"><div class="pin" style="opacity:1;transform:none"><a class="card" href="project.html?p=blossom-farms" style="max-width:560px"><img loading="lazy" src="' + NY.projects[0].cover + '" alt="Blossom Farms"><div><b>Blossom Farms</b><span>On the Delhi\u2013Dehradun Expressway side, Sunderpur</span><br><span class="chip">1.8 km from the expressway</span></div></a></div></div>';
    observe('#cor', function (e) { e.classList.add('in'); }, .12);
    var f = NY.projects[0];
    $('#fimg').src = f.cover;
    $('#famen').innerHTML = amenHTML(f.amenities);
    var grid = $('#pg'); grid.innerHTML = NY.projects.map(pcard).join('');
    $$('#chips .chip2').forEach(function (b) { b.onclick = function () { $$('#chips .chip2').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); var t = b.getAttribute('data-t'); $$('#pg .pc').forEach(function (c) { c.classList.toggle('hide', t !== 'all' && c.getAttribute('data-type') !== t); }); }; });
    $('#qs').innerHTML = NY.quotes.map(function (q) { return '<div class="q"><p>\u201c' + q[0] + '\u201d</p><b>' + q[1] + '</b><span>' + q[2] + '</span></div>'; }).join('');
    $('#faq').innerHTML = faqHTML();
    $('#vf').innerHTML = visitForm();
    countups(); parallax();
  }
  /* PROJECTS */
  function projects() {
    var t = qs.get('t') || 'all', a = qs.get('a') || '';
    var areas = []; NY.projects.forEach(function (p) { if (areas.indexOf(p.area) < 0) areas.push(p.area); });
    $('#pa').innerHTML = '<option value="">All areas</option>' + areas.map(function (x) { return '<option' + (x === a ? ' selected' : '') + '>' + x + '</option>'; }).join('');
    $('#pg').innerHTML = NY.projects.map(pcard).join('');
    function apply() {
      var n = 0, aa = $('#pa').value;
      $$('#pg .pc').forEach(function (c) { var ok = (t === 'all' || c.getAttribute('data-type') === t) && (!aa || c.getAttribute('data-area') === aa); c.classList.toggle('hide', !ok); if (ok) n++; });
      $('#cnt').textContent = n + (n === 1 ? ' project' : ' projects');
      $('#none').style.display = n ? 'none' : 'block';
    }
    $$('#chips .chip2').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-t') === t); b.onclick = function () { t = b.getAttribute('data-t'); $$('#chips .chip2').forEach(function (x) { x.classList.toggle('on', x === b); }); apply(); }; });
    $('#pa').onchange = apply; apply();
    $('#faq').innerHTML = faqHTML();
  }
  /* PROJECT */
  function project() {
    var p = NY.projects.filter(function (x) { return x.id === qs.get('p'); })[0] || NY.projects[0];
    document.title = p.short + ' | 9 Yards Realtors (design concept)';
    $('#pbg').style.backgroundImage = 'url(' + p.cover + ')';
    $('#pcrumb').innerHTML = '<a href="index.html">Home</a> / <a href="projects.html">Projects</a> / ' + p.short;
    $('#ph1').textContent = p.name;
    $('#pwhere').textContent = p.where;
    $('#pfacts').innerHTML = p.facts.map(function (f) { return '<div><small>' + f[0].toUpperCase() + '</small><b>' + f[1] + '</b></div>'; }).join('');
    $('#plead').textContent = p.lead;
    $('#pbody').textContent = p.body;
    $('#pamen').innerHTML = p.amenities.length ? '<h3 style="margin:34px 0 0">Amenities</h3>' + amenHTML(p.amenities) : '';
    $('#ggal').innerHTML = p.gallery.map(function (g, i) { return '<button onclick="openLB(' + i + ')" aria-label="Open photo ' + (i + 1) + '"><img loading="lazy" src="' + g + '" alt="' + p.short + ' photo ' + (i + 1) + '"></button>'; }).join('');
    $('#gtag').textContent = p.galleryTag;
    $('#pmap').href = 'https://www.google.com/maps/search/' + encodeURIComponent(p.where);
    $('#ploc').textContent = p.where + '. ' + p.offset + '.';
    $('#pform').innerHTML = visitForm(null, p.id);
    $('#rel').innerHTML = NY.projects.filter(function (x) { return x.id !== p.id; }).slice(0, 3).map(pcard).join('');
    lightbox(p.gallery);
  }
  /* APARTMENTS */
  function apartments() {
    $('#abg').style.backgroundImage = 'url(' + NY.un(NY.img.apt1, 1800) + ')';
    $('#ai1').src = NY.un(NY.img.apt2, 1200);
    $('#ai2').src = NY.un(NY.img.pool, 1200);
    $('#aform').innerHTML = '<form class="form demo"><div class="two"><div><label>NAME</label><input required placeholder="Your name"></div><div><label>PHONE</label><input required type="tel" placeholder="Mobile number"></div></div><div><label>EMAIL</label><input type="email" placeholder="Email address"></div><div><label>WHAT ARE YOU LOOKING FOR?</label><select><option>Apartment to live in</option><option>Apartment as an investment</option><option>Not sure yet</option></select></div><button class="btn gold" type="submit">Register my interest</button><div class="ok"></div></form>';
  }
  /* ABOUT */
  function about() {
    $('#abg').style.backgroundImage = 'url(' + NY.un(NY.img.ridge, 1800) + ')';
    $('#aimg').src = NY.un(NY.img.villa2, 1400);
    countups();
  }
  function contact() {
    $('#vf').innerHTML = visitForm();
    $('#faq').innerHTML = faqHTML();
  }
  chrome(); forms();
  ({ home: home, projects: projects, project: project, apartments: apartments, about: about, contact: contact })[page]();
  forms();
  observe('.rev', function (e) { e.classList.add('in'); }, .12);
})();
