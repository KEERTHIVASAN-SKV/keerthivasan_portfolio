/**
 * Site-wide identity, links and short copy.
 * Lines marked (draft) are suggestions waiting for the owner's review.
 */

export const site = {
  url: 'https://keerthivasanportfolio.vercel.app',
  name: 'Keerthivasan S',
  firstName: 'Keerthivasan',
  title: 'Keerthivasan S — Software Engineer',
  description:
    'Keerthivasan S — Software engineer building thoughtful web products and practical AI-powered tools.',
  location: 'Chennai, India',
  email: 'keerthivasan.skv1506@gmail.com',
  /** Shown in the green-dot pill at the top left of the home page. */
  status: 'Open to software engineering roles',
  links: {
    github: 'https://github.com/KEERTHIVASAN-SKV',
    linkedin: 'https://www.linkedin.com/in/keerthivasan-sk',
    resume: '/RESUME.pdf',
  },
  /** Browser UI colour: dusk on the home page, night on the work pages. */
  themeColor: { dusk: '#8693b3', night: '#0b0e1f' },
  ogImage: { src: '/og.png', width: 1200, height: 630, alt: 'Keerthivasan S, software engineer. Full-stack and AI engineering, from Chennai.' },
} as const;

export const hero = {
  /** Small handwritten note above the headline. */
  note: 'hi, I’m Keerthivasan',
  headline: 'I build software people actually use.', // (draft)
  subline: 'Full-stack and AI engineering, from Chennai.', // (draft)
  resumeLabel: 'View résumé',
  folderLabel: 'View my work',
} as const;

export const sections = {
  principles: {
    eyebrow: 'How I work',
    title: 'What I care about when I build.', // (draft)
  },
  about: {
    eyebrow: 'About',
    title: 'The longer version.', // (draft)
  },
  experience: {
    eyebrow: 'Experience',
    title: 'Where I’ve learned so far.', // (draft)
  },
  toolkit: {
    eyebrow: 'Toolkit',
    title: 'What I build with.', // (draft)
    workLink: 'See where I’ve used them',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Have something in mind? Let’s talk.', // (draft)
    lede: 'Email is the easiest way to reach me.', // (draft)
    postcardTitle: 'Say hello', // (draft)
    postcardText: 'Questions about a project, a role or something I’ve built are all welcome.', // (draft)
  },
} as const;

export const workPage = {
  title: 'Selected work',
  lede: 'Four projects from 2025 and 2026, each marked with where it stands today.', // (draft)
  emptySlot: 'next build in progress…',
  emptySlotLink: 'Follow along on GitHub',
} as const;
