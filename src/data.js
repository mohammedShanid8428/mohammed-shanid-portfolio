export const personal = {
  name: 'Mohammed Shanid T',
  firstName: 'Mohammed',
  lastName: 'Shanid T',
  role: 'Full Stack Developer',
  tagline: 'Building scalable MERN applications, secure REST APIs, and real-time web experiences.',
  openToWork: true,
  city: 'Deira, Dubai, UAE',
  availability: 'Available to join immediately',
  location: 'Deira, Dubai, UAE · Available to Join Immediately',
  resume: '/Mohammed_Shanid_T_FlowCV_Resume_2026-12-22_7.pdf',
  email: 'mohammedshanidt842@gmail.com',
  phone: '+971 54 286 1303',
  github: 'https://github.com/mohammedShanid8428',
  linkedin: 'https://linkedin.com/in/mohammedshanid',
}

export const sidebarTagline = 'Secure APIs · Real-time features · Full-stack web apps.'

export const hero = {
  roles: ['Full Stack Developer', 'Software Developer', 'MERN Stack Developer', 'Backend Developer'],
  stats: [
    { value: '8', label: 'Months Exp' },
    { value: '20+', label: 'Projects' },
    { value: '2', label: 'Client Projects' },
  ],
  code: {
    experience: '8 months',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    realtime: ['Socket.io'],
    cloud: ['AWS S3', 'AWS Rekognition', 'Cloudinary'],
  },
}

export const about = {
  subtitle: 'Full-stack developer who cares equally about the quality of the API and the quality of the UI.',
  introStart: 'Full Stack Developer with 8 months of MERN experience at',
  company: 'Eaarth Ltd.',
  introEnd: 'on a pre-launch film production management platform, and a 6-month NACTET-certified MERN Full Stack training course. I build secure web applications with React.js, Node.js, Express.js and MongoDB, and co-built a freelance e-commerce platform with Stripe payments. Seeking a software developer or full stack role in Dubai, available to join immediately.',
  pillars: [
    'REST APIs with Node.js, Express.js and MongoDB, with validation and duplicate prevention',
    'Secure access: JWT, refresh tokens, OTP, role-based access control and face verification',
    'Real-time direct and group messaging with Socket.io',
    'Cloud work with AWS S3 and Rekognition, and deployments on DigitalOcean, Vercel and Render',
  ],
  stats: [
    { num: '8', label: 'Months Experience', sub: 'MERN at Eaarth Ltd.' },
    { num: '6', label: 'Months Training', sub: 'NACTET-certified' },
    { num: '20+', label: 'Projects Built', sub: 'MERN & frontend' },
    { num: '2', label: 'Client Projects', sub: 'e-commerce & clinic' },
  ],
}

export const headings = {
  experienceTitle: 'Experience & Training',
  experience: 'Startup development experience on a film production platform, backed by certified MERN Full Stack training.',
  projects: 'Client work, training challenges, personal builds — end to end.',
  skills: 'Technologies I use to build full-stack web applications.',
  contact: 'Seeking a software developer or full stack role in Dubai. Also open to freelance projects.',
}

export const education = [
  {
    degree: 'Bachelor of Computer Applications (BCA) – Web Development',
    institution: 'SEA College of Science, Commerce and Arts',
    university: 'Bangalore North University',
    period: '2021 – 2024',
    location: 'Bangalore, India',
  },
]

