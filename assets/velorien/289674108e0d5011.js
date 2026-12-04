
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay;
            if (delay) entry.target.style.transitionDelay = `${Number(delay) * 90}ms`;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));

      const heroArtwork = document.querySelector('.hero-artwork');
      if (heroArtwork && window.matchMedia('(pointer: fine)').matches) {
        const hero = document.querySelector('.hero');
        hero.addEventListener('pointermove', (event) => {
          const rect = heroArtwork.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const x = Math.max(-1, Math.min(1, (event.clientX - cx) / 150));
          const y = Math.max(-1, Math.min(1, (event.clientY - cy) / 150));
          heroArtwork.style.transform = `translate(calc(-50% + ${x * 3}px), ${y * 3}px)`;
        }, { passive: true });
        hero.addEventListener('pointerleave', () => {
          heroArtwork.style.transform = 'translate(-50%, 0)';
        });
      }

      /* floating WhatsApp bar: hidden while the hero (which has its own button) or the contact section is on screen */
      const mobileCta = document.querySelector('.mobile-cta');
      const ctaHiders = new Set();
      if (mobileCta) {
        mobileCta.classList.add('is-hidden');
        const ctaObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => { if (entry.isIntersecting) ctaHiders.add(entry.target); else ctaHiders.delete(entry.target); });
          mobileCta.classList.toggle('is-hidden', ctaHiders.size > 0);
        }, { threshold: 0.1 });
        ['.hero', '#inquiry', '#contact'].forEach((sel) => { const el = document.querySelector(sel); if (el) ctaObserver.observe(el); });
      }
    