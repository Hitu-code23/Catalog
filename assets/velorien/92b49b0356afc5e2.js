
      /* VELORIEN — smooth language switch: the toggle slides, the page fades, then the other language loads */
      (function () {
        var r = document.documentElement, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
        function setCur(sw, l) { sw.dataset.cur = l; sw.querySelectorAll('.lang-sw__opt').forEach(function (o) { o.classList.toggle('is-on', o.lang === l); }); }
        document.querySelectorAll('[data-lang-switch]').forEach(function (a) {
          a.addEventListener('click', function (e) {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            var href = a.getAttribute('href'), sw = a.classList.contains('lang-sw') ? a : null;
            if (sw) setCur(sw, sw.dataset.to);
            try { sessionStorage.setItem('vl-lang', '1'); } catch (err) {}
            if (window.hbvTrack) hbvTrack('language_switch', { to: href });
            if (reduce) { location.href = href; return; }
            setTimeout(function () { r.classList.add('lang-out'); }, sw ? 260 : 0);
            setTimeout(function () { location.href = href; }, sw ? 540 : 280);
          });
        });
        /* coming back with the browser's Back button: undo the fade */
        addEventListener('pageshow', function (e) {
          if (!e.persisted) return;
          r.classList.remove('lang-out');
          try { sessionStorage.removeItem('vl-lang'); } catch (err) {}
          document.querySelectorAll('.lang-sw').forEach(function (sw) { setCur(sw, sw.dataset.home); });
        });
      })();
    