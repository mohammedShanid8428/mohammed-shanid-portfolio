import { useEffect, useRef, useState } from 'react'
import SectionHeading from '../components/ui/SectionHeading'
import { ExternalLink, Code2, Star, Users, Layers } from 'lucide-react'

const projects = [
  {
    name: 'Spring Rose Flower',
    tagline: 'Client Project',
    featured: true,
    client: true,
    description:
      'Production MERN e-commerce platform built for a flower shop client. Features Stripe payment integration with webhook handling for successful and failed transactions, full order lifecycle management, comprehensive admin dashboard for products, orders, users, refunds, and blogs, multi-channel notifications, and Lighthouse scores of 100 SEO / 96 Performance.',
    screenshot: new URL('../assets/springroseflower.png', import.meta.url).href,
    live: 'https://www.springroseflower.com/',
    github: 'https://github.com/mohammedshanid',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS S3', 'DigitalOcean'],
    stats: [{ value: '100', label: 'SEO' }, { value: '96', label: 'Perf.' }],
    period: 'Sep – Oct 2025',
  },
  {
    name: 'Naavika Hearing',
    tagline: 'Client Project · Collaborated',
    featured: true,
    client: true,
    collab: true,
    description:
      'Hearing care clinic website for a specialist doctor. I contributed UI design, built backend APIs for appointment booking and enquiry management, handled admin content management, and owned the full deployment pipeline. Features specialist profiles, service listings, and a streamlined patient contact flow.',
    screenshot: new URL('../assets/naavika.png', import.meta.url).href,
    live: 'https://naavikahearing.com/',
    github: 'https://github.com/mohammedshanid',
    tech: ['React', 'Node.js', 'API Integration', 'Vercel'],
    stats: [],
    period: '2025',
  },
  {
    name: 'FitAura',
    tagline: 'Personal Project',
    featured: true,
    description:
      'MERN fitness platform with JWT authentication, role-based access control, mood-based workout recommendations, goal tracking, nutrition planning, and hydration reminders. Includes a full analytics dashboard built with MongoDB aggregation pipelines and Recharts for real-time performance insights.',
    screenshot: new URL('../assets/fitaura.png', import.meta.url).href,
    live: 'https://fit-aura-pied.vercel.app/',
    github: 'https://github.com/mohammedshanid',
    tech: ['React', 'Node.js', 'MongoDB', 'JWT', 'Recharts', 'Tailwind'],
    stats: [{ value: 'RBAC', label: 'Auth' }, { value: 'Live', label: 'Analytics' }],
    period: 'Aug 2025',
  },
  {
    name: 'StoreSync',
    tagline: 'Personal Project',
    description:
      'Full-stack inventory management system with real-time stock tracking, low-stock alerts, inventory CRUD operations, multi-store support, role-based access for managers and staff, and detailed sales analytics and reporting dashboard.',
    screenshot: new URL('../assets/storesync.png', import.meta.url).href,
    live: 'https://store-sync-xi.vercel.app/',
    github: 'https://github.com/mohammedshanid',
    tech: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB'],
    stats: [],
    period: '2025',
  },
  {
    name: 'EduTrack',
    tagline: 'Personal Project',
    description:
      'Learning management system with role-based access for teachers and students. Teachers manage curriculum activity, attendance tracking, subject-wise performance analytics, and upcoming schedules. Students view their academic overview and progress in real time.',
    screenshot: new URL('../assets/edutrack.png', import.meta.url).href,
    live: 'https://edu-track-drab.vercel.app/',
    github: 'https://github.com/mohammedshanid',
    tech: ['React', 'Node.js', 'MongoDB', 'JWT', 'Tailwind'],
    stats: [],
    period: '2025',
  },
  {
    name: 'SkillTracker',
    tagline: 'Personal Project',
    description:
      'Daily skill development tracker — add any skill with a start and end date, set daily reminders, and watch a progress grid fill up as you log study sessions. Keeps you accountable with streaks and visual progress feedback.',
    screenshot: new URL('../assets/skilltracker.png', import.meta.url).href,
    live: 'https://skill-tracker-8xi8hrypo-shanids-projects-1ae91477.vercel.app/',
    github: 'https://github.com/mohammedshanid',
    tech: ['React', 'Redux Toolkit', 'Tailwind', 'LocalStorage'],
    stats: [],
    period: 'Jun 2025',
  },
]

