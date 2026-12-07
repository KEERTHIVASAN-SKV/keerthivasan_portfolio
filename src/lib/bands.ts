/**
 * Home page sections in order, with the sky stage each one sits on.
 *
 * Each section also gets a static colour band (used without JavaScript): it
 * runs from its own stage's top colour to the next section's, so the bands
 * join up into one continuous dusk-to-night gradient down the page.
 */
import { NIGHT, pickInk, rgbToHex, skyAt, type InkName } from './sky';

export const HOME_SECTIONS = [
  { id: 'top', stage: 0 },
  { id: 'how-i-work', stage: 1 },
  { id: 'about', stage: 1.5 },
  { id: 'experience', stage: 2 },
  { id: 'toolkit', stage: 3 },
  { id: 'contact', stage: NIGHT },
] as const;

export type HomeSectionId = (typeof HOME_SECTIONS)[number]['id'];

export interface Band {
  stage: number;
  top: string;
  bottom: string;
  /** Ink for text near the top of the section. */
  ink: InkName;
  /** Inline style with the band colours, for the no-JS fallback. */
  style: string;
}

export const bandFor = (id: HomeSectionId): Band => {
  const index = HOME_SECTIONS.findIndex((s) => s.id === id);
  const section = HOME_SECTIONS[index]!;
  const next = HOME_SECTIONS[index + 1];
  const topRgb = skyAt(section.stage).top;
  const bottomRgb = next ? skyAt(next.stage).top : skyAt(section.stage).bottom;
  const top = rgbToHex(topRgb);
  const bottom = rgbToHex(bottomRgb);
  return {
    stage: section.stage,
    top,
    bottom,
    ink: pickInk(topRgb),
    style: `--band-top:${top};--band-bottom:${bottom}`,
  };
};
