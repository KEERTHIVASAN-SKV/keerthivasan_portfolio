/**
 * In-page section links (#about, #contact, ...).
 *
 * A plain anchor jump puts the top of the section (including its large top
 * padding) under the nav, which leaves the heading in the middle of the screen
 * and the content below the fold. Instead:
 *
 * - if the section's heading and content fit in the space below the nav, they
 *   are centred in it;
 * - otherwise the heading lands just below the nav with the content right after.
 *
 * Sections opt in with `data-anchor`, and mark their parts with
 * `data-anchor-head`, `data-anchor-body` and `data-anchor-title` (focused after
 * the jump, like a native anchor). The same positioning runs when the page is
 * opened with a hash, for example /#about from the work page.
 */
const GAP = 16;
/** Allowance for tilted paper, tape and pins reaching past their boxes. */
const OVERHANG = 10;

/** Document offset of an element, ignoring transforms (reveal, tilt). */
const docTop = (el: HTMLElement): number => {
  let y = 0;
  let node: HTMLElement | null = el;
  while (node) {
    y += node.offsetTop;
    node = node.offsetParent instanceof HTMLElement ? node.offsetParent : null;
  }
  return y;
};

const navBottom = (): number => {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  return nav ? Math.max(0, nav.getBoundingClientRect().bottom) : 0;
};

export const scrollTargetFor = (section: HTMLElement): number => {
  if (section.id === 'top') return 0;
  const head = section.querySelector<HTMLElement>('[data-anchor-head]') ?? section;
  const body = section.querySelector<HTMLElement>('[data-anchor-body]') ?? section;

  const top = docTop(head) - OVERHANG;
  const bottom = docTop(body) + body.offsetHeight + OVERHANG;
  const offset = navBottom() + GAP;
  const available = window.innerHeight - offset - GAP;
  const height = bottom - top;

  const y = height <= available ? top - offset - (available - height) / 2 : top - offset;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return Math.round(Math.max(0, Math.min(y, max)));
};

const sectionFor = (hash: string): HTMLElement | null => {
  if (hash.length < 2) return null;
  let id: string;
  try {
    id = decodeURIComponent(hash.slice(1));
  } catch {
    return null;
  }
  const el = document.getElementById(id);
  return el?.matches('[data-anchor]') ? el : null;
};

export function initAnchors(): void {
  if (!document.querySelector('[data-anchor]')) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  const go = (section: HTMLElement, smooth: boolean): void => {
    window.scrollTo({ top: scrollTargetFor(section), behavior: smooth && !reduce.matches ? 'smooth' : 'instant' });
    // Like a native anchor jump: the next Tab continues from this section.
    section.querySelector<HTMLElement>('[data-anchor-title]')?.focus({ preventScroll: true });
  };

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href*="#"]') : null;
    if (!link || link.target || link.origin !== location.origin || link.pathname !== location.pathname) return;
    const section = sectionFor(link.hash);
    if (!section) return;

    event.preventDefault();
    // Keep the address bar and history in step, like a native anchor link.
    const next = section.id === 'top' ? '' : link.hash;
    if (next !== location.hash) history.pushState(null, '', next || `${location.pathname}${location.search}`);
    go(section, true);
  });

  // Opened with a hash (not a reload or back/forward, where the browser
  // restores the previous scroll position): refine the browser's jump once
  // fonts and images have settled the layout.
  const entry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  const section = sectionFor(location.hash);
  if (section && (!entry || entry.type === 'navigate')) {
    const loaded = new Promise<void>((resolve) => {
      if (document.readyState === 'complete') resolve();
      else window.addEventListener('load', () => resolve(), { once: true });
    });
    void Promise.all([loaded, document.fonts.ready]).then(() => requestAnimationFrame(() => go(section, false)));
  }
}
