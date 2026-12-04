
      const scrollProgress = document.querySelector('.scroll-progress span');
      const updateScrollProgress = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollProgress) scrollProgress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
      };
      window.addEventListener('scroll', updateScrollProgress, { passive: true });
      updateScrollProgress();

      const sectionLinks = [...document.querySelectorAll('a[href^="#"]')].filter((link) => link.getAttribute('href') !== '#top');
      const navigableSections = [...new Set(sectionLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean))];
      if (navigableSections.length) {
        const sectionObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            sectionLinks.forEach((link) => link.classList.toggle('is-current', link.getAttribute('href') === id));
          });
        }, { rootMargin: '-25% 0px -65% 0px', threshold: 0 });
        navigableSections.forEach((section) => sectionObserver.observe(section));
      }

      const backToTop = document.querySelector('.back-to-top');
      if (backToTop) {
        const updateBackToTop = () => backToTop.classList.toggle('is-visible', window.scrollY > 520);
        window.addEventListener('scroll', updateBackToTop, { passive: true });
        updateBackToTop();
        backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
      }

      document.querySelectorAll('img:not(#vl-glass-poster)').forEach((image) => image.loading = 'lazy');

      document.querySelectorAll('.package-features-toggle').forEach((toggle) => {
        toggle.addEventListener('click', () => {
          const list = toggle.nextElementSibling;
          const isOpen = list.classList.toggle('is-open');
          toggle.setAttribute('aria-expanded', String(isOpen));
          toggle.firstChild.textContent = isOpen ? 'Hide features ' : 'View all features ';
        });
      });
    