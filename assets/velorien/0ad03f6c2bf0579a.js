
      /* VELORIEN — opening intro: the name draws itself, the violet dot drops into the O, then the screen splits open. Tap or press any key to skip. */
      (function () {
        const root = document.documentElement;
        const el = document.getElementById('vlIntro');
        if (!el) return;
        if (root.classList.contains('vl-intro-skip') || !el.animate) { el.remove(); root.classList.remove('vl-intro-on'); return; }
        const $ = (s) => el.querySelector(s);
        const anims = [];
        const A = (n, kf, o) => { const a = n.animate(kf, Object.assign({ fill: 'both', easing: 'cubic-bezier(.65,0,.35,1)' }, o)); anims.push(a); return a; };
        let done = false, raf = 0;

        /* 1. draw every stroke, letter by letter */
        let k = 0;
        el.querySelectorAll('.vi-l').forEach((g, li) => {
          g.querySelectorAll('path, circle:not(.vi-dot)').forEach((s) => {
            const len = Math.ceil(s.getTotalLength()) + 2;
            s.style.strokeDasharray = len;
            A(s, [{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 520, delay: 250 + li * 140 + (k++ % 4) * 50 });
          });
        });
        $('.vi-wm').style.visibility = 'visible';

        /* 2. the violet dot drops into the O with a little bounce */
        A($('.vi-dot'), [
          { transform: 'translateY(-700%)', opacity: 0 },
          { transform: 'translateY(0)', opacity: 1, offset: .55, easing: 'ease-out' },
          { transform: 'translateY(-160%)', offset: .78, easing: 'ease-in' },
          { transform: 'translateY(0)', opacity: 1 }
        ], { duration: 750, delay: 1500, easing: 'ease-in' });

        /* 3. 000 → 100 counter */
        const num = $('.vi-count b'), t0 = performance.now(), dur = 2150;
        const tick = (t) => {
          const v = Math.min(1, (t - t0) / dur);
          num.textContent = String(Math.round(v * v * (3 - 2 * v) * 100)).padStart(3, '0');
          if (v < 1 && !done) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);

        /* 4. split open and hand over to the hero */
        function exit() {
          done = true;
          try { sessionStorage.setItem('vl-intro', '1'); } catch (e) {}
          el.style.pointerEvents = 'none';
          const ease = 'cubic-bezier(.77,0,.18,1)';
          $('.vi-center').animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.94)' }], { duration: 420, fill: 'both', easing: 'ease-in' });
          $('.vi-count').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'both' });
          $('.vi-skip').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'both' });
          $('.vi-top').animate([{ transform: 'none' }, { transform: 'translateY(-100%)' }], { duration: 950, delay: 220, fill: 'both', easing: ease });
          const last = $('.vi-bot').animate([{ transform: 'none' }, { transform: 'translateY(100%)' }], { duration: 950, delay: 220, fill: 'both', easing: ease });
          setTimeout(() => root.classList.remove('vl-intro-on'), 420);
          last.onfinish = () => el.remove();
        }
        const timer = setTimeout(exit, 2500);

        function skip() {
          if (done) return;
          clearTimeout(timer); cancelAnimationFrame(raf);
          num.textContent = '100';
          anims.forEach((a) => a.finish());
          exit();
        }
        el.addEventListener('click', skip);
        window.addEventListener('keydown', skip, { once: true });
      })();
    