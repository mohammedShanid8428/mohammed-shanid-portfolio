import { useEffect, useRef, useState } from 'react'
import { experience } from '../data'
import SectionHeading from '../components/ui/SectionHeading'
import Badge from '../components/ui/badge'
import { CheckCircle2, Briefcase, MapPin, Calendar } from 'lucide-react'

/* ─── reveal hook: returns [ref, visible] ─── */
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

/* ─── timeline line grow animation ─── */
function TimelineLine({ visible }) {
  return (
    <div
      className="absolute left-4 top-2 bottom-2 w-px"
      style={{
        background: 'rgba(255,255,255,0.07)',
        transformOrigin: 'top',
        transform: visible ? 'scaleY(1)' : 'scaleY(0)',
        transition: 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.1s',
      }}
    />
  )
}

export default function Experience() {
  const [sectionRef, visible] = useReveal(0.05)

  return (
    <section id="experience" ref={sectionRef} className="py-24 px-4 sm:px-6">
      <style>{`
        /* ── card inner hover ── */
        .job-card-inner {
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .job-card-inner:hover {
          border-color: var(--teal-border) !important;
          box-shadow: 0 0 0 1px rgba(100,255,218,0.08), 0 8px 32px rgba(0,0,0,0.25);
        }

        /* ── left accent bar on hover ── */
        .job-card-inner::before {
          content: '';
          position: absolute;
          left: 0; top: 20%; bottom: 20%;
          width: 2px;
          background: var(--teal);
          border-radius: 2px;
          opacity: 0;
          transition: opacity 0.25s ease;
        }
        .job-card-inner:hover::before { opacity: 1; }

        /* ── timeline dot ── */
        .timeline-dot {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .timeline-dot:hover {
          transform: scale(1.4) !important;
          box-shadow: 0 0 0 6px rgba(100,255,218,0.15) !important;
        }

        /* ── highlight list item stagger on card hover ── */
        .job-card-inner:hover .highlight-item {
          color: var(--slate-light);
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
            eyebrow="02 · Experience"
            title="Where I've Worked"
            subtitle="Building scalable, production-ready applications across startups with a focus on clean architecture and user experience."
          />
        </div>

        {/* ── Timeline container ── */}
        <div className="relative">

          {/* Vertical line — grows downward when section enters view */}
          <TimelineLine visible={visible} />

          <div className="space-y-8">
            {experience.map((job, i) => (
              <div
                key={i}
                className="relative flex gap-4 sm:gap-6 pl-8 sm:pl-12"
                style={{
                  opacity:    visible ? 1 : 0,
                  transform:  visible ? 'translateX(0)' : 'translateX(-24px)',
                  transition: `opacity 0.55s ease ${0.2 + i * 0.15}s, transform 0.55s ease ${0.2 + i * 0.15}s`,
                }}
              >
                {/* ── Timeline dot ── */}
                <div
                  className="timeline-dot absolute left-[11px] top-6 w-3 h-3 rounded-full z-10 flex-shrink-0"
                  style={{
                    background:  visible ? 'var(--teal)' : 'transparent',
                    boxShadow:   '0 0 0 3px rgba(100,255,218,0.12)',
                    transform:   visible ? 'scale(1)' : 'scale(0)',
                    transition:  `background 0.3s ease ${0.25 + i * 0.15}s, transform 0.35s cubic-bezier(0.34,1.56,0.64,1) ${0.25 + i * 0.15}s`,
                  }}
                />

                {/* ── Card ── */}
                <div className="job-card-inner relative w-full bg-surface border border-surface-2 rounded-xl p-4 sm:p-6 overflow-hidden">

                  {/* Header row */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-9 h-9 rounded-lg border flex items-center justify-center flex-shrink-0"
                        style={{ background: 'var(--navy-light)', borderColor: 'rgba(100,255,218,0.2)' }}
                      >
                        <Briefcase size={14} style={{ color: 'var(--teal)' }} />
                      </div>
                      <div className="min-w-0">
                        <h3
                          className="font-display font-semibold text-base leading-tight truncate"
                          style={{ color: 'var(--white-ish)' }}
                        >
                          {job.company}
                        </h3>
                        <p className="font-mono text-xs mt-0.5 truncate" style={{ color: 'var(--teal)' }}>
                          {job.role}
                        </p>
                      </div>
                    </div>
                    <Badge variant="accent">{job.type}</Badge>
                  </div>

                  {/* Meta row */}
                  <div
                    className="flex flex-wrap items-center gap-3 text-xs font-mono mb-5 mt-3 pt-3"
                    style={{ color: 'var(--slate-dark)', borderTop: '1px solid rgba(255,255,255,0.05)' }}
                  >
                    <span className="flex items-center gap-1.5">
                      <Calendar size={11} style={{ color: 'var(--teal)' }} />
                      {job.period}
                    </span>
                    <span style={{ color: 'rgba(255,255,255,0.15)' }}>·</span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={11} style={{ color: 'var(--teal)' }} />
                      {job.location}
                    </span>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2.5">
                    {job.highlights.map((h, j) => (
                      <li
                        key={j}
                        className="highlight-item flex items-start gap-2.5 text-sm leading-relaxed"
                        style={{
                          color:      'var(--slate-light)',
                          opacity:    visible ? 1 : 0,
                          transform:  visible ? 'translateX(0)' : 'translateX(-8px)',
                          transition: `opacity 0.4s ease ${0.35 + i * 0.15 + j * 0.06}s, transform 0.4s ease ${0.35 + i * 0.15 + j * 0.06}s`,
                        }}
                      >
                        <CheckCircle2
                          size={13}
                          className="flex-shrink-0 mt-0.5"
                          style={{ color: 'var(--teal)' }}
                        />
                        {h}
                      </li>
                    ))}
                  </ul>

                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}