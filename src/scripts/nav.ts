/** Navigation: shadow once scrolled, and the phone menu inside the pill. */
export function initNav(): void {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  if (!header || !nav) return;

  // Shadow once the page has scrolled: an 8px sentinel at the top of the page
  // leaves the viewport. The observer reports after layout, so unlike reading
  // scrollY it never forces one.
  const sentinel = document.querySelector('[data-scroll-sentinel]');
  if (sentinel && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (entry) header.toggleAttribute('data-scrolled', !entry.isIntersecting);
    }).observe(sentinel);
  }

  const toggle = nav.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const panel = nav.querySelector<HTMLElement>('[data-nav-links]');
  if (!toggle || !panel) return;

  const isOpen = (): boolean => toggle.getAttribute('aria-expanded') === 'true';
  const setOpen = (open: boolean): void => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.toggleAttribute('data-open', open);
  };

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  panel.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (isOpen() && event.target instanceof Node && !nav.contains(event.target)) setOpen(false);
  });

  // Moving focus out of the menu (Tab past the last link) closes it.
  nav.addEventListener('focusout', (event) => {
    const next = event.relatedTarget;
    if (isOpen() && next instanceof Node && !nav.contains(next)) setOpen(false);
  });

  matchMedia('(min-width: 641px)').addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });
}
