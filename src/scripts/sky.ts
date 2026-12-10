/**
 * Scroll-driven sky.
 *
 * Home page: sections carry `data-sky-stage`. The stage follows the section at
 * the middle of the viewport, eased between neighbouring sections. Two gradient
 * layers crossfade (opacity only, so the compositor does the work); gradients are
 * repainted only when the pair of stages changes.
 *
 * Night pages: the sky sits on the last stage. When arriving from the home
 * page, it starts from the colour the visitor left and eases into night.
 *
 * Text marked `data-ink-auto` gets dark or light ink depending on the sky
 * colour behind it, so contrast holds at every stage.
 *
 * Reduced motion: no parallax and no continuous interpolation. The sky changes
 * once per section with a short fade.
 *
 * Rendering cost: layout is first measured from a ResizeObserver callback, which
 * runs after the browser has laid the page out, so start-up never forces an
 * early layout. Each frame reads the scroll position once, before any writes
 * (in Chromium, reading `scrollY` after a style change forces a layout). Layers
 * that are fully transparent are hidden with their animations paused.
 */
import { NIGHT, SKY_STAGES, pickInkFor, rgbToHex, skyAt, skyColorAt, type InkName } from '../lib/sky';

const HANDOFF_KEY = 'sky:handoff';
const PARALLAX = 0.12;
const HANDOFF_MS = 1100;
/** Clouds and twinkling stars fade in this long after the page has loaded. */
const DECOR_DELAY_MS = 1200;
const DECOR_FADE_MS = 1600;

const clamp = (v: number, min: number, max: number): number => Math.min(Math.max(v, min), max);
const smoothstep = (t: number): number => t * t * (3 - 2 * t);
const easeInOut = (t: number): number => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

interface Anchor {
  y: number;
  stage: number;
}

interface InkBox {
  el: HTMLElement;
  top: number;
  height: number;
}

