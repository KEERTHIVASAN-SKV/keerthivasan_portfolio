/**
 * "Go back" pills: if the visitor came from the page the pill points to, go
 * back in history so that page returns at the same scroll position. Otherwise
 * the link works normally (for example after opening /work directly).
 */
const samePath = (a: string, b: string): boolean => a.replace(/\/+$/, '') === b.replace(/\/+$/, '');

export function initBackLinks(): void {
  const links = document.querySelectorAll<HTMLAnchorElement>('[data-back-link]');
  for (const link of links) {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      if (!document.referrer || window.history.length < 2) return;
      try {
        const from = new URL(document.referrer);
        const target = new URL(link.href);
        if (from.origin === window.location.origin && samePath(from.pathname, target.pathname)) {
          event.preventDefault();
          window.history.back();
        }
      } catch {
        /* Malformed referrer: fall back to the normal link. */
      }
    });
  }
}
