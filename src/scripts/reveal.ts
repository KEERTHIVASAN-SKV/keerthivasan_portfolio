/**
 * Reveal on scroll: fade and rise once.
 *
 * Nothing is hidden up front. A first IntersectionObserver pass, which runs
 * after the browser's own first layout (so no layout is forced), finds the
 * elements that start off screen. Only those are hidden, and each is shown
 * again the first time it scrolls into view. If JavaScript fails, everything
 * simply stays visible.
 */
export function initReveal(): void {
  const elements = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
  if (!elements.length || !('IntersectionObserver' in window)) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const reveal = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        reveal.unobserve(entry.target);
        entry.target.classList.remove('reveal-pending');
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
  );

  // Any part on screen at load counts as visible, and those elements are left alone.
  const initial = new IntersectionObserver((entries) => {
    let hidden = 0;
    for (const entry of entries) {
      initial.unobserve(entry.target);
      if (entry.isIntersecting) continue;
      entry.target.classList.add('reveal-pending');
      reveal.observe(entry.target);
      hidden++;
    }
    // Transitions go on only after hiding has been applied, so hiding never animates.
    if (hidden) requestAnimationFrame(() => document.documentElement.classList.add('reveal-ready'));
  });

  elements.forEach((el) => initial.observe(el));
}
