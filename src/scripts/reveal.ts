/**
 * Reveal on scroll: fade and rise once. Only elements that start below the
 * fold are hidden, and only after this script runs, so nothing stays invisible
 * if JavaScript fails and there is no flash of hidden content.
 */
export function initReveal(): void {
  const elements = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
  if (!elements.length || !('IntersectionObserver' in window)) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const fold = window.innerHeight * 0.92;
  const pending = elements.filter((el) => el.getBoundingClientRect().top > fold);
  if (!pending.length) return;

  pending.forEach((el) => el.classList.add('reveal-pending'));
  // Enable transitions on the next frame so hiding does not animate.
  requestAnimationFrame(() => document.documentElement.classList.add('reveal-ready'));

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        entry.target.classList.remove('reveal-pending');
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
  );

  pending.forEach((el) => observer.observe(el));
}
