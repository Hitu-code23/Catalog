
      /* ============================================================
         VELORIEN — SELECTED WORK (live site cards)
         Each card loads the real website in a scaled-down frame when it scrolls near.
         To add a project: copy one <article class="work-card"> in the #work section and change
         data-url, data-name, data-host, --wc (accent colour) and the text. Nothing else to edit here.
         ============================================================ */
      (function () {
        const sec = document.getElementById('work');
        const grid = document.getElementById('workGrid');
        const wv = document.getElementById('workViewer');
        if (!sec || !grid || !wv) return;
        const cards = [...grid.querySelectorAll('.work-card')];
        const small = matchMedia('(max-width: 680px)');
        const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const PHONE = { w: 390, h: 844 }, DESK = 1440;
        const track = (n, p) => { try { if (window.hbvTrack) hbvTrack(n, p || {}); } catch (e) {} };
        let mode = small.matches ? 'phone' : 'desktop';

        /* ---------- Desktop / Phone toggles ---------- */
        const thumb = (dev) => {
          const on = dev.querySelector('[aria-pressed="true"]'), t = dev.querySelector('.work-dev-thumb');
          if (!on || !t || !on.offsetWidth) return;
          t.style.setProperty('--tx', on.offsetLeft + 'px');
          t.style.setProperty('--tw', on.offsetWidth + 'px');
        };
        const setPressed = (dev, m) => {
          dev.querySelectorAll('button[data-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === m)));
          thumb(dev);
        };

        /* ---------- live cards ---------- */
        cards.forEach((c, i) => {
          c._view = c.querySelector('.work-view');
          const scr = document.createElement('div');
          scr.className = 'work-screen';
          c._view.appendChild(scr);
          c._scr = scr;
          c.querySelector('.work-open').addEventListener('click', () => openViewer(i));
          c.querySelector('.work-visit').addEventListener('click', () => track('portfolio_visit', { site: c.dataset.name }));
        });

        function fit(c) {
          if (!c) return;
          const w = c._view.clientWidth, h = c._view.clientHeight;
          if (!w || !h) return;
          let s, nw, nh;
          if (mode === 'phone') {
            const pad = Math.max(16, h * 0.07);
            nw = PHONE.w; nh = PHONE.h;
            s = Math.min((h - pad * 2) / nh, (w - pad * 2) / nw);
          } else {
            nw = DESK; s = w / nw; nh = Math.ceil(h / s);
          }
          const sw = Math.round(nw * s), sh = Math.round(nh * s);
          Object.assign(c._scr.style, { width: sw + 'px', height: sh + 'px', left: Math.round((w - sw) / 2) + 'px', top: (mode === 'phone' ? Math.round((h - sh) / 2) : 0) + 'px' });
          if (c._frame) Object.assign(c._frame.style, { width: nw + 'px', height: nh + 'px', transform: 'scale(' + s + ')' });
        }

        function load(c) {
          if (c._frame) return;
          const f = document.createElement('iframe');
          f.title = 'معاينة مباشرة لموقع ' + c.dataset.name;
          f.setAttribute('tabindex', '-1');
          f.setAttribute('aria-hidden', 'true');
          f.setAttribute('scrolling', 'no');
          f.setAttribute('sandbox', 'allow-scripts allow-same-origin');
          f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
          f.addEventListener('load', () => { clearTimeout(c._t); c._t = setTimeout(() => c._view.classList.add('is-loaded'), 900); }, { once: true });
          c._t = setTimeout(() => c._view.classList.add('is-loaded'), 10000);
          c._frame = f;
          fit(c);
          f.src = c.dataset.url;
          c._scr.appendChild(f);
        }
        function unload(c) {
          if (!c._frame) return;
          clearTimeout(c._t);
          c._frame.remove();
          c._frame = null;
          c._view.classList.remove('is-loaded');
        }

        /* load each site as it scrolls near (phones: only the card in view and its neighbours) */
        const near = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) load(e.target); }), { rootMargin: '450px 0px' });
        cards.forEach((c) => near.observe(c));
        let secNear = false;
        new IntersectionObserver((es) => es.forEach((e) => {
          secNear = e.isIntersecting;
          if (!small.matches) return;
          if (secNear) syncTrack(); else cards.forEach(unload);
        }), { rootMargin: '100% 0px' }).observe(sec);

        if ('ResizeObserver' in window) {
          const ro = new ResizeObserver((es) => es.forEach((e) => fit(e.target.closest('.work-card'))));
          cards.forEach((c) => ro.observe(c._view));
        } else {
          addEventListener('resize', () => cards.forEach(fit));
        }

        /* ---------- phone swipe track ---------- */
        const count = sec.querySelector('.work-count b');
        const bars = [...sec.querySelectorAll('.work-bars i')];
        const prevBtn = sec.querySelector('[data-work-step="-1"]'), nextBtn = sec.querySelector('[data-work-step="1"]');
        const current = () => {
          const step = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 1;
          return Math.max(0, Math.min(cards.length - 1, Math.round(Math.abs(grid.scrollLeft / (step || 1)))));
        };
        function syncTrack() {
          if (!small.matches) return;
          const idx = current();
          if (count) count.textContent = String(idx + 1).padStart(2, '0');
          bars.forEach((b, j) => b.classList.toggle('is-on', j === idx));
          if (prevBtn) prevBtn.disabled = idx === 0;
          if (nextBtn) nextBtn.disabled = idx === cards.length - 1;
          if (!secNear) return;
          cards.forEach((c, j) => { const d = Math.abs(j - idx); if (d <= 1) load(c); else if (d > 2) unload(c); });
        }
        let raf = 0;
        grid.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; syncTrack(); }); }, { passive: true });
        sec.querySelectorAll('[data-work-step]').forEach((b) => b.addEventListener('click', () => {
          const t = cards[Math.max(0, Math.min(cards.length - 1, current() + Number(b.dataset.workStep)))];
          grid.scrollTo({ left: t.offsetLeft - cards[0].offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
        }));
        small.addEventListener('change', () => { cards.forEach(fit); syncTrack(); });
        syncTrack();

        /* ---------- Desktop / Phone switch for every card ---------- */
        const dev = sec.querySelector('.work-dev');
        function applyMode(m, animate) {
          mode = m;
          setPressed(dev, m);
          const swap = () => { sec.classList.toggle('is-phone', m === 'phone'); cards.forEach(fit); };
          if (!animate || reduce) return swap();
          sec.classList.add('is-switching');
          setTimeout(() => { swap(); requestAnimationFrame(() => requestAnimationFrame(() => sec.classList.remove('is-switching'))); }, 300);
        }
        dev.querySelectorAll('button[data-mode]').forEach((b) => b.addEventListener('click', () => {
          if (b.dataset.mode === mode) return;
          applyMode(b.dataset.mode, true);
          track('portfolio_device', { mode: b.dataset.mode });
        }));
        applyMode(mode, false);

        /* ---------- full-size live viewer ---------- */
        const stage = document.getElementById('wvStage'), screen = document.getElementById('wvScreen');
        const wvTitle = document.getElementById('wvTitle'), wvUrl = document.getElementById('wvUrl'), wvOpen = document.getElementById('wvOpen');
        const wvDev = wv.querySelector('.work-dev'), wvShell = wv.querySelector('.wv-shell'), wvBack = wv.querySelector('.wv-backdrop');
        let cur = 0, vmode = 'desktop', vframe = null, vt = 0, lastFocus = null;

        function vfit() {
          if (!vframe) return;
          const W = stage.clientWidth, H = stage.clientHeight;
          if (!W || !H) return;
          let nw, nh, s = 1, bare = true;
          if (vmode === 'phone' && W >= 520) { nw = PHONE.w; nh = PHONE.h; s = Math.min(1, (H - 48) / nh, (W - 48) / nw); bare = false; }
          else if (vmode === 'phone' || W >= 1100) { nw = W; nh = H; }
          else { nw = 1280; s = W / nw; nh = Math.round(H / s); }
          stage.classList.toggle('is-phone', !bare);
          stage.classList.toggle('is-bare', bare);
          const sw = Math.round(nw * s), sh = Math.round(nh * s);
          Object.assign(screen.style, { width: sw + 'px', height: sh + 'px', left: Math.round((W - sw) / 2) + 'px', top: Math.round((H - sh) / 2) + 'px' });
          Object.assign(vframe.style, { width: nw + 'px', height: nh + 'px', transform: s === 1 ? 'none' : 'scale(' + s + ')' });
        }
        function vload() {
          const c = cards[cur];
          clearTimeout(vt);
          stage.classList.remove('is-loaded');
          if (vframe) vframe.remove();
          const f = document.createElement('iframe');
          f.title = 'موقع ' + c.dataset.name + ' مباشرة';
          f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox');
          f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
          f.addEventListener('load', () => { clearTimeout(vt); vt = setTimeout(() => stage.classList.add('is-loaded'), 400); }, { once: true });
          vt = setTimeout(() => stage.classList.add('is-loaded'), 10000);
          vframe = f;
          vfit();
          f.src = c.dataset.url;
          screen.appendChild(f);
          wvTitle.textContent = c.dataset.name;
          wvUrl.textContent = c.dataset.host;
          wvOpen.href = c.dataset.url;
        }
        function openViewer(i) {
          cur = i;
          lastFocus = document.activeElement;
          vmode = mode;
          wv.hidden = false;
          document.documentElement.classList.add('wv-lock');
          setPressed(wvDev, vmode);
          vload();
          wv.querySelector('.wv-bar [data-wv-close]').focus({ preventScroll: true });
          if (!reduce) {
            wvBack.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' });
            wvShell.animate([{ opacity: 0, transform: 'translateY(24px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.16,1,.3,1)' });
          }
          track('portfolio_open', { site: cards[i].dataset.name });
        }
        function closeViewer() {
          if (wv.hidden) return;
          const done = () => {
            wv.hidden = true;
            document.documentElement.classList.remove('wv-lock');
            clearTimeout(vt);
            if (vframe) { vframe.remove(); vframe = null; }
            stage.classList.remove('is-loaded');
            [wvBack, wvShell].forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
            if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
          };
          if (reduce) return done();
          wvBack.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: 'ease-in', fill: 'forwards' });
          wvShell.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(16px) scale(.98)' }], { duration: 220, easing: 'ease-in', fill: 'forwards' }).onfinish = done;
        }
        const step = (d) => { cur = (cur + d + cards.length) % cards.length; vload(); track('portfolio_open', { site: cards[cur].dataset.name }); };

        wv.querySelectorAll('[data-wv-close]').forEach((el) => el.addEventListener('click', closeViewer));
        wv.querySelectorAll('[data-wv-step]').forEach((el) => el.addEventListener('click', () => step(Number(el.dataset.wvStep))));
        wvDev.querySelectorAll('button[data-mode]').forEach((b) => b.addEventListener('click', () => { vmode = b.dataset.mode; setPressed(wvDev, vmode); vfit(); }));
        wvOpen.addEventListener('click', () => track('portfolio_visit', { site: cards[cur].dataset.name, from: 'viewer' }));
        wv.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') { e.preventDefault(); closeViewer(); return; }
          if (e.key === 'ArrowLeft') { e.preventDefault(); step(1); return; }
          if (e.key === 'ArrowRight') { e.preventDefault(); step(-1); return; }
          if (e.key !== 'Tab') return;
          const f = [...wv.querySelectorAll('.wv-bar a[href], .wv-bar button')], first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        });

        addEventListener('resize', () => { thumb(dev); if (!wv.hidden) { vfit(); thumb(wvDev); } }, { passive: true });
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => thumb(dev));
      })();

      /* VELORIEN — "Ask" buttons on smart tools: pick the service in the form, then scroll to it */
      (function () {
        var sel = document.querySelector('#arForm select[name="service"]');
        document.querySelectorAll('.js-ar-pick').forEach(function (a) {
          a.addEventListener('click', function (e) {
            if (!sel) return;
            e.preventDefault();
            sel.value = a.dataset.service || '';
            var form = document.getElementById('arForm');
            form.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
            setTimeout(function () { var n = form.querySelector('input[name="name"]'); if (n && matchMedia('(pointer: fine)').matches) n.focus({ preventScroll: true }); }, 700);
            if (window.hbvTrack) hbvTrack('select_item', { item_name: a.dataset.service, lang: 'ar' });
          });
        });
      })();
    