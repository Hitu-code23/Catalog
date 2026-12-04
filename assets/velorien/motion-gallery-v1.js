(() => {
  const surfaces = document.querySelectorAll('.v-project-art, .v-signature');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.classList.toggle('v-rest', !entry.isIntersecting));
    });
    surfaces.forEach(surface => observer.observe(surface));
  }
  surfaces.forEach(surface => {
    surface.addEventListener('pointermove', event => {
      if (reduced.matches || event.pointerType === 'touch') return;
      const box = surface.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - .5;
      const y = (event.clientY - box.top) / box.height - .5;
      if (surface.classList.contains('v-signature')) {
        surface.style.setProperty('--v-beam-x', (x * 135) + 'px');
      } else {
        surface.style.setProperty('--v-dx', (x * 9) + 'px');
        surface.style.setProperty('--v-dy', (y * 7) + 'px');
      }
    }, {passive: true});
    surface.addEventListener('pointerleave', () => {
      for (const prop of ['--v-beam-x','--v-dx','--v-dy']) surface.style.removeProperty(prop);
    });
  });
})();
