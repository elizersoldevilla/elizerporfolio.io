// Stack data — grouped chips, no percentage meters. The core group mirrors
// the technologies on the current TCGH role (src/content/experience/tcgh-current.md).
export const stackGroups = [
  {
    name: 'Core — used in production at TCGH',
    note: 'The stack behind the five hospital systems in daily use.',
    skills: ['Laravel', 'PHP', 'Vue.js', 'MySQL', 'PostgreSQL', 'Bootstrap', 'Docker', 'Linux Server Administration'],
  },
  {
    name: 'Also build with',
    note: 'Used across the other projects in this portfolio.',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Inertia.js', 'Astro', 'Python', 'C#'],
  },
  {
    name: 'Data & tools',
    note: '',
    skills: ['SQL', 'Redis', 'SQL Server', 'Git/GitHub', 'Postman', 'Jira'],
  },
  {
    name: 'Practices',
    note: '',
    skills: ['System Architecture', 'API Design', 'Database Design', 'Code Review', 'Technical Documentation'],
  },
];

export const competencies = [
  { name: 'Communication', desc: 'Effective verbal & written communication' },
  { name: 'Cooperation', desc: 'Team collaboration & knowledge sharing' },
  { name: 'Problem Solving', desc: 'Analytical thinking & debugging' },
  { name: 'Responsibility', desc: 'Ownership & accountability' },
  { name: 'Adaptability', desc: 'Quick learning & flexibility' },
  { name: 'Leadership', desc: 'Mentoring & project coordination' },
];
