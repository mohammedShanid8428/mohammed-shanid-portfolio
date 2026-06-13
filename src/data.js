// ── All portfolio data in one place ──────────────────────────────────────────

export const personal = {
  name: 'Mohammed Shanid T',
  role: 'MERN Stack Developer',
  tagline: 'Building scalable, production-grade applications from API to UI.',
  bio: `I'm a MERN Stack Developer with 1+ year of experience delivering full-stack
features in fast-paced startup environments. I specialize in backend architecture,
secure API design, and real-time systems — and I care about the end-to-end
experience, from a well-structured REST API to a polished, responsive frontend.`,
  bio2: `Currently at Eaarth Studios, I've built role-based authentication, real-time
messaging with Socket.io, dynamic PDF contracts, and face verification using AWS
Rekognition. I believe clean code and thoughtful architecture are what separate a
working product from a reliable one.`,
  openToWork: true,
  location: 'India · Open to Relocate to Dubai',
  email: 'mohammedshanidt842@gmail.com',
  phone: '+91 7306188390',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export const skills = {
  'Frontend': [
    'React', 'JavaScript (ES6+)', 'Redux Toolkit', 'Zustand',
    'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3',
  ],
  'Backend': [
    'Node.js', 'Express.js', 'REST APIs', 'Socket.io',
    'JWT Authentication', 'Puppeteer',
  ],
  'Database': [
    'MongoDB Atlas', 'Mongoose',
  ],
  'Cloud & DevOps': [
    'AWS S3', 'AWS Rekognition', 'DigitalOcean', 'Vercel',
    'Render', 'Cloudinary',
  ],
  'Tools': [
    'Git', 'GitHub', 'Postman', 'Figma', 'Axios', 'Resend',
  ],
}

export const experience = [
  {
    company: 'Eaarth Studios',
    role: 'MERN Stack Developer',
    period: 'Nov 2025 – Present',
    location: 'Mumbai',
    type: 'Full-time',
    highlights: [
      'Engineered a role-based onboarding system (Admin, Crew, Production) with OTP and face verification',
      'Implemented JWT authentication with refresh tokens for secure session management',
      'Designed contract lifecycle workflows with dynamic PDF generation (Puppeteer) and AWS S3 storage',
      'Built scalable REST APIs with structured validation and duplicate prevention logic',
      'Developed real-time messaging features using Socket.io with dynamic UI updates',
      'Implemented face authentication using AWS Rekognition, reducing false negatives',
      'Optimized frontend with reusable React + Tailwind + Redux Toolkit components',
    ],
  },
  {
    company: 'Luminar Technolab',
    role: 'Full Stack Developer Intern (MERN)',
    period: 'Jan 2025 – Oct 2025',
    location: 'Calicut, India',
    type: 'Internship',
    highlights: [
      'Built full-stack MERN applications including Fit Aura, a fitness tracking platform',
      'Designed secure REST APIs using JWT authentication and role-based access control',
      'Developed responsive React frontends using Tailwind CSS',
      'Resolved frontend-backend integration issues, improving application stability',
      'Followed clean code practices, Git workflows, and component-based architecture',
    ],
  },
]

export const projects = [
  {
    name: 'Spring Rose',
    tagline: 'Full-stack flower e-commerce with Stripe integration',
    period: 'Sep 2025 – Oct 2025',
    type: 'Client Project',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'DigitalOcean', 'Vercel'],
    bullets: [
      'Production-ready MERN eCommerce with full Stripe payment flow and webhook handling',
      'Robust order management with fallback handling for failed payments and manual recovery',
      'Comprehensive admin dashboard for products, orders, users, refunds, blogs, and content',
      'Multi-channel notifications — in-app, push, and email — for real-time order tracking',
      'Lighthouse scores of 100 (SEO) and 96 (Performance)',
    ],
    stats: [{ label: 'SEO Score', value: '100' }, { label: 'Performance', value: '96' }],
    github: '#',
    live: '#',
    featured: true,
  },
  {
    name: 'FitAura',
    tagline: 'Fitness tracking & workout platform with mood-based recommendations',
    period: 'Aug 2025',
    type: 'Personal Project',
    tech: ['React', 'Node.js', 'MongoDB', 'JWT', 'Cloudinary', 'Render'],
    bullets: [
      'Scalable MERN fitness platform for tracking workouts, goals, and user progress',
      'Secure REST APIs with JWT authentication and role-based access control',
      'Analytics dashboard and mood-based workout system with personalized exercise recommendations',
      'Nutrition planning and hydration reminders with real-time alerts',
      'Deployed on Cloudinary, Vercel, and Render for scalable operation',
    ],
    stats: [],
    github: '#',
    live: '#',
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
