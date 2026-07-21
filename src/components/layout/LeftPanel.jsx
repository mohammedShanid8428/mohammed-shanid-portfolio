import { useState, useEffect } from 'react'
import { personal } from '../../data'
import { Mail, MapPin, Download } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { NAV_ITEMS, RESUME_PATH } from './Navbar'

export default function LeftPanel() {
  const [active,  setActive]  = useState('about')
  const [visible, setVisible] = useState(false)

  /* entrance animation */
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 120)
    return () => clearTimeout(t)
  }, [])

  /* active section tracker — IntersectionObserver instead of a scroll
     loop calling getBoundingClientRect() on every tick. Same rootMargin
     approach as Navbar.jsx so both stay in sync and highlight the same
     section at the same scroll position.

     rootMargin widened from the original 5%-tall band to ~15% so short
     sections (About, Skills) don't get scrolled past before the
     observer catches them, and threshold now samples a few overlap
     points instead of a single crossing instant. */
useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id)
      })
    },
    { rootMargin: '-15% 0px -70% 0px', threshold: [0, 0.1, 0.25] }
  )

  const observedIds = new Set()

  const tryObserve = () => {
    NAV_ITEMS.forEach(({ id }) => {
      if (observedIds.has(id)) return
      const el = document.getElementById(id)
      if (el) {
        observer.observe(el)
        observedIds.add(id)
      }
    })
  }

  tryObserve()

  const mutationObserver = new MutationObserver(() => {
    tryObserve()
    if (observedIds.size === NAV_ITEMS.length) mutationObserver.disconnect()
  })
  mutationObserver.observe(document.body, { childList: true, subtree: true })

  return () => {
    observer.disconnect()
    mutationObserver.disconnect()
  }
}, [])

  return (
    <>
      <style>{`
        /* ── nav item hover ── */
        .lp-nav-btn { transition: none; }
        .lp-nav-btn:hover .lp-nav-line {
          width: 56px !important;
          background: rgba(255,255,255,0.35) !important;
        }
        .lp-nav-btn:hover .lp-nav-label {
          color: var(--slate-light) !important;
        }

        /* ── social icon ── */
        .lp-social {
          transition: color 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
        }
        .lp-social:hover {
          color: var(--teal) !important;
          transform: translateY(-3px);
          border-color: var(--teal-border) !important;
        }

        /* ── availability pulse ── */
        @keyframes lp-pulse {
          0%   { box-shadow: 0 0 0 0 rgba(100,255,218,0.5); }
          70%  { box-shadow: 0 0 0 5px rgba(100,255,218,0); }
          100% { box-shadow: 0 0 0 0 rgba(100,255,218,0); }
        }
        .avail-dot { animation: lp-pulse 2.2s ease infinite; }

        /* ── resume link ── */
        .lp-resume {
          transition: color 0.2s ease, border-color 0.2s ease;
        }
        .lp-resume:hover {
          color: var(--teal) !important;
          border-color: var(--teal-border) !important;
        }
      `}</style>

      <div
        className="flex flex-col gap-10 pt-4 pb-8 lg:pt-0 lg:pb-0 h-full"
        style={{
          opacity:   visible ? 1 : 0,
          transform: visible ? 'none' : 'translateY(16px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}
      >

        {/* ── Identity block ── */}
        <div>
          {/* availability chip */}
          {personal.openToWork && (
            <div
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 mb-5 text-xs font-mono border"
              style={{
                background: 'rgba(100,255,218,0.06)',
                borderColor: 'rgba(100,255,218,0.2)',
                color: 'var(--teal)',
                opacity: visible ? 1 : 0,
                transition: 'opacity 0.5s ease 0.1s',
              }}
            >
              <span className="avail-dot w-1.5 h-1.5 rounded-full" style={{ background: 'var(--teal)' }} />
              Available Now
            </div>
          )}

          {/* Name */}
          <h1
            className="text-4xl font-bold tracking-tight leading-[1.1] mb-2"
            style={{ color: 'var(--white-ish)' }}
          >
            {personal.firstName}
            <br />
            <span style={{ color: 'var(--teal)' }}>{personal.lastName}</span>
          </h1>

          {/* Role */}
          <p className="text-sm font-mono font-semibold mb-3" style={{ color: 'var(--slate-light)' }}>
            MERN Stack Developer
          </p>

          {/* Tagline */}
          <p className="text-sm leading-relaxed" style={{ color: 'var(--slate)', maxWidth: '17rem' }}>
            Scalable APIs · Real-time systems ·
            Production-ready full-stack apps.
          </p>

          {/* Location */}
          <div className="flex items-center gap-1.5 mt-3 text-xs font-mono" style={{ color: 'var(--slate-dark)' }}>
            <MapPin size={11} style={{ color: 'var(--teal)' }} />
            <span>{personal.location}</span>
            <span style={{ color: 'rgba(255,255,255,0.12)' }}>·</span>
            <span style={{ color: 'var(--teal)' }}>→ Dubai 🇦🇪</span>
          </div>
        </div>

        {/* ── Nav — same NAV_ITEMS as Navbar.jsx, no duplicate list ── */}
        <nav className="hidden lg:flex flex-col gap-0.5">
          {NAV_ITEMS.map(({ id, label, num }, i) => {
            const isActive = active === id
            return (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                aria-current={isActive ? 'page' : undefined}
                className="lp-nav-btn flex items-center gap-4 py-2 text-left"
                style={{
                  opacity:   visible ? 1 : 0,
                  transform: visible ? 'none' : 'translateX(-12px)',
                  transition: `opacity 0.5s ease ${0.2 + i * 0.07}s, transform 0.5s ease ${0.2 + i * 0.07}s`,
                }}
              >
                {/* line */}
                <span
                  className="lp-nav-line"
                  style={{
                    display:    'block',
                    height:     '1px',
                    flexShrink: 0,
                    background: isActive ? 'var(--teal)' : 'rgba(255,255,255,0.15)',
                    width:      isActive ? '64px' : '28px',
                    transition: 'width 0.35s ease, background 0.35s ease',
                  }}
                />

                {/* label + number */}
                <span className="flex items-center gap-2">
                  <span
                    className="lp-nav-label font-mono text-xs tracking-widest uppercase"
                    style={{
                      letterSpacing: '1.5px',
                      color: isActive ? 'var(--white-ish)' : 'var(--slate-dark)',
                      transition: 'color 0.3s ease',
                    }}
                  >
                    {label}
                  </span>
                  {isActive && (
                    <span
                      className="font-mono text-xs"
                      style={{ color: 'var(--teal)', opacity: 0.6 }}
                    >
                      {num}
                    </span>
                  )}
                </span>
              </button>
            )
          })}
        </nav>

        {/* ── Bottom block: socials + resume ── */}
        <div className="mt-auto flex flex-col gap-5">

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {[
              { href: personal.github,           icon: <FaGithub    size={16} />, label: 'GitHub'   },
              { href: personal.linkedin,          icon: <FaLinkedinIn size={15} />, label: 'LinkedIn' },
              { href: `mailto:${personal.email}`, icon: <Mail        size={17} />, label: 'Email'    },
            ].map(({ href, icon, label }, i) => (
              
              <a  key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noreferrer"
                aria-label={label}
                className="lp-social w-9 h-9 rounded-lg border flex items-center justify-center"
                style={{
                  color:       'var(--slate)',
                  borderColor: 'rgba(255,255,255,0.08)',
                  background:  'var(--navy-light)',
                  opacity:     visible ? 1 : 0,
                  transition:  `color 0.2s, border-color 0.2s, transform 0.2s, opacity 0.5s ease ${0.55 + i * 0.08}s`,
                }}
              >
                {icon}
              </a>
            ))}
          </div>

          {/* Resume download — same RESUME_PATH constant as Navbar.jsx */}
          
          <a  href={RESUME_PATH}
            download
            className="lp-resume inline-flex items-center gap-2 text-xs font-mono border rounded-lg px-3 py-2 w-fit"
            style={{
              color:       'var(--slate)',
              borderColor: 'rgba(255,255,255,0.08)',
              background:  'var(--navy-light)',
              opacity:     visible ? 1 : 0,
              transition:  'opacity 0.5s ease 0.75s, color 0.2s ease, border-color 0.2s ease',
            }}
          >
            <Download size={12} />
            Download CV
          </a>

        </div>

      </div>
    </>
  )
}