const foundationProjects = [
  {
    name: 'ChanRecipes',
    tagline: 'The Odin Project',
    description:
      'Multi-page recipe website redesigned in June 2025. Dynamic recipe rendering via URL parameters, JavaScript DOM manipulation, card hover animations, page fade-in transitions, and slide-in section effects — all in pure CSS.',
    screenshot: new URL('../assets/chanrecipes.png', import.meta.url).href,
    live: 'https://mohammedshanid8428.github.io/Chan-recipes/',
    github: 'https://github.com/mohammedShanid8428/Chan-recipes',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'CSS Animations'],
    period: 'Jan → Jun 2025',
  },
  {
    name: 'Rock Paper Scissors',
    tagline: 'Luminar Internship',
    description:
      'Internship challenge taken beyond the brief — first to 5 wins, real-time round feedback, coloured border indicators, animated game-over popup, and a full UI redesign. JavaScript fundamentals practised at maximum depth.',
    screenshot: new URL('../assets/rockpapperscissor.png', import.meta.url).href,
    live: 'https://mohammedshanid8428.github.io/Rock-Paper-Scissor/',
    github: 'https://github.com/mohammedShanid8428/Rock-Paper-Scissor',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    period: 'Apr → Jun 2025',
  },
  {
    name: 'Calculator',
    tagline: 'Luminar Internship',
    description:
      'Beyond a basic calculator — multi-level UI, clean button design, history tracking, and full keyboard support. Focused on doing something polished and different, not just functional.',
    screenshot: new URL('../assets/calculater.png', import.meta.url).href,
    live: 'https://calculator-cyan-eight-92.vercel.app/',
    github: 'https://github.com/mohammedshanid',
    tech: ['React', 'Tailwind', 'CSS Animations'],
    period: '2024',
  },
]

function useReveal(threshold = 0.06) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); obs.disconnect() }
      },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return [ref, visible]
}

