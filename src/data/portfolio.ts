export interface FeaturedProject {
  repoName: string;
  displayName?: string;
  overview: string;
  problem: string;
  features: string[];
  tech: string[];
  demoUrl?: string;
}

export interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  topics: string[];
  language: string | null;
  pushed_at: string;
  stargazers_count: number;
}

export const profile = {
  name: 'Haleema Sabir',
  headline: 'Entry-Level Software Developer',
  // TODO: replace with your real GitHub username so the repository integration works.
  githubUsername: 'YOUR_GITHUB_USERNAME',
  // TODO: replace with your real email address.
  email: 'your.email@example.com',
  // TODO: replace with your real LinkedIn profile URL (or remove).
  linkedin: 'https://www.linkedin.com/in/your-handle',
  location: 'Pakistan',
  introduction:
    'I am a Software Engineering graduate with a strong academic record and a genuine interest in building useful software applications — from web interfaces to the logic behind them.',
  introductionDetail:
    'I enjoy turning ideas into working products, and I care about writing clean, maintainable code that other people can read and build on.',
};

export const about = {
  paragraphs: [
    'I completed my BS in Software Engineering at PMAS Arid Agriculture University Rawalpindi with a CGPA of 3.46/4.00. My degree gave me a solid grounding in software design, data structures, algorithms, databases, and web engineering.',
    'Alongside my studies I developed a focus on web development and AI, and I built semester and personal projects with JavaScript, Java, React, Node.js, and SQL. I am now looking for a junior developer role where I can contribute to real products and grow under experienced engineers.',
  ],
  interests: ['Web development', 'Artificial intelligence', 'Software engineering'],
};

export const skillGroups = [
  {
    label: 'Programming Languages',
    items: ['JavaScript', 'Java', 'SQL'],
  },
  {
    label: 'Frontend',
    items: ['React', 'HTML5 & CSS3', 'Tailwind CSS', 'Responsive Design'],
  },
  {
    label: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    label: 'Databases',
    items: ['SQL', 'MySQL', 'MongoDB (learning)'],
  },
  {
    label: 'Development Tools',
    items: ['Git & GitHub', 'VS Code', 'Postman', 'Figma'],
  },
];

// TODO: fill in your real internship history. Nothing here is fabricated —
// add roles only when you have them, and remove empty arrays safely.
export const experience = {
  roles: [
    {
      role: 'Software Engineering Degree Projects',
      org: 'PMAS Arid Agriculture University Rawalpindi',
      period: 'During degree',
      points: [
        'Built semester projects individually and in teams using React, Node.js, and SQL.',
        'Practiced version control with Git, structured code reviews, and written documentation.',
        'Applied core computer science coursework to practical, working software.',
      ],
    },
  ],
};

export const education = [
  {
    degree: 'BS Software Engineering',
    school: 'PMAS Arid Agriculture University Rawalpindi',
    period: 'Graduated',
    detail: 'CGPA 3.46 / 4.00',
    details:
      'Four-year engineering degree covering software design, data structures, algorithms, databases, operating systems, and web engineering, with hands-on semester projects in JavaScript, Java, and SQL.',
    highlights: [
      'Coursework: Web Engineering, Databases, OOP, AI fundamentals',
      'Semester projects in React, Node.js, and SQL',
    ],
  },
];

// TODO: replace with your real certifications, or leave empty — the section
// renders an honest empty state rather than inventing entries.
export const certifications: { name: string; issuer: string; year: string }[] = [];

// Featured repositories: match `repoName` against your public GitHub repos.
// Only listed repos appear in "Featured Projects"; every other public repo
// appears automatically under "Other GitHub Projects".
export const featuredProjects: FeaturedProject[] = [
  // {
  //   repoName: 'your-repo-name',
  //   overview: 'One-line overview of what the project is.',
  //   problem: 'The problem it addresses.',
  //   features: ['Key feature one', 'Key feature two'],
  //   tech: ['React', 'Node.js'],
  //   demoUrl: 'https://…', // only if a real deployment exists
  // },
];

export const NAV_SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;
