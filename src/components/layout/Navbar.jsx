import { useState, useEffect } from 'react'
import { personal } from '../../data'
import { Menu, X, Code2, Link, Download } from 'lucide-react'

const sections = [
  { id: 'about',      label: 'About',      num: '01' },
  { id: 'experience', label: 'Experience', num: '02' },
  { id: 'projects',   label: 'Projects',   num: '03' },
  { id: 'skills',     label: 'Skills',     num: '04' },
  { id: 'contact',    label: 'Contact',    num: '05' },
]

export default function Navbar() {
  const [open,     setOpen]     = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [active,   setActive]   = useState('')

  /* scroll progress + blur trigger */
  useEffect(() => {
    const fn = () => {
      const scrolled = window.scrollY
      const total    = document.body.scrollHeight - window.innerHeight
      setScrolled(scrolled > 20)
      setProgress(total > 0 ? (scrolled / total) * 100 : 0)
    }
    window.addEventListener('scroll', fn, { passive: true })
    fn()
    return () => window.removeEventListener('scroll', fn)
  }, [])

  /* active section */
  useEffect(() => {
    const ids = sections.map(s => s.id)
    const fn = () => {
      let cur = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) cur = id
      }
      setActive(cur)
    }
    window.addEventListener('scroll', fn, { passive: true })
    fn()
    return () => window.removeEventListener('scroll', fn)
  }, [])

  /* lock body scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const go = (id) => {
    setOpen(false)
    const el = document.getElementById(id)
    if (!el) return
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' })
  }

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

        /* ── mobile menu slide ── */
        .mobile-menu {
          animation: slideDown 0.25s ease forwards;
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: none; }
        }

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
            Shanid
            <span style={{ color: 'var(--teal)' }}>{'/>'}</span>
          </button>

          {/* Desktop nav — md only (lg uses LeftPanel) */}
          <nav className="hidden md:flex lg:hidden items-center gap-7">
            {sections.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => go(id)}
                className={`nav-link text-xs font-mono tracking-wider uppercase ${active === id ? 'active' : ''}`}
                style={{ color: active === id ? 'var(--white-ish)' : 'var(--slate)' }}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Right side — desktop */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={personal.github}
              target="_blank" rel="noreferrer"
              className="nav-icon"
              style={{ color: 'var(--slate)' }}
              aria-label="GitHub"
            >
              <Code2 size={18} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank" rel="noreferrer"
              className="nav-icon"
              style={{ color: 'var(--slate)' }}
              aria-label="LinkedIn"
            >
              <Link size={18} />
            </a>

            {/* divider */}
            <span style={{ width: 1, height: 16, background: 'rgba(255,255,255,0.1)', display: 'block' }} />

            <a
              href={`mailto:${personal.email}`}
              className="hire-btn px-4 py-1.5 rounded-lg border text-xs font-mono font-semibold"
              style={{ borderColor: 'rgba(100,255,218,0.3)', color: 'var(--teal)', background: 'transparent' }}
            >
              Hire Me
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden w-9 h-9 rounded-lg border flex items-center justify-center nav-icon"
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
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

        {/* ── Mobile menu ── */}
        {open && (
          <div
            className="mobile-menu md:hidden flex flex-col"
            style={{
              background:   'var(--navy-light)',
              borderBottom: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            {/* Nav links */}
            <div className="px-6 pt-5 pb-4 flex flex-col gap-1">
              {sections.map(({ id, label, num }) => (
                <button
                  key={id}
                  onClick={() => go(id)}
                  className={`mob-item flex items-center gap-3 py-2.5 text-left`}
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
                <a
                  href={personal.github} target="_blank" rel="noreferrer"
                  className="nav-icon w-9 h-9 rounded-lg border flex items-center justify-center"
                  style={{ color: 'var(--slate)', borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)' }}
                  aria-label="GitHub"
                >
                  <Code2 size={16} />
                </a>
                <a
                  href={personal.linkedin} target="_blank" rel="noreferrer"
                  className="nav-icon w-9 h-9 rounded-lg border flex items-center justify-center"
                  style={{ color: 'var(--slate)', borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)' }}
                  aria-label="LinkedIn"
                >
                  <Link size={16} />
                </a>
              </div>

              {/* Resume download */}
              <a
                href="/Mohammed_Shanid_T_FlowCV_Resume_2026-06-11.pdf"
                download
                onClick={() => setOpen(false)}
                className="hire-btn flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-mono"
                style={{ borderColor: 'rgba(100,255,218,0.25)', color: 'var(--teal)', background: 'transparent' }}
              >
                <Download size={13} />
                Resume
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  )
}