
      /* VELORIEN — premium dropdowns. The real <select> stays in the page (hidden) so the form still sends its value. */
      (function () {
        const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const isSmall = () => matchMedia('(max-width: 680px)').matches;
        const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
        const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
        const CHEV = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m5 8 5 5 5-5"/></svg>';
        const X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
        const scrim = document.createElement('div');
        scrim.className = 'vs-scrim';
        document.body.appendChild(scrim);
        let current = null;

        document.querySelectorAll('select.js-vs').forEach((sel) => {
          const label = document.querySelector(`label[for="${sel.id}"]`);
          const wrap = document.createElement('div');
          wrap.className = 'vs';
          sel.parentNode.insertBefore(wrap, sel);
          wrap.appendChild(sel);
          sel.classList.add('vs-native');
          sel.tabIndex = -1;
          sel.setAttribute('aria-hidden', 'true');

          const btn = document.createElement('button');
          btn.type = 'button'; btn.className = 'vs-btn'; btn.id = sel.id + 'Btn';
          btn.setAttribute('aria-haspopup', 'listbox');
          btn.setAttribute('aria-expanded', 'false');
          btn.innerHTML = `<span class="vs-val"></span><span class="vs-price"></span><span class="vs-chev">${CHEV}</span>`;
          if (sel.getAttribute('aria-describedby')) btn.setAttribute('aria-describedby', sel.getAttribute('aria-describedby'));
          const title = label ? label.childNodes[0].textContent.trim() : '';
          if (label) { label.id = label.id || sel.id + 'Label'; label.htmlFor = btn.id; btn.setAttribute('aria-labelledby', label.id + ' ' + btn.id); }
          wrap.appendChild(btn);
          sel._vsBtn = btn;
          const placeholder = (sel.querySelector('option[value=""]') || {}).textContent || 'Select';

          const panel = document.createElement('div');
          panel.className = 'vs-panel';
          panel.innerHTML = `<div class="vs-head"><span class="vs-handle"></span><b>${esc(title)}</b><button type="button" class="vs-close" aria-label="Close">${X}</button></div>`;
          const list = document.createElement('ul');
          list.className = 'vs-list'; list.id = sel.id + 'List'; list.tabIndex = -1;
          list.setAttribute('role', 'listbox');
          if (label) list.setAttribute('aria-labelledby', label.id);
          panel.appendChild(list);
          document.body.appendChild(panel);
          btn.setAttribute('aria-controls', list.id);

          const opts = [];
          const addOpt = (o) => {
            if (!o.value) return;
            const li = document.createElement('li');
            li.className = 'vs-opt'; li.id = sel.id + 'Opt' + opts.length; li.dataset.value = o.value;
            li.setAttribute('role', 'option');
            li.innerHTML = `<span class="vs-tick">${CHECK}</span><span class="vs-name">${esc(o.textContent)}</span>${o.dataset.price ? `<span class="vs-p">${esc(o.dataset.price)}</span>` : '<span></span>'}${o.dataset.meta ? `<span class="vs-meta">${esc(o.dataset.meta)}</span>` : ''}`;
            list.appendChild(li); opts.push(li);
          };
          [...sel.children].forEach((node) => {
            if (node.tagName === 'OPTGROUP') {
              const g = document.createElement('li');
              g.className = 'vs-group'; g.setAttribute('role', 'presentation'); g.textContent = node.label;
              list.appendChild(g);
              [...node.children].forEach(addOpt);
            } else addOpt(node);
          });

          let active = 0;
          const refresh = () => {
            const o = sel.selectedOptions[0], has = sel.value !== '';
            btn.querySelector('.vs-val').textContent = has ? o.textContent : placeholder;
            btn.querySelector('.vs-price').textContent = has && o.dataset.price ? o.dataset.price : '';
            btn.classList.toggle('is-empty', !has);
            opts.forEach((li) => { const on = li.dataset.value === sel.value; li.classList.toggle('is-selected', on); li.setAttribute('aria-selected', String(on)); });
          };
          const setActive = (i, scroll) => {
            active = Math.max(0, Math.min(opts.length - 1, i));
            opts.forEach((li, j) => li.classList.toggle('is-active', j === active));
            list.setAttribute('aria-activedescendant', opts[active].id);
            if (scroll) opts[active].scrollIntoView({ block: 'nearest' });
          };
          const place = () => {
            if (isSmall()) { panel.removeAttribute('style'); panel.classList.remove('is-up'); return; }
            const r = btn.getBoundingClientRect(), h = panel.offsetHeight;
            const below = innerHeight - r.bottom, up = below < h + 16 && r.top > below;
            panel.classList.toggle('is-up', up);
            panel.style.left = r.left + 'px';
            panel.style.width = r.width + 'px';
            panel.style.top = (up ? r.top - 8 - h : r.bottom + 8) + 'px';
          };
          const onMove = () => { if (inst.isOpen) place(); };

          const inst = {
            isOpen: false,
            contains: (t) => wrap.contains(t) || panel.contains(t),
            open() {
              if (current && current !== inst) current.close();
              current = inst; inst.isOpen = true;
              btn.setAttribute('aria-expanded', 'true');
              wrap.classList.add('is-open');
              place();
              panel.classList.add('is-open');
              if (isSmall()) { scrim.classList.add('is-open'); document.documentElement.classList.add('vs-lock'); }
              const i = opts.findIndex((li) => li.dataset.value === sel.value);
              setActive(i < 0 ? 0 : i, true);
              list.focus({ preventScroll: true });
              if (!reduce) opts.forEach((li, j) => li.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: 40 + j * 28, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
              addEventListener('scroll', onMove, { passive: true });
              addEventListener('resize', onMove);
            },
            close(focusBtn) {
              if (!inst.isOpen) return;
              inst.isOpen = false;
              if (current === inst) current = null;
              btn.setAttribute('aria-expanded', 'false');
              wrap.classList.remove('is-open');
              panel.classList.remove('is-open');
              scrim.classList.remove('is-open');
              document.documentElement.classList.remove('vs-lock');
              removeEventListener('scroll', onMove);
              removeEventListener('resize', onMove);
              if (focusBtn) btn.focus({ preventScroll: true });
            }
          };
          const choose = (i) => {
            sel.value = opts[i].dataset.value;
            sel.dispatchEvent(new Event('change', { bubbles: true }));
            inst.close(true);
            if (!reduce) btn.animate([{ transform: 'scale(.985)' }, { transform: 'scale(1)' }], { duration: 280, easing: 'ease-out' });
          };

          btn.addEventListener('click', () => (inst.isOpen ? inst.close(true) : inst.open()));
          btn.addEventListener('keydown', (e) => { if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); inst.open(); } });
          list.addEventListener('keydown', (e) => {
            const k = e.key;
            if (k === 'ArrowDown') { e.preventDefault(); setActive(active + 1, true); }
            else if (k === 'ArrowUp') { e.preventDefault(); setActive(active - 1, true); }
            else if (k === 'Home') { e.preventDefault(); setActive(0, true); }
            else if (k === 'End') { e.preventDefault(); setActive(opts.length - 1, true); }
            else if (k === 'Enter' || k === ' ') { e.preventDefault(); choose(active); }
            else if (k === 'Escape' || k === 'Tab') { e.preventDefault(); inst.close(true); }
            else if (k.length === 1) {
              const i = opts.findIndex((li) => li.querySelector('.vs-name').textContent.toLowerCase().startsWith(k.toLowerCase()));
              if (i > -1) setActive(i, true);
            }
          });
          list.addEventListener('click', (e) => { const li = e.target.closest('.vs-opt'); if (li) choose(opts.indexOf(li)); });
          list.addEventListener('mousemove', (e) => { const li = e.target.closest('.vs-opt'); if (li && opts.indexOf(li) !== active) setActive(opts.indexOf(li), false); });
          panel.querySelector('.vs-close').addEventListener('click', () => inst.close(true));
          sel.addEventListener('change', refresh);
          if (sel.form) sel.form.addEventListener('reset', () => setTimeout(refresh));
          refresh();
          sel._vs = inst;
        });

        document.addEventListener('pointerdown', (e) => { if (current && !current.contains(e.target)) current.close(); });
      })();
    