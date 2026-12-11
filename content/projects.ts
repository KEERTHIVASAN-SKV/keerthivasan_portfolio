/**
 * The four projects shown on /work and their case studies (/work/[slug]).
 *
 * "The problem" uses only each project's description from the previous
 * portfolio (brief 6.8). Other details come from the résumé (RESUME.pdf) and
 * the public GitHub READMEs of each repository; `sources` lists them per
 * project. Anything still unknown is a `todo(...)` placeholder.
 */
import sportizenShot from '@assets/projects/sportizen.jpg';
import diplomatShot from '@assets/projects/diplomat.jpg';
import { todo, type Project } from './types';

const GITHUB = 'https://github.com/KEERTHIVASAN-SKV';

export const projects: Project[] = [
  {
    slug: 'sportizen',
    name: 'SportiZen',
    kind: 'Social sports platform',
    tagline: 'Connect · Play · Grow',
    summary:
      'A sports networking platform where players, coaches and organizations connect through role-based experiences and dedicated dashboards.',
    year: '2025',
    status: { kind: 'live', label: 'Live' },
    role: 'Full-stack developer',
    tags: ['React', 'Supabase', 'TypeScript'],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase (Auth, PostgreSQL, Storage)'],
    links: {
      visit: { label: 'Visit site', href: 'https://sporti-zen.vercel.app' },
      others: [{ label: 'Code on GitHub', href: `${GITHUB}/SportiZen` }],
    },
    window: {
      address: 'sporti-zen.vercel.app',
      screenshot: {
        src: sportizenShot,
        alt: 'SportiZen landing page section titled “Built for Everyone in Sports”, with cards for players, coaches and organizations.',
        caption: 'The live site, captured December 2026.',
      },
    },
    card: { paper: '#e6eedf', accent: '#3f7a5a' },
    caseStudy: {
      problem: [
        'SportiZen is a sports networking platform where players, coaches and organizations connect.',
        'Each of those groups uses the platform differently, so each gets its own role-based experience and its own dashboard.',
      ],
      built: [
        'Role-based sign-up for players, coaches and organizations (such as sports academies), each with its own dashboard.',
        'Events: organizations publish them with venue, date, eligibility and a registration deadline, and players browse and register.',
        'Athlete–coach connection requests that coaches can accept or decline.',
        'Profile verification. Players upload a college ID or sports certificate, and reviewers at an organization approve or decline it by hand. There is no OCR or AI in this flow.',
        'A sports feed with posts, likes, comments and follows, plus in-app notifications.',
        'A responsive React and TypeScript interface on top of Supabase authentication, database and storage.',
      ],
      architecture: {
        caption: 'How the parts fit together',
        steps: [
          { nodes: [{ label: 'Player dashboard' }, { label: 'Coach dashboard' }, { label: 'Organization dashboard' }] },
          { nodes: [{ label: 'React + TypeScript app', note: 'Vite, Tailwind CSS' }] },
          {
            nodes: [
              { label: 'Supabase Auth', note: 'email + password' },
              { label: 'PostgreSQL', note: 'row-level security' },
              { label: 'Supabase Storage', note: 'avatars, certificates, posters' },
            ],
          },
        ],
      },
      differently: [todo('What would you change if you rebuilt SportiZen? One or two honest sentences.')],
      status: ['Live on Vercel.', todo('Next steps for SportiZen, if any.')],
    },
    sources: [
      'Previous portfolio (summary, tags)',
      'Résumé: role-based profiles and dashboards, event registration, athlete–coach connections, verification, Supabase auth and database',
      'github.com/KEERTHIVASAN-SKV/SportiZen README: feature details, stack, live URL',
    ],
  },
  {
    slug: 'quizgen-ai',
    name: 'QuizGen AI',
    kind: 'AI-powered learning',
    tagline: 'LLM application',
    summary:
      'An AI-assisted quiz generation app integrating an LLM API to turn learning material into interactive questions.',
    year: '2025',
    status: { kind: 'built', label: 'Built' },
    role: 'Full-stack developer',
    tags: ['React', 'Tailwind CSS', 'LLM API'],
    stack: [
      'React',
      'Tailwind CSS',
      'LLM API',
      // Backend stack differs between sources, see the todo in caseStudy.status.
    ],
    links: {
      visit: { label: 'View code', href: `${GITHUB}/Quiz-Generator-app` },
    },
    window: {
      address: 'github.com/KEERTHIVASAN-SKV/Quiz-Generator-app',
      placeholder: todo('add a screenshot of QuizGen AI'),
    },
    card: { paper: '#e8e1f1', accent: '#6b4fa0' },
    caseStudy: {
      problem: [
        'QuizGen AI turns learning material into interactive questions.',
        'Rather than writing each question by hand, the app generates them through an LLM API.',
      ],
      built: [
        'Upload a PDF or paste text, then generate a quiz from it.',
        'Several quiz formats: multiple choice, true or false, short answer, or a mix.',
        'A content-parsing step that pulls key concepts out of the source material before the questions are generated.',
        'A quiz library to save, filter and retake quizzes, with a score and explanations after each attempt.',
        'A responsive React interface styled with Tailwind CSS.',
      ],
      architecture: {
        caption: 'From material to quiz',
        steps: [
          { nodes: [{ label: 'PDF upload' }, { label: 'Pasted text' }] },
          { nodes: [{ label: 'Text extraction', note: 'key concepts parsed out' }] },
          { nodes: [{ label: 'LLM API', note: 'question generation' }] },
          { nodes: [{ label: 'Quiz', note: '4 formats' }, { label: 'Results & library' }] },
        ],
      },
      differently: [todo('What would you change if you rebuilt QuizGen AI?')],
      status: [
        'Built in 2025. The code is on GitHub.',
        todo(
          'Confirm the backend stack. The GitHub README lists Node.js, Express and MongoDB with the Groq API, while the résumé lists Python and FastAPI.',
        ),
      ],
    },
    sources: [
      'Previous portfolio (summary)',
      'Résumé: PDF or text input, multiple quiz formats, quiz management, content-parsing pipeline, React + Tailwind CSS',
      'github.com/KEERTHIVASAN-SKV/Quiz-Generator-app README: quiz types, library, results',
    ],
  },
  {
    slug: 'diplomat',
    name: 'DIPLOMAT',
    kind: 'AI validation concept',
    tagline: 'Contract-based agent validation',
    summary:
      'A developing validation gateway concept using machine-checkable contracts to verify outputs from insurance AI agents. Implementation is ongoing.',
    year: '2026',
    status: { kind: 'in-development', label: 'In development' },
    role: 'Developer',
    tags: ['Python', 'FastAPI', 'Pydantic'],
    stack: ['Python', 'FastAPI', 'Pydantic', 'TypeScript (dashboard)'],
    links: {
      visit: { label: 'View code', href: `${GITHUB}/DIPLOMAT` },
    },
    window: {
      // Where the screenshot was taken. The deployed dashboard is not linked because its
      // backend is not running (POST /api/run returned 503 in December 2026).
      address: 'diplomat-flax.vercel.app',
      screenshot: {
        src: diplomatShot,
        alt: 'DIPLOMAT dashboard with three demo claim scenarios, a claim snapshot and the agent pipeline from intake to settlement.',
        caption: 'The demo dashboard with mock claim data, captured December 2026.',
      },
    },
    card: { paper: '#f3e6d4', accent: '#a5612b' },
    caseStudy: {
      problem: [
        'When AI agents handle insurance work, their outputs need checking before anything else relies on them.',
        'DIPLOMAT is a validation gateway concept that verifies those outputs against machine-checkable contracts. Implementation is ongoing.',
      ],
      built: [
        'A contract-enforcement gateway that sits between AI agents and checks each handoff against machine-checkable contracts, so incomplete, contradictory or unsupported data does not travel further down the workflow.',
        'Gate 1, VERITAS, checks the intake: bill line items must add up to the total, dates and patient names must match across documents, and extracted values must appear in the source.',
        'Gate 2, DIPLOMAT, checks the adjudication: every deduction must cite a policy clause, each deduction is recomputed independently, and the payable amount must equal the bill total minus deductions.',
        'When a check fails, the gate returns structured feedback so the agent can retry. Claims that still fail can be escalated to a human.',
        'Pydantic models for the data, a FastAPI backend, and a dashboard that runs demo scenarios on mock data.',
      ],
      architecture: {
        caption: 'The demo pipeline, as designed. Implementation is ongoing.',
        steps: [
          { nodes: [{ label: 'Medical documents', note: 'bill, discharge summary, policy' }] },
          { nodes: [{ label: 'IntakeAgent', note: 'LLM' }] },
          { nodes: [{ label: 'Gate 1: VERITAS', note: 'input checks' }], loop: 'fails → structured feedback → retry' },
          { nodes: [{ label: 'PolicyEngine', note: 'deterministic rules' }] },
          { nodes: [{ label: 'AdjudicatorAgent', note: 'LLM' }] },
          { nodes: [{ label: 'Gate 2: DIPLOMAT', note: 'calculation checks' }], loop: 'fails → structured feedback → retry' },
          { nodes: [{ label: 'Settlement' }, { label: 'Human review' }] },
        ],
      },
      differently: [todo('Leave this until DIPLOMAT is further along, or note an early lesson.')],
      status: [
        'In development. Implementation is ongoing.',
        'The current focus is insurance claim processing: rule validation, cross-agent consistency checks and human escalation for exceptions.',
        'It started as a hackathon project.',
      ],
    },
    sources: [
      'Previous portfolio (summary, status, tags)',
      'Résumé: validation layer between agents, insurance claim processing, rule validation, consistency checks, human escalation',
      'github.com/KEERTHIVASAN-SKV/DIPLOMAT README: gates, checks, retry loop, pipeline, hackathon origin',
    ],
  },
  {
    slug: 'bluestock-ipo',
    name: 'Bluestock IPO Platform',
    kind: 'Fintech product',
    tagline: 'Market intelligence',
    summary:
      'Worked on an IPO tracking and stock-market analysis platform, including public IPO listings, offer-document access, and admin IPO management workflows.',
    year: '2025',
    status: { kind: 'internship', label: 'Internship' },
    role: 'Software Development Intern',
    tags: ['React', 'REST API integration', 'JavaScript'],
    stack: ['React.js', 'React Router', 'JavaScript', 'REST APIs (Django REST Framework)', 'PostgreSQL'],
    links: {
      visit: { label: 'Visit Bluestock', href: 'https://bluestock.in/' },
    },
    window: {
      address: 'bluestock.in',
      placeholder: todo('add a screenshot of your Bluestock work (only screens you are allowed to share)'),
    },
    card: { paper: '#dde7f1', accent: '#2f5f8f' },
    caseStudy: {
      problem: [
        'The platform tracks IPOs and supports stock-market analysis.',
        'Visitors need to browse IPO listings and open the offer documents, and admins need a way to add and manage those listings.',
      ],
      built: [
        'Public IPO listing pages, built in React.',
        'Access to each listing’s offer documents (RHP and DRHP).',
        'Admin workflows to add, edit and remove IPO listings: the “Manage IPO” area.',
        'Wiring the front end to the platform’s REST APIs, including sign-in and role-based access.',
      ],
      architecture: {
        caption: 'How the platform is put together',
        steps: [
          { nodes: [{ label: 'Public pages', note: 'IPO listings, documents' }, { label: 'Admin', note: 'Manage IPO' }] },
          { nodes: [{ label: 'React + React Router front end' }] },
          { nodes: [{ label: 'REST API', note: 'Django REST Framework, JWT sign-in, admin-only writes' }] },
          { nodes: [{ label: 'PostgreSQL' }] },
        ],
      },
      differently: [todo('What would you do differently on this internship project?')],
      status: ['Built during my internship at Bluestock Fintech, June to July 2025.'],
    },
    sources: [
      'Previous portfolio (summary, experience description, tags)',
      'GitHub profile README: IPO listing interfaces, API integration, RHP/DRHP documents, Manage IPO',
      'Résumé: virtual internship, React.js, React Router, Django REST Framework, PostgreSQL, authentication, role-based access',
      'github.com/KEERTHIVASAN-SKV/Bluestock_Intern README: admin add/edit/delete, JWT, admin-only writes',
    ],
  },
];

export const getProject = (slug: string): Project | undefined => projects.find((p) => p.slug === slug);

/** The project after `slug`, wrapping around, for the "Next project" link. */
export const getNextProject = (slug: string): Project => {
  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];
  if (!next) throw new Error(`No projects defined`);
  return next;
};
