export interface CodingProject {
  id: string;
  title: string;
  repo: string;
  description: string;
  tech: string[];
  github?: string;
  website?: string;
  language?: string;
  featured?: boolean;
  /** Optional real site frame (best crop). Falls back to design mock. */
  frame?: string;
  /** Extra bullets shown on the project card */
  highlights?: string[];
  /** One-line impact / outcome */
  impact?: string;
  /** Design tokens for generated preview when no frame */
  preview: ProjectPreviewTheme;
  /** /coding/work grouping. Falls back to WORK_META for the original entries. */
  kind?: WorkKind;
  /** Who it was built for, when it was client work. */
  client?: string;
  /** Year or range, only where known. */
  year?: string;
}

export type WorkKind = 'client' | 'product' | 'experiment';

export interface ProjectPreviewTheme {
  bg: string;
  accent: string;
  text: string;
  muted: string;
  eyebrow: string;
  headline: string;
  sub: string;
  /** mock UI variant */
  layout: 'editorial' | 'dashboard' | 'corp' | 'utility' | 'app' | 'erp';
}

export const GITHUB_USER = 'RaghavSobti37';

/** GitHub linguist-style language colors */
export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  'Node.js': '#339933',
  Shell: '#89e051',
};

export function languageColor(lang?: string): string {
  if (!lang) return '#8b949e';
  return LANGUAGE_COLORS[lang] ?? '#8b949e';
}

