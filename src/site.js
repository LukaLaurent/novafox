(function () {
  var root = document.documentElement;
  var shared = /(^|\.)novafox\.fr$/.test(location.hostname);
  function getPref(k) {
    var m = document.cookie.match(new RegExp('(?:^|; )nf_' + k + '=([^;]*)'));
    if (m) return decodeURIComponent(m[1]);
    try { return localStorage.getItem('novafox.' + k); } catch (e) { return null; }
  }
  function setPref(k, v) {
    try { localStorage.setItem('novafox.' + k, v); } catch (e) {}
    document.cookie = 'nf_' + k + '=' + encodeURIComponent(v) + '; path=/; max-age=31536000; SameSite=Lax' + (shared ? '; domain=novafox.fr' : '') + (location.protocol === 'https:' ? '; Secure' : '');
  }

  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  function theme() { var p = getPref('theme'); root.dataset.theme = p === 'light' || p === 'dark' ? p : (mq.matches ? 'dark' : 'light'); }
  theme();
  if (mq.addEventListener) mq.addEventListener('change', theme);
  document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
    b.addEventListener('click', function () { setPref('theme', root.dataset.theme === 'dark' ? 'light' : 'dark'); theme(); });
  });

  var dictEl = document.getElementById('i18n');
  var FR = dictEl ? JSON.parse(dictEl.textContent) : {};
  var EN = {};
  var nodes = document.querySelectorAll('[data-t]');
  nodes.forEach(function (el) { EN[el.dataset.t] = el.innerHTML; });
  var enTitle = document.title;
  function setLang(l) {
    root.lang = l;
    nodes.forEach(function (el) { var v = l === 'fr' ? FR[el.dataset.t] : EN[el.dataset.t]; if (v != null) el.innerHTML = v; });
    document.title = l === 'fr' && FR._title ? FR._title : enTitle;
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.classList.toggle('on', b.dataset.lang === l); b.setAttribute('aria-pressed', b.dataset.lang === l ? 'true' : 'false'); });
    document.querySelectorAll('[data-al-en]').forEach(function (el) { el.setAttribute('aria-label', l === 'fr' ? el.dataset.alFr : el.dataset.alEn); });
  }
  var saved = getPref('lang');
  setLang(saved === 'fr' || saved === 'en' ? saved : ((navigator.language || 'en').toLowerCase().indexOf('fr') === 0 ? 'fr' : 'en'));
  document.querySelectorAll('[data-lang]').forEach(function (b) { b.addEventListener('click', function () { setPref('lang', b.dataset.lang); setLang(b.dataset.lang); }); });

  var top = document.querySelector('header.top');
  function onScroll() { if (top) top.classList.toggle('scrolled', window.scrollY > 4); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var drawer = document.getElementById('drawer');
  var opener = document.querySelector('.menubtn');
  function openDrawer(on) {
    if (!drawer) return;
    drawer.classList.toggle('on', on);
    drawer.setAttribute('aria-hidden', on ? 'false' : 'true');
    if (opener) opener.setAttribute('aria-expanded', on ? 'true' : 'false');
    document.body.style.overflow = on ? 'hidden' : '';
    if (on) { var f = drawer.querySelector('.iconbtn'); if (f) f.focus(); } else if (opener) opener.focus();
  }
  if (opener) opener.addEventListener('click', function () { openDrawer(true); });
  if (drawer) {
    drawer.querySelector('.shade').addEventListener('click', function () { openDrawer(false); });
    drawer.querySelector('[data-close]').addEventListener('click', function () { openDrawer(false); });
    drawer.querySelectorAll('nav a').forEach(function (a) { a.addEventListener('click', function () { openDrawer(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer.classList.contains('on')) openDrawer(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 860 && drawer.classList.contains('on')) openDrawer(false); });
  }

  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.gallery').forEach(function (g) {
    var slides = g.querySelectorAll('.main .slide'), btns = g.querySelectorAll('.thumbs button'), k = 0, timer = 0, hover = false;
    slides.forEach(function (el) {
      if (el.tagName !== 'VIDEO') return;
      el.addEventListener('ended', function () { if (hover || slides.length < 2) { el.currentTime = 0; el.play(); } else next(); });
      if (still.matches) { el.removeAttribute('autoplay'); el.pause(); el.setAttribute('controls', ''); }
    });
    function play(el) { if (el.tagName === 'VIDEO' && !still.matches) { el.currentTime = 0; var p = el.play(); if (p && p.catch) p.catch(function () {}); } }
    function show(i) {
      var old = slides[k];
      old.classList.remove('on'); if (btns[k]) btns[k].classList.remove('on');
      if (old.tagName === 'VIDEO') old.pause();
      k = i;
      slides[k].classList.add('on'); if (btns[k]) btns[k].classList.add('on');
      play(slides[k]);
      auto();
    }
    function next() { show((k + 1) % slides.length); }
    function auto() {
      clearTimeout(timer);
      if (still.matches || hover || slides.length < 2 || slides[k].tagName === 'VIDEO') return;
      timer = setTimeout(next, 4500);
    }
    btns.forEach(function (b, i) { b.addEventListener('click', function () { show(i); }); });
    g.addEventListener('mouseenter', function () { hover = true; clearTimeout(timer); });
    g.addEventListener('mouseleave', function () { hover = false; auto(); });
    auto();
  });

  var fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  document.querySelectorAll('.game .ban[data-shots]').forEach(function (b) {
    var card = b.closest('.game'), layer = null, imgs = [], bars = [], vid = null, timer = 0, wait = 0, k = 0;
    function build() {
      layer = document.createElement('span'); layer.className = 'hv';
      if (b.dataset.video && !still.matches) {
        vid = document.createElement('video');
        vid.muted = true; vid.loop = true; vid.playsInline = true; vid.preload = 'auto';
        vid.setAttribute('muted', ''); vid.setAttribute('playsinline', '');
        vid.poster = b.dataset.video.replace(/\.webm$/, '-poster.jpg');
        vid.src = b.dataset.video;
        layer.appendChild(vid);
      } else {
        b.dataset.shots.split(' ').forEach(function (src, i) { var im = document.createElement('img'); im.alt = ''; im.src = src; if (!i) im.className = 'on'; layer.appendChild(im); imgs.push(im); });
        if (imgs.length > 1 && !still.matches) {
          var bar = document.createElement('span'); bar.className = 'bars';
          imgs.forEach(function () { var i = document.createElement('i'); bar.appendChild(i); bars.push(i); });
          layer.appendChild(bar);
        }
      }
      b.appendChild(layer);
    }
    function mark() { bars.forEach(function (x, i) { x.className = i < k ? 'done' : ''; }); if (bars[k]) { void bars[k].offsetWidth; bars[k].className = 'on'; } }
    function step() { imgs[k].classList.remove('on'); k = (k + 1) % imgs.length; imgs[k].classList.add('on'); mark(); }
    card.addEventListener('mouseenter', function () {
      if (!fine.matches) return;
      clearTimeout(wait);
      wait = setTimeout(function () {
        if (!layer) build();
        b.classList.add('on');
        if (vid) { vid.currentTime = 0; var p = vid.play(); if (p && p.catch) p.catch(function () {}); }
        else if (bars.length) { k = 0; imgs.forEach(function (im, i) { im.classList.toggle('on', !i); }); mark(); clearInterval(timer); timer = setInterval(step, 1400); }
      }, 150);
    });
    card.addEventListener('mouseleave', function () {
      clearTimeout(wait); clearInterval(timer);
      b.classList.remove('on');
      if (vid) vid.pause();
    });
  });

  document.querySelectorAll('[data-dl]').forEach(function (b) {
    var d = document.getElementById(b.dataset.dl);
    if (!d || !d.showModal) return;
    b.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      d.showModal();
      d.querySelector('.dlbody').scrollTop = 0;
      d.querySelector('.dlfoot .btn').focus({ focusVisible: false });
    });
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    d.querySelector('[data-dlclose]').addEventListener('click', function () { d.close(); });
  });
  function openPhone() {
    var b = location.hash === '#phone' && document.querySelector('[data-dl="dl-apk"]');
    if (b && !document.querySelector('dialog[open]')) b.click();
  }
  openPhone();
  window.addEventListener('hashchange', openPhone);

  var filters = document.querySelector('.filters');
  if (filters) {
    var cards = document.querySelectorAll('#applist .card'), none = document.querySelector('.nomatch');
    var chips = filters.querySelectorAll('[data-platform]'), allBtn = filters.querySelector('[data-all]'), frBtn = filters.querySelector('[data-fr]');
    function set(b, on) { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    function apply() {
      var picked = [], shown = 0;
      chips.forEach(function (c) { if (c.classList.contains('on')) picked.push(c.dataset.platform); });
      var fr = frBtn && frBtn.classList.contains('on');
      set(allBtn, !picked.length && !fr);
      cards.forEach(function (c) {
        var plats = c.dataset.platform.split(' ');
        var ok = (!picked.length || picked.some(function (p) { return plats.indexOf(p) >= 0; })) && (!fr || c.dataset.fr === '1');
        c.hidden = !ok; if (ok) shown++;
      });
      if (none) none.hidden = shown > 0;
    }
    function reset() { chips.forEach(function (c) { set(c, false); }); if (frBtn) set(frBtn, false); apply(); }
    chips.forEach(function (c) { c.addEventListener('click', function () { set(c, !c.classList.contains('on')); apply(); }); });
    if (frBtn) frBtn.addEventListener('click', function () { set(frBtn, !frBtn.classList.contains('on')); apply(); });
    allBtn.addEventListener('click', reset);
    var r = document.querySelector('[data-reset]'); if (r) r.addEventListener('click', reset);
  }
  var consent = document.querySelector('[data-consent]');
  if (consent) {
    var tries = 0;
    var wait = setInterval(function () {
      tries++;
      if (window.googlefc && window.googlefc.showRevocationMessage) { consent.hidden = false; clearInterval(wait); }
      else if (tries > 40) clearInterval(wait);
    }, 500);
    consent.addEventListener('click', function () {
      window.googlefc = window.googlefc || {};
      window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
      window.googlefc.callbackQueue.push(window.googlefc.showRevocationMessage);
    });
  }
})();
