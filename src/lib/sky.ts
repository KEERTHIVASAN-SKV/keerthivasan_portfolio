/**
 * Sky palette and colour maths, shared by the build (Astro components) and the
 * browser (src/scripts/sky.ts).
 *
 * The home page moves through these stages as you scroll. Stage values can be
 * fractional (1.5 = halfway between stage 1 and stage 2).
 * The work pages always sit on the last stage (night).
 */

export interface SkyStage {
  name: string;
  top: string;
  bottom: string;
}

export const SKY_STAGES: readonly SkyStage[] = [
  { name: 'dusk', top: '#8693b3', bottom: '#e5bca0' }, // Home: dusk blue-grey into peach
  { name: 'peach', top: '#e5bca0', bottom: '#ac7975' }, // How I work / About: peach into rose
  { name: 'rose', top: '#ac7975', bottom: '#4a537c' }, // Experience: rose into purple
  { name: 'violet', top: '#4a537c', bottom: '#1a1d3a' }, // Toolkit: purple into deep navy
  { name: 'night', top: '#0b0e1f', bottom: '#070918' }, // Contact and work pages: night
];

export const NIGHT = SKY_STAGES.length - 1;

/** Text colours used directly on the sky. */
export const INK = { dark: '#15131c', light: '#fbf8f3' } as const;
export type InkName = keyof typeof INK;

export type RGB = readonly [number, number, number];

export const hexToRgb = (hex: string): RGB => {
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

export const rgbToHex = ([r, g, b]: RGB): string =>
  `#${[r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;

export const mixRgb = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

const channel = (v: number): number => {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

/** WCAG relative luminance. */
export const luminance = ([r, g, b]: RGB): number => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);

export const contrast = (l1: number, l2: number): number => (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);

const STAGE_RGB = SKY_STAGES.map((s) => ({ top: hexToRgb(s.top), bottom: hexToRgb(s.bottom) }));
const INK_L = { dark: luminance(hexToRgb(INK.dark)), light: luminance(hexToRgb(INK.light)) };

const clampStage = (p: number): number => Math.min(Math.max(p, 0), NIGHT);

/** Top and bottom colours of the sky at a (possibly fractional) stage. */
export const skyAt = (p: number): { top: RGB; bottom: RGB } => {
  const s = clampStage(p);
  const k = Math.min(Math.floor(s), NIGHT - 1);
  const t = s - k;
  const a = STAGE_RGB[k]!;
  const b = STAGE_RGB[k + 1]!;
  return { top: mixRgb(a.top, b.top, t), bottom: mixRgb(a.bottom, b.bottom, t) };
};

/** Colour of the sky at stage `p`, at a vertical position `f` (0 = top of viewport, 1 = bottom). */
export const skyColorAt = (p: number, f: number): RGB => {
  const { top, bottom } = skyAt(p);
  return mixRgb(top, bottom, Math.min(Math.max(f, 0), 1));
};

/**
 * The ink whose worst contrast across `backgrounds` is highest. Pass the sky
 * colours at the top and bottom of a text block: the sky is a vertical
 * gradient, so the worst case is at one of the two ends. `current` adds a
 * little hysteresis so text does not flicker when it sits on the boundary.
 */
export const pickInkFor = (backgrounds: readonly RGB[], current?: InkName): InkName => {
  const worst = (inkL: number): number => Math.min(...backgrounds.map((bg) => contrast(inkL, luminance(bg))));
  const onDark = worst(INK_L.light);
  const onLight = worst(INK_L.dark);
  if (current === 'dark' && onLight * 1.12 > onDark) return 'dark';
  if (current === 'light' && onDark * 1.12 > onLight) return 'light';
  return onLight >= onDark ? 'dark' : 'light';
};

/** The ink with the better contrast on a single background colour. */
export const pickInk = (bg: RGB, current?: InkName): InkName => pickInkFor([bg], current);

/** Ink for text sitting at the top of a section band (used without JavaScript). */
export const staticInkForStage = (p: number): InkName => pickInk(skyColorAt(p, 0.25));
