/* VELORIEN — micro-interactions. Plain JS, no libraries. Does nothing at all when the
   visitor asks for reduced motion. Each effect only touches elements that exist on the page. */
(function () {
  var d = document, html = d.documentElement;
  if (!window.matchMedia || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  html.classList.add('mx');

  var fine = matchMedia('(hover: hover) and (pointer: fine)');
  var isRtl = function () { return (html.getAttribute('dir') || d.body.getAttribute('dir')) === 'rtl'; };
  var $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  var clamp = function (v, m) { return Math.max(-m, Math.min(m, v)); };

  /* ---------- 1. magnetic buttons (soft press on touch) ---------- */
  var MAG = '.nav-cta, .vh-btn, .vf-btn--primary, a.btn-primary';
  var CTA = /start a project|get a quote|ابدأ مشروعك|عرض سعر/i;
  var mags = $$(MAG).filter(function (el) {
    if (el.closest('.vlc, form')) return false;
    return CTA.test(el.textContent);
  });
  mags.forEach(function (el) {
    el.classList.add('mx-mag');
    // wrap bare text so the label can lean further than the button
    [].slice.call(el.childNodes).forEach(function (n) {
      if (n.nodeType === 3 && n.nodeValue.trim()) {
        var s = d.createElement('span'); s.className = 'mx-lbl'; n.parentNode.insertBefore(s, n); s.appendChild(n);
      }
    });
    el._mx = { x: 0, y: 0, tx: 0, ty: 0 };
    el.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' || !el.animate) return;
      el.animate([{ scale: '1' }, { scale: '.95' }], { duration: 140, easing: 'cubic-bezier(.3,.7,.4,1)', fill: 'forwards' });
    });
    var release = function (e) {
      if (e.pointerType === 'mouse' || !el.animate) return;
      el.animate([{ scale: '.95' }, { scale: '1.025', offset: .55 }, { scale: '1' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards' });
    };
    el.addEventListener('pointerup', release);
    el.addEventListener('pointercancel', release);
  });

  if (mags.length) {
    var visible = new Set(), px = -1e4, py = -1e4, raf = 0;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target); }); });
    mags.forEach(function (el) { io.observe(el); });
    var tick = function () {
      raf = 0;
      var moving = false;
      mags.forEach(function (el) {
        var m = el._mx;
        if (fine.matches && visible.has(el)) {
          var r = el.getBoundingClientRect();
          var cx = r.left - m.x + r.width / 2, cy = r.top - m.y + r.height / 2;
          var dx = px - cx, dy = py - cy;
          var reachX = r.width / 2 + 46, reachY = r.height / 2 + 34;
          var inside = Math.abs(dx) < reachX && Math.abs(dy) < reachY;
          m.tx = inside ? clamp(dx * .22, 9) : 0;
          m.ty = inside ? clamp(dy * .3, 7) : 0;
        } else { m.tx = 0; m.ty = 0; }
        var nx = m.x + (m.tx - m.x) * .2, ny = m.y + (m.ty - m.y) * .2;
        if (Math.abs(nx - m.tx) < .05 && Math.abs(ny - m.ty) < .05) { nx = m.tx; ny = m.ty; } else moving = true;
        if (nx !== m.x || ny !== m.y) {
          m.x = nx; m.y = ny;
          var on = nx || ny;
          el.style.translate = on ? nx.toFixed(2) + 'px ' + ny.toFixed(2) + 'px' : '';
          [].slice.call(el.children).forEach(function (c) { c.style.translate = on ? (nx * .55).toFixed(2) + 'px ' + (ny * .55).toFixed(2) + 'px' : ''; });
        }
      });
      if (moving) raf = requestAnimationFrame(tick);
    };
    var kick = function () { if (!raf) raf = requestAnimationFrame(tick); };
    d.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; px = e.clientX; py = e.clientY; kick(); }, { passive: true });
    html.addEventListener('mouseleave', function () { px = py = -1e4; kick(); });
    addEventListener('blur', function () { px = py = -1e4; kick(); });
    addEventListener('scroll', kick, { passive: true });
  }

  /* ---------- 2. origin-aware menus + 3a. gliding highlight in menu options ---------- */
  $$('details.topic').forEach(function (topic) {
    var sum = topic.querySelector('summary'), panel = topic.querySelector('.topic-panel');
    if (!sum || !panel || !panel.animate) return;
    var anim = null;
    var origin = function () {
      // measure without the running animation's transform: offsetLeft/Top ignore transforms
      var op = panel.offsetParent || topic, o = op.getBoundingClientRect(), s = sum.getBoundingClientRect();
      var pl = o.left + op.clientLeft + panel.offsetLeft, pt = o.top + op.clientTop + panel.offsetTop;
      panel.style.setProperty('--mx-ox', Math.round(s.left + s.width / 2 - pl) + 'px');
      panel.style.setProperty('--mx-oy', Math.round(s.top + s.height / 2 - pt) + 'px');
    };
    var grow = function () {
      if (anim) anim.cancel();
      origin();
      anim = panel.animate([
        { opacity: 0, transform: 'scale(.3)' },
        { opacity: 1, transform: 'scale(1.015)', offset: .7 },
        { opacity: 1, transform: 'scale(1)' }
      ], { duration: 340, easing: 'cubic-bezier(.16,1,.3,1)' });
    };
    var shrink = function () {
      if (anim) anim.cancel();
      origin();
      anim = panel.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.4)' }], { duration: 150, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' });
    };
    var state = topic.open ? 'open' : 'closed';
    new MutationObserver(function () {
      var closing = topic.classList.contains('closing');
      if (!topic.open) { if (anim) { anim.cancel(); anim = null; } state = 'closed'; }
      else if (closing) { if (state !== 'closing') { shrink(); state = 'closing'; } }
      else if (state !== 'open') { grow(); state = 'open'; }
    }).observe(topic, { attributes: true, attributeFilter: ['open', 'class'] });

    // a pill that glides between the options under the mouse, front edge first
    var links = $$(':scope > a', panel);
    if (!links.length) return;
    var hl = d.createElement('span'); hl.className = 'mx-hl'; hl.setAttribute('aria-hidden', 'true');
    panel.insertBefore(hl, panel.firstChild); panel.classList.add('mx-hlp');
    var cur = null;
    var place = function (a, instant) {
      var top = a.offsetTop, h = a.offsetHeight;
      var prevTop = parseFloat(hl.style.top) || top;
      var down = top > prevTop;
      hl.style.transition = instant ? 'opacity .18s ease' :
        'opacity .18s ease, top ' + (down ? '.34s' : '.2s') + ' cubic-bezier(.3,.9,.3,1), bottom ' + (down ? '.2s' : '.34s') + ' cubic-bezier(.3,.9,.3,1)';
      hl.style.left = a.offsetLeft + 'px'; hl.style.width = a.offsetWidth + 'px';
      hl.style.top = top + 'px';
      hl.style.bottom = (panel.scrollHeight - top - h) + 'px';
    };
    var show = function (a) {
      if (!a || a === cur) return;
      place(a, !hl.classList.contains('is-on'));
      hl.classList.add('is-on'); cur = a;
    };
    panel.addEventListener('pointerover', function (e) { if (e.pointerType === 'mouse') show(e.target.closest('a')); });
    panel.addEventListener('pointerleave', function () { hl.classList.remove('is-on'); cur = null; });
    panel.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) show(e.target.closest('a')); });
    panel.addEventListener('focusout', function () { if (!panel.matches(':hover')) { hl.classList.remove('is-on'); cur = null; } });
  });

  /* ---------- 3b. price builder plans: the selection outline glides ---------- */
  $$('.pbx-plans').forEach(function (box) {
    var radios = $$('input[type=radio]', box);
    if (!radios.length) return;
    var pill = d.createElement('span'); pill.className = 'mx-pill'; pill.setAttribute('aria-hidden', 'true');
    box.appendChild(pill); box.classList.add('mx-glide');
    var last = null;
    var move = function (instant) {
      var on = radios.filter(function (r) { return r.checked; })[0];
      if (!on) { pill.style.opacity = '0'; return; }
      pill.style.opacity = '';
      // offsets ignore the cards' hover lift, so the outline lands where the card rests
      var card = on.closest('.pbx-plan');
      var l = card.offsetLeft, t = card.offsetTop;
      var next = { l: l, t: t, r: box.clientWidth - l - card.offsetWidth, bt: box.clientHeight - t - card.offsetHeight };
      var e = 'cubic-bezier(.3,.9,.3,1)', fast = '.26s ', slow = '.46s ';
      if (instant || !last) pill.style.transition = 'none';
      else {
        var right = next.l > last.l, downw = next.t > last.t;
        pill.style.transition = 'left ' + (right ? slow : fast) + e + ', right ' + (right ? fast : slow) + e +
          ', top ' + (downw ? slow : fast) + e + ', bottom ' + (downw ? fast : slow) + e;
      }
      pill.style.left = next.l + 'px'; pill.style.right = next.r + 'px';
      pill.style.top = next.t + 'px'; pill.style.bottom = next.bt + 'px';
      last = next;
    };
    radios.forEach(function (r) { r.addEventListener('change', function () { move(false); }); });
    move(true);
    if (window.ResizeObserver) new ResizeObserver(function () { move(true); }).observe(box);
    addEventListener('load', function () { move(true); });
  });

  /* ---------- 4. add-on switches: knob squashes as it slides ---------- */
  $$('.pbx-opt input[type=checkbox]').forEach(function (inp) {
    var knob = inp.parentNode.querySelector('.pbx-box');
    if (!knob) return;
    inp.addEventListener('change', function () {
      knob.classList.remove('mx-sq-on', 'mx-sq-off'); void knob.offsetWidth;
      knob.classList.add(inp.checked ? 'mx-sq-on' : 'mx-sq-off');
    });
    knob.addEventListener('animationend', function () { knob.classList.remove('mx-sq-on', 'mx-sq-off'); });
  });

  /* ---------- 5. send button -> progress bar -> "Sent" ---------- */
  $$('#hbvSubmitBtn, #arForm button[type=submit]').forEach(function (btn) {
    var form = btn.closest('form');
    if (!form) return;
    btn.classList.add('mx-prog');
    btn.setAttribute('data-mx-sent', isRtl() ? 'تم الإرسال ✓' : 'Sent ✓');
    var setR = function () { btn.style.setProperty('--mx-r', getComputedStyle(btn).borderTopLeftRadius || '999px'); };
    setR();
    var ok = false, started = 0, timers = [], handled = false;
    var clear = function () { timers.forEach(clearTimeout); timers = []; };
    /* the form calls this on success and waits: bar fills, "Sent" shows ~1s, then its thank-you popup opens */
    btn._mxSent = function () {
      if (!btn.classList.contains('mx-run')) return Promise.resolve();
      handled = true;
      return new Promise(function (done) {
        timers.push(setTimeout(function () {
          btn.classList.add('mx-done');
          timers.push(setTimeout(function () {
            btn.classList.remove('mx-run', 'mx-done'); btn.classList.add('mx-sent');
            timers.push(setTimeout(done, 1000));
            timers.push(setTimeout(function () { btn.classList.remove('mx-sent'); }, 2600));
          }, 420));
        }, Math.max(0, 650 - (Date.now() - started))));
      });
    };
    form.addEventListener('reset', function () { if (btn.disabled) ok = true; });
    new MutationObserver(function () {
      if (btn.disabled && !btn.classList.contains('mx-run')) {
        clear(); setR(); ok = false; handled = false; started = Date.now();
        btn.classList.remove('mx-sent', 'mx-done');
        btn.classList.add('mx-run');
      } else if (!btn.disabled && handled) {
        handled = false;
      } else if (!btn.disabled && btn.classList.contains('mx-run')) {
        var msg = form.querySelector('.msg');
        var good = ok || !!(msg && msg.classList.contains('ok'));
        var wait = Math.max(0, 650 - (Date.now() - started));
        if (!good) { clear(); btn.classList.remove('mx-run', 'mx-done'); return; }
        timers.push(setTimeout(function () {
          btn.classList.add('mx-done');
          timers.push(setTimeout(function () {
            btn.classList.remove('mx-run', 'mx-done'); btn.classList.add('mx-sent');
            timers.push(setTimeout(function () { btn.classList.remove('mx-sent'); }, 2200));
          }, 420));
        }, wait));
      }
    }).observe(btn, { attributes: true, attributeFilter: ['disabled'] });
  });

  window.mxSent = function (btn) { return btn && btn._mxSent ? btn._mxSent() : Promise.resolve(); };

  /* ---------- 6. skeleton hand-off for work images ---------- */
  $$('.vh-case-img img').forEach(function (img) {
    if (img.complete && img.naturalWidth) return;
    var wrap = img.parentNode;
    wrap.classList.add('mx-sk');
    var done = function () {
      wrap.classList.add('mx-in');
      setTimeout(function () { wrap.classList.remove('mx-sk', 'mx-in'); }, 1000);
    };
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', function () { wrap.classList.remove('mx-sk'); }, { once: true });
  });
})();
