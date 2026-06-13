import { useEffect, useRef, useState } from 'react'
import { personal, education } from '../data'
import SectionHeading from '../components/ui/SectionHeading'
import { GraduationCap, MapPin, Mail, Phone } from 'lucide-react'

/* ─── reveal hook: fires once when element enters viewport ─── */
function useReveal(threshold = 0.1) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return [ref, visible]
}

/* ─── counter hook: counts from 0 to target once triggered ─── */
function useCounter(target, duration = 1200, trigger = false) {
  const [count, setCount] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    if (!trigger || started.current) return
    // targets like "1+", "5+", "∞", "2" — extract numeric part
    const numeric = parseInt(target, 10)
    if (isNaN(numeric)) {
      setCount(target) // non-numeric (∞, emoji) — just show as-is
      started.current = true
      return
    }
    started.current = true
    const steps = 30
    const interval = duration / steps
    let step = 0
    const timer = setInterval(() => {
      step++
      const progress = step / steps
      // ease-out: fast start, slow end
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * numeric))
      if (step >= steps) clearInterval(timer)
    }, interval)
    return () => clearInterval(timer)
  }, [trigger, target, duration])

  return count
}

/* ─── individual stat card with its own counter ─── */
function StatCard({ num, label, sub, trigger, delay }) {
  const count = useCounter(num, 1000, trigger)
  const suffix = typeof num === 'string' && num.endsWith('+') ? '+' : ''
  const isSymbol = isNaN(parseInt(num, 10))
  const display = isSymbol ? num : `${count}${suffix}`

  return (
    <div
      className="stat-card bg-surface border border-surface-2 rounded-xl p-5 text-center"
      style={{
        opacity: trigger ? 1 : 0,
        transform: trigger ? 'translateY(0)' : 'translateY(24px)',
        transition: `opacity 0.55s ease ${delay}s, transform 0.55s ease ${delay}s`,
      }}
    >
      <p className="font-display text-3xl font-bold text-accent leading-none">{display}</p>
      <p className="text-foreground-dim text-xs font-semibold mt-2 leading-tight">{label}</p>
      <p className="text-muted text-xs font-mono mt-0.5 opacity-60">{sub}</p>
    </div>
  )
}

export default function About() {
  const [sectionRef, visible] = useReveal(0.1)

  /* stagger helper — returns inline transition style */
  const fadeStyle = (delayS) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(28px)',
    transition: `opacity 0.65s ease ${delayS}s, transform 0.65s ease ${delayS}s`,
  })

  const stats = [
    { num: '1+', label: 'Year Experience',  sub: 'production env' },
    { num: '2',  label: 'Companies',         sub: 'worked at'     },
    { num: '5+', label: 'Projects Shipped',  sub: 'end-to-end'    },
    { num: '∞',  label: 'Coffee Consumed',   sub: '☕'            },
  ]

  return (
    <section id="about" ref={sectionRef} className="py-24 px-6">
      <style>{`
        /* ── stat card hover ── */
        .stat-card {
          position: relative;
          overflow: hidden;
          cursor: default;
        }
        .stat-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 0%, rgba(100,255,218,0.08) 0%, transparent 70%);
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
        }
        .stat-card:hover {
          transform: translateY(-3px) !important;
          border-color: var(--teal-border) !important;
          transition: border-color 0.25s ease, transform 0.25s ease !important;
        }
        .stat-card:hover::before { opacity: 1; }

        /* ── education card hover ── */
        .edu-card {
          transition: border-color 0.25s ease, transform 0.25s ease;
        }
        .edu-card:hover {
          transform: translateY(-2px);
          border-color: var(--teal-border) !important;
        }

        /* ── contact pill hover ── */
        .contact-pill {
          transition: border-color 0.2s ease, color 0.2s ease;
        }
        .contact-pill:hover {
          border-color: var(--teal-border) !important;
          color: var(--teal) !important;
        }

        /* ── cursor blink ── */
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        .cursor-blink {
          display: inline-block;
          width: 8px; height: 14px;
          background: var(--teal);
          border-radius: 1px;
          margin-left: 3px;
          vertical-align: middle;
          animation: blink 1.1s step-end infinite;
        }
      `}</style>

      <div className="max-w-6xl mx-auto">

        {/* ── Heading ── */}
        <div style={fadeStyle(0.05)}>
          <SectionHeading
            eyebrow="01 · About"
            title="Who I Am"
            subtitle="A full-stack developer who cares equally about the quality of the API and the quality of the UI."
          />
        </div>

        {/* ── Bio ── */}
        <div style={fadeStyle(0.15)} className="mb-10 space-y-4 max-w-3xl">
          <p className="text-foreground-dim leading-relaxed text-base">
            {personal.bio}
          </p>
          <p className="text-foreground-dim leading-relaxed text-base">
            {personal.bio2}
          </p>
        </div>

        {/* ── Bottom row: education + stats ── */}
        <div className="grid md:grid-cols-2 gap-5">

          {/* Education card */}
          <div
            className="edu-card bg-surface border border-surface-2 rounded-xl p-6"
            style={fadeStyle(0.25)}
          >
            <div className="flex items-start gap-6">
              <div className="w-10 h-10 rounded-lg bg-accent-dim border border-accent-border flex items-center justify-center flex-shrink-0">
                <GraduationCap size={18} className="text-accent" />
              </div>
              <div>
                <p className="font-mono text-accent text-md mb-2 tracking-widest uppercase">Education</p>
                {education.map((edu, i) => (
                  <div key={i}>
                    <h3 className="font-display font-semibold text-foreground text-base leading-snug">
                      {edu.degree}
                    </h3>
                    <p className="text-muted-light text-sm mt-1">{edu.institution}</p>
                    <p className="text-foreground text-xs mt-0.5">{edu.university}</p>
                    <p className="text-foreground text-xs mt-2 font-mono">
                      {edu.period} · {edu.location}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats grid — each card staggers independently */}
          <div className="grid grid-cols-2 gap-3 mb-6 md:mb-0">
            {stats.map(({ num, label, sub }, i) => (
              <StatCard
                key={label}
                num={num}
                label={label}
                sub={sub}
                trigger={visible}
                delay={0.3 + i * 0.08}
              />
            ))}
          </div>

        </div>

        {/* ── Contact pills ── */}
        <div
          className="flex flex-wrap gap-3 mt-6 mb-12"
          style={fadeStyle(0.55)}
        >
          <ContactPill icon={<Mail  size={13} />}  value={personal.email}    href={`mailto:${personal.email}`} />
          <ContactPill icon={<Phone size={13} />}  value={personal.phone}    href={`tel:${personal.phone}`} />
          <ContactPill icon={<MapPin size={13} />} value={personal.location} />
        </div>

      </div>
    </section>
  )
}

/* ─── ContactPill ─── */
function ContactPill({ icon, value, href }) {
  const inner = (
    <span
      className="contact-pill inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono"
      style={{
        background:   'var(--navy-light)',
        borderColor:  'rgba(255,255,255,0.08)',
        color:        'var(--slate-light)',
      }}
    >
      <span className="text-accent">{icon}</span>
      {value}
    </span>
  )
  return href ? <a href={href}>{inner}</a> : inner
}