export const codingProjects: CodingProject[] = [
  {
    id: 'tsc',
    title: 'The Shakti Collective',
    repo: 'TSC-Website',
    description:
      'Modern, visually-driven web application utilizing Next.js for server-side rendering and performance — bridging cinematic art with web technology.',
    tech: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com/RaghavSobti37/TSC-Website',
    website: 'https://theshakticollective.in',
    language: 'TypeScript',
    featured: true,
    frame: '/project-frames/tsc.jpg',
    impact: 'High-bitrate video backgrounds and interactive UI for cultural storytelling.',
    highlights: [
      'SSR + performance-focused Next.js',
      'Video backgrounds + interactive UI',
      'Mobile-first Tailwind architecture',
    ],
    preview: {
      bg: '#0a0606',
      accent: '#b64d26',
      text: '#ffecd1',
      muted: '#8a6a55',
      eyebrow: 'ARTIST DEVELOPMENT · ACADEMY',
      headline: 'Culture-first\nIP & learning',
      sub: 'Courses · storytelling · community',
      layout: 'editorial',
    },
  },
  {
    id: 'coreknot',
    title: 'CoreKnot',
    repo: 'Coreknot',
    description:
      'Ops dashboard for tasks, attendance, inbox, and team context — a productivity product tying business info to user actions.',
    tech: ['React', 'Clerk', 'Product Systems'],
    github: 'https://github.com/RaghavSobti37/Coreknot',
    website: 'https://tsccoreknot.com',
    language: 'JavaScript',
    featured: true,
    frame: '/project-frames/coreknot.png',
    impact: 'Shipped workspace modules and flows for real studio workflows.',
    highlights: [
      'Tasks, attendance, inbox, team context',
      'Workspace modules for studio ops',
      'Business info tied to user actions',
    ],
    preview: {
      bg: '#0c1210',
      accent: '#126d5e',
      text: '#e8f5f1',
      muted: '#6a8f85',
      eyebrow: 'PRODUCTIVITY · OPS',
      headline: 'Tasks that\ntie the core',
      sub: 'Boards · flows · business context',
      layout: 'dashboard',
    },
  },
  {
    id: 'photo-cleaner',
    title: 'Photo Cleaner',
    repo: 'photo-cleaner-app',
    description:
      'Private browser utility that groups duplicate and visually similar photos, then downloads the best selections as a ZIP.',
    tech: ['JavaScript', 'Browser APIs', 'Image Utilities'],
    github: 'https://github.com/RaghavSobti37/photo-cleaner-app',
    website: 'https://photo-cleaner-app.vercel.app',
    language: 'JavaScript',
    featured: true,
    frame: '/project-frames/photo-cleaner.png',
    preview: {
      bg: '#111318',
      accent: '#ff4b4b',
      text: '#fafafa',
      muted: '#8b919a',
      eyebrow: 'PRIVATE · MEDIA',
      headline: 'Clean photo\nlibraries fast',
      sub: 'Dedupe · compare · download',
      layout: 'utility',
    },
  },
  {
    id: 'auto-mailer',
    title: 'Auto Mailer',
    repo: 'Auto-Mailer',
    description:
      'Private, local-only email workspace. Contact data and operational records stay on the operator’s computer.',
    tech: ['JavaScript', 'Local MongoDB', 'Email Automation'],
    website: 'https://auto-mailer-blue.vercel.app',
    language: 'JavaScript',
    featured: true,
    frame: '/project-frames/auto-mailer.jpg',
    preview: {
      bg: '#0b0f1a',
      accent: '#3b82f6',
      text: '#eef2ff',
      muted: '#7c8db5',
      eyebrow: 'OUTREACH · AUTOMATION',
      headline: 'Mail that\nruns itself',
      sub: 'Sequences · status · follow-ups',
      layout: 'dashboard',
    },
  },
  {
    id: 'resume-gen',
    title: 'Resume Generator',
    repo: 'Resume-Generator',
    description:
      'Connects a GitHub account, ranks projects against a role and generates a structured, printable resume without requiring account setup.',
    tech: ['React', 'GitHub API', 'Local Drafts'],
    github: 'https://github.com/RaghavSobti37/Resume-Generator',
    website: 'https://client-phi-ten-24.vercel.app',
    language: 'JavaScript',
    featured: true,
    frame: '/project-frames/resume-gen.png',
    preview: {
      bg: '#f4f1ea',
      accent: '#111111',
      text: '#111111',
      muted: '#6b6560',
      eyebrow: 'GITHUB → RESUME',
      headline: 'AI resume\nfrom your repos',
      sub: 'Import · rewrite · export',
      layout: 'app',
    },
  },
  {
    id: 'balaji',
    title: 'Kishor Bhamare Infrastructure',
    repo: 'balaji-infra',
    description:
      'Corporate site for a civil infrastructure contractor — services, lead-focused presentation.',
    tech: ['HTML', 'CSS', 'Vercel'],
    github: 'https://github.com/RaghavSobti37/balaji-infra',
    website: 'https://www.kishorbhamareinfra.com',
    language: 'HTML',
    frame: '/project-frames/balaji.jpg',
    impact: 'Lead-focused corporate site for heavy civil infrastructure.',
    highlights: ['Hero-led storytelling', 'Services + partnerships CTA', 'Deployed on Vercel'],
    preview: {
      bg: '#1a1c1e',
      accent: '#c4a35a',
      text: '#f5f2eb',
      muted: '#9a958c',
      eyebrow: 'HEAVY CIVIL · NASHIK',
      headline: 'Infrastructure\nthat lasts',
      sub: 'Roads · engineering · leads',
      layout: 'corp',
    },
  },
  {
    id: 'shrim',
    title: 'Shrim Exports',
    repo: 'shrim-exports-website',
    description:
      'Responsive export-business website with product communication and modern presentation.',
    tech: ['React', 'TypeScript', 'Vercel'],
    github: 'https://github.com/RaghavSobti37/shrim-exports-website',
    website: 'https://www.shrimexport.com',
    language: 'TypeScript',
    frame: '/project-frames/shrim.jpg',
    impact: 'Export-business site that turns product story into inquiries.',
    highlights: ['Catalog + quote flow', 'Trust-forward layout', 'Responsive React build'],
    preview: {
      bg: '#0e1621',
      accent: '#1e90ff',
      text: '#f0f6ff',
      muted: '#7a8fa8',
      eyebrow: 'EXPORTS · TRADE',
      headline: 'Global products.\nClear story.',
      sub: 'Catalog · trust · contact',
      layout: 'corp',
    },
  },
  {
    id: 'destiny',
    title: 'Destiny Global',
    repo: 'destiny-global',
    description:
      'Business website with service storytelling, lead capture and polished presentation.',
    tech: ['React', 'JavaScript', 'Lead Gen'],
    github: 'https://github.com/RaghavSobti37/destiny-global',
    website: 'https://www.destinnyglobal.com',
    language: 'JavaScript',
    frame: '/project-frames/destiny.jpg',
    impact: 'Service storytelling site built to capture inbound leads.',
    highlights: ['Clear service narrative', 'Lead capture paths', 'Polished presentation'],
    preview: {
      bg: '#0a1628',
      accent: '#fcb040',
      text: '#ffffff',
      muted: '#8aa0bf',
      eyebrow: 'SERVICES · LEADS',
      headline: 'Grow with\nDestiny Global',
      sub: 'Story · services · capture',
      layout: 'corp',
    },
  },
  {
    id: 'kalla',
    title: 'House of Kalaa',
    repo: 'House-Of-Kalla',
    description: 'Brand / product web experience — crafted interface and visual presentation.',
    tech: ['HTML', 'CSS', 'Vercel'],
    github: 'https://github.com/RaghavSobti37/House-Of-Kalla',
    website: 'https://www.houseofkalaa.studio',
    language: 'HTML',
    frame: '/project-frames/kalla.jpg',
    preview: {
      bg: '#1c1410',
      accent: '#d4a574',
      text: '#f7efe6',
      muted: '#a89078',
      eyebrow: 'CRAFT · HOME',
      headline: 'Where craft\nbecomes home',
      sub: 'Objects · ritual · space',
      layout: 'editorial',
    },
  },
  {
    id: 'ekors',
    title: 'ERP System for EKORS',
    repo: 'Ekors-ERP',
    description:
      'Full-stack system with Role-Based Access Control for tiered permissions, secure token auth, and modular schemas for automated quotation and ticket tracking.',
    tech: ['Next.js', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    github: 'https://github.com/RaghavSobti37/Ekors-ERP',
    language: 'JavaScript',
    impact: 'Dynamic management interfaces for real-time CRUD on client and inventory data.',
    highlights: [
      'RBAC for User / Admin / Super-Admin',
      'Token-based auth + modular schemas',
      'Quotations, tickets, inventory CRUD',
    ],
    preview: {
      bg: '#0f1419',
      accent: '#22c55e',
      text: '#ecfdf5',
      muted: '#6b7f74',
      eyebrow: 'ERP · QUOTES · TICKETS',
      headline: 'Ops console\nfor the team',
      sub: 'Admin · REST · MongoDB',
      layout: 'erp',
    },
  },
  {
    id: 'woteat',
    title: 'woTeaT',
    repo: 'woTeaT',
    description:
      'Food decision app — recommends what to eat from preferences, randomness and light interaction.',
    tech: ['JavaScript', 'Vercel', 'Web App'],
    website: 'https://woteat.vercel.app',
    language: 'JavaScript',
    frame: '/project-frames/woteat.jpg',
    preview: {
      bg: '#14110f',
      accent: '#ef4444',
      text: '#fff7ed',
      muted: '#a8a29e',
      eyebrow: 'PWA · FOOD',
      headline: 'What should\nwe eat?',
      sub: 'Prefs · random · decide',
      layout: 'app',
    },
  },
];

/** /coding/work grouping for the original entries above (kept separate so those entries stay untouched). */
export const WORK_META: Record<string, Pick<CodingProject, 'kind' | 'client' | 'year'>> = {
  tsc: { kind: 'client', client: 'The Shakti Collective', year: '2025 to now' },
  shrim: { kind: 'client', client: 'Shrim Exports' },
  destiny: { kind: 'client', client: 'Destiny Global' },
  balaji: { kind: 'client', client: 'Kishor Bhamare Infrastructure, Nashik' },
  kalla: { kind: 'client', client: 'House of Kalaa' },
  coreknot: { kind: 'product', client: 'The Shakti Collective' },
  ekors: { kind: 'product', client: 'EKORS', year: '2025' },
  'auto-mailer': { kind: 'product' },
  'resume-gen': { kind: 'product' },
  'photo-cleaner': { kind: 'product' },
  woteat: { kind: 'product' },
};

/** Projects shown only on /coding/work (the /coding page and its counts keep using codingProjects). */
export const moreCodingProjects: CodingProject[] = [
  {
    id: 'dattadham',
    title: 'Shri Kshetra Dattadham',
    repo: 'Dattdham',
    kind: 'client',
    client: 'Shri Kshetra Dattadham, Nashik',
    year: '2026',
    description:
      'Official English and Hindi website for Shri Kshetra Dattadham, Govardhan, Nashik, with a participation form and a private admin view of responses.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Vercel Functions', 'Vercel Blob'],
    github: 'https://github.com/RaghavSobti37/Dattdham',
    website: 'https://www.dattadhampeeth.com',
    language: 'HTML',
    highlights: [
      'Lead form saved to Vercel Blob, or Postgres when configured',
      'Duplicate and spam filtering on submissions',
      'Admin page with CSV export of responses',
    ],
    preview: {
      bg: '#1a120b',
      accent: '#e0892f',
      text: '#fbefdc',
      muted: '#a88f73',
      eyebrow: 'GOVARDHAN · NASHIK',
      headline: 'A resolve born\nfrom service',
      sub: 'Seva · darshan · sankalp',
      layout: 'editorial',
    },
  },
  {
    id: 'gauganga',
    title: 'Gau GanGa',
    repo: 'GauGanGa',
    kind: 'client',
    client: 'A Dattadham initiative',
    year: '2026',
    description:
      'Official website for Gau GanGa, a Dattadham initiative for compassionate gau-seva, soil health and community practice.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    github: 'https://github.com/RaghavSobti37/GauGanGa',
    website: 'https://gau-gan-ga.vercel.app',
    language: 'HTML',
    preview: {
      bg: '#0f2621',
      accent: '#5fb49c',
      text: '#eef7f2',
      muted: '#7fa397',
      eyebrow: 'GAU-SEVA · SOIL · COMMUNITY',
      headline: 'Care for\nevery life',
      sub: 'Flow goodness forward',
      layout: 'editorial',
    },
  },
  {
    id: 'rohit-sobti',
    title: 'Rohit Sobti',
    repo: 'rohit-sobti-personal-website',
    kind: 'client',
    client: 'Personal site',
    description:
      'Personal website for Rohit Sobti, who works across music, films, artists, brands and culture to develop artists, create and monetise IP, and build cultural businesses.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    github: 'https://github.com/RaghavSobti37/rohit-sobti-personal-website',
    website: 'https://rohit-sobti-personal-website.vercel.app',
    language: 'HTML',
    preview: {
      bg: '#f7f3ec',
      accent: '#b64d26',
      text: '#1a1714',
      muted: '#7a7068',
      eyebrow: 'ARTISTS · IP · CULTURE',
      headline: 'Developing\nartists',
      sub: 'IP · cultural businesses',
      layout: 'editorial',
    },
  },
  {
    id: 'havells-review',
    title: 'mYOUsic Review App',
    repo: 'artist-spotlight-hub',
    kind: 'product',
    client: 'Havells mYOUsic',
    description:
      'Live song-review web app for Havells mYOUsic performances. Reviewers submit their reviews while an admin page runs the live song queue.',
    tech: ['Web app', 'Live queue', 'Vercel'],
    preview: {
      bg: '#0b0d1c',
      accent: '#e11d48',
      text: '#f5f5ff',
      muted: '#8086a8',
      eyebrow: 'LIVE · REVIEWS',
      headline: 'Score every\nperformance',
      sub: 'Reviews · queue · admin',
      layout: 'dashboard',
    },
  },
  {
    id: 'cold-email-outreach',
    title: 'Cold Email Outreach',
    repo: 'cold-email-outreach',
    kind: 'product',
    description:
      'Daily, dedup-safe outreach system for finding jobs and freelance projects by email: link-rich HTML emails, a tracker that never emails anyone twice, bounce suppression and a local stats dashboard.',
    tech: ['Python', 'Gmail', 'Scheduled tasks', 'CSV tracker'],
    github: 'https://github.com/RaghavSobti37/cold-email-outreach',
    language: 'Python',
    highlights: [
      'Never emails anyone twice: tracker, cool-down and sent-mail check',
      'MX/DNS checks and a bounce sweep keep bounces near zero',
      'Localhost dashboard: sends, replies and per-track performance',
    ],
    preview: {
      bg: '#0d1117',
      accent: '#f35f0e',
      text: '#f2efe8',
      muted: '#7d8590',
      eyebrow: 'OUTREACH · 07:30 IST DAILY',
      headline: 'Leads in,\nno repeats',
      sub: 'Find · send · follow up',
      layout: 'dashboard',
    },
  },
  {
    id: 'cine-clock',
    title: 'Cine Clock',
    repo: 'cine_clock',
    kind: 'product',
    description:
      'Timezone and schedule utility made so NYFA classmates could track class timings across locations.',
    tech: ['JavaScript', 'Vercel'],
    github: 'https://github.com/RaghavSobti37/cine_clock',
    language: 'JavaScript',
    preview: {
      bg: '#101014',
      accent: '#facc15',
      text: '#fafaf5',
      muted: '#8a8a90',
      eyebrow: 'NYFA · TIMEZONES',
      headline: 'Class time,\nanywhere',
      sub: 'Zones · schedule · utility',
      layout: 'utility',
    },
  },
  {
    id: 'raghav-ide',
    title: 'RaghavIDE',
    repo: 'raghavIDE',
    kind: 'experiment',
    description:
      'Agent hub and browser-based IDE experiment combining routing, MCP-style tools and workstation workflows.',
    tech: ['JavaScript', 'Node.js', 'MCP'],
    github: 'https://github.com/RaghavSobti37/raghavIDE',
    language: 'JavaScript',
    preview: {
      bg: '#0b0b0d',
      accent: '#235cb9',
      text: '#eef2ff',
      muted: '#6b7280',
      eyebrow: 'AGENTS · DEV TOOLS',
      headline: 'One hub\nfor agents',
      sub: 'Routing · tools · IDE',
      layout: 'app',
    },
  },
  {
    id: 'file-convertor',
    title: 'Universal File Convertor',
    repo: 'Universal-File-Convertor',
    kind: 'experiment',
    description:
      'File-conversion utility exploring format conversion workflows, large files and parallel processing.',
    tech: ['TypeScript', 'Next.js', 'Tailwind CSS', 'Python'],
    github: 'https://github.com/RaghavSobti37/Universal-File-Convertor',
    language: 'TypeScript',
    preview: {
      bg: '#0c1322',
      accent: '#38bdf8',
      text: '#e8f4ff',
      muted: '#7891ad',
      eyebrow: 'FILES · PARALLEL',
      headline: 'Any format\nin, out',
      sub: 'Convert · batch · ship',
      layout: 'utility',
    },
  },
  {
    id: 'huff-puff',
    title: 'Huff Puff Website',
    repo: 'huff-puff-website',
    kind: 'experiment',
    description:
      'Brand website prototype with animated sections and a small Express server, built for quick web presentation experiments.',
    tech: ['React', 'Vite', 'Framer Motion', 'Express'],
    github: 'https://github.com/RaghavSobti37/huff-puff-website',
    language: 'JavaScript',
    preview: {
      bg: '#1b0f14',
      accent: '#f472b6',
      text: '#fff1f6',
      muted: '#a8879a',
      eyebrow: 'BRAND · PROTOTYPE',
      headline: 'Huff, puff,\nlaunch',
      sub: 'Motion · story · site',
      layout: 'corp',
    },
  },
  {
    id: 'chess-ai',
    title: 'Chess AI',
    repo: 'Chess-AI-Project',
    kind: 'experiment',
    description: 'Chess AI exploring search, game logic and decision making.',
    tech: ['Python', 'Game AI', 'Search'],
    github: 'https://github.com/RaghavSobti37/Chess-AI-Project',
    language: 'Python',
    preview: {
      bg: '#141210',
      accent: '#d6b27c',
      text: '#f6efe3',
      muted: '#948a7c',
      eyebrow: 'PYTHON · SEARCH',
      headline: 'Think\nmoves ahead',
      sub: 'Minimax · eval · play',
      layout: 'app',
    },
  },
];

/** Small or early builds kept in the data but not shown on the site. */
const HIDDEN = new Set(['cine-clock', 'raghav-ide', 'file-convertor', 'huff-puff', 'chess-ai', 'cold-email-outreach']);

/** Every project shown on /coding/work, with its grouping resolved. */
export const allCodingProjects: (CodingProject & { kind: WorkKind })[] = [...codingProjects, ...moreCodingProjects]
  .filter((p) => !HIDDEN.has(p.id))
  .map((p) => ({ ...WORK_META[p.id], ...p, kind: p.kind ?? WORK_META[p.id]?.kind ?? 'experiment' }));
