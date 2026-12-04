
      /* ============================================================
         VELORIEN — AI CHAT ASSISTANT
         1. Deploy worker.js on Cloudflare Workers (holds your Anthropic API key).
         2. Paste the Worker's URL between the quotes below.
         Left empty, the chat still opens and sends people to WhatsApp instead.
         Leads the assistant collects (name + email or phone) go to the same Formspree inbox as the form.
         This page sends market: 'us', so the Worker answers with the US dollar price sheet.
         ============================================================ */
      (function () {
        const VLC_ENDPOINT = 'https://velorien-chat.hitin-banga23.workers.dev';
        const VLC_FORMSPREE = 'https://formspree.io/f/xqpagojy';
        const VLC_WA = '13172056642';

        const root = document.documentElement;
        const small = matchMedia('(max-width: 680px)');
        const launch = document.querySelector('.vlc-launch');
        const panel = document.getElementById('vlcPanel');
        const log = document.getElementById('vlcLog');
        const chips = document.getElementById('vlcChips');
        const form = document.getElementById('vlcForm');
        const input = document.getElementById('vlcInput');
        const sendBtn = form.querySelector('.vlc-send');
        const teaser = document.getElementById('vlcTeaser');
        if (!launch || !panel) return;

        const store = {
          get: (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
          set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} }
        };
        const escH = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
        /* plain text in, safe HTML out: **bold**, [label](url) and bare links */
        const fmt = (s) => escH(s)
          .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
          .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s<]+[^\s<.,;:!?)])/g, (m, label, url, bare) => {
            const href = url || bare;
            const text = label || (/wa\.me/.test(href) ? 'Message Hitin on WhatsApp' : href);
            return `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
          });
        const waLink = (t) => 'https://wa.me/' + VLC_WA + '?text=' + encodeURIComponent(t || 'Hi Velorien, I have a question.');

        const GREETING = "Hi, I'm Velorien's assistant. Ask me about website packages, prices (in US dollars), timelines or AI automations.\nWhen you're ready, I can pass your details to Hitin so he can get back to you.";
        const CHIPS = ['Which package fits my business?', 'How fast can you launch?', 'What can AI automations do for me?'];

        let history = [];
        try { history = JSON.parse(store.get('vlc-us-history') || '[]'); if (!Array.isArray(history)) history = []; } catch (e) { history = []; }
        let busy = false, rendered = false;

        const save = () => store.set('vlc-us-history', JSON.stringify(history.slice(-40)));
        const toBottom = () => { log.scrollTop = log.scrollHeight; };
        function bubble(role, text, extra) {
          const d = document.createElement('div');
          d.className = 'vlc-msg vlc-msg--' + role + (extra ? ' ' + extra : '');
          d.innerHTML = fmt(text);
          log.appendChild(d);
          toBottom();
          return d;
        }
        function renderChips() {
          chips.innerHTML = '';
          chips.hidden = history.length > 0;
          if (chips.hidden) return;
          CHIPS.forEach((c) => {
            const b = document.createElement('button');
            b.type = 'button'; b.className = 'vlc-chip'; b.textContent = c;
            b.addEventListener('click', () => send(c));
            chips.appendChild(b);
          });
          const a = document.createElement('a');
          a.className = 'vlc-chip'; a.href = 'mailto:hitin@velorienstudiocreative.com?subject=' + encodeURIComponent('New project');
          a.textContent = 'Email Hitin';
          chips.appendChild(a);
        }
        function renderAll() {
          log.innerHTML = '';
          bubble('bot', GREETING);
          history.forEach((m) => bubble(m.role === 'user' ? 'me' : 'bot', m.content));
          renderChips();
          rendered = true;
        }
        function syncSend() { sendBtn.disabled = busy || !input.value.trim(); }
        function thinking(on) {
          busy = on;
          root.classList.toggle('vlc-thinking', on);
          let t = log.querySelector('.vlc-typing');
          if (on && !t) {
            t = document.createElement('div');
            t.className = 'vlc-msg vlc-msg--bot vlc-typing';
            t.setAttribute('aria-label', 'Assistant is typing');
            t.innerHTML = '<i></i><i></i><i></i>';
            log.appendChild(t); toBottom();
          }
          if (!on && t) t.remove();
          syncSend();
        }
        function autosize() { input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight, 120) + 'px'; }
        function forApi() { let m = history.slice(-24); while (m.length && m[0].role !== 'user') m = m.slice(1); return m; }

        function sendLead(lead) {
          if (store.get('vlc-us-lead') || !lead || !(lead.email || lead.phone || lead.whatsapp)) return;
          store.set('vlc-us-lead', '1');
          const transcript = history.map((m) => (m.role === 'user' ? 'Visitor: ' : 'Assistant: ') + m.content).join('\n\n').slice(-6000);
          fetch(VLC_FORMSPREE, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(Object.assign({ _subject: '[US] New chat lead — ' + (lead.service || lead.name || 'Velorien'), source: 'Website AI chat (US page)', market: 'US page (USD prices)', name: lead.name || '', email: lead.email || '', phone: lead.phone || lead.whatsapp || '', service: lead.service || '', notes: lead.notes || '', transcript }, lead.email ? { _replyto: lead.email } : {}))
          }).catch(() => {});
          if (window.hbvTrack) hbvTrack('generate_lead', { service: lead.service || '', source: 'chat', market: 'us' });
        }

        async function send(text) {
          text = String(text || '').trim().slice(0, 800);
          if (!text || busy) return;
          history.push({ role: 'user', content: text }); save();
          bubble('me', text);
          chips.hidden = true;
          input.value = ''; autosize();
          thinking(true);

          if (!VLC_ENDPOINT) {
            history.pop(); save();
            setTimeout(() => { thinking(false); bubble('bot', 'I can’t answer here just yet. Hitin replies fast on WhatsApp: ' + waLink(text)); }, 650);
            return;
          }
          try {
            const ctrl = new AbortController();
            const to = setTimeout(() => ctrl.abort(), 30000);
            const r = await fetch(VLC_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: forApi(), market: 'us' }), signal: ctrl.signal });
            clearTimeout(to);
            const data = await r.json().catch(() => ({}));
            if (!r.ok || !data.reply) throw new Error(data.error || 'No reply');
            let reply = String(data.reply);
            const leadMatch = reply.match(/<lead>([\s\S]*?)<\/lead>/i);
            reply = reply.replace(/<lead>[\s\S]*?<\/lead>/gi, '').trim() || 'Got it. Hitin will be in touch soon.';
            thinking(false);
            history.push({ role: 'assistant', content: reply }); save();
            bubble('bot', reply);
            if (leadMatch) { try { sendLead(JSON.parse(leadMatch[1])); } catch (e) {} }
            if (window.hbvTrack) hbvTrack('chat_message');
          } catch (e) {
            thinking(false);
            history.pop(); save();
            bubble('bot', 'That message didn’t go through. Try again, or ask Hitin directly: ' + waLink(text), 'vlc-msg--err');
          }
        }

        function open() {
          if (panel.classList.contains('is-open')) return;
          if (!rendered) renderAll();
          panel.classList.add('is-open');
          panel.setAttribute('aria-hidden', 'false');
          root.classList.add('vlc-open', 'vlc-seen');
          if (small.matches) root.classList.add('vlc-lock');
          launch.setAttribute('aria-expanded', 'true');
          launch.setAttribute('aria-label', 'Close chat');
          store.set('vlc-seen', '1');
          hideTeaser(true);
          setTimeout(() => { toBottom(); if (!small.matches) input.focus({ preventScroll: true }); }, 120);
          if (window.hbvTrack) hbvTrack('chat_open');
        }
        function close() {
          if (!panel.classList.contains('is-open')) return;
          panel.classList.remove('is-open');
          panel.setAttribute('aria-hidden', 'true');
          root.classList.remove('vlc-open', 'vlc-lock');
          launch.setAttribute('aria-expanded', 'false');
          launch.setAttribute('aria-label', 'Chat with Velorien');
          launch.focus({ preventScroll: true });
        }
        function hideTeaser(forGood) {
          if (teaser) teaser.classList.remove('is-shown');
          if (forGood) store.set('vlc-teased', '1');
        }

        launch.addEventListener('click', () => (panel.classList.contains('is-open') ? close() : open()));
        panel.querySelector('.vlc-close').addEventListener('click', close);
        panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); close(); } });
        form.addEventListener('submit', (e) => { e.preventDefault(); send(input.value); });
        input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(input.value); } });
        input.addEventListener('input', () => { autosize(); syncSend(); });
        small.addEventListener('change', () => root.classList.toggle('vlc-lock', small.matches && panel.classList.contains('is-open')));

        /* a small nudge after a few seconds, once per visit */
        if (store.get('vlc-seen')) root.classList.add('vlc-seen');
        if (teaser) {
          teaser.querySelector('.vlc-teaser-open').addEventListener('click', open);
          teaser.querySelector('.vlc-teaser-x').addEventListener('click', () => hideTeaser(true));
          if (!store.get('vlc-teased') && !store.get('vlc-seen')) {
            setTimeout(() => { if (!panel.classList.contains('is-open') && !root.classList.contains('vl-intro-on')) teaser.classList.add('is-shown'); }, 9000);
          }
        }

        /* phones: sit just above the WhatsApp bar, drop down when the bar hides */
        const cta = document.querySelector('.mobile-cta');
        if (cta) {
          const syncCta = () => root.classList.toggle('vlc-cta-hidden', cta.classList.contains('is-hidden'));
          new MutationObserver(syncCta).observe(cta, { attributes: true, attributeFilter: ['class'] });
          syncCta();
        }
      })();
    