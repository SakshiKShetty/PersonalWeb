// All content below is sourced directly from Sakshi Shetty's resume
// and the repository links she provided. Nothing is fabricated.

export const personal = {
  name: 'Sakshi Shetty',
  title: 'Computer Science Undergraduate & Full-Stack Developer',
  location: 'Mangaluru, India',
  email: 'sakshikshetty11@gmail.com',
  phone: '+91 72041 94358',
  linkedin: 'https://www.linkedin.com/in/sakshi-shetty-14b9952a4',
  github: 'https://github.com/SakshiKShetty',
  resumeFile: '/Sakshi_Shetty_Resume.pdf',
  summary:
    'Computer Science undergraduate (CGPA: 9.8/10) with hands-on experience designing and building full-stack web applications across the JavaScript, React, Node.js, and Go ecosystems. Strong foundation in data structures, algorithms, and system design, with a track record of translating real-world problems into scalable, user-focused software solutions.',
}

export const skills = [
  {
    category: 'Programming Languages',
    items: ['JavaScript', 'TypeScript', 'Java', 'Go', 'C'],
  },
  {
    category: 'Frontend',
    items: ['React.js', 'Next.js', 'HTML5', 'CSS3'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    category: 'Databases',
    items: ['SQL', 'MongoDB'],
  },
  {
    category: 'CS Fundamentals',
    items: ['Data Structures & Algorithms', 'OOP', 'Operating Systems', 'DBMS'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'Postman', 'Netlify'],
  },
]

export const projects = [
  {
    id: 'dailywage',
    title: 'DailyWage',
    subtitle: 'Rural Job Portal',
    year: '2025',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    description:
      'A full-stack hyperlocal job portal connecting rural employers and daily-wage workers, with role-based authentication, job posting/filtering, and a mobile-friendly multilingual UI to improve accessibility for low-literacy users.',
    features: [
      'Role-based authentication for employers and workers',
      'Job posting, discovery, and filtering workflows',
      'Application management for both sides of the marketplace',
      'Mobile-friendly, multilingual UI with vernacular language support',
    ],
    role: 'Team project of 4 — built the frontend and backend, excluding the login page.',
    github: 'https://github.com/lucienfolter/Lucky7',
    demo: null,
  },
  {
    id: 'video-transcript-manager',
    title: 'Video Transcript Manager',
    subtitle: 'Full-Stack Learning Platform',
    year: '2025',
    tech: ['React.js', 'FastAPI (Python)', 'MongoDB'],
    description:
      'A full-stack learning platform with a React frontend and a FastAPI backend, featuring modular REST APIs and MongoDB integration for persistent data management.',
    features: [
      'Responsive, component-driven dashboard interface',
      'Modular REST API design on FastAPI',
      'Structured backend architecture for user management',
      'Extensible services built to support future AI-powered learning features',
    ],
    role: 'Team project of 2 — worked on the frontend and testing.',
    github: 'https://github.com/Peng-uinni/etp-project',
    demo: null,
  },
  {
    id: 'resume-generator',
    title: 'Resume Generator',
    subtitle: 'Dynamic Resume Builder',
    year: '2026',
    tech: ['Go', 'REST APIs', 'React.js'],
    description:
      'A Go-based resume generation platform featuring dynamic template rendering and REST API-driven workflows for structured resume creation.',
    features: [
      'Dynamic template rendering engine written in Go',
      'REST API-driven resume creation workflow',
      'Automated form-based data collection and formatting',
      'Significantly reduced manual formatting effort and errors',
    ],
    role: 'Worked on the Go backend and the frontend.',
    github: 'https://github.com/SakshiS71/resume-magic-maker-88',
    demo: null,
  },
  {
    id: 'chefai',
    title: 'ChefAI',
    subtitle: 'AI Recipe Assistant',
    year: '2026',
    tech: ['React.js', 'AI APIs', 'Node.js'],
    description:
      'An AI-powered recipe assistant delivering real-time, personalized recipe suggestions based on user-provided ingredients and dietary preferences.',
    features: [
      'Real-time, personalized recipe generation',
      'Third-party AI API integration with prompt-based interaction design',
      'Contextual cooking recommendations from user-supplied ingredients',
      'Responsive, engaging user experience',
    ],
    role: null,
    github: 'https://github.com/SakshiKShetty/ChefClaude',
    demo: null,
  },
]

export const experience = [
  {
    company: 'Skillable (AICTE)',
    role: 'Generative AI Virtual Intern',
    location: 'Remote',
    period: '2024',
    points: [
      'Completed a structured Generative AI virtual internship program spanning multiple courses on large language models, prompt engineering, and AI application development.',
      "Authored and published a research summary report on GitHub synthesizing key LLM concepts and practical AI application design patterns, which was reviewed and approved as the program's final deliverable.",
    ],
  },
]

export const certifications = [
  { name: 'Data Science Math Skills', issuer: 'Coursera' },
  { name: 'Microsoft Excel', issuer: 'Coursera' },
  { name: 'Privacy and Security in Online Social Media', issuer: 'NPTEL' },
  { name: 'Introduction to Cybersecurity', issuer: 'Cisco' },
]

export const education = [
  {
    institution: 'St. Joseph Engineering College',
    degree: 'B.E. in Computer Science & Engineering',
    detail: 'CGPA: 9.8/10',
    location: 'Mangaluru, India',
    period: '2023 – Present',
  },
  {
    institution: 'Govinda Dasa PU College',
    degree: 'PUC (Class XII)',
    detail: '96%',
    location: 'Mangaluru, India',
    period: '2023',
  },
  {
    institution: 'Holy Spirit English Medium School',
    degree: 'SSLC (Class X)',
    detail: '97%',
    location: 'Mangaluru, India',
    period: '2021',
  },
]

export const additionalInfo = {
  softSkills: ['Leadership', 'Problem Solving', 'Teamwork', 'Communication'],
  languages: ['English (Fluent)', 'Hindi', 'Kannada', 'Tulu (Native)'],
}

export const navLinks = [
  { id: 'home', label: 'home' },
  { id: 'about', label: 'about' },
  { id: 'skills', label: 'skills' },
  { id: 'projects', label: 'projects' },
  { id: 'experience', label: 'experience' },
  { id: 'certifications', label: 'certifications' },
  { id: 'contact', label: 'contact' },
]
