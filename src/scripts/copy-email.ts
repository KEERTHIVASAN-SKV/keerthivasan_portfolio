/**
 * "Email me" links copy the address to the clipboard, show "Copied" for 1.5s
 * and announce it to screen readers. Without clipboard access (or if copying
 * fails) they behave as plain mailto links.
 */
const COPIED_MS = 1500;

export function initCopyEmail(): void {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-copy-email]')];
  if (!links.length) return;
  if (!window.isSecureContext || typeof navigator.clipboard?.writeText !== 'function') return;

  const live = document.getElementById('live-region');
  let liveTimer = 0;
  const announce = (message: string): void => {
    if (!live) return;
    live.textContent = message;
    window.clearTimeout(liveTimer);
    liveTimer = window.setTimeout(() => {
      live.textContent = '';
    }, 4000);
  };

  for (const link of links) {
    const email = link.dataset.copyEmail ?? '';
    const text = link.querySelector<HTMLElement>('[data-copy-text]');
    const label = text?.textContent?.trim() ?? 'Email me';
    // Keep the visible label at the start of the accessible name.
    link.setAttribute('aria-label', label.includes('@') ? `Copy ${email}` : `${label}: copy ${email} to the clipboard`);

    let timer = 0;
    link.addEventListener('click', async (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        window.location.href = link.href;
        return;
      }
      if (text) {
        // Hold the width so the pill does not jump when the label gets shorter.
        link.style.minWidth = `${link.getBoundingClientRect().width}px`;
        text.textContent = 'Copied';
      }
      link.setAttribute('data-copied', '');
      announce(`Email address copied: ${email}`);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (text) text.textContent = label;
        link.style.minWidth = '';
        link.removeAttribute('data-copied');
      }, COPIED_MS);
    });
  }
}
