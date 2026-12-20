
      (function () {
        var f = document.getElementById('arForm'); if (!f) return;
        var msg = f.querySelector('.msg'), btn = f.querySelector('button[type="submit"]');
        var human = false;
        ['pointerdown', 'keydown', 'touchstart'].forEach(function (t) { f.addEventListener(t, function (e) { if (e.isTrusted) human = true; }, { passive: true }); });
        f.addEventListener('submit', function (e) {
          e.preventDefault();
          var d = Object.fromEntries(new FormData(f).entries());
          if (d._gotcha && !human) return;
          delete d._gotcha;
          var digits = (d.whatsapp || '').replace(/\D/g, '');
          if ((d.name || '').trim().length < 2 || digits.length < 8 || digits.length > 15 || !d.service) { msg.className = 'msg err'; msg.textContent = 'يرجى إدخال الاسم ورقم واتساب صحيح واختيار الخدمة.'; return; }
          d._subject = 'New inquiry (Arabic page) — ' + d.service; d.language = 'Arabic';
          btn.disabled = true; btn.textContent = 'جارٍ الإرسال…';
          fetch('https://formspree.io/f/xqpagojy', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) })
            .then(function (r) { return r.ok; }, function () { return false; })
            .then(function (ok) { return ok || (window.hbvBackupSend ? window.hbvBackupSend(d) : false); })
            .then(function (ok) { if (!ok) throw 0; msg.className = 'msg ok'; msg.textContent = 'شكرًا ' + d.name.trim().split(/\s+/)[0] + '، وصلنا طلبك. سنتواصل معك عبر واتساب خلال يوم عمل واحد عادةً.'; f.reset(); if (window.hbvTrack) hbvTrack('generate_lead', { service: d.service, source: 'ar_form' }); })
            .catch(function () { msg.className = 'msg err'; msg.innerHTML = 'تعذّر إرسال الطلب. حاول مرة أخرى أو <a href="https://wa.me/971557858540" target="_blank" rel="noopener" style="text-decoration:underline">راسلنا عبر واتساب</a>.'; })
            .finally(function () { btn.disabled = false; btn.textContent = 'أرسل الطلب'; });
        });
      })();
    