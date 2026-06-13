import { useEffect, useRef, useState } from 'react'
import { skills } from '../data'
import SectionHeading from '../components/ui/SectionHeading'

/* ── Tech logo map ── */
const techLogos = {
  'React':               'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  'JavaScript (ES6+)':   'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  'Redux Toolkit':       'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg',
  'Tailwind CSS':        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
  'Bootstrap':           'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
  'HTML5':               'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  'CSS3':                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  'Node.js':             'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  'Express.js':          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
  'Socket.io':           'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg',
  'MongoDB Atlas':       'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  'Mongoose':            'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  'REST APIs':           'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',
  'JWT Authentication':  'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  'AWS S3':              'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg',
  'AWS Rekognition':     'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg',
  'DigitalOcean':        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/digitalocean/digitalocean-original.svg',
  'Vercel':              'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg',
  'Render':              'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  'Git':                 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  'GitHub':              'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
  'Postman':             'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg',
  'Figma':               'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
}

/* SVGs that are dark/invisible on dark bg — invert to make visible */
const needsInvert = new Set(['Express.js', 'GitHub', 'Socket.io'])

/* ── Experience tag per skill ── */
const experienceMap = {
  'React':              '1+ yr',
  'JavaScript (ES6+)': '1+ yr',
  'Redux Toolkit':      '1+ yr',
  'Tailwind CSS':       '1+ yr',
  'HTML5':              '1+ yr',
  'CSS3':               '1+ yr',
  'Bootstrap':          '1+ yr',
  'Node.js':            '1+ yr',
  'Express.js':         '1+ yr',
  'Socket.io':          '1+ yr',
  'JWT Authentication': '1+ yr',
  'REST APIs':          '1+ yr',
  'MongoDB Atlas':      '1+ yr',
  'Mongoose':           '1+ yr',
  'AWS S3':             'Familiar',
  'AWS Rekognition':    'Familiar',
  'DigitalOcean':       'Familiar',
  'Vercel':             'Familiar',
  'Render':             'Familiar',
  'Git':                '1+ yr',
  'GitHub':             '1+ yr',
  'Postman':            '1+ yr',
  'Figma':              'Beginner',
}

function expColor(exp) {
  if (exp === '1+ yr')    return 'rgba(100,255,218,0.75)'
  if (exp === 'Familiar') return 'rgba(246,173,85,0.75)'
  return 'rgba(167,139,250,0.75)'
}

/* ── Category visual config ── */
const categoryConfig = {
  'Frontend':       { icon: '⚛', color: '#61dafb' },
  'Backend':        { icon: '⚙', color: '#68d391' },
  'Database':       { icon: '🗄', color: '#f6ad55' },
  'Cloud & DevOps': { icon: '☁', color: '#76e4f7' },
  'Tools':          { icon: '🔧', color: '#b794f4' },
}

