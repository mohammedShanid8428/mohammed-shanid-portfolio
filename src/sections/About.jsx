import { useEffect, useRef, useState } from 'react'
import { personal, education } from '../data'
import SectionHeading from '../components/ui/SectionHeading'
import { GraduationCap, MapPin, Mail, Phone, CheckCircle2 } from 'lucide-react'

function useReveal(threshold = 0.1) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return [ref, visible]
}

function useCounter(target, duration = 1200, trigger = false) {
  const [count, setCount] = useState(0)
  const started = useRef(false)
  useEffect(() => {
    if (!trigger || started.current) return
    const numeric = parseInt(target, 10)
    if (isNaN(numeric)) { setCount(target); started.current = true; return }
    started.current = true
    const steps = 30
    const interval = duration / steps
    let step = 0
    const timer = setInterval(() => {
      step++
      const eased = 1 - Math.pow(1 - step / steps, 3)
      setCount(Math.round(eased * numeric))
      if (step >= steps) clearInterval(timer)
    }, interval)
    return () => clearInterval(timer)
  }, [trigger, target, duration])
  return count
}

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
      <p className="text-muted-light text-xs font-mono mt-0.5 opacity-60">{sub}</p>
    </div>
  )
}

export default function About() {
  const [sectionRef, visible] = useReveal(0.1)

  const fadeStyle = (delayS) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(28px)',
    transition: `opacity 0.65s ease ${delayS}s, transform 0.65s ease ${delayS}s`,
  })

  const stats = [
    { num: '1+',  label: 'Year Experience',    sub: 'production environment'   },
    { num: '2',   label: 'Companies',           sub: 'professional experience' },
    { num: '20+', label: 'Projects Built',      sub: 'MERN & frontend'         },
    { num: '4',   label: 'Production Projects', sub: 'client & personal'       },
  ]

  /* What I bring — scannable bullets replacing long bio para */
  const pillars = [
    'Backend-first thinking — APIs designed for reliability before UI is wired',
    'Real-time systems using Socket.io with dynamic delivery states',
    'Secure auth flows: JWT + refresh tokens + OTP + face verification',
    'Production deployments on AWS S3, DigitalOcean, Vercel, and Render',
  ]

  return (
    <section id="about" ref={sectionRef} className="py-16 sm:py-24 px-5 sm:px-6">
      <style>{`
        .stat-card {
          position: relative; overflow: hidden; cursor: default;
        }
        .stat-card::before {
          content: '';
          position: absolute; inset: 0;
          background: radial-gradient(circle at 50% 0%, rgba(100,255,218,0.08) 0%, transparent 70%);
          opacity: 0; transition: opacity 0.3s ease; pointer-events: none;
        }
        .stat-card:hover {
          transform: translateY(-3px) !important;
          border-color: var(--teal-border) !important;
          transition: border-color 0.25s ease, transform 0.25s ease !important;
        }
        .stat-card:hover::before { opacity: 1; }
        .edu-card { transition: border-color 0.25s ease, transform 0.25s ease; }
        .edu-card:hover { transform: translateY(-2px); border-color: var(--teal-border) !important; }
        .contact-pill { transition: border-color 0.2s ease, color 0.2s ease; }
        .contact-pill:hover { border-color: var(--teal-border) !important; color: var(--teal) !important; }
        .pillar-item { transition: border-color 0.2s ease, background 0.2s ease; }
        .pillar-item:hover { border-color: rgba(100,255,218,0.2) !important; background: rgba(100,255,218,0.03) !important; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        .cursor-blink {
          display: inline-block; width: 8px; height: 14px;
          background: var(--teal); border-radius: 1px; margin-left: 3px;
          vertical-align: middle; animation: blink 1.1s step-end infinite;
        }
      `}</style>

      <div className="max-w-6xl mx-auto">

        {/* ── Heading ── */}
        <div style={fadeStyle(0.05)}>
          <SectionHeading
            eyebrow="01 · About"
            title="Who I Am"
            subtitle="Full-stack developer who cares equally about the quality of the API and the quality of the UI."
          />
        </div>

        {/* ── Bio — concise ── */}
        <div style={fadeStyle(0.15)} className="mb-8 max-w-3xl">
          <p className="text-foreground-dim leading-relaxed text-base mb-4">
            MERN Stack Developer with 1+ year of experience building production-ready web applications
            using React, Node.js, Express.js, and MongoDB. Previously worked at{' '}
            <span style={{ color: 'var(--teal)' }}>Eaarth Studios</span>, developing scalable
            enterprise features and secure backend systems for production use.
          </p>
        </div>

        {/* ── Pillars ── */}
        <div style={fadeStyle(0.22)} className="mb-10 max-w-3xl">
          <ul className="space-y-2">
            {pillars.map((p, i) => (
              <li
                key={i}
                className="pillar-item flex items-start gap-3 px-3 py-2.5 rounded-lg border"
                style={{ borderColor: 'rgba(255,255,255,0.06)', background: 'transparent' }}
              >
                <CheckCircle2
                  size={13}
                  className="flex-shrink-0 mt-0.5"
                  style={{ color: 'var(--teal)' }}
                />
                <span className="text-sm leading-relaxed" style={{ color: 'var(--slate)' }}>{p}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Bottom row: education + stats ── */}
        <div className="grid md:grid-cols-2 gap-5">

          {/* Education card */}
          <div
            className="edu-card bg-surface border border-surface-2 rounded-xl p-6"
            style={fadeStyle(0.3)}
          >
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:gap-6">
              <div className="w-10 h-10 rounded-lg bg-accent-dim border border-accent-border flex items-center justify-center flex-shrink-0">
                <GraduationCap size={18} className="text-accent" />
              </div>
              <div className="min-w-0">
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

          {/* Stats grid */}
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
        <div className="flex flex-wrap gap-3 mt-6 mb-12" style={fadeStyle(0.55)}>
          <ContactPill icon={<Mail  size={13} />}  value={personal.email}    href={`mailto:${personal.email}`} />
          <ContactPill icon={<Phone size={13} />}  value={personal.phone}    href={`tel:${personal.phone}`} />
          <ContactPill icon={<MapPin size={13} />} value={personal.location} />
        </div>

      </div>
    </section>
  )
}

function ContactPill({ icon, value, href }) {
  const inner = (
    <span
      className="contact-pill inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono max-w-full"
      style={{
        background:  'var(--navy-light)',
        borderColor: 'rgba(255,255,255,0.08)',
        color:       'var(--slate-light)',
      }}
    >
      <span className="text-accent flex-shrink-0">{icon}</span>
      <span className="break-words" style={{ wordBreak: 'break-word' }}>{value}</span>
    </span>
  )
  return href ? <a href={href} className="max-w-full">{inner}</a> : inner
}