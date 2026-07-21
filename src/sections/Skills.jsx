import { useEffect, useRef, useState } from 'react'
import { Atom, Settings2, Database, Cloud, Wrench, BookOpen } from 'lucide-react'
import {
  SiAxios,
  SiCloudinary,
  SiRender,
  SiResend,
  SiPuppeteer,
} from 'react-icons/si'
import { skills } from '../data'
import SectionHeading from '../components/ui/SectionHeading'

// ─── Devicon SVG URLs ────────────────────────────────────────────────────────
const techLogos = {
  'React':               'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  'JavaScript (ES6+)':   'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  'Redux Toolkit':       'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg',
  'Zustand':             'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  'Tailwind CSS':        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
  'Bootstrap':           'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
  'HTML5':               'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  'CSS3':                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  'Node.js':             'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  'Express.js':          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
  'Socket.io':           'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg',
  'MongoDB':              'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  'MongoDB Atlas':       'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  'Mongoose':            'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  'REST API Design':     'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',
  'JWT Authentication':  'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  'MVC Architecture':    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  'AWS S3':              'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg',
  'AWS Rekognition':     'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg',
  'DigitalOcean':        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/digitalocean/digitalocean-original.svg',
  'Vercel':              'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg',
  'Git':                 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  'GitHub':              'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
  'Postman':             'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg',
  'Figma':               'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
  'TypeScript':          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  'Docker':              'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
  'Next.js':             'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
}

// Skills that need white inversion (dark logos on dark bg)
const needsInvert = new Set(['Express.js', 'GitHub', 'Socket.io', 'Next.js'])

// react-icons/si components for skills without a devicon
const siIcons = {
  'Axios':      SiAxios,
  'Cloudinary': SiCloudinary,
  'Render':     SiRender,
  'Resend':     SiResend,
  'Puppeteer':  SiPuppeteer,
}

// ─── Experience Map ──────────────────────────────────────────────────────────
const experienceMap = {
  'React':              '1+ yr',
  'JavaScript (ES6+)': '1+ yr',
  'Redux Toolkit':      '1+ yr',
  'Zustand':            '1+ yr',
  'Tailwind CSS':       '1+ yr',
  'HTML5':              '1+ yr',
  'CSS3':               '1+ yr',
  'Bootstrap':          '1+ yr',
  'Node.js':            '1+ yr',
  'Express.js':         '1+ yr',
  'Socket.io':          '1+ yr',
  'JWT Authentication': '1+ yr',
  'REST API Design':    '1+ yr',
  'MVC Architecture':   '1+ yr',
  'Puppeteer':          '1+ yr',
  'MongoDB':            '1+ yr',
  'MongoDB Atlas':      '1+ yr',
  'Mongoose':           '1+ yr',
  'AWS S3':             'Familiar',
  'AWS Rekognition':    'Familiar',
  'DigitalOcean':       'Familiar',
  'Vercel':             'Familiar',
  'Render':             'Familiar',
  'Cloudinary':         'Familiar',
  'Git':                '1+ yr',
  'GitHub':             '1+ yr',
  'Postman':            '1+ yr',
  'Figma':              'Beginner',
  'Axios':              '1+ yr',
  'Resend':             'Familiar',
  'TypeScript':         'Learning',
  'Docker':             'Learning',
  'Next.js':            'Learning',
}

// Display label shown on the badge — kept separate from the internal
// experienceMap key so color logic (expColor) still works off "Familiar".
function expLabel(exp) {
  if (exp === 'Familiar') return 'Working Knowledge'
  return exp
}

function expColor(exp) {
  if (exp === '1+ yr')    return 'rgba(100,255,218,0.75)'
  if (exp === 'Familiar') return 'rgba(246,173,85,0.75)'
  if (exp === 'Learning') return 'rgba(130,170,255,0.75)'
  return 'rgba(167,139,250,0.75)'   // Beginner
}

// ─── Category Config — Lucide icons replace emoji ───────────────────────────
const categoryConfig = {
  'Frontend':       { icon: Atom,      color: '#61dafb' },
  'Backend':        { icon: Settings2, color: '#68d391' },
  'Database':       { icon: Database,  color: '#f6ad55' },
  'Cloud & DevOps': { icon: Cloud,     color: '#76e4f7' },
  'Tools':          { icon: Wrench,    color: '#b794f4' },
  'Learning':       { icon: BookOpen,  color: '#82aaff' },
}

