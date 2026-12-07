/**
 * Shared content types.
 *
 * Everything the site says lives in /content. Components only render it.
 * To mark something you still need to fill in, use `todo('...')`: it renders
 * as a clearly marked "TODO(owner)" note so it can't be mistaken for real copy.
 * Search the repo for `todo(` to find every open placeholder.
 */
import type { ImageMetadata } from 'astro';

export interface Todo {
  readonly todo: string;
}

/** Copy that is either real text or a marked placeholder. */
export type Text = string | Todo;

export const todo = (note: string): Todo => ({ todo: note });

export const isTodo = (value: unknown): value is Todo =>
  typeof value === 'object' && value !== null && 'todo' in value;

export interface Link {
  label: string;
  href: string;
  /** Opens in a new tab with rel="noopener". Defaults to true for http(s) links. */
  external?: boolean;
}

export interface Photo {
  src: ImageMetadata;
  alt: string;
  /** Short handwritten caption under the photo. */
  caption?: string;
  /** CSS object-position for the crop, e.g. "50% 20%". */
  focus?: string;
}

export type ProjectStatusKind = 'live' | 'built' | 'in-development' | 'internship';

export interface ProjectStatus {
  kind: ProjectStatusKind;
  label: string;
}

/** One box in an architecture sketch. */
export interface FlowNode {
  label: string;
  note?: string;
}

/** One row of an architecture sketch. Nodes in the same row sit side by side. */
export interface FlowStep {
  nodes: FlowNode[];
  /** Optional annotation drawn as a loop arrow back into this step. */
  loop?: string;
}

export interface Screenshot {
  src: ImageMetadata;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  name: string;
  /** Short category, e.g. "Social sports platform". */
  kind: string;
  /** Small label shown on the folder card, e.g. "Connect · Play · Grow". */
  tagline: string;
  /** One line used on /work and as the meta description of the case study. */
  summary: string;
  year: string;
  status: ProjectStatus;
  role: Text;
  /** Short list of tags for the /work page. */
  tags: string[];
  /** Fuller stack list for the case study facts strip. */
  stack: string[];
  links: {
    /** The "Visit" action on /work: live site if there is one, otherwise code. */
    visit: Link;
    others?: Link[];
  };
  window: {
    /** Text in the fake address bar of the browser frame. */
    address: string;
    screenshot?: Screenshot;
    /** Shown instead of a screenshot until one exists. */
    placeholder?: Todo;
  };
  /** Colours of this project's index card in the home page folder. */
  card: { paper: string; accent: string };
  caseStudy: {
    problem: Text[];
    built: Text[];
    architecture?: { caption: string; steps: FlowStep[] };
    differently: Text[];
    status: Text[];
  };
  /**
   * Where each fact came from, so the owner can audit the copy.
   * Not rendered on the site.
   */
  sources: string[];
}
