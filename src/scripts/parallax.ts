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
    // All reads first, then all writes, so the loop never forces a layout.
    const shifts = [...visible].map((view) => {
      const rect = view.getBoundingClientRect();
      // 0 while the window is entering from below, 1 once it has passed the
      // top. The screenshot drifts up inside its frame by up to 5%, which the
      // 1.06 scale in ProjectWindow.astro keeps covered.
      const t = (vh - rect.top) / (vh + rect.height);
      return [view, `${(Math.max(0, Math.min(1, t)) * -5).toFixed(2)}%`] as const;
    });
    for (const [view, shift] of shifts) view.style.setProperty('--shift', shift);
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