// ─── Intersection-observer reveal hook ──────────────────────────────────────
function useReveal(threshold = 0.08) {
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

// ─── Skill logo component ────────────────────────────────────────────────────
function SkillLogo({ skill, cfg }) {
  const SiIcon = siIcons[skill]
  const deviconUrl = techLogos[skill]
  const invert = needsInvert.has(skill)

  if (SiIcon) {
    return (
      <SiIcon
        size={15}
        style={{ flexShrink: 0, opacity: 0.85, color: cfg.color }}
        aria-hidden="true"
      />
    )
  }

  if (deviconUrl) {
    return (
      <img
        src={deviconUrl}
        alt={skill}
        width={15}
        height={15}
        className={invert ? 'logo-invert' : ''}
        style={{ objectFit: 'contain', flexShrink: 0, opacity: invert ? 0.7 : 0.85 }}
        onError={e => { e.currentTarget.style.display = 'none' }}
      />
    )
  }

  // Fallback: colored dot
  return (
    <span
      className="w-3.5 h-3.5 rounded-sm flex-shrink-0"
      style={{ background: `${cfg.color}30` }}
    />
  )
}

// ─── Main Component ──────────────────────────────────────────────────────────
export default function Skills() {
  const [sectionRef, visible] = useReveal()
  const categories = Object.entries(skills)

  return (
    <section id="skills" ref={sectionRef} className="py-24 px-6">
      <style>{`
        .cat-card {
          border-left: 2px solid transparent !important;
          transition: border-color 0.25s ease, border-left-color 0.25s ease,
                      transform 0.25s ease, box-shadow 0.25s ease;
        }
        .cat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 40px rgba(0,0,0,0.35), 0 0 0 1px rgba(100,255,218,0.08);
          border-color: rgba(100,255,218,0.14) !important;
          border-left-color: #64ffda !important;
        }
        .cat-card:hover .card-header { background: rgba(100,255,218,0.03); }

        .skill-row {
          border: 1px solid transparent;
          border-radius: 8px;
          transition: background 0.18s ease, border-color 0.18s ease, transform 0.18s ease;
        }
        .skill-row:hover {
          background: rgba(100,255,218,0.05) !important;
          border-color: rgba(100,255,218,0.14) !important;
          transform: translateX(4px);
        }
        .skill-row:hover .skill-name  { color: #64ffda !important; }
        .skill-row:hover .exp-badge   { opacity: 1 !important; }

        .skill-name  { transition: color 0.15s ease; }
        .logo-invert { filter: invert(1) brightness(0.8); }

        .exp-badge {
          font-size: 10px; padding: 1px 7px; border-radius: 100px;
          border: 1px solid; flex-shrink: 0; opacity: 0.65;
          transition: opacity 0.18s ease; font-family: monospace;
          white-space: nowrap;
        }
        .card-header { transition: background 0.3s ease; }

        .cat-card.learning-card {
          border-style: dashed !important;
          border-color: rgba(130,170,255,0.2) !important;
          border-left-color: transparent !important;
        }
        .cat-card.learning-card:hover {
          border-left-color: #82aaff !important;
          border-color: rgba(130,170,255,0.35) !important;
        }

        .cat-icon {
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>

      <div className="max-w-3xl mx-auto">

        {/* Section heading */}
        <div
          style={{
            opacity:    visible ? 1 : 0,
            transform:  visible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.6s ease 0.05s, transform 0.6s ease 0.05s',
          }}
        >
          <SectionHeading
            eyebrow="04 · Skills"
            title="My Tech Stack"
            subtitle="Technologies I use to build production-grade applications."
          />
        </div>

        {/* Category grid */}
        <div className="grid sm:grid-cols-2 gap-4">
          {categories.map(([category, items], i) => {
            const cfg = categoryConfig[category] || { icon: Wrench, color: '#64ffda' }
            const isLearning = category === 'Learning'
            const IconComponent = cfg.icon

            return (
              <div
                key={category}
                className={`cat-card rounded-xl overflow-hidden${isLearning ? ' learning-card' : ''}`}
                style={{
                  background:  'var(--navy-light)',
                  border:      '1px solid rgba(255,255,255,0.07)',
                  opacity:     visible ? 1 : 0,
                  transform:   visible ? 'translateY(0)' : 'translateY(28px)',
                  transition:  `opacity 0.55s ease ${0.15 + i * 0.1}s, transform 0.55s ease ${0.15 + i * 0.1}s, border-color 0.25s ease, border-left-color 0.25s ease, box-shadow 0.25s ease`,
                }}
              >
                {/* Card header */}
                <div
                  className="card-header flex items-center gap-3 px-5 py-4"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
                >
                  {/* Lucide icon */}
                  <div
                    className="cat-icon w-8 h-8 rounded-lg flex-shrink-0"
                    style={{
                      background: `${cfg.color}18`,
                      border:     `1px solid ${cfg.color}30`,
                    }}
                  >
                    <IconComponent
                      size={15}
                      strokeWidth={1.75}
                      color={cfg.color}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm" style={{ color: 'var(--white-ish)' }}>
                      {category}
                      {isLearning && (
                        <span
                          className="ml-2 text-xs font-mono font-normal px-1.5 py-0.5 rounded"
                          style={{ background: 'rgba(130,170,255,0.1)', color: '#82aaff' }}
                        >
                          in progress
                        </span>
                      )}
                    </h3>
                    <p className="text-xs font-mono" style={{ color: 'var(--slate-dark)' }}>
                      {items.length} {isLearning ? 'actively learning' : 'technologies'}
                    </p>
                  </div>

                  {/* Status dot */}
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: cfg.color, opacity: 0.55 }}
                  />
                </div>

                {/* Skill rows */}
                <div className="px-3 py-3 flex flex-col gap-0.5">
                  {items.map((skill, j) => {
                    const exp    = experienceMap[skill]
                    const eColor = expColor(exp)

                    return (
                      <div
                        key={skill}
                        className="skill-row flex items-center justify-between px-3 py-2 cursor-default"
                        style={{
                          opacity:    visible ? 1 : 0,
                          transform:  visible ? 'translateX(0)' : 'translateX(-10px)',
                          transition: `opacity 0.4s ease ${0.25 + i * 0.1 + j * 0.04}s, transform 0.4s ease ${0.25 + i * 0.1 + j * 0.04}s`,
                        }}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <SkillLogo skill={skill} cfg={cfg} />
                          <span
                            className="skill-name text-sm font-mono truncate"
                            style={{ color: 'var(--slate-light)' }}
                          >
                            {skill}
                          </span>
                        </div>

                        {exp && (
                          <span
                            className="exp-badge ml-2"
                            style={{
                              color:       eColor,
                              borderColor: eColor,
                              background:  eColor.replace('0.75', '0.08'),
                            }}
                          >
                            {expLabel(exp)}
                          </span>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Legend */}


      </div>
    </section>
  )
}