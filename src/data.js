// ── All portfolio data in one place ──────────────────────────────────────────

export const personal = {
  name: 'Mohammed Shanid T',
  firstName: 'Mohammed',
  lastName: 'Shanid T',
  role: 'MERN Stack Developer',
  tagline: 'Building scalable MERN applications, secure REST APIs, and real-time web experiences.',
  bio: `I'm a MERN Stack Developer with 1+ year of experience delivering full-stack
features in production environments. I specialise in backend architecture,
secure API design, and real-time systems — and I care about the end-to-end
experience, from a well-structured REST API to a polished, responsive frontend.`,
  bio2: `At Eaarth Studios, I built role-based authentication, real-time messaging with Socket.io, dynamic PDF contract generation, and face verification using AWS Rekognition. I focus on clean architecture, maintainable code, and building reliable production-ready applications.`,
  openToWork: true,
  location: 'India · Open to Relocate to Dubai (Immediate)',
  email: 'mohammedshanidt842@gmail.com',
  phone: '+91 7306188390',
  github: 'https://github.com/mohammedShanid8428',
  linkedin: 'https://linkedin.com/in/mohammedshanid',
}

export const navLinks = [
  { label: 'About',      href: '#about'      },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects'   },
  { label: 'Skills',     href: '#skills'     },
  { label: 'Contact',    href: '#contact'    },
]

export const skills = {
  'Frontend': [
    'React', 'JavaScript (ES6+)', 'Redux Toolkit', 'Zustand',
    'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3',
  ],
  'Backend': [
    'Node.js',
    'Express.js',
    'REST API Design',
    'JWT Authentication',
    'Socket.io',
    'MVC Architecture',
    'Puppeteer',
  ],
  'Cloud & DevOps': [
    'AWS S3', 'AWS Rekognition', 'DigitalOcean', 'Vercel',
    'Render', 'Cloudinary',
  ],
  'Tools': [
    'Git', 'GitHub', 'Postman', 'Figma', 'Axios', 'Resend',
  ],
  'Database': [
    'MongoDB',
    'MongoDB Atlas',
    'Mongoose',
  ],
  'Learning': [
    'TypeScript', 'Next.js',
  ],
}

export const experience = [
  {
    company: 'Eaarth Studios',
    role: 'MERN Stack Developer',
    period: 'Nov 2025 – July 2026',
    location: 'Mumbai, India',
    type: 'Full-time',
    highlights: [
      'Engineered a role-based onboarding system (Admin, Crew, Production) with OTP verification and AWS Rekognition face authentication, eliminating manual identity checks',
      'Implemented JWT authentication with refresh token rotation using Express.js middleware, securing session management across the application',
      'Designed contract lifecycle workflows with dynamic PDF generation using Puppeteer and AWS S3 storage for crew agreement management',
      'Built 20+ REST APIs with Joi validation and duplicate-prevention logic across authentication, onboarding, contracts, and messaging',
      'Developed real-time messaging using Socket.io with delivery state tracking and dynamic UI updates for seamless crew communication',
      'Architected reusable React, Tailwind CSS, and Redux Toolkit components, improving development efficiency and UI consistency across modules',
    ],
  },
  {
    company: 'Luminar Technolab',
    role: 'Full Stack Developer Intern (MERN)',
    period: 'Jan 2025 – Oct 2025',
    location: 'Calicut, India',
    type: 'Internship',
    highlights: [
      'Built FitAura end-to-end using React, Node.js, and MongoDB Atlas — a production-deployed fitness platform with workout tracking, goal management, and a live analytics dashboard',
      'Designed secure REST APIs with JWT authentication and role-based access control using Express.js, enabling separate permission scopes for users and admins',
      'Developed responsive React frontends with Tailwind CSS using a mobile-first approach and reusable component architecture',
      'Resolved frontend-backend integration issues involving API communication, state synchronization, and data consistency',
      'Followed clean code practices, Git branch workflows, and component-based architecture throughout all projects',
    ],
  },
]

export const projects = [
  {
    name: 'Spring Rose',
    tagline: 'Full-stack flower e-commerce with Stripe integration',
    period: 'Sep 2025 – Oct 2025',
    type: 'Client Project',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS S3', 'DigitalOcean'],
    bullets: [
      'Production-ready MERN eCommerce with full Stripe payment flow, webhook handling, and fallback recovery for failed payments',
      'Comprehensive admin dashboard for products, orders, users, refunds, blogs, and content management',
      'Multi-channel notifications — in-app, push, and email — for real-time order tracking',
      'Lighthouse scores of 100 (SEO) and 96 (Performance) in production',
    ],
    stats: [{ label: 'SEO Score', value: '100' }, { label: 'Performance', value: '96' }],
    github: 'https://github.com/mohammedshanid',
    live: 'https://www.springroseflower.com/',
    featured: true,
  },
  {
    name: 'FitAura',
    tagline: 'Fitness tracking & workout platform with mood-based recommendations',
    period: 'Aug 2025',
    type: 'Personal Project',
    tech: ['React', 'Node.js', 'MongoDB', 'JWT', 'Cloudinary', 'Render'],
    bullets: [
      'Scalable MERN fitness platform for tracking workouts, goals, and user progress — fully deployed',
      'Analytics dashboard and mood-based workout recommendation system with personalised exercise plans',
      'Nutrition planning and hydration reminders with real-time alerts',
      'Secure REST APIs with JWT authentication and role-based access control',
    ],
    stats: [{ label: 'Auth', value: 'RBAC' }, { label: 'Analytics', value: 'Live' }],
    github: 'https://github.com/mohammedshanid',
    live: 'https://fit-aura-pied.vercel.app/',
    featured: true,
  },
]

export const education = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'SEA College of Science, Commerce and Arts',
    university: 'Bangalore North University',
    period: 'Sep 2021 – Sep 2024',
    location: 'Bangalore, India',
  },
]