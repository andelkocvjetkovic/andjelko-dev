export const site = {
  name: 'Andjelko Cvjetkovic',
  role: 'Product Engineer',
  workAuth: 'Remote · EU work authorization (Croatian citizen) · CET',
  email: 'andjelko.cvjetkovic@gmail.com',
  github: 'https://github.com/andelkocvjetkovic',
  linkedin: 'https://www.linkedin.com/in/andjelkocvjetkovic/',
  resumePdf: '/Andjelko-Cvjetkovic-Resume.pdf',
  resumeWeb: '/resume/',
} as const;

export type Project = {
  slug: string;
  color: string;
  name: string;
  kind: string;
  summary: string;
  stack: readonly string[];
  image?: { src: string; alt: string; fit?: 'cover' | 'contain'; bg?: string };
  caseStudy?: string;
  live?: string;
  note?: string;
};

export const runs = [
  {number: '01', slug: 'prototypes', name: 'Prototypes', color: '#217847',
    summary: 'I use Figma and working prototypes to compare designs. On one project I ran six Claude Code agents in separate Git branches to try six UX changes in a day.'},
  {number: '02', slug: 'frontend', name: 'Frontend', color: '#7148bc',
    summary: 'I build React and SvelteKit interfaces for people working with dense data. I pay particular attention to keyboard navigation, slow connections and partial failures.'},
  {number: '03', slug: 'backend', name: 'Backend', color: '#8A5A2E',
    summary: 'I build Node.js APIs and test them against PostgreSQL. When a form updates several records at once, I make sure a failed save leaves the original data intact.'},
  {number: '04', slug: 'ai-tools', name: 'AI tools', color: '#1F5FBF',
    summary: 'I write reusable instructions for coding agents and extend MCP servers. I use a second agent to question my approach, then check the code and tests myself.'},
] as const;
