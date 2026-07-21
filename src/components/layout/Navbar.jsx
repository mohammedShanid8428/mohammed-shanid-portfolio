import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { personal } from '../../data'
import { Menu, X, Download } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'

export const NAV_ITEMS = [
  { id: 'about',      label: 'About',      num: '01' },
  { id: 'experience', label: 'Experience', num: '02' },
  { id: 'projects',   label: 'Projects',   num: '03' },
  { id: 'skills',     label: 'Skills',     num: '04' },
  { id: 'contact',    label: 'Contact',    num: '05' },
]

// NOTE: keep this filename in sync with the resume `href` in Hero.jsx
// and Contact.jsx — all three should point to the same physical file.
// Exported so LeftPanel.jsx (and anywhere else) can import the same
// constant instead of hardcoding the filename a second time.
export const RESUME_PATH = '/Mohammed-Shanid-MERN-Developer-Resume.pdf'

export default function Navbar() {
  const [open,     setOpen]     = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [active,   setActive]   = useState('')

  /* scroll progress + blur trigger — throttled via requestAnimationFrame
     so it runs at most once per paint instead of on every scroll event
     (which can fire hundreds of times per second). */
  useEffect(() => {
    let ticking = false
    const update = () => {
      const scrollY = window.scrollY
      const total   = document.body.scrollHeight - window.innerHeight
      setScrolled(scrollY > 20)
      setProgress(total > 0 ? (scrollY / total) * 100 : 0)
      ticking = false
    }
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update)
        ticking = true
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* active section — IntersectionObserver instead of a scroll-driven
     getBoundingClientRect() loop. The browser handles the intersection
     math off the main thread instead of us recalculating on every
     scroll tick, so this is both cheaper and simpler.

     rootMargin trims the viewport to a band roughly between 15% and
     30% from the top (100% - 15% - 70%). Widened from the original
     5%-tall band because short sections (About, Skills) could scroll
     straight through a too-thin band on a fast scroll/trackpad flick
     and never register as active. The threshold array makes the
     observer sample overlap at a few points instead of only a single
     crossing instant, which catches those fast scrolls reliably. */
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

  tryObserve() // catches About/Experience, already mounted

  // Projects/Skills/Contact are lazy-loaded (see App.jsx Suspense) and
  // don't exist in the DOM yet on first mount — watch for them to
  // appear and attach the observer as soon as each one does.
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
        /* ── scroll progress bar ── */
        .nav-progress {
          position: absolute; bottom: 0; left: 0;
          height: 1px;
          background: linear-gradient(90deg, var(--teal), rgba(100,255,218,0.3));
          transition: width 0.1s linear;
          pointer-events: none;
        }

        /* ── desktop nav link ── */
        .nav-link {
          position: relative;
          transition: color 0.2s ease;
        }
        .nav-link::after {
          content: '';
          position: absolute; left: 0; bottom: -2px;
          width: 0; height: 1px;
          background: var(--teal);
          transition: width 0.25s ease;
        }
        .nav-link:hover::after,
        .nav-link.active::after { width: 100%; }

        /* ── mobile nav item ── */
        .mob-item {
          transition: color 0.2s ease, padding-left 0.2s ease;
        }
        .mob-item:hover,
        .mob-item.active { color: var(--teal) !important; padding-left: 4px; }

        /* ── hire me btn ── */
        .hire-btn {
          transition: background 0.2s ease, box-shadow 0.2s ease;
        }
        .hire-btn:hover {
          background: rgba(100,255,218,0.1) !important;
          box-shadow: 0 0 12px rgba(100,255,218,0.15);
        }

        /* ── icon link ── */
        .nav-icon {
          transition: color 0.2s ease, transform 0.2s ease;
        }
        .nav-icon:hover {
          color: var(--teal) !important;
          transform: translateY(-2px);
        }

        /* ── logo ── */
        .nav-logo { transition: opacity 0.2s ease; }
        .nav-logo:hover { opacity: 0.8; }
      `}</style>

      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background:    scrolled ? 'rgba(10,25,47,0.93)' : 'transparent',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          borderBottom:  scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
        }}
      >
        {/* ── scroll progress bar ── */}
        <div className="nav-progress" style={{ width: `${progress}%` }} />

        <div className="max-w-screen-xl mx-auto px-6 lg:px-16 h-16 flex items-center justify-between">

          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="nav-logo font-bold text-sm font-mono"
            style={{ color: 'var(--white-ish)' }}
          >
            <span style={{ color: 'var(--teal)' }}>{'<'}</span>
            Shanid.dev
            <span style={{ color: 'var(--teal)' }}>{'/>'}</span>
          </button>

          {/* Desktop nav — md only (lg uses LeftPanel) */}
          <nav className="hidden md:flex lg:hidden items-center gap-7">
            {NAV_ITEMS.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => go(id)}
                aria-current={active === id ? 'page' : undefined}
                className={`nav-link text-xs font-mono tracking-wider uppercase ${active === id ? 'active' : ''}`}
                style={{ color: active === id ? 'var(--white-ish)' : 'var(--slate)' }}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Right side — desktop */}
          <div className="hidden md:flex items-center gap-4">
            
             <a href={personal.github}
              target="_blank" rel="noreferrer"
              className="nav-icon"
              style={{ color: 'var(--slate)' }}
              aria-label="GitHub"
            >
              <FaGithub size={18} />
            </a>
            
             <a href={personal.linkedin}
              target="_blank" rel="noreferrer"
              className="nav-icon"
              style={{ color: 'var(--slate)' }}
              aria-label="LinkedIn"
            >
              <FaLinkedinIn size={17} />
            </a>

            {/* divider */}
            <span style={{ width: 1, height: 16, background: 'rgba(255,255,255,0.1)', display: 'block' }} />

            
             <a href={`mailto:${personal.email}`}
              className="hire-btn px-4 py-1.5 rounded-lg border text-xs font-mono font-semibold"
              style={{ borderColor: 'rgba(100,255,218,0.3)', color: 'var(--teal)', background: 'transparent' }}
            >
              Let's Connect
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden w-9 h-9 rounded-lg border flex items-center justify-center nav-icon"
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            style={{
              color:       'var(--slate)',
              borderColor: open ? 'rgba(100,255,218,0.3)' : 'rgba(255,255,255,0.08)',
              background:  'var(--navy-light)',
              transition:  'border-color 0.2s ease, color 0.2s ease',
            }}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* ── Mobile menu — Framer Motion, consistent with the rest of the app ── */}
        <AnimatePresence>
          {open && (
            <motion.div
              className="md:hidden flex flex-col overflow-hidden"
              style={{
                background:   'var(--navy-light)',
                borderBottom: '1px solid rgba(255,255,255,0.07)',
              }}
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {/* Nav links */}
              <div className="px-6 pt-5 pb-4 flex flex-col gap-1">
                {NAV_ITEMS.map(({ id, label, num }) => (
                  <button
                    key={id}
                    onClick={() => go(id)}
                    aria-current={active === id ? 'page' : undefined}
                    className="mob-item flex items-center gap-3 py-2.5 text-left"
                    style={{ color: active === id ? 'var(--teal)' : 'var(--slate-light)' }}
                  >
                    <span
                      className="font-mono text-xs"
                      style={{ color: active === id ? 'var(--teal)' : 'rgba(255,255,255,0.2)' }}
                    >
                      {num}
                    </span>
                    <span className="text-sm font-semibold">{label}</span>
                    {active === id && (
                      <span
                        className="ml-auto w-1.5 h-1.5 rounded-full"
                        style={{ background: 'var(--teal)' }}
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Bottom row */}
              <div
                className="px-6 py-4 flex items-center justify-between"
                style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
              >
                {/* Socials */}
                <div className="flex items-center gap-3">
                  
                  <a  href={personal.github} target="_blank" rel="noreferrer"
                    className="nav-icon w-9 h-9 rounded-lg border flex items-center justify-center"
                    style={{ color: 'var(--slate)', borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)' }}
                    aria-label="GitHub"
                  >
                    <FaGithub size={16} />
                  </a>
                  
                   <a href={personal.linkedin} target="_blank" rel="noreferrer"
                    className="nav-icon w-9 h-9 rounded-lg border flex items-center justify-center"
                    style={{ color: 'var(--slate)', borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)' }}
                    aria-label="LinkedIn"
                  >
                    <FaLinkedinIn size={15} />
                  </a>
                </div>

                {/* Resume download */}
                
                 <a href={RESUME_PATH}
                  download
                  onClick={() => setOpen(false)}
                  className="hire-btn flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-mono"
                  style={{ borderColor: 'rgba(100,255,218,0.25)', color: 'var(--teal)', background: 'transparent' }}
                >
                  <Download size={13} />
                  Download CV
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}