/**
 * The grid-paper folder on the home page: a click plays a short "cards fly out"
 * animation, then opens /work. Modified clicks and reduced motion skip it.
 */
const OPEN_MS = 380;

export function initFolder(): void {
  const folder = document.querySelector<HTMLAnchorElement>('[data-folder]');
  if (!folder) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  folder.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (reduce.matches) return;
    event.preventDefault();
    folder.classList.add('is-opening');
    window.setTimeout(() => {
      window.location.assign(folder.href);
    }, OPEN_MS);
  });

  // Returning through the back/forward cache restores the page mid-animation.
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) folder.classList.remove('is-opening');
  });
}
