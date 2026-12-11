(() => {
  const wheel = document.querySelector('.service-wheel');
  const header = document.querySelector('.site-header');
  const links = [...document.querySelectorAll('.wheel-link')];
  const sections = [...document.querySelectorAll('[data-service-section]')];
  if (!wheel || !header || !links.length || links.length !== sections.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compactLayout = window.matchMedia('(max-width: 47.5rem)');
  let activeIndex = -1;
  let framePending = false;

  function obstructionHeight() {
    return header.getBoundingClientRect().height;
  }

  function selectService(index) {
    if (index === activeIndex) return;
    activeIndex = index;
    wheel.style.setProperty('--wheel-rotation', (index * -90) + 'deg');
    document.body.dataset.activeService = sections[index].id;
    links.forEach((link, linkIndex) => {
      const selected = linkIndex === index;
      link.classList.toggle('is-active', selected);
      if (selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function syncWithScroll() {
    const obstruction = obstructionHeight();
    const readingLine = obstruction + (window.innerHeight - obstruction) * (compactLayout.matches ? 0.15 : 0.35);
    let index = 0;
    for (let i = 0; i < sections.length; i += 1) {
      if (sections[i].getBoundingClientRect().top <= readingLine) index = i;
    }
    selectService(index);
  }

  function scheduleSync() {
    if (framePending) return;
    framePending = true;
    window.requestAnimationFrame(() => {
      framePending = false;
      syncWithScroll();
    });
  }

  function navigateTo(index) {
    const target = sections[index];
    const offset = obstructionHeight();
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    if (window.location.hash !== '#' + target.id) {
      window.history.replaceState(null, '', '#' + target.id);
    }
  }

  links.forEach((link, index) => {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigateTo(index);
    });
    link.addEventListener('keydown', (event) => {
      let next;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % links.length;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + links.length - 1) % links.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = links.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      links[next].focus({ preventScroll: true });
      navigateTo(next);
    });
  });
  window.addEventListener('scroll', scheduleSync, { passive: true });
  window.addEventListener('resize', scheduleSync);
  window.addEventListener('pageshow', scheduleSync);
  window.addEventListener('hashchange', scheduleSync);
  const story = document.querySelector('.service-story');
  if ('ResizeObserver' in window && story) new ResizeObserver(scheduleSync).observe(story);
  syncWithScroll();
})();
