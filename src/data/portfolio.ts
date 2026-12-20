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
  githubUsername: 'HaleemaSabir',
  email: 'haleemasabir28@gmail.com',
  linkedin: 'https://www.linkedin.com/in/haleema-sabir-a8a07229b/',
  location: 'Islamabad, Pakistan',
  introduction:
    'I am a Software Engineering graduate with a strong academic record and a genuine interest in building useful software applications — from web interfaces to the logic behind them.',
};

export const about = {
  paragraphs: [
    'I completed my BS in Software Engineering at PMAS Arid Agriculture University Rawalpindi with a CGPA of 3.46/4.00. My degree gave me a solid grounding in software design, data structures, algorithms, databases, and web engineering.',
    'Alongside my studies I developed a focus on web and mobile development, and I built academic and personal projects with JavaScript, Java, React, React Native, Flutter, and SQL. I am now looking for a junior developer role where I can contribute to real products and grow under experienced engineers.',
  ],
  interests: ['Web development', 'Mobile development', 'Artificial intelligence'],
};

export const skillGroups = [
  {
    label: 'Programming',
    items: ['JavaScript', 'Java', 'SQL', 'Python (Beginner)', 'Dart'],
  },
  {
    label: 'Frameworks & Technologies',
    items: ['React.js', 'React Native', 'Flutter', 'Node.js', 'Express.js', 'Tailwind CSS'],
  },
  {
    label: 'Databases',
    items: ['MongoDB', 'MySQL', 'Firebase', 'Firestore'],
  },
  {
    label: 'Tools & Concepts',
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'REST APIs', 'OpenAI API Integration'],
  },
  {
    label: 'Languages',
    items: ['English (Professional)', 'Urdu (Native)'],
  },
];

export const experience = {
  roles: [
    {
      role: 'Full-Stack Web Development Intern (Remote)',
      org: 'TEYZIX CORE',
      period: 'May – July 2026',
      points: [
        'Worked on MERN-stack web development tasks, REST API integration, CRUD operations, and MongoDB data management.',
      ],
    },
    {
      role: 'Full-Stack Development Intern (Remote)',
      org: 'DevSphere',
      period: 'April – June 2026',
      points: [
        'Gained practical experience with React.js, Node.js, Express.js, REST APIs, database operations, and debugging.',
      ],
    },
    {
      role: 'Mobile App Development Intern (Remote)',
      org: 'Developers Hub',
      period: 'July – September 2025',
      points: [
        'Gained practical experience in mobile application development, feature implementation, and debugging.',
      ],
    },
    {
      role: 'Teaching Faculty (Classes VI–X)',
      org: 'IMSG Secondary School',
      period: 'April 2024 – May 2026',
      points: [
        'Prepared lesson plans and delivered instruction, developing communication, organization, and problem-solving skills.',
      ],
    },
  ],
};

export const education = [
  {
    degree: 'Bachelor of Science in Software Engineering',
    school: 'PMAS Arid Agriculture University, Rawalpindi',
    period: 'October 2022 – May 2026',
    detail: 'CGPA: 3.46',
    details:
      'Four-year engineering degree covering software design, development practice, and hands-on semester projects in web and mobile development.',
    highlights: [
      'Relevant coursework: Data Structures, Object-Oriented Programming, Database Management',
      'Web Engineering, Software Architecture, System Design',
    ],
  },
];

export const certifications: { name: string; issuer: string; year: string }[] = [
  { name: 'McKinsey.org Forward Programme', issuer: 'McKinsey.org', year: 'December 2026' },
  { name: 'Full-Stack Web Development Intern Certification', issuer: 'TEYZIX CORE', year: 'July 2026' },
  { name: 'Full-Stack Development Intern Certification', issuer: 'DevSphere', year: 'June 2026' },
  { name: 'Mobile App Development Intern Certification', issuer: 'Developers Hub', year: 'September 2025' },
  { name: 'Technical Domain Certification', issuer: 'NFTP, Ministry of IT and Telecom', year: 'October 2023' },
];

// Featured repositories: `repoName` must match a public GitHub repo of
// HaleemaSabir. All four repo names below were verified to exist on GitHub.
export const featuredProjects: FeaturedProject[] = [
  {
    repoName: 'Spraxis',
    displayName: 'Spraxis – AI-Powered Multilingual Language Learning Application',
    overview:
      'Final year project: a multilingual language learning application built in a three-member Agile/Scrum team, supporting German, French, Urdu, and Turkish.',
    problem: 'Language learners lack interactive practice that combines conversation, listening, and visual recognition in one tool.',
    features: [
      'OpenAI-powered conversational tutor for interactive language practice',
      'Google Speech-to-Text for speaking exercises',
      'AR object recognition for vocabulary practice',
      'Firebase authentication and learning progress tracking',
    ],
    tech: ['React Native', 'JavaScript', 'Firebase', 'OpenAI API', 'Google Speech-to-Text', 'AR'],
  },
  {
    repoName: 'smart-platform',
    displayName: 'Smart Community Service & Local Marketplace Platform',
    overview:
      'A full-stack marketplace platform supporting product listings, service bookings, messaging, and reporting.',
    problem: 'Local communities need a single trusted platform to buy, sell, book services, and communicate.',
    features: [
      'Product listings, service bookings, and messaging',
      'REST APIs with MongoDB data models',
      'JWT authentication and role-based access control',
      'File uploads and reporting',
    ],
    tech: ['JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Socket.IO'],
  },
  {
    repoName: 'VendorHub',
    displayName: 'VendorHub – Vendor Quotation Management System',
    overview:
      'A personal/academic vendor quotation management system with end-to-end quotation workflows.',
    problem: 'Managing vendor quotations manually is slow and error-prone; this system digitizes the workflow.',
    features: [
      'Quotation workflows with CRUD operations',
      'Search and filtering',
      'Activity tracking',
      'PDF report generation',
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    repoName: 'social_connect',
    displayName: 'Social Connect – Flutter Mobile Application',
    overview:
      'A mobile social application with post creation, media uploads, and interactive feeds.',
    problem: 'A lightweight social app demonstrating Firebase-backed mobile development with Flutter.',
    features: [
      'Post creation and interactive feeds using reusable Flutter widgets',
      'Media uploads',
      'Firebase Authentication, Firestore, and Firebase Storage integration',
    ],
    tech: ['Flutter', 'Dart', 'Firebase Authentication', 'Firestore', 'Firebase Storage'],
  },
];

// Repos hidden from the "Other GitHub Projects" listing entirely.
export const excludedRepos = ['my-portfolio'];

export const NAV_SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;
