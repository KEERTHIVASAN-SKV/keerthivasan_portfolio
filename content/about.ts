/**
 * About section. The story uses only facts from the previous site's About and
 * Experience sections, as the brief asks (6.3). It is (draft).
 */
// Head-to-chest crop of src/assets/photos/profile.png (the original is kept for re-cropping).
import portrait from '@assets/photos/portrait.jpg';
import { todo, type Photo, type Todo } from './types';

export const about = {
  // (draft) 83 words.
  story: [
    'I’m a B.Tech Information Technology student at Loyola ICAM College of Engineering and Technology in Chennai. I like working across the stack: shaping interfaces, connecting APIs and designing data-backed features.',
    'My recent work spans fintech product development, collaborative platforms and experiments with LLM-powered tools. In June and July 2025 I interned at Bluestock Fintech, building React interfaces and admin workflows for an IPO tracking platform.',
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
 * Photo collage, 1 to 3 items. The first sits in the tall frame on the left;
 * the second and third are stacked on the right in landscape (4:3) frames.
 * Replace a placeholder with `{ src: importedImage, alt: '...', caption: '...' }`.
 * `focus` sets which part of the photo stays in view when it is cropped.
 */
export const photos: Array<Photo | Todo> = [
  {
    src: portrait,
    alt: 'Portrait of Keerthivasan S',
    caption: 'that’s me',
    focus: '50% 18%',
  },
  todo('add a photo (event, work or hobby)'),
  todo('add one more photo'),
];

/**
 * Certifications. Hidden for now, as the brief asks (3.9); set `enabled: true`
 * to show them. The three titles are copied exactly from the résumé; issuers
 * and dates are not on the résumé, so they are left out rather than guessed.
 */
export const certifications = {
  enabled: false,
  title: 'Certifications',
  items: ['MATLAB Onramp', 'Statistics Essentials with Python', 'CompTIA Network+: Ports & Protocols'],
} as const;