export default function Projects() {
  const [sectionRef, visible] = useReveal()

  return (
    <section id="projects" ref={sectionRef} className="py-24 px-6">
      <style>{`
        .proj-item {
          border-radius: 10px;
          transition: background 0.22s ease;
        }
        .proj-item:hover                  { background: rgba(100,255,218,0.03); }
        .proj-item:hover .proj-thumb      { border-color: rgba(100,255,218,0.28) !important; }
        .proj-item:hover .proj-thumb img  { transform: scale(1.06); }
        .proj-item:hover .proj-name       { color: var(--teal) !important; }

        /* thumbnail sizing now handled by Tailwind classes on the element
           (w-full h-40 on mobile, sm:w-[140px] sm:h-[90px] from sm up) —
           this block only keeps the visual styling */
        .proj-thumb {
          display: block;
          border-radius: 7px; overflow: hidden;
          border: 1px solid rgba(255,255,255,0.08);
          background: var(--navy-light);
          transition: border-color 0.22s ease;
        }
        .proj-thumb img {
          width: 100%; height: 100%;
          object-fit: cover; object-position: top;
          display: block;
          transition: transform 0.45s ease;
        }

        .row-link { transition: color 0.18s ease, transform 0.18s ease; }
        .row-link:hover { color: var(--teal) !important; transform: translateY(-2px); }

        .tech-pill { transition: border-color 0.18s ease, color 0.18s ease; }
        .tech-pill:hover { border-color: var(--teal-border) !important; color: var(--teal) !important; }

        .collab-badge {
          display: inline-flex; align-items: center; gap: 3px;
          font-size: 10px; font-family: monospace;
          padding: 1px 6px; border-radius: 4px;
          background: rgba(130,170,255,0.1);
          border: 1px solid rgba(130,170,255,0.2);
          color: #82aaff;
        }

        .featured-badge {
          display: inline-flex; align-items: center; gap: 3px;
          font-size: 10px; font-family: monospace;
          padding: 1px 6px; border-radius: 4px;
          background: rgba(100,255,218,0.08);
          border: 1px solid rgba(100,255,218,0.2);
          color: var(--teal);
        }

        .proj-divider { height: 1px; background: rgba(255,255,255,0.05); margin: 0 8px; }
        .proj-name { transition: color 0.2s ease; }

        .foundations-label {
          display: flex; align-items: center; gap: 10px;
          margin: 32px 8px 16px;
        }
        .foundations-label::before,
        .foundations-label::after {
          content: ''; flex: 1; height: 1px;
          background: rgba(255,255,255,0.06);
        }

        @media (max-width: 640px) {
          .proj-item { padding-left: 4px !important; padding-right: 4px !important; }
        }
      `}</style>

      <div className="max-w-3xl mx-auto">

        {/* Heading */}
        <div
          style={{
            opacity:    visible ? 1 : 0,
            transform:  visible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.6s ease 0.05s, transform 0.6s ease 0.05s',
          }}
        >
          <SectionHeading
            eyebrow="03 · Projects"
            title="Things I've Built"
            subtitle="Client work, internship challenges, personal builds — end to end."
          />
        </div>

        {/* Main projects */}
        <div>
          {projects.map((project, i) => (
            <div key={project.name}>
              <div
                className="proj-item"
                style={{
                  opacity:    visible ? 1 : 0,
                  transform:  visible ? 'translateY(0)' : 'translateY(20px)',
                  transition: `opacity 0.5s ease ${0.1 + i * 0.06}s, transform 0.5s ease ${0.1 + i * 0.06}s`,
                }}
              >
                <ProjectRow project={project} />
              </div>
              {i < projects.length - 1 && <div className="proj-divider" />}
            </div>
          ))}
        </div>

        {/* Frontend Foundations separator */}
        <div
          className="foundations-label"
          style={{
            opacity:    visible ? 1 : 0,
            transition: `opacity 0.5s ease ${0.1 + projects.length * 0.06}s`,
          }}
        >
          <span
            className="flex items-center gap-2 font-mono text-xs px-3 py-1 rounded-full border"
            style={{
              color:        'var(--slate-dark)',
              borderColor:  'rgba(255,255,255,0.08)',
              background:   'var(--navy-light)',
              whiteSpace:   'nowrap',
            }}
          >
            <Layers size={11} aria-hidden="true" />
            Frontend Foundations
          </span>
        </div>

        {/* Foundation projects */}
        <div>
          {foundationProjects.map((project, i) => (
            <div key={project.name}>
              <div
                className="proj-item"
                style={{
                  opacity:    visible ? 1 : 0,
                  transform:  visible ? 'translateY(0)' : 'translateY(20px)',
                  transition: `opacity 0.5s ease ${0.1 + (projects.length + i) * 0.06}s, transform 0.5s ease ${0.1 + (projects.length + i) * 0.06}s`,
                }}
              >
                <ProjectRow project={project} foundation />
              </div>
              {i < foundationProjects.length - 1 && <div className="proj-divider" />}
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

function ProjectRow({ project, foundation }) {
  return (
    <div
      className="flex flex-col sm:flex-row gap-4 sm:gap-5 p-4"
      style={{ opacity: foundation ? 0.75 : 1 }}
    >

      {/* Thumbnail — full width & taller on mobile, fixed small box from sm up */}
      <a
        href={project.live !== '#' ? project.live : undefined}
        target="_blank"
        rel="noreferrer"
        className="proj-thumb w-full h-44 sm:w-[140px] sm:h-[90px] flex-shrink-0"
        tabIndex={project.live === '#' ? -1 : 0}
        aria-label={`Visit ${project.name}`}
      >
        <img
          src={project.screenshot}
          alt={project.name}
          onError={e => { e.currentTarget.style.display = 'none' }}
        />
      </a>

      {/* Content */}
      <div className="flex-1 min-w-0 py-0.5">

        {/* eyebrow row */}
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <p className="font-mono text-xs flex items-center gap-1" style={{ color: 'var(--teal)' }}>
            <Star size={9} className="fill-current flex-shrink-0" />
            {project.tagline}
          </p>
          {project.featured && (
            <span className="featured-badge">Featured</span>
          )}
          {project.collab && (
            <span className="collab-badge">
              <Users size={9} />
              Collaborated
            </span>
          )}
        </div>

        {/* title + icons */}
        <div className="flex items-start gap-2 mb-1.5">
          <a
            href={project.live !== '#' ? project.live : undefined}
            target="_blank"
            rel="noreferrer"
            className="flex-1 min-w-0"
          >
            <h3
              className="proj-name font-display font-semibold text-base leading-snug"
              style={{ color: 'var(--white-ish)' }}
            >
              {project.name}
            </h3>
          </a>

          <div className="flex items-center gap-2 flex-shrink-0 mt-0.5">
            <a
              href={project.github}
              target="_blank" rel="noreferrer"
              aria-label="GitHub"
              className="row-link"
              style={{ color: 'var(--slate-dark)' }}
            >
              <Code2 size={15} />
            </a>
            {project.live !== '#' && (
              <a
                href={project.live}
                target="_blank" rel="noreferrer"
                aria-label="Live site"
                className="row-link"
                style={{ color: 'var(--slate-dark)' }}
              >
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>

        {/* stat badges */}
        {project.stats?.length > 0 && (
          <div className="flex gap-1.5 mb-1.5 flex-wrap">
            {project.stats.map(({ label, value }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono font-semibold border"
                style={{
                  background:  'rgba(100,255,218,0.08)',
                  borderColor: 'rgba(100,255,218,0.2)',
                  color:       'var(--teal)',
                }}
              >
                {value}
                <span style={{ opacity: 0.55, fontWeight: 400 }}>{label}</span>
              </span>
            ))}
          </div>
        )}

        {/* description */}
        <p
          className="text-xs leading-relaxed mb-2 line-clamp-2"
          style={{ color: 'var(--slate)' }}
        >
          {project.description}
        </p>

        {/* tech pills + period */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {project.tech.slice(0, 4).map(t => (
            <span
              key={t}
              className="tech-pill font-mono text-xs px-2 py-0.5 rounded border"
              style={{
                background:  'var(--navy-light)',
                borderColor: 'rgba(255,255,255,0.08)',
                color:       'var(--slate-dark)',
              }}
            >
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="font-mono text-xs" style={{ color: 'var(--slate-dark)' }}>
              +{project.tech.length - 4}
            </span>
          )}
          <span
            className="ml-auto font-mono text-xs flex-shrink-0"
            style={{ color: 'rgba(255,255,255,0.16)' }}
          >
            {project.period}
          </span>
        </div>

      </div>
    </div>
  )
}