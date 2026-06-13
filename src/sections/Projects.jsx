import { useEffect, useRef, useState } from 'react'
import SectionHeading from '../components/ui/SectionHeading'
import { ExternalLink, Code2, Star, Users } from 'lucide-react'

const projects = [
  {
    name: 'Spring Rose Flower',
    tagline: 'Client Project',
    client: true,
    description:
      'Production MERN e-commerce platform built for a flower shop client. Features Stripe payment with webhook handling, full order lifecycle management, admin dashboard, multi-channel notifications, and Lighthouse scores of 100 SEO / 96 Performance.',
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
    client: true,
    collab: true,
    description:
      'Hearing care clinic website for a specialist doctor — built in collaboration with a friend. I contributed UI design, backend API integrations, and handled the full deployment pipeline. Features specialist doctor profiles, appointment booking, and hearing service listings.',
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
    description:
      'MERN fitness platform with mood-based workout recommendations, goal tracking, nutrition planning, hydration reminders, and a full analytics dashboard. Built with JWT auth and role-based access control.',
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
      'Full-stack inventory management system with real-time stock tracking, multi-store support, role-based access for managers and staff, and detailed sales reporting.',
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
      'Student progress & learning management system where teachers track curriculum activity, attendance percentage, subject-wise results, and upcoming schedules. Each student can view their own academic overview in real time.',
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
      'Daily skill development tracker — add coding, reading, or any skill with a start and end date, set daily reminders, and watch a progress grid fill up as you log study sessions. Keeps you accountable every day.',
    screenshot: new URL('../assets/skilltracker.png', import.meta.url).href,
    live: 'https://skill-tracker-8xi8hrypo-shanids-projects-1ae91477.vercel.app/',
    github: 'https://github.com/mohammedshanid',
    tech: ['React', 'Redux Toolkit', 'Tailwind', 'LocalStorage'],
    stats: [],
    period: 'Jun 2025',
  },
  {
    name: 'ChanRecipes',
    tagline: 'Personal Project · The Odin Project',
    description:
      'Multi-page recipe website originally built as an Odin Project exercise, then fully redesigned in June 2025. Features dynamic recipe rendering via URL parameters, JavaScript DOM manipulation, card hover animations, page fade-in transitions, and slide-in section effects — all in pure CSS.',
    screenshot: new URL('../assets/chanrecipes.png', import.meta.url).href,
    live: 'https://mohammedshanid8428.github.io/Chan-recipes/',
    github: 'https://github.com/mohammedShanid8428/Chan-recipes',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'CSS Animations'],
    stats: [],
    period: 'Jan → Jun 2025',
  },
  {
    name: 'Rock Paper Scissors',
    tagline: 'Personal Project · Luminar Internship',
    description:
      'Given as an internship challenge at Luminar, I took it beyond the brief — first to 5 wins, real-time round feedback, coloured border indicators, animated game-over popup, and a full UI redesign in June 2025. Maximum-level JS fundamentals practised.',
    screenshot: new URL('../assets/rockpapperscissor.png', import.meta.url).href,
    live: 'https://mohammedshanid8428.github.io/Rock-Paper-Scissor/',
    github: 'https://github.com/mohammedShanid8428/Rock-Paper-Scissor',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    stats: [],
    period: 'Apr → Jun 2025',
  },
  {
    name: 'Calculator',
    tagline: 'Personal Project · Luminar Internship',
    description:
      'Internship task from Luminar — I challenged myself to go beyond a basic calculator. Built with multi-level UI, clean button design, history tracking, and keyboard support. Focused on doing something different and polished, not just functional.',
    screenshot: new URL('../assets/calculater.png', import.meta.url).href,
    live: 'https://calculator-cyan-eight-92.vercel.app/',
    github: 'https://github.com/mohammedshanid',
    tech: ['React', 'Tailwind', 'CSS Animations'],
    stats: [],
    period: '2024',
  },
]

/* ─── reveal hook: returns [ref, visible] ─── */
function useReveal(threshold = 0.06) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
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
        /* ── row hover ── */
        .proj-item {
          border-radius: 10px;
          transition: background 0.22s ease;
        }
        .proj-item:hover                  { background: rgba(100,255,218,0.03); }
        .proj-item:hover .proj-thumb      { border-color: rgba(100,255,218,0.28) !important; }
        .proj-item:hover .proj-thumb img  { transform: scale(1.06); }
        .proj-item:hover .proj-name       { color: var(--teal) !important; }

        /* ── thumbnail ── */
        .proj-thumb {
          flex-shrink: 0; width: 140px; height: 90px;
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

        /* ── link icon ── */
        .row-link { transition: color 0.18s ease, transform 0.18s ease; }
        .row-link:hover { color: var(--teal) !important; transform: translateY(-2px); }

        /* ── tech pill ── */
        .tech-pill { transition: border-color 0.18s ease, color 0.18s ease; }
        .tech-pill:hover { border-color: var(--teal-border) !important; color: var(--teal) !important; }

        /* ── collab badge ── */
        .collab-badge {
          display: inline-flex; align-items: center; gap: 3px;
          font-size: 10px; font-family: monospace;
          padding: 1px 6px; border-radius: 4px;
          background: rgba(130,170,255,0.1);
          border: 1px solid rgba(130,170,255,0.2);
          color: #82aaff;
        }

        /* ── divider ── */
        .proj-divider { height: 1px; background: rgba(255,255,255,0.05); margin: 0 8px; }

        /* ── proj-name transition ── */
        .proj-name { transition: color 0.2s ease; }

        @media (max-width: 480px) {
          .proj-thumb { width: 88px; height: 58px; }
        }
      `}</style>

      <div className="max-w-3xl mx-auto">

        {/* ── Heading ── */}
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

        {/* ── Project rows ── */}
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

      </div>
    </section>
  )
}

function ProjectRow({ project }) {
  return (
    <div className="flex gap-5 p-4">

      {/* ── Thumbnail ── */}
      <a
        href={project.live !== '#' ? project.live : undefined}
        target="_blank"
        rel="noreferrer"
        className="proj-thumb"
        tabIndex={project.live === '#' ? -1 : 0}
        aria-label={`Visit ${project.name}`}
      >
        <img
          src={project.screenshot}
          alt={project.name}
          onError={e => { e.currentTarget.style.display = 'none' }}
        />
      </a>

      {/* ── Content ── */}
      <div className="flex-1 min-w-0 py-0.5">

        {/* eyebrow row */}
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <p className="font-mono text-xs flex items-center gap-1" style={{ color: 'var(--teal)' }}>
            <Star size={9} className="fill-current flex-shrink-0" />
            {project.tagline}
          </p>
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
                  background:   'rgba(100,255,218,0.08)',
                  borderColor:  'rgba(100,255,218,0.2)',
                  color:        'var(--teal)',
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
                background:   'var(--navy-light)',
                borderColor:  'rgba(255,255,255,0.08)',
                color:        'var(--slate-dark)',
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