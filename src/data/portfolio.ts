export interface Project {
  title: string;
  description: string;
  stack: string[];
  github: string;
  demo?: string;
  image: string;
}

export const profile = {
  name: 'Haleema Sabir',
  title: 'Entry-Level Software Developer',
  tagline:
    'I build clean, reliable web applications and enjoy turning ideas into working software with JavaScript, React, and Node.js.',
  location: 'Rawalpindi, Pakistan',
  email: 'haleema.sabir@example.com',
  cvUrl: '#',
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
  },
};

export const about = {
  background:
    'I am a Software Engineering graduate from PMAS Arid Agriculture University Rawalpindi with a strong academic record (CGPA 3.46/4.00). I enjoy the whole journey of a product, from sketching an interface to wiring up the logic behind it, and I care about writing code that other people can read and maintain.',
  goals:
    'My goal is to join a collaborative engineering team where I can contribute to real products, learn from experienced developers, and grow into a dependable full-stack developer.',
  interests: ['Web development', 'Artificial intelligence', 'Software engineering'],
  educationHighlights: [
    'BS Software Engineering, PMAS Arid Agriculture University Rawalpindi',
    'CGPA 3.46 / 4.00',
    'Focus areas: web development and AI',
  ],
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

export const projects: Project[] = [
  {
    title: 'DevCollab',
    description:
      'A real-time collaboration board where developers share snippets, comment, and vote. Built with a React frontend and an Express API backed by MongoDB.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com',
    demo: '#',
    image:
      'https://images.pexels.com/photos/6424583/pexels-photo-6424583.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'TaskFlow API',
    description:
      'A RESTful task-management API with authentication, role-based access, and pagination, built with Node.js and a SQL database.',
    stack: ['Node.js', 'Express', 'SQL', 'JWT'],
    github: 'https://github.com',
    image:
      'https://images.pexels.com/photos/34803998/pexels-photo-34803998.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'ShopLite Storefront',
    description:
      'A responsive e-commerce storefront with a product catalog, cart, and checkout flow, focused on clean component design and accessibility.',
    stack: ['React', 'JavaScript', 'Tailwind CSS'],
    github: 'https://github.com',
    demo: '#',
    image:
      'https://images.pexels.com/photos/92905/pexels-photo-92905.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'PathFinder Visualizer',
    description:
      'An interactive tool that animates shortest-path algorithms on a grid, helping students see how the algorithms work step by step.',
    stack: ['React', 'JavaScript', 'Tailwind CSS'],
    github: 'https://github.com',
    image:
      'https://images.pexels.com/photos/41691716/pexels-photo-41691716.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const experience = {
  internships: [
    {
      role: 'Software Development Intern',
      org: 'Placeholder Company',
      period: 'Summer 2025',
      points: [
        'Built and maintained React dashboard features alongside the engineering team.',
        'Developed Node.js/Express endpoints and SQL queries for reporting.',
        'Practiced code reviews, version control, and agile sprints.',
      ],
    },
    {
      role: 'Web Development Intern',
      org: 'Placeholder Studio',
      period: 'Summer 2024',
      points: [
        'Shipped responsive marketing pages with React and Tailwind CSS.',
        'Improved page load performance and mobile usability on key pages.',
      ],
    },
  ],
  teaching: [
    {
      role: 'Peer Tutor - Programming Fundamentals',
      org: 'PMAS Arid Agriculture University',
      period: '2024 - 2025',
      points: [
        'Helped fellow students strengthen fundamentals in Java and problem solving.',
        'Ran study sessions on Git, debugging, and clean coding habits.',
      ],
    },
  ],
  certifications: [
    { name: 'JavaScript Fundamentals', issuer: 'Online course', year: '2024' },
    { name: 'React - Complete Guide', issuer: 'Online course', year: '2024' },
    { name: 'SQL for Data & Web', issuer: 'Online course', year: '2023' },
  ],
};

export const education = [
  {
    degree: 'BS Software Engineering',
    school: 'PMAS Arid Agriculture University Rawalpindi',
    period: 'CGPA 3.46 / 4.00',
    details:
      'Four-year engineering degree covering software design, data structures, algorithms, databases, operating systems, and web engineering, with hands-on semester projects in JavaScript, Java, and SQL.',
    highlights: [
      'Strong academic record (CGPA 3.46)',
      'Coursework: Web Engineering, Databases, OOP, AI fundamentals',
      'Semester projects in React, Node.js, and SQL',
    ],
  },
];