export const experience = [
  {
    company: 'Eaarth Ltd.',
    role: 'Software Developer (Full Stack, MERN)',
    period: 'Nov 2025 – Jun 2026',
    location: 'Mumbai, India (Remote)',
    type: 'Full-time',
    highlights: [
      'Worked in a five-person startup team on a pre-launch film production management platform covering contracts, role assignment, payroll and allowances',
      'Rebuilt the frontend with React.js and Vite after a UI redesign, using shadcn/ui, Tailwind CSS and Redux Toolkit, with reusable components adopted by teammates',
      'Developed RESTful APIs with Node.js, Express.js and Mongoose for studio and agency creation and other core modules, with structured validation and duplicate prevention',
      'Implemented role-based onboarding for Admin, Crew and Production users using email invitations, OTP verification, JWT authentication and refresh tokens',
      'Designed a resumable onboarding workflow (temporary login, password setup, face verification), with backend middleware that redirects users to their saved stage',
      'Integrated AWS Rekognition to verify crew identity by comparing live face captures with ID photos during onboarding',
      'Built contract management with Puppeteer PDF generation, digital signature workflows and secure AWS S3 storage',
      'Developed real-time direct and group messaging with Socket.io, including optimistic updates, automatic retries, unread tracking, message pinning and file previews',
      'Collaborated through Git and GitHub to integrate frontend and backend services and resolve data synchronisation issues',
      "Supported the team's AWS deployment using EC2, CloudFront and Route 53",
    ],
  },
  {
    company: 'Luminar Technolab',
    role: 'MERN Full Stack Developer Training (NACTET-Certified)',
    period: '2025',
    location: 'Calicut, India',
    type: 'Training',
    highlights: [
      'Completed the NACTET-certified MERN Full Stack Developer training with Grade A+ in August 2025, followed by a final project period',
      'Covered MongoDB, Express.js, React.js, Node.js and REST API development',
      'Independently built FitAura, a full-stack MERN fitness platform, as the final project',
      'Created personalised dashboards for daily activity, fitness goals and weekly progress, with workout, yoga, nutrition and hydration tracking',
      'Implemented a mood-based system (Happy, Angry, Sad) that changes dashboard themes and adapts fitness and nutrition recommendations',
      'Developed an admin dashboard for users, content, services, queries, email settings and reviews, with JWT authentication, persistent login and RBAC',
      'Built modular REST APIs on MongoDB and deployed the application on Vercel and Render',
    ],
  },
]

const github = personal.github
const image = (file) => new URL(`./assets/${file}`, import.meta.url).href

export const projects = [
  {
    name: 'Spring Rose Flower',
    tagline: 'Freelance Client Project',
    featured: true,
    collab: true,
    description: 'Full-stack MERN e-commerce platform for a flower retailer, built with one other developer. I designed most of the UI and a new logo. Includes Stripe Checkout with API refunds and missed-webhook recovery, an admin dashboard, in-app, web push and email notifications, Cloudinary images and SEO, with desktop Lighthouse scores of 100 SEO / 96 Performance.',
    screenshot: image('springroseflower.png'),
    live: 'https://velora-flowers-frontend.vercel.app/',
    github,
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS S3', 'DigitalOcean', 'Vercel', 'Cloudinary'],
    stats: [{ value: '100', label: 'SEO' }, { value: '96', label: 'Perf.' }],
    period: 'Sep – Oct 2025',
  },
  {
    name: 'FitAura',
    tagline: 'Final Training Project',
    featured: true,
    description: 'Independently built MERN fitness platform with dashboards for activity, goals and weekly progress, workout, yoga, nutrition and hydration tracking, mood-based themes and recommendations, and an admin dashboard with JWT authentication and role-based access control.',
    screenshot: image('fitaura.png'),
    live: 'https://fitaura-2025.netlify.app/',
    github,
    tech: ['React', 'Node.js', 'MongoDB', 'JWT', 'Recharts', 'Tailwind', 'Vercel', 'Render'],
    stats: [{ value: 'RBAC', label: 'Auth' }, { value: 'Live', label: 'Analytics' }],
    period: 'Aug 2025',
  },
  {
    name: 'Naavika Hearing',
    tagline: 'Client Project',
    featured: true,
    collab: true,
    description: 'Hearing care clinic website for a specialist doctor. I contributed UI design, built backend APIs for appointment booking and enquiry management, handled admin content management, and owned the full deployment pipeline. Features specialist profiles, service listings, and a streamlined patient contact flow.',
    screenshot: image('naavika.png'),
    live: 'https://naavikahearing.com/',
    github,
    tech: ['React', 'Node.js', 'API Integration', 'Vercel'],
    period: '2025',
  },
  {
    name: 'StoreSync',
    tagline: 'Personal Project',
    description: 'Full-stack inventory management system with real-time stock tracking, low-stock alerts, inventory CRUD operations, multi-store support, role-based access for managers and staff, and detailed sales analytics and reporting dashboard.',
    screenshot: image('storesync.png'),
    live: 'https://store-sync-xi.vercel.app/',
    github,
    tech: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB'],
    period: '2025',
  },
  {
    name: 'EduTrack',
    tagline: 'Personal Project',
    description: 'Learning management system with role-based access for teachers and students. Teachers manage curriculum activity, attendance tracking, subject-wise performance analytics, and upcoming schedules. Students view their academic overview and progress in real time.',
    screenshot: image('edutrack.png'),
    live: 'https://edu-track-drab.vercel.app/',
    github,
    tech: ['React', 'Node.js', 'MongoDB', 'JWT', 'Tailwind'],
    period: '2025',
  },
  {
    name: 'SkillTracker',
    tagline: 'Personal Project',
    description: 'Daily skill development tracker — add any skill with a start and end date, set daily reminders, and watch a progress grid fill up as you log study sessions. Keeps you accountable with streaks and visual progress feedback.',
    screenshot: image('skilltracker.png'),
    live: 'https://skill-tracker-8xi8hrypo-shanids-projects-1ae91477.vercel.app/',
    github,
    tech: ['React', 'Redux Toolkit', 'Tailwind', 'LocalStorage'],
    period: 'Jun 2025',
  },
]