/* ─── reveal hook: returns [ref, visible] ─── */
function useReveal(threshold = 0.08) {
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

export default function Skills() {
  const [sectionRef, visible] = useReveal()
  const categories = Object.entries(skills)

  return (
    <section id="skills" ref={sectionRef} className="py-24 px-6">
      <style>{`
        /* ── card hover: lift + teal left accent ── */
        .cat-card {
          border-left: 2px solid transparent !important;
          transition: border-color 0.25s ease,
                      border-left-color 0.25s ease,
                      transform 0.25s ease,
                      box-shadow 0.25s ease;
        }
        .cat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 40px rgba(0,0,0,0.35),
                      0 0 0 1px rgba(100,255,218,0.08);
          border-color: rgba(100,255,218,0.14) !important;
          border-left-color: #64ffda !important;
        }
        .cat-card:hover .card-header {
          background: rgba(100,255,218,0.03);
        }

        /* ── skill row: slide right + teal name ── */
        .skill-row {
          border: 1px solid transparent;
          border-radius: 8px;
          transition: background 0.18s ease,
                      border-color 0.18s ease,
                      transform 0.18s ease;
        }
        .skill-row:hover {
          background: rgba(100,255,218,0.05) !important;
          border-color: rgba(100,255,218,0.14) !important;
          transform: translateX(4px);
        }
        .skill-row:hover .skill-name { color: #64ffda !important; }
        .skill-row:hover .exp-badge  { opacity: 1 !important; }

        /* ── skill-name transition ── */
        .skill-name {
          transition: color 0.15s ease;
        }

        /* ── dark-bg SVG fix ── */
        .logo-invert { filter: invert(1) brightness(0.8); }

        /* ── experience badge ── */
        .exp-badge {
          font-size: 10px;
          padding: 1px 7px;
          border-radius: 100px;
          border: 1px solid;
          flex-shrink: 0;
          opacity: 0.65;
          transition: opacity 0.18s ease;
          font-family: monospace;
        }

        /* ── card header transition ── */
        .card-header {
          transition: background 0.3s ease;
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
            eyebrow="04 · Skills"
            title="My Tech Stack"
            subtitle="Technologies I use to build production-grade applications."
          />
        </div>

        {/* ── Cards grid — each card staggers in ── */}
        <div className="grid sm:grid-cols-2 gap-4">
          {categories.map(([category, items], i) => {
            const cfg = categoryConfig[category] || { icon: '📦', color: '#64ffda' }

            return (
              <div
                key={category}
                className="cat-card rounded-xl overflow-hidden"
                style={{
                  background:  'var(--navy-light)',
                  border:      '1px solid rgba(255,255,255,0.07)',
                  opacity:     visible ? 1 : 0,
                  transform:   visible ? 'translateY(0)' : 'translateY(28px)',
                  transition:  `opacity 0.55s ease ${0.15 + i * 0.1}s, transform 0.55s ease ${0.15 + i * 0.1}s, border-color 0.25s ease, border-left-color 0.25s ease, box-shadow 0.25s ease`,
                }}
              >
                {/* Header */}
                <div
                  className="card-header flex items-center gap-3 px-5 py-4"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
                    style={{
                      background: `${cfg.color}18`,
                      border:     `1px solid ${cfg.color}30`,
                    }}
                  >
                    {cfg.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm" style={{ color: 'var(--white-ish)' }}>
                      {category}
                    </h3>
                    <p className="text-xs font-mono" style={{ color: 'var(--slate-dark)' }}>
                      {items.length} technologies
                    </p>
                  </div>
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: cfg.color, opacity: 0.55 }}
                  />
                </div>

                {/* Skill rows — stagger inside card based on card index + row index */}
                <div className="px-3 py-3 flex flex-col gap-0.5">
                  {items.map((skill, j) => {
                    const logo   = techLogos[skill]
                    const exp    = experienceMap[skill]
                    const eColor = expColor(exp)
                    const invert = needsInvert.has(skill)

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
                        {/* Logo + name */}
                        <div className="flex items-center gap-2.5 min-w-0">
                          {logo ? (
                            <img
                              src={logo}
                              alt={skill}
                              width={15}
                              height={15}
                              className={invert ? 'logo-invert' : ''}
                              style={{
                                objectFit: 'contain',
                                flexShrink: 0,
                                opacity: invert ? 0.7 : 0.85,
                              }}
                              onError={e => { e.currentTarget.style.display = 'none' }}
                            />
                          ) : (
                            <span
                              className="w-3.5 h-3.5 rounded-sm flex-shrink-0"
                              style={{ background: `${cfg.color}30` }}
                            />
                          )}
                          <span
                            className="skill-name text-sm font-mono truncate"
                            style={{ color: 'var(--slate-light)' }}
                          >
                            {skill}
                          </span>
                        </div>

                        {/* Experience badge */}
                        {exp && (
                          <span
                            className="exp-badge ml-2"
                            style={{
                              color:       eColor,
                              borderColor: eColor,
                              background:  eColor.replace('0.75', '0.08'),
                            }}
                          >
                            {exp}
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

        {/* ── Currently learning ── */}
        <div
          className="mt-8 text-center"
          style={{
            opacity:    visible ? 1 : 0,
            transform:  visible ? 'translateY(0)' : 'translateY(16px)',
            transition: `opacity 0.6s ease ${0.15 + categories.length * 0.1 + 0.1}s, transform 0.6s ease ${0.15 + categories.length * 0.1 + 0.1}s`,
          }}
        >
          <p className="text-xs font-mono" style={{ color: 'var(--slate-dark)' }}>
            Always learning ·{' '}
            <span style={{ color: 'var(--teal)' }}>
              Currently exploring: TypeScript · Docker · Next.js
            </span>
          </p>
        </div>

      </div>
    </section>
  )
}