/**
 * "How I work" cards on the home page. Based on the values stated on the
 * previous site (clear problem-solving, honest engineering, continuous
 * learning, thoughtful interfaces). Wording is (draft).
 */

export type PrincipleIcon = 'target' | 'layout' | 'progress' | 'sprout';
export type PaperDetail = 'tape' | 'clip' | 'pin';

export interface Principle {
  title: string;
  text: string;
  icon: PrincipleIcon;
  detail: PaperDetail;
}

export const principles: Principle[] = [
  {
    title: 'Useful first.',
    text: 'Building things that solve a real problem for real people.',
    icon: 'target',
    detail: 'tape',
  },
  {
    title: 'Thoughtful interfaces.',
    text: 'Clear layouts and small details that make a product easy to use.',
    icon: 'layout',
    detail: 'clip',
  },
  {
    title: 'Honest engineering.',
    text: 'Saying plainly what is finished, what is in progress and what I’d do differently.',
    icon: 'progress',
    detail: 'pin',
  },
  {
    title: 'Always learning.',
    text: 'Picking up new tools by building with them, including generative AI and LLM integration.',
    icon: 'sprout',
    detail: 'tape',
  },
];
