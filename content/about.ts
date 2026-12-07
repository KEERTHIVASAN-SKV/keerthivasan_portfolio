/**
 * About section. Facts come from the previous site, the résumé (RESUME.pdf)
 * and the GitHub profile README. The story is (draft).
 */
// Head-and-shoulders crop of src/assets/photos/profile.png (the original is kept for re-cropping).
import portrait from '@assets/photos/portrait.jpg';
import { todo, type Photo, type Todo } from './types';

export const about = {
  story: [
    'I’m a final-year B.Tech Information Technology student at Loyola ICAM College of Engineering and Technology in Chennai. I like working across the stack: shaping interfaces, connecting APIs and designing data-backed features.',
    'I interned at Bluestock Fintech on an IPO tracking platform, and I’ve built with LLMs, from a quiz generator to a validation layer for AI agents that I’m still building. Lately I’m most interested in making LLM-powered systems reliable.',
    'I try to solve problems clearly, say plainly what’s finished and what isn’t, and keep learning by building.',
  ],
  signature: 'Keerthivasan',
  education: {
    label: 'Education',
    degree: 'B.Tech, Information Technology',
    school: 'LICET, Chennai',
    schoolFull: 'Loyola ICAM College of Engineering and Technology',
    years: '2023 to 2027',
  },
} as const;

/**
 * Photo collage, 2 to 3 items. Replace a placeholder with
 * `{ src: importedImage, alt: '...', caption: '...' }`.
 */
export const photos: Array<Photo | Todo> = [
  {
    src: portrait,
    alt: 'Portrait of Keerthivasan S',
    caption: 'that’s me',
  },
  todo('add a personal photo (for example at an event, at work or doing a hobby)'),
  todo('add one more photo'),
];

/**
 * Certifications, taken from the résumé. Set `enabled: false` to hide the block.
 * Titles are copied exactly; issuers and dates are not on the résumé, so they
 * are left out rather than guessed.
 */
export const certifications = {
  enabled: true,
  title: 'Certifications',
  items: ['MATLAB Onramp', 'Statistics Essentials with Python', 'CompTIA Network+: Ports & Protocols'],
} as const;