export function initSky(): void {
  const sky = document.querySelector<HTMLElement>('[data-sky]');
  if (!sky) return;

  const root = document.documentElement;
  const layerB = sky.querySelector<HTMLElement>('[data-sky-b]');
  const stars = sky.querySelector<HTMLElement>('[data-sky-stars]');
  const cloudsDay = sky.querySelector<HTMLElement>('[data-sky-clouds-day]');
  const cloudsNight = sky.querySelector<HTMLElement>('[data-sky-clouds-night]');
  const parallax = sky.querySelector<HTMLElement>('[data-sky-parallax]');
  const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const scrollMode = sky.dataset.skyMode === 'scroll';
  const inkEls = [...document.querySelectorAll<HTMLElement>('[data-ink-auto]')];

  let anchors: Anchor[] = [];
  let inkBoxes: InkBox[] = [];
  // Set by measure(); reading innerHeight here would force an early layout.
  let vh = 0;
  let segment = -1;
  let current = Number(root.dataset.skyFrom ?? (scrollMode ? 0 : NIGHT));
  let shownStage = -1;
  let themeHex = '';
  let frame = 0;
  /** False until the clouds have been let in after load. */
  let decor = false;
  const layerOpacity = new Map<HTMLElement, number>();

  const setVar = (name: string, value: string): void => sky.style.setProperty(name, value);

  // A layer at zero opacity is hidden with its animations paused (data-off), so
  // it costs nothing to draw. Writes only happen when the value changes.
  const setLayer = (el: HTMLElement | null, opacity: number): void => {
    if (!el) return;
    const value = Math.round(opacity * 1000) / 1000;
    if (layerOpacity.get(el) === value) return;
    layerOpacity.set(el, value);
    el.style.opacity = String(value);
    el.toggleAttribute('data-off', value === 0);
  };

  // Stars from the toolkit stage on. Bright clouds leave before any text needs
  // light ink; the darker night clouds take over from the experience stage.
  // Keep in step with the CSS fallbacks in Sky.astro.
  const paintDecor = (p: number): void => {
    setLayer(stars, clamp((p - 2.4) / 1.6, 0, 1));
    setLayer(cloudsDay, decor ? clamp((1.25 - p) / 0.55, 0, 1) : 0);
    setLayer(cloudsNight, decor ? clamp((p - 1.6) / 1.2, 0, 1) : 0);
  };

  // Judge each text block by the sky at both its top and bottom edge, so a
  // tall heading never ends up with one end on a poor background.
  const paintInk = (p: number, scrollY: number): void => {
    for (const box of inkBoxes) {
      const top = box.top - scrollY;
      const bottom = top + box.height;
      if (bottom < -40 || top > vh + 40) continue;
      const now = box.el.dataset.ink as InkName | undefined;
      const next = pickInkFor([skyColorAt(p, top / vh), skyColorAt(p, bottom / vh)], now);
      if (next !== now) box.el.dataset.ink = next;
    }
  };

  const paintTheme = (p: number): void => {
    if (!themeMeta) return;
    const hex = rgbToHex(skyAt(p).top);
    if (hex !== themeHex) {
      themeHex = hex;
      themeMeta.content = hex;
    }
  };

  /** Continuous mode: any fractional stage. */
  const paint = (p: number, scrollY: number): void => {
    current = clamp(p, 0, NIGHT);
    // An exact stage is drawn as the end of the previous pair so the next
    // change can fade in from it.
    const k = current > 0 && Number.isInteger(current) ? current - 1 : Math.min(Math.floor(current), NIGHT - 1);
    if (k !== segment) {
      segment = k;
      const a = SKY_STAGES[k];
      const b = SKY_STAGES[k + 1];
      if (a && b) {
        setVar('--sky-a-top', a.top);
        setVar('--sky-a-bottom', a.bottom);
        setVar('--sky-b-top', b.top);
        setVar('--sky-b-bottom', b.bottom);
      }
    }
    setLayer(layerB, current - k);
    paintDecor(current);
    paintInk(current, scrollY);
    paintTheme(current);
  };

  /** Reduced-motion mode: one sky per section, changed with a CSS fade. */
  const paintStatic = (stage: number, scrollY: number): void => {
    if (stage !== shownStage) {
      const from = shownStage < 0 ? stage : shownStage;
      shownStage = stage;
      segment = -1;
      const a = skyAt(from);
      const b = skyAt(stage);
      setVar('--sky-a-top', rgbToHex(a.top));
      setVar('--sky-a-bottom', rgbToHex(a.bottom));
      setVar('--sky-b-top', rgbToHex(b.top));
      setVar('--sky-b-bottom', rgbToHex(b.bottom));
      if (layerB) {
        // This path fades layer B itself, so it must be drawable.
        layerOpacity.delete(layerB);
        layerB.removeAttribute('data-off');
        layerB.style.transition = 'none';
        layerB.style.opacity = from === stage ? '1' : '0';
        void layerB.offsetWidth;
        layerB.style.transition = '';
        layerB.style.opacity = '1';
      }
      current = stage;
      paintDecor(stage);
      paintTheme(stage);
    }
    paintInk(current, scrollY);
  };

  const measure = (): void => {
    vh = window.innerHeight;
    const scrollY = window.scrollY;
    anchors = [...document.querySelectorAll<HTMLElement>('[data-sky-stage]')].map((el) => {
      const rect = el.getBoundingClientRect();
      return { y: rect.top + scrollY + rect.height / 2, stage: Number(el.dataset.skyStage) };
    });
    // The last section can be shorter than the viewport: make sure night is
    // reached at the very bottom of the page.
    const maxFocus = document.documentElement.scrollHeight - vh / 2;
    const last = anchors[anchors.length - 1];
    if (last) last.y = Math.min(last.y, maxFocus);
    for (let i = anchors.length - 2; i >= 0; i--) {
      const a = anchors[i];
      const b = anchors[i + 1];
      if (a && b && a.y >= b.y) a.y = b.y - 1;
    }
    inkBoxes = inkEls.map((el) => {
      const rect = el.getBoundingClientRect();
      return { el, top: rect.top + scrollY, height: rect.height };
    });
  };

  /** Stage for a scroll position. */
  const stageFromScroll = (scrollY: number, snap: boolean): number => {
    const first = anchors[0];
    const last = anchors[anchors.length - 1];
    if (!first || !last) return 0;
    const focus = scrollY + vh / 2;
    if (focus <= first.y) return first.stage;
    if (focus >= last.y) return last.stage;
    for (let i = 0; i < anchors.length - 1; i++) {
      const a = anchors[i]!;
      const b = anchors[i + 1]!;
      if (focus < b.y) {
        const t = (focus - a.y) / (b.y - a.y);
        if (snap) return t < 0.5 ? a.stage : b.stage;
        return a.stage + (b.stage - a.stage) * smoothstep(t);
      }
    }
    return last.stage;
  };

  const update = (): void => {
    frame = 0;
    const scrollY = window.scrollY; // read once, before any writes
    if (!scrollMode) {
      paintInk(current, scrollY);
      return;
    }
    if (reduce.matches) {
      sky.classList.add('sky-static');
      if (parallax) parallax.style.transform = '';
      paintStatic(stageFromScroll(scrollY, true), scrollY);
    } else {
      sky.classList.remove('sky-static');
      shownStage = -1;
      paint(stageFromScroll(scrollY, false), scrollY);
      if (parallax) parallax.style.transform = `translate3d(0, ${(-scrollY * PARALLAX).toFixed(1)}px, 0)`;
    }
  };

  const schedule = (): void => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  // The first paint already shows the right starting sky (set before first
  // paint in Base.astro), so nothing needs to happen until the page has been
  // laid out and measured (see the ResizeObserver below).
  if (scrollMode) {
    window.addEventListener('scroll', schedule, { passive: true });
    // Hand the current sky to the next page so the evening continues there.
    // Saved on click (before the navigation starts) with pagehide as a backup.
    const saveHandoff = (): void => {
      try {
        sessionStorage.setItem(HANDOFF_KEY, JSON.stringify({ p: current, t: Date.now() }));
      } catch {
        /* Storage can be unavailable; the next page then simply starts at night. */
      }
    };
    document.addEventListener(
      'click',
      (event) => {
        const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
        if (link && link.origin === window.location.origin && link.pathname !== window.location.pathname) saveHandoff();
      },
      { capture: true },
    );
    window.addEventListener('pagehide', saveHandoff);
  } else {
    const from = root.dataset.skyFrom;
    if (from !== undefined && !reduce.matches) {
      const start = Number(from);
      let startTime = -1;
      const tween = (now: number): void => {
        if (startTime < 0) startTime = now;
        const t = clamp((now - startTime) / HANDOFF_MS, 0, 1);
        paint(start + (NIGHT - start) * easeInOut(t), inkBoxes.length ? window.scrollY : 0);
        if (t < 1) requestAnimationFrame(tween);
        else delete root.dataset.skyFrom;
      };
      requestAnimationFrame(tween);
    } else {
      paint(NIGHT, 0);
    }
    window.addEventListener('scroll', schedule, { passive: true });
  }

  // Clouds and twinkling stars are left out of the first frames, so the
  // browser's first rasterising work is only what the visitor reads. They
  // fade in once the page has loaded and its entrance animation has finished.
  const showDecor = (): void => {
    decor = true;
    sky.classList.add('sky--decor', 'sky--reveal');
    paintDecor(current);
    window.setTimeout(() => sky.classList.remove('sky--reveal'), DECOR_FADE_MS);
  };
  const scheduleDecor = (): void => {
    window.setTimeout(() => requestAnimationFrame(showDecor), DECOR_DELAY_MS);
  };
  if (document.readyState === 'complete') scheduleDecor();
  else window.addEventListener('load', scheduleDecor, { once: true });

  const remeasure = (): void => {
    measure();
    schedule();
  };
  // Fires once the page has first been laid out, and whenever its size changes.
  new ResizeObserver(remeasure).observe(document.body);
  // The viewport height can change without the body resizing (mobile URL bar).
  window.addEventListener('resize', remeasure);
  reduce.addEventListener('change', remeasure);

  // Back/forward cache restores the page as it was; re-read the layout anyway.
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) remeasure();
  });
}
