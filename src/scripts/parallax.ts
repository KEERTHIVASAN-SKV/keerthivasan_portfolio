/** Gentle parallax of screenshots inside project windows. Off for reduced motion. */
export function initWindowParallax(): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const views = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
  if (!views.length || !('IntersectionObserver' in window)) return;

  const visible = new Set<HTMLElement>();
  let frame = 0;

  const update = (): void => {
    frame = 0;
    const vh = window.innerHeight;
    for (const view of visible) {
      const rect = view.getBoundingClientRect();
      // -1 when the window is below the viewport centre, 1 when above it. The
      // image lags slightly behind its frame as the page scrolls.
      const t = (vh / 2 - (rect.top + rect.height / 2)) / (vh / 2 + rect.height / 2);
      view.style.setProperty('--shift', `${(Math.max(-1, Math.min(1, t)) * 2.5).toFixed(2)}%`);
    }
  };

  const schedule = (): void => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const el = entry.target as HTMLElement;
      if (entry.isIntersecting) visible.add(el);
      else visible.delete(el);
    }
    schedule();
  });

  views.forEach((view) => observer.observe(view));
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
}
