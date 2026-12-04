
      /* ============================================================
         VELORIEN US — CONTACT SETTINGS
         Paste your booking link (Calendly, Cal.com, Google Calendar…) and your
         US phone number between the quotes, then upload this file again.
         Left empty, the "Book a call" buttons and the US phone line stay hidden.
         ============================================================ */
      window.VL_US = {
        BOOKING_URL: '',   // e.g. 'https://calendly.com/velorien/intro-call'
        US_PHONE: '+1 (317) 205-6642'   // shown as a tap-to-call line; WhatsApp uses the same number
      };
      (function () {
        var c = window.VL_US || {}, book = String(c.BOOKING_URL || '').trim(), phone = String(c.US_PHONE || '').trim();
        var tel = phone.replace(/[^\d+]/g, '');
        var track = function (n) { try { if (window.hbvTrack) hbvTrack(n, { market: 'us' }); } catch (e) {} };
        if (/^https:\/\//i.test(book)) {
          document.querySelectorAll('[data-us-book]').forEach(function (a) {
            a.href = book; a.target = '_blank'; a.rel = 'noopener'; a.hidden = false;
            a.addEventListener('click', function () { track('click_book_call'); });
          });
          document.querySelectorAll('[data-us-demote]').forEach(function (a) { a.classList.replace('btn-primary', 'btn-dark'); });
          var mb = document.getElementById('hbvModalWa');
          if (mb) { mb.href = book; mb.dataset.booked = '1'; mb.innerHTML = 'Book a call now <span class="btn-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M16 2.5v4M8 2.5v4M3 10h18"/></svg></span>'; }
        }
        if (tel.replace(/\D/g, '').length >= 10) {
          document.querySelectorAll('[data-us-phone]').forEach(function (a) {
            a.href = 'tel:' + tel; a.hidden = false;
            var t = a.querySelector('[data-us-phone-text]'); if (t) t.textContent = phone;
            a.addEventListener('click', function () { track('click_call'); });
          });
        }
      })();
    