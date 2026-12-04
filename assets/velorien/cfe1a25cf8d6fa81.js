(() => {
  const nav = document.querySelector('.site-directory');
  if (!nav) return;
  const topics = [...nav.querySelectorAll('details')];
  const timers = new Map();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const summary = topic => topic.querySelector('summary');

  function finish(topic) {
    clearTimeout(timers.get(topic));
    timers.delete(topic);
    topic.open = false;
    topic.classList.remove('closing');
  }

  function close(topic) {
    if (!topic.open || timers.has(topic)) return;
    if (reduced.matches) return finish(topic);
    topic.classList.add('closing');
    timers.set(topic, setTimeout(() => finish(topic), 150));
  }

  function open(topic) {
    topics.filter(item => item !== topic).forEach(finish);
    clearTimeout(timers.get(topic));
    timers.delete(topic);
    topic.classList.remove('closing');
    topic.open = true;
  }

  topics.forEach(topic => {
    const trigger = summary(topic);
    trigger.addEventListener('click', event => {
      event.preventDefault();
      if (topic.open && !timers.has(topic)) close(topic);
      else open(topic);
    });
    trigger.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        open(topic);
        topic.querySelector('a').focus();
      }
    });
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const topic = topics.find(item => item.open);
    if (topic) {
      summary(topic).focus();
      close(topic);
    }
  });
  document.addEventListener('pointerdown', event => {
    if (!nav.contains(event.target)) topics.forEach(close);
  });
  document.addEventListener('focusin', event => {
    topics.filter(topic => topic.open && !topic.contains(event.target)).forEach(close);
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) topics.forEach(finish);
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) topics.forEach(finish);
  });
})();