export const foundationProjects = [
  {
    name: 'ChanRecipes',
    tagline: 'The Odin Project',
    description: 'Multi-page recipe website redesigned in June 2025. Dynamic recipe rendering via URL parameters, JavaScript DOM manipulation, card hover animations, page fade-in transitions, and slide-in section effects — all in pure CSS.',
    screenshot: image('chanrecipes.png'),
    live: 'https://mohammedshanid8428.github.io/Chan-recipes/',
    github: `${github}/Chan-recipes`,
    tech: ['HTML5', 'CSS3', 'JavaScript', 'CSS Animations'],
    period: 'Jan → Jun 2025',
  },
  {
    name: 'Rock Paper Scissors',
    tagline: 'Luminar Training',
    description: 'Training challenge taken beyond the brief — first to 5 wins, real-time round feedback, coloured border indicators, animated game-over popup, and a full UI redesign. JavaScript fundamentals practised at maximum depth.',
    screenshot: image('rockpapperscissor.png'),
    live: 'https://mohammedshanid8428.github.io/Rock-Paper-Scissor/',
    github: `${github}/Rock-Paper-Scissor`,
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    period: 'Apr → Jun 2025',
  },
  {
    name: 'Calculator',
    tagline: 'Luminar Training',
    description: 'Beyond a basic calculator — multi-level UI, clean button design, history tracking, and full keyboard support. Focused on doing something polished and different, not just functional.',
    screenshot: image('calculater.png'),
    live: 'https://calculator-cyan-eight-92.vercel.app/',
    github,
    tech: ['React', 'Tailwind', 'CSS Animations'],
    period: '2024',
  },
]

export const skills = {
  Frontend: ['React', 'JavaScript (ES6+)', 'Redux Toolkit', 'Zustand', 'React Router', 'shadcn/ui', 'Axios', 'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3'],
  Backend: ['Node.js', 'Express.js', 'REST API Design', 'JWT Authentication', 'RBAC', 'Socket.io', 'Stripe', 'Resend', 'MVC Architecture', 'Puppeteer'],
  'Cloud & DevOps': ['AWS S3', 'AWS Rekognition', 'AWS EC2', 'AWS CloudFront', 'AWS Route 53', 'DigitalOcean', 'Vercel', 'Render', 'Cloudinary'],
  Tools: ['Git', 'GitHub', 'Postman', 'Figma'],
  Database: ['MongoDB', 'MongoDB Atlas', 'Mongoose'],
  Learning: ['TypeScript', 'Next.js'],
}

const familiar = ['shadcn/ui', 'Stripe', 'Resend', 'AWS S3', 'AWS Rekognition', 'AWS EC2', 'AWS CloudFront', 'AWS Route 53', 'DigitalOcean', 'Vercel', 'Render', 'Cloudinary']

export const skillLevels = Object.fromEntries(
  Object.entries(skills).flatMap(([category, items]) =>
    items.map((skill) => {
      if (category === 'Learning') return [skill, 'Learning']
      if (skill === 'Figma') return [skill, 'Beginner']
      return [skill, familiar.includes(skill) ? 'Familiar' : '1+ yr']
    })
  )
)