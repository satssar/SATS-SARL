/* SATS — site vitrine · interactions (aucune dépendance) */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WA = '237680907389';
  var MAIL = 'contact.sats.sarl@gmail.com';
  var FORM_KEY = 'a82ae340-beed-427d-bbfd-e964158cc4cc'; // clé publique Web3Forms liée à la boîte de SATS
  var EN = (document.documentElement.lang || '').slice(0, 2) === 'en';
  var T = EN ? {
    ready: 'All checked: ready to roll, safe journey!',
    todo: 'Tick each item: this is exactly what our crew does.',
    play: 'Play', pause: 'Pause',
    shareTitle: 'SATS — Petroleum transport',
    shareText: 'SATS: petroleum and freight road transport, Douala · CEMAC.',
    hello: 'Hello SATS, I would like a transport quote.',
    name: 'Name', company: 'Company', phone: 'Phone', type: 'Type of transport', route: 'Route', vol: 'Volume / quantity',
    subject: 'Quote request — ', email: 'Email',
    sending: 'Sending…', sendFail: 'Sending failed. Please try again, or use WhatsApp.'
  } : {
    ready: 'Tout est vérifié : prêt à rouler, bonne route !',
    todo: "Cochez chaque point : c'est exactement ce que fait notre équipage.",
    play: 'Lecture', pause: 'Pause',
    shareTitle: 'SATS — Transport d\'hydrocarbures',
    shareText: 'SATS : transport d\'hydrocarbures et de marchandises, Douala · CEMAC.',
    hello: 'Bonjour SATS, je souhaite un devis de transport.',
    name: 'Nom', company: 'Société', phone: 'Téléphone', type: 'Type de transport', route: 'Trajet', vol: 'Volume / quantité',
    subject: 'Demande de devis — ', email: 'E-mail',
    sending: 'Envoi en cours…', sendFail: "L'envoi n'a pas abouti. Réessayez, ou utilisez WhatsApp."
  };

  /* ---------- Titre du hero : mots animés ---------- */
  $$('[data-split]').forEach(function (h) {
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w';
            var s = document.createElement('span'); s.textContent = t; s.style.setProperty('--i', i++);
            w.appendChild(s); frag.appendChild(w);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1) { walk(n); }
      });
    })(h);
  });

  /* ---------- Écran de chargement ---------- */
  var loader = $('#loader');
  var seen = false;
  try { seen = sessionStorage.getItem('sats-seen') === '1'; } catch (e) {}
  function finishLoader() {
    document.body.classList.add('ready');
    if (!loader) return;
    loader.classList.add('done');
    setTimeout(function () { loader.classList.add('gone'); }, 1000);
    try { sessionStorage.setItem('sats-seen', '1'); } catch (e) {}
  }
  if (loader) {
    if (reduce) {
      loader.classList.add('gone'); document.body.classList.add('ready');
    } else {
      var ldBar = $('#ldBar'), pct = $('#ldPct'), C = 339.3, t0 = null, DUR = 1900, ended = false;
      var step = function (ts) {
        if (t0 === null) t0 = ts;
        var p = Math.min(1, (ts - t0) / DUR);
        var e = 1 - Math.pow(1 - p, 3);
        ldBar.style.strokeDashoffset = String(C * (1 - e));
        pct.textContent = String(Math.round(e * 100));
        if (p < 1) requestAnimationFrame(step);
        else if (!ended) { ended = true; setTimeout(finishLoader, 250); }
      };
      requestAnimationFrame(step);
      setTimeout(function () { if (!ended) { ended = true; finishLoader(); } }, 5000);
    }
  }

  /* ---------- Navigation ---------- */
  var nav = $('#nav'), bar = $('#scrollBar');
  var burger = $('#burger'), menu = $('#menu');
  function onScroll() {
    var y = window.scrollY || 0;
    nav.classList.toggle('stuck', y > 24);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function closeMenu() { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
  burger.addEventListener('click', function () {
    var open = !menu.classList.contains('open');
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ---------- Apparition au scroll + compteurs ---------- */
  function countUp(el) {
    var target = +el.dataset.count, sep = el.dataset.sep, dur = 1600, t0 = null;
    var fmt = function (n) { return sep ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') : String(n); };
    if (reduce) { el.textContent = fmt(target); return; }
    (function f(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(target * e));
      if (p < 1) requestAnimationFrame(f);
    })(performance.now());
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        $$('[data-count]', en.target).forEach(countUp);
        io.unobserve(en.target);
      });
    }, { threshold: .15, rootMargin: '0px 0px -6% 0px' });
    $$('.reveal').forEach(function (el, i) {
      if (el.parentElement && /^(creds|stats|svc-grid|eng-grid|steps|faq)$/.test(el.parentElement.className.split(' ')[0])) {
        el.style.transitionDelay = (Array.prototype.indexOf.call(el.parentElement.children, el) * 90) + 'ms';
      }
      io.observe(el);
    });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('in'); });
    $$('[data-count]').forEach(countUp);
  }

  /* ---------- Hero : alternance de visuels + inclinaison souris ---------- */
  var hvImgs = $$('.hv-img'), hi = 0;
  if (hvImgs.length > 1 && !reduce) {
    setInterval(function () {
      hvImgs[hi].classList.remove('on'); hi = (hi + 1) % hvImgs.length; hvImgs[hi].classList.add('on');
    }, 6000);
  }
  var hv = $('#heroVisual'), frame = $('.hv-frame');
  if (false) { // inclinaison 3D désactivée
    hv.addEventListener('mousemove', function (e) {
      var r = hv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      frame.style.transform = 'rotateY(' + (-6 + x * 10) + 'deg) rotateX(' + (2 - y * 8) + 'deg)';
    });
    hv.addEventListener('mouseleave', function () { frame.style.transform = ''; });
  }

  /* ---------- Cartes services : halo qui suit le pointeur ---------- */
  $$('.tilt').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* ---------- Corridor : villes interactives ---------- */
  var stops = $$('#stops li'), halos = $$('.halo'), citySeq = 0, userPicked = false;
  function setCity(name) {
    stops.forEach(function (li) { li.classList.toggle('on', li.dataset.city === name); });
    halos.forEach(function (h) { h.classList.toggle('on', h.dataset.for === name); });
  }
  stops.forEach(function (li) {
    var b = $('button', li);
    ['click', 'mouseenter', 'focus'].forEach(function (ev) {
      b.addEventListener(ev, function () { userPicked = true; setCity(li.dataset.city); });
    });
  });
  var cities = stops.map(function (l) { return l.dataset.city; });
  var mapEl = $('#map'), mapVisible = false;
  if (mapEl && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { mapVisible = es[0].isIntersecting; }, { threshold: .3 }).observe(mapEl);
  }
  setCity('douala');
  if (!reduce) setInterval(function () {
    if (userPicked || !mapVisible) return;
    citySeq = (citySeq + 1) % cities.length; setCity(cities[citySeq]);
  }, 2400);

  /* ---------- Sécurité : points d'intérêt sur la photo ---------- */
  var tip = $('#hotTip'), hots = $$('.hot'), hotI = 0, hotUser = false;
  function showHot(b) {
    hots.forEach(function (h) { h.classList.toggle('on', h === b); });
    tip.textContent = b.dataset.t;
  }
  hots.forEach(function (b) {
    b.addEventListener('click', function () { hotUser = true; showHot(b); });
    b.addEventListener('mouseenter', function () { hotUser = true; showHot(b); });
  });
  var photo = $('#hsePhoto'), photoVisible = false;
  if (photo && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { photoVisible = es[0].isIntersecting; }, { threshold: .4 }).observe(photo);
  }
  if (!reduce) setInterval(function () {
    if (hotUser || !photoVisible) return;
    hotI = (hotI + 1) % hots.length; showHot(hots[hotI]);
  }, 2600);

  /* ---------- Onglets ---------- */
  var tabs = $$('.tabs [role=tab]');
  function selectTab(t) {
    tabs.forEach(function (b) {
      var on = b === t;
      b.setAttribute('aria-selected', String(on));
      var p = document.getElementById(b.getAttribute('aria-controls'));
      p.hidden = !on; p.classList.toggle('on', on);
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        var n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); selectTab(n);
      }
    });
  });

  /* ---------- Check-list avant départ ---------- */
  var chk = $('#check'), boxes = $$('input', chk);
  function updateCheck() {
    var n = boxes.filter(function (b) { return b.checked; }).length;
    $('#checkCount').textContent = n + ' / ' + boxes.length;
    $('#checkBar').style.width = (n / boxes.length * 100) + '%';
    var ok = n === boxes.length;
    chk.classList.toggle('ok', ok);
    $('#checkDone').textContent = ok ? T.ready : T.todo;
  }
  boxes.forEach(function (b) { b.addEventListener('change', updateCheck); });

  /* ---------- Story / présentation animée ---------- */
  var story = $('#story'), scenes = $$('.scene', story), segs = $$('#storyBars i'), cur = 0, prog = 0, last = null, paused = false, inView = false;
  function goto(i) {
    cur = (i + scenes.length) % scenes.length; prog = 0;
    scenes.forEach(function (s, k) { s.classList.toggle('on', k === cur); });
    segs.forEach(function (s, k) { s.style.setProperty('--p', k < cur ? '100%' : '0%'); });
  }
  function tick(ts) {
    if (last === null) last = ts;
    var dt = ts - last; last = ts;
    if (!paused && inView) {
      prog += dt / +scenes[cur].dataset.dur;
      if (prog >= 1) { goto(cur + 1); }
      else segs[cur].style.setProperty('--p', (prog * 100) + '%');
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      var v = es[0].isIntersecting;
      if (v && !inView) goto(0);
      inView = v;
    }, { threshold: .5 }).observe(story);
  } else { inView = true; }
  $('#stNext').addEventListener('click', function () { goto(cur + 1); });
  $('#stPrev').addEventListener('click', function () { goto(cur - 1); });
  var pp = $('#storyPP');
  pp.addEventListener('click', function () {
    paused = !paused;
    pp.setAttribute('aria-label', paused ? T.play : T.pause);
    pp.firstElementChild.firstElementChild.setAttribute('href', paused ? '#i-play' : '#i-pause');
  });
  if (reduce) paused = true;

  /* ---------- Partage ---------- */
  $('#shareBtn').addEventListener('click', function () {
    var data = { title: T.shareTitle, text: T.shareText, url: location.href.split('#')[0] };
    if (navigator.share) { navigator.share(data).catch(function () {}); }
    else { openLink('https://wa.me/?text=' + encodeURIComponent(data.text + ' ' + data.url), true); }
  });

  /* ---------- Ouverture de lien (robuste sur mobile) ---------- */
  /* ---------- Statistiques (GoatCounter) : clics WhatsApp, e-mail, téléphone ---------- */
  function track(name) {
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: name, title: name, event: true }); } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.hasAttribute('data-nt')) return;
    var h = a.getAttribute('href');
    if (/wa\.me\//.test(h)) track('clic-whatsapp');
    else if (/^mailto:/.test(h)) track('clic-email');
    else if (/^tel:/.test(h)) track('clic-telephone');
  });

  function openLink(url, blank) {
    var a = document.createElement('a'); a.setAttribute('data-nt', '');
    a.href = url;
    if (blank) { a.target = '_blank'; a.rel = 'noopener'; }
    a.style.display = 'none';
    document.body.appendChild(a); a.click();
    setTimeout(function () { a.remove(); }, 500);
  }

  /* ---------- Formulaire : WhatsApp / e-mail ---------- */
  var form = $('#quote'), err = $('#fErr');
  function phone() {
    var n = form.elements.tel.value.trim(), i = form.elements.ind.value;
    return (i && n.charAt(0) !== '+') ? i + ' ' + n : n;
  }
  function buildMessage() {
    var f = new FormData(form), v = function (k) { return k === 'tel' ? phone() : (f.get(k) || '').toString().trim(); };
    var L = [T.hello, ''];
    var sep = EN ? ': ' : ' : ';
    L.push(T.name + sep + v('nom'));
    if (v('email')) L.push(T.email + sep + v('email'));
    if (v('societe')) L.push(T.company + sep + v('societe'));
    L.push(T.phone + sep + v('tel'));
    L.push(T.type + sep + v('type'));
    if (v('depart') || v('dest')) L.push(T.route + sep + (v('depart') || '?') + ' > ' + (v('dest') || '?'));
    if (v('vol')) L.push(T.vol + sep + v('vol'));
    if (v('msg')) { L.push(''); L.push(v('msg')); }
    return L.join('\n');
  }
  var errMsg = err.textContent, ok = $('#fOk');
  var mailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function valid() {
    var n = form.elements.nom, m = form.elements.email, t = form.elements.tel;
    var okN = n.value.trim().length > 1, okM = mailRe.test(m.value.trim());
    var okT = t.value.replace(/\D/g, '').length >= 6;
    n.classList.toggle('bad', !okN); m.classList.toggle('bad', !okM); t.classList.toggle('bad', !okT);
    err.textContent = errMsg; err.hidden = okN && okM && okT; ok.hidden = true;
    if (!okN) n.focus(); else if (!okM) m.focus(); else if (!okT) t.focus();
    return okN && okM && okT;
  }
  ['nom', 'email', 'tel'].forEach(function (k) {
    form.elements[k].addEventListener('input', function () { this.classList.remove('bad'); err.hidden = true; });
  });
  $('#sendWa').addEventListener('click', function () {
    if (!valid()) return;
    track('formulaire-whatsapp');
    openLink('https://wa.me/' + WA + '?text=' + encodeURIComponent(buildMessage()), true);
  });
  var mailBtn = $('#sendMail'), busy = false;
  mailBtn.addEventListener('click', function () {
    if (busy || !valid()) return;
    var f = new FormData(form), v = function (k) { return k === 'tel' ? phone() : (f.get(k) || '').toString().trim(); };
    var label = mailBtn.lastChild.textContent;
    busy = true; mailBtn.disabled = true; mailBtn.lastChild.textContent = T.sending;
    var body = {
      access_key: FORM_KEY, from_name: 'Site SATS',
      subject: T.subject + v('type') + ' — ' + v('nom'),
      replyto: v('email'), botcheck: !!v('_honey')
    };
    body[T.name] = v('nom'); body.email = v('email');
    if (v('societe')) body[T.company] = v('societe');
    body[T.phone] = v('tel');
    body[T.type] = v('type');
    if (v('depart') || v('dest')) body[T.route] = (v('depart') || '?') + ' > ' + (v('dest') || '?');
    if (v('vol')) body[T.vol] = v('vol');
    if (v('msg')) body.Message = v('msg');
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(body)
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) {
      if (!r.ok || String(j.success) !== 'true') throw new Error(j.message || r.status);
    }); }).then(function () {
      form.reset(); ok.hidden = false; err.hidden = true;
      track('formulaire-email-envoye');
    }).catch(function () {
      err.textContent = T.sendFail; err.hidden = false;
    }).then(function () {
      busy = false; mailBtn.disabled = false; mailBtn.lastChild.textContent = label;
    });
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); });

  $('#year').textContent = new Date().getFullYear();
})();
