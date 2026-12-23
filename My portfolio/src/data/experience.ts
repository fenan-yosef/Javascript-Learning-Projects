// Dates confirmed by Fenan on 2026-12-21/22 (see job-application/data/online-presence-audit.md).
export type Role = {
  company: string;
  title: string;
  dates: string;
  place: string;
  points: string[];
};

export const experience: Role[] = [
  {
    company: 'DALVE ME',
    title: 'Mobile Application Developer (contract)',
    dates: 'Jul 2026 – Sep 2026',
    place: 'UAE · Remote',
    points: [
      'Flutter mobile work across the company’s product line, from client requirements to App Store and Google Play releases.',
      'REST API integration, state management and release signing. The project was paused by the client in September 2026.',
    ],
  },
  {
    company: 'Freelance · Upwork',
    title: 'Mobile & Full-Stack Engineer',
    dates: '2024 – present',
    place: 'Remote · Top Rated · 100% JSS',
    points: [
      'Built OneSong end to end: a React web app, Firebase Cloud Functions and a Flutter app live on Google Play, with the App Store release in progress.',
      'Smaller web, design and bot projects for clients in Germany, the US and Ethiopia.',
    ],
  },
  {
    company: 'Online Dimensions',
    title: 'Software Engineer',
    dates: 'Aug 2025 – Jun 2026',
    place: 'Beirut, Lebanon · Remote',
    points: [
      'Full-stack features across backend APIs, dashboards and Flutter clients with Node.js, NestJS, Django, React and Next.js.',
      'Data modelling on PostgreSQL, MongoDB and MySQL/MariaDB; Python automation and scraping pipelines; CI/CD with GitHub Actions to VPS and Vercel.',
    ],
  },
  {
    company: 'Confidential (NDA)',
    title: 'AI Coding Trainer & Model Evaluator',
    dates: 'Feb 2025 – present',
    place: 'Remote',
    points: [
      'Evaluate AI-generated code in Python and TypeScript for correctness, complexity, security and production readiness, and write structured critiques.',
    ],
  },
  {
    company: 'Kegeberew Technology Solution',
    title: 'Java Programmer',
    dates: 'May 2024 – Aug 2024',
    place: 'Addis Ababa',
    points: ['UI/UX and Java backend features for a medical enterprise product.'],
  },
  {
    company: 'Chef Figo',
    title: 'Bot Developer',
    dates: 'May 2023 – Jun 2023',
    place: 'Addis Ababa',
    points: ['Designed, built and deployed a Telegram cake-ordering bot for a local bakery, on a fixed deadline.'],
  },
];
