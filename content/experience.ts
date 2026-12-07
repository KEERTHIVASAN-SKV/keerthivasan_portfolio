/**
 * Experience entries. Facts from the previous site, the résumé and the
 * GitHub profile README. No responsibilities or numbers beyond those.
 */
import type { Link } from './types';

export interface ExperienceEntry {
  id: string;
  role: string;
  org: string;
  /** Badge text: "Internship", "Training", ... */
  kind: string;
  /** Extra detail next to the badge, e.g. "Virtual". */
  mode?: string;
  /** Human-readable period, or undefined when unknown. */
  period?: string;
  summary: string;
  tags: string[];
  link?: Link;
}

export const experience: ExperienceEntry[] = [
  {
    id: 'bluestock',
    role: 'Software Development Intern',
    org: 'Bluestock Fintech',
    kind: 'Internship',
    // The résumé lists this role as "Virtual Intern".
    mode: 'Virtual',
    period: 'June to July 2025',
    summary:
      'Contributed to an IPO tracking and stock-market analysis platform. Built React interfaces, integrated APIs, and implemented IPO listing and admin management workflows.',
    tags: ['React.js', 'React Router', 'JavaScript', 'API Integration', 'HTML/CSS'],
    link: { label: 'Read the case study', href: '/work/bluestock-ipo', external: false },
  },
  {
    id: 'bsnl',
    role: 'Telecommunications Training',
    org: 'BSNL · Rajiv Gandhi Memorial Telecom Training Center',
    kind: 'Training',
    summary:
      'A short training programme covering telecommunications infrastructure, network operations, and foundational troubleshooting concepts.',
    tags: [],
  },
];
