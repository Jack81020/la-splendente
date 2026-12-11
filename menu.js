(() => {
  const header = document.querySelector('.site-header');
  const button = header?.querySelector('.menu-toggle');
  const nav = header?.querySelector('.main-nav');
  if (!button || !nav) return;

  const mobile = window.matchMedia('(max-width: 47.5rem)');
  const label = button.querySelector('[data-menu-label]');
  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    label.textContent = open ? 'Chiudi' : 'Menu';
    if (!open && mobile.matches && nav.contains(document.activeElement)) {
      button.focus({ preventScroll: true });
    }
  }

  button.hidden = false;
  header.classList.add('has-menu');
  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus({ preventScroll: true });
    }
  });
  document.addEventListener('pointerdown', event => {
    if (!header.contains(event.target)) setOpen(false);
  });
  mobile.addEventListener('change', () => setOpen(false));
  window.addEventListener('pageshow', () => setOpen(false));
})();
