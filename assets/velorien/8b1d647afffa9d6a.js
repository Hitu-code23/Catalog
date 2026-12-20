
      /* ============================================================
         VELORIEN — UNIVERSAL INQUIRY FORM (powered by Formspree)
         Every submission is saved in your Formspree account and emailed to you.
         To change the form, paste a new endpoint (or just the ID) below.
         ============================================================ */
      const HBV_FORMSPREE = 'https://formspree.io/f/xqpagojy';
      const hbvEndpoint = HBV_FORMSPREE.indexOf('http') === 0 ? HBV_FORMSPREE : 'https://formspree.io/f/' + HBV_FORMSPREE;
      const HBV_WA = '13172056642';
      const hbvReduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

      const hbvCard = document.querySelector('.inquiry-card');
      const hbvForm = document.getElementById('hbvForm');
      const hbvServiceSelect = document.getElementById('hbvService');
      const hbvSubmitBtn = document.getElementById('hbvSubmitBtn');
      const hbvSubmitText = hbvSubmitBtn.querySelector('.hbv-submit-label');
      const hbvCareRow = document.getElementById('hbvCareRow');
      const hbvCare = document.getElementById('hbvCare');
      const HBV_WEBSITE_SERVICES = ['Starter Business Website', 'Professional Business Website', 'Premium Website'];
      const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

      function hbvSyncCare() {
        const on = HBV_WEBSITE_SERVICES.indexOf(hbvServiceSelect.value) !== -1;
        hbvCareRow.classList.toggle('is-visible', on);
        if (!on) hbvCare.checked = false;
      }
      hbvServiceSelect.addEventListener('change', hbvSyncCare);

      /* ---------- toasts ---------- */
      const ICONS = {
        ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
        err: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9.5"/></svg>'
      };
      const toastWrap = document.getElementById('hbvToasts');
      function toast({ type = 'ok', title, text = '', actions = [], life = 4000 }) {
        const t = document.createElement('div');
        t.className = 'vt vt--' + type;
        t.setAttribute('role', type === 'err' ? 'alert' : 'status');
        t.style.setProperty('--life', life + 'ms');
        t.innerHTML = `<span class="vt-ic">${ICONS[type]}</span><div class="vt-body"><b>${esc(title)}</b>${text ? `<span>${esc(text)}</span>` : ''}${actions.length ? '<div class="vt-actions"></div>' : ''}</div><button class="vt-x" type="button" aria-label="Dismiss"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;
        actions.forEach((a) => {
          const el = document.createElement(a.href ? 'a' : 'button');
          el.innerHTML = esc(a.label) + (a.href ? ' <svg class="ic-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8.5 7H17v8.5"/></svg>' : '');
          if (a.href) { el.href = a.href; el.target = '_blank'; el.rel = 'noopener'; } else el.type = 'button';
          el.addEventListener('click', () => { if (a.onClick) a.onClick(); dismiss(); });
          t.querySelector('.vt-actions').appendChild(el);
        });
        let gone = false;
        const dismiss = () => {
          if (gone) return; gone = true; clearTimeout(timer);
          const out = t.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(12px) scale(.96)' }], { duration: hbvReduce ? 1 : 260, easing: 'ease-in', fill: 'forwards' });
          out.onfinish = () => t.remove();
        };
        t.querySelector('.vt-x').addEventListener('click', dismiss);
        toastWrap.appendChild(t);
        if (!hbvReduce) t.animate([{ opacity: 0, transform: 'translateY(18px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.16,1,.3,1)' });
        const timer = setTimeout(dismiss, life);
        return dismiss;
      }

      /* ---------- inline validation ---------- */
      const RULES = {
        hbvName: (v) => v.trim().length >= 2 || 'Please enter your name.',
        hbvEmail: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || (v.trim() ? 'That email doesn’t look quite right.' : 'Please enter your email.'),
        hbvService: (v) => !!v || 'Choose the service you’re interested in.',
        hbvWhatsapp: (v) => { if (!v.trim()) return true; const d = v.replace(/\D/g, ''); return (d.length >= 8 && d.length <= 15) || 'Enter a valid phone number, e.g. +1 555 123 4567.'; }
      };
      function checkField(id, quiet) {
        const input = document.getElementById(id), field = input.closest('.hbv-field');
        const res = RULES[id](input.value);
        const ok = res === true;
        if (!(quiet && !ok)) {
          field.classList.toggle('is-invalid', !ok);
          field.querySelector('.hbv-field-error').textContent = ok ? '' : res;
          input.setAttribute('aria-invalid', String(!ok));
        }
        field.classList.toggle('is-valid', ok && !!input.value.trim());
        return ok;
      }
      Object.keys(RULES).forEach((id) => {
        const input = document.getElementById(id);
        const live = () => { if (input.closest('.hbv-field').classList.contains('is-invalid')) checkField(id); else checkField(id, true); };
        input.addEventListener('input', live);
        input.addEventListener('change', live);
        input.addEventListener('blur', () => { if (input.value.trim()) checkField(id); });
      });
      function clearValidation() {
        hbvForm.querySelectorAll('.hbv-field').forEach((f) => f.classList.remove('is-invalid', 'is-valid'));
        hbvForm.querySelectorAll('[aria-invalid]').forEach((i) => i.removeAttribute('aria-invalid'));
      }

      /* ---------- success modal ---------- */
      const modal = document.getElementById('hbvModal');
      const mCard = modal.querySelector('.vm-card');
      let lastFocus = null;
      function waLink(p) {
        const lines = ['Hi Velorien, I just sent an enquiry from your US page.', '', 'Name: ' + p.name, 'Service: ' + p.service];
        if (p.email) lines.push('Email: ' + p.email);
        if (p.business_name) lines.push('Business: ' + p.business_name);
        if (p.budget) lines.push('Budget: ' + p.budget);
        if (p.add_website_care) lines.push('Website Care: yes');
        if (p.requirements) lines.push('', p.requirements);
        return 'https://wa.me/' + HBV_WA + '?text=' + encodeURIComponent(lines.join('\n'));
      }
      function mailLink(p) {
        const lines = ['Hi Hitin,', '', 'Name: ' + (p.name || ''), 'Service: ' + (p.service || '')];
        if (p.phone) lines.push('Phone: ' + p.phone);
        if (p.business_name) lines.push('Business: ' + p.business_name);
        if (p.budget) lines.push('Budget: ' + p.budget);
        if (p.requirements) lines.push('', p.requirements);
        return 'mailto:hitin@velorienstudiocreative.com?subject=' + encodeURIComponent('Project inquiry — ' + (p.service || 'Velorien')) + '&body=' + encodeURIComponent(lines.join('\n'));
      }
      function openModal(p) {
        const first = (p.name || '').trim().split(/\s+/)[0];
        document.getElementById('hbvModalTitle').textContent = first ? `Thank you, ${first}.` : 'Thank you.';
        document.getElementById('hbvModalCopy').innerHTML = `Your <strong>${esc(p.service || 'project')}</strong> enquiry has been received. We usually reply within one working day by email${p.phone ? ', or call if that’s easier' : ''}.`;
        const rows = [['Service', p.service], ['Email', p.email], ['Phone', p.phone], ['Business', p.business_name], ['Budget', p.budget], ['Website Care', p.add_website_care ? 'Added' : '']].filter((r) => r[1]);
        document.getElementById('hbvModalSummary').innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
        const modalBtn = document.getElementById('hbvModalWa');
        if (!modalBtn.dataset.booked) modalBtn.href = waLink(p);

        lastFocus = document.activeElement;
        modal.hidden = false;
        document.documentElement.style.overflow = 'hidden';
        mCard.focus({ preventScroll: true });
        if (hbvReduce) return;

        const small = matchMedia('(max-width: 680px)').matches;
        const spring = 'cubic-bezier(.16,1,.3,1)';
        modal.querySelector('.vm-backdrop').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, easing: 'ease-out' });
        mCard.animate(small ? [{ transform: 'translateY(100%)' }, { transform: 'none' }] : [{ opacity: 0, transform: 'translateY(26px) scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 650, easing: spring });
        const from = { tl: [-150, -150, -90], tr: [150, -150, 90], br: [150, 150, -90], bl: [-150, 150, 90] };
        Object.entries(from).forEach(([c, [x, y, r]], i) => modal.querySelector('.mkx .' + c).animate([{ transform: `translate(${x}%,${y}%) rotate(${r}deg) scale(.3)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 800, delay: 180 + i * 70, easing: spring, fill: 'backwards' }));
        modal.querySelector('.mkx b').animate([{ transform: 'scale(0)' }, { transform: 'scale(2.6)', offset: .55 }, { transform: 'scale(1)' }], { duration: 600, delay: 820, fill: 'backwards' });
        modal.querySelector('.vm-ring').animate([{ transform: 'scale(.6)', opacity: 0 }, { transform: 'scale(1.12)', opacity: 1, offset: .6 }, { transform: 'scale(1)', opacity: 1 }], { duration: 900, delay: 120, easing: spring, fill: 'backwards' });
        modal.querySelector('.vm-check').animate([{ transform: 'scale(0) rotate(-45deg)' }, { transform: 'scale(1.25) rotate(0deg)', offset: .6 }, { transform: 'scale(1)' }], { duration: 550, delay: 980, easing: 'ease-out', fill: 'backwards' });
        modal.querySelectorAll('.vm-in').forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: 300 + i * 70, easing: spring, fill: 'backwards' }));
        /* violet sparks burst out of the mark */
        const mark = modal.querySelector('.vm-mark');
        for (let i = 0; i < 14; i++) {
          const s = document.createElement('i');
          s.className = 'vm-spark';
          const a = (i / 14) * Math.PI * 2 + Math.random() * .4, d = 70 + Math.random() * 60, sz = .5 + Math.random() * .9;
          if (i % 3 === 0) s.style.background = '#fff';
          if (i % 2) s.style.borderTopRightRadius = '100%';
          mark.appendChild(s);
          s.animate([{ transform: `translate(0,0) rotate(0deg) scale(${sz})`, opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px) rotate(${180 + Math.random() * 180}deg) scale(0)`, opacity: 0 }], { duration: 900 + Math.random() * 400, delay: 950, easing: 'cubic-bezier(.1,.8,.3,1)', fill: 'backwards' }).onfinish = () => s.remove();
        }
      }
      function closeModal() {
        if (modal.hidden) return;
        const done = () => { modal.hidden = true; document.documentElement.style.overflow = ''; if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); };
        if (hbvReduce) return done();
        const small = matchMedia('(max-width: 680px)').matches;
        modal.querySelector('.vm-backdrop').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280, easing: 'ease-in', fill: 'forwards' });
        mCard.animate(small ? [{ transform: 'none' }, { transform: 'translateY(100%)' }] : [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(16px) scale(.96)' }], { duration: 280, easing: 'ease-in', fill: 'forwards' }).onfinish = () => {
          done();
          mCard.getAnimations().forEach((a) => a.cancel());
          modal.querySelector('.vm-backdrop').getAnimations().forEach((a) => a.cancel());
        };
      }
      modal.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', closeModal));
      modal.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
        if (e.key !== 'Tab') return;
        const f = [...mCard.querySelectorAll('a[href], button')];
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === mCard)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      });

      /* ---------- jump to the form from any "Select" / "Start a project" link ---------- */
      function goToInquiry(service) {
        if (service) { hbvServiceSelect.value = service; hbvServiceSelect.dispatchEvent(new Event('change', { bubbles: true })); }
        hbvSyncCare();
        if (service) { checkField('hbvService', true); toast({ title: service + ' selected', text: 'Just add your name and email.', life: 3200 }); }
        if (window.hbvTrack && service) hbvTrack('select_item', { item_name: service });
        hbvCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const realign = () => {
          const margin = parseFloat(getComputedStyle(hbvCard).scrollMarginTop) || 0;
          if (Math.abs(hbvCard.getBoundingClientRect().top - margin) > 8) hbvCard.scrollIntoView({ behavior: 'auto', block: 'start' });
        };
        setTimeout(realign, 900);
        setTimeout(realign, 1600);
        if (window.matchMedia('(pointer: fine)').matches) {
          setTimeout(() => document.getElementById('hbvName').focus({ preventScroll: true }), 700);
        }
      }
      document.querySelectorAll('.js-open-inquiry').forEach((el) => {
        el.addEventListener('click', (event) => {
          event.preventDefault();
          goToInquiry(el.dataset.service || '');
        });
      });

      /* ---------- submit ---------- */
      /* A real person touches the form with trusted key/pointer events; browser autofill (Edge especially)
         can fill the hidden spam trap, so a filled trap alone must never silently swallow a real enquiry. */
      let hbvHuman = false;
      ['pointerdown', 'keydown', 'touchstart'].forEach((t) => hbvForm.addEventListener(t, (e) => { if (e.isTrusted) hbvHuman = true; }, { passive: true }));
      hbvForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (hbvSubmitBtn.disabled) return;
        const bad = Object.keys(RULES).filter((id) => !checkField(id));
        if (bad.length) {
          const firstBad = document.getElementById(bad[0]);
          const badEl = firstBad._vsBtn || firstBad;
          badEl.focus({ preventScroll: true });
          (badEl.closest('.hbv-field') || badEl).scrollIntoView({ behavior: hbvReduce ? 'auto' : 'smooth', block: 'center' });
          toast({ type: 'err', title: bad.length > 1 ? 'Please check the highlighted fields' : 'Please check the highlighted field', text: document.querySelector('#' + bad[0]).closest('.hbv-field').querySelector('.hbv-field-error').textContent, life: 5000 });
          hbvCard.classList.remove('is-shake'); void hbvCard.offsetWidth; hbvCard.classList.add('is-shake');
          return;
        }

        const payload = Object.fromEntries(new FormData(hbvForm).entries());
        if (payload._gotcha && !hbvHuman) return; /* bot trap: filled by a script, no real key or pointer use */
        delete payload._gotcha; /* Formspree drops any submission that carries a filled trap */
        payload._subject = '[US] New enquiry — ' + (payload.service || 'Velorien');
        if (payload.email) payload._replyto = payload.email;
        if (!payload.add_website_care) delete payload.add_website_care;

        hbvSubmitBtn.disabled = true;
        hbvSubmitBtn.classList.add('is-sending');
        hbvSubmitText.textContent = 'Sending…';
        try {
          let mainErr = null;
          try {
            const response = await fetch(hbvEndpoint, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
              body: JSON.stringify(payload)
            });
            if (!response.ok) {
              let why = '';
              try { const j = await response.json(); why = (j.errors || []).map((e) => e.message).filter(Boolean).join(' ') || j.error || ''; } catch (e) { /* not JSON */ }
              mainErr = new Error(why || ('HTTP ' + response.status));
              mainErr.status = response.status;
            }
          } catch (e) { mainErr = e; }
          /* main route failed: try the backup route (form-backup.js) before showing an error */
          if (mainErr && !(window.hbvBackupSend && await window.hbvBackupSend(payload))) throw mainErr;
          if (window.hbvTrack) hbvTrack('generate_lead', { service: payload.service || '', care: payload.add_website_care ? 'yes' : 'no', market: 'us' });
          /* let the button finish its fill and show "Sent" before the popup covers it (micro.js; instant if absent or reduced motion) */
          try { if (window.mxSent) await Promise.race([window.mxSent(hbvSubmitBtn), new Promise((r) => setTimeout(r, 3000))]); } catch (e) { /* never block the popup */ }
          openModal(payload);
          hbvForm.reset();
          clearValidation();
          hbvSyncCare();
        } catch (error) {
          if (window.console) console.warn('Velorien form: send failed', error && error.status, error && error.message);
          toast({
            type: 'err', life: 9000,
            title: 'Couldn’t send your enquiry',
            text: error && error.status ? 'The form service replied: ' + error.message + ' Please email it to us instead.' : 'Check your connection and try again, or email it to us instead.',
            actions: [{ label: 'Try again', onClick: () => hbvForm.requestSubmit ? hbvForm.requestSubmit() : hbvSubmitBtn.click() }, { label: 'Email instead', href: mailLink(payload) }]
          });
        } finally {
          hbvSubmitBtn.disabled = false;
          hbvSubmitBtn.classList.remove('is-sending');
          hbvSubmitText.textContent = 'Send enquiry';
        }
      });
    