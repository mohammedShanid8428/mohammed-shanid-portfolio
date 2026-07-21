import { useEffect, useRef, useState } from 'react'
import { personal } from '../data'
import SectionHeading from '../components/ui/SectionHeading'
import { Mail, Phone, MapPin, Download, Send, Clock, MessageSquare, CheckCircle2, Briefcase, Globe, Monitor } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'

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

const fadeStyle = (visible, delay) => ({
  opacity:    visible ? 1 : 0,
  transform:  visible ? 'translateY(0)' : 'translateY(24px)',
  transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
})

export default function Contact() {
  const [sectionRef, visible] = useReveal()

  const infoCards = [
    { icon: <Clock size={14} />,         label: 'Response',  value: '< 24 hours'      },
    { icon: <MessageSquare size={14} />, label: 'Preferred', value: 'Email / LinkedIn' },
    { icon: <CheckCircle2 size={14} />,  label: 'Status',    value: 'Available now'   },
  ]

  const availableFor = [
    { icon: <Briefcase size={12} />, label: 'Full-Time Roles' },
    { icon: <Monitor   size={12} />, label: 'Remote Work'     },
    // { icon: <Globe     size={12} />, label: 'Dubai Relocation' },
    { icon: <Send      size={12} />, label: 'Freelance Projects' },
  ]

  return (
    <section id="contact" ref={sectionRef} className="py-24 px-6">
      <style>{`
        .contact-row { transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease; }
        .contact-row:hover {
          border-color: rgba(100,255,218,0.2) !important;
          background: rgba(100,255,218,0.04) !important;
          transform: translateY(-1px);
        }
        .contact-row:hover .contact-row-value { color: var(--teal) !important; }
        .contact-row:hover .contact-row-icon {
          background: rgba(100,255,218,0.12) !important;
          border-color: rgba(100,255,218,0.25) !important;
        }
        .contact-row-value { transition: color 0.2s ease; }
        .contact-row-icon  { transition: background 0.2s ease, border-color 0.2s ease; }
        .social-btn {
          transition: border-color 0.2s ease, color 0.2s ease,
                      background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
        }
        .social-btn:hover {
          border-color: rgba(100,255,218,0.25) !important;
          color: var(--teal) !important;
          background: rgba(100,255,218,0.06) !important;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(100,255,218,0.08);
        }
        .cta-row { transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease; }
        .cta-row:hover {
          border-color: rgba(255,255,255,0.18) !important;
          color: var(--white-ish) !important;
          transform: translateX(3px);
        }
        .email-btn { transition: box-shadow 0.25s ease, transform 0.2s ease; }
        .email-btn:hover { box-shadow: 0 0 32px rgba(100,255,218,0.28); transform: translateY(-1px); }
        .resume-btn { transition: background 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease; }
        .resume-btn:hover {
          background: rgba(100,255,218,0.14) !important;
          box-shadow: inset 0 0 0 1px rgba(100,255,218,0.3);
          transform: translateY(-1px);
        }
        .info-card { transition: border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease; }
        .info-card:hover {
          border-color: rgba(100,255,218,0.12) !important;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.2);
        }
        .avail-type { transition: border-color 0.2s ease, background 0.2s ease; }
        .avail-type:hover { border-color: rgba(100,255,218,0.25) !important; background: rgba(100,255,218,0.06) !important; }
        @keyframes pulse-ring {
          0%   { box-shadow: 0 0 0 0 rgba(100,255,218,0.4); }
          70%  { box-shadow: 0 0 0 6px rgba(100,255,218,0); }
          100% { box-shadow: 0 0 0 0 rgba(100,255,218,0); }
        }
        .avail-dot { animation: pulse-ring 2s ease infinite; }
      `}</style>

      <div className="max-w-3xl mx-auto">

        {/* ── Heading ── */}
        <div style={fadeStyle(visible, 0.05)}>
          <div
            className="inline-flex items-center gap-2 mb-5 px-3 py-1.5 rounded-full border text-xs font-mono"
            style={{ background: 'rgba(100,255,218,0.06)', borderColor: 'rgba(100,255,218,0.18)', color: 'var(--teal)' }}
          >
            <span className="avail-dot w-2 h-2 rounded-full flex-shrink-0" style={{ background: 'var(--teal)' }} />
            Available for Opportunities
          </div>
          <SectionHeading
            eyebrow="05 · Contact"
            title="Let's Work Together"
            subtitle="Open to full-time roles, freelance projects, and interesting collaborations."
          />
        </div>

        {/* ── Quick info cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          {infoCards.map(({ icon, label, value }, i) => (
            <div
              key={label}
              className="info-card rounded-xl p-4 text-center"
              style={{
                background:  'var(--navy-light)',
                border:      '1px solid rgba(255,255,255,0.07)',
                opacity:     visible ? 1 : 0,
                transform:   visible ? 'translateY(0)' : 'translateY(20px)',
                transition:  `opacity 0.5s ease ${0.15 + i * 0.08}s, transform 0.5s ease ${0.15 + i * 0.08}s, border-color 0.25s ease, box-shadow 0.25s ease`,
              }}
            >
              <div className="flex justify-center mb-1.5" style={{ color: 'var(--teal)' }}>{icon}</div>
              <p className="text-xs font-mono mb-0.5" style={{ color: 'var(--slate-dark)' }}>{label}</p>
              <p className="text-xs font-semibold" style={{ color: 'var(--slate-light)' }}>{value}</p>
            </div>
          ))}
        </div>

        {/* ── Available for ── */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-8"
          style={fadeStyle(visible, 0.28)}
        >
          {availableFor.map(({ icon, label }) => (
            <div
              key={label}
              className="avail-type flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-mono"
              style={{ borderColor: 'rgba(255,255,255,0.07)', background: 'var(--navy-light)', color: 'var(--slate)' }}
            >
              <span style={{ color: 'var(--teal)' }}>{icon}</span>
              {label}
            </div>
          ))}
        </div>

        {/* ── Main grid ── */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* LEFT — contact details */}
          <div style={fadeStyle(visible, 0.3)} className="space-y-4">
            <p className="text-sm leading-relaxed mb-2" style={{ color: 'var(--slate)' }}>
              Whether you have a project in mind, a role to discuss, or just want to say hi —
              my inbox is always open.
            </p>

            {[
              {
                href: `mailto:${personal.email}`,
                icon: <Mail size={15} />,
                label: 'Email',
                value: personal.email,
                delay: 0.36,
              },
              {
                href: `tel:${personal.phone}`,
                icon: <Phone size={15} />,
                label: 'Phone',
                value: personal.phone,
                delay: 0.43,
              },
            ].map(({ href, icon, label, value, delay }) => (
              <a
                key={label}
                href={href}
                style={{
                  display:    'block',
                  opacity:    visible ? 1 : 0,
                  transform:  visible ? 'translateX(0)' : 'translateX(-16px)',
                  transition: `opacity 0.5s ease ${delay}s, transform 0.5s ease ${delay}s`,
                }}
              >
                <ContactRow icon={icon} label={label} value={value} />
              </a>
            ))}

            <div
              style={{
                opacity:    visible ? 1 : 0,
                transform:  visible ? 'translateX(0)' : 'translateX(-16px)',
                transition: `opacity 0.5s ease 0.5s, transform 0.5s ease 0.5s`,
              }}
            >
              <ContactRow
                icon={<MapPin size={15} />}
                label="Location"
                value={
                  <span className="flex flex-col gap-0.5">
                    <span>📍 India</span>
                    <span style={{ color: 'var(--slate-dark)', fontSize: '11px' }}>
                      🇦🇪 Open to Relocate → Dubai
                    </span>
                  </span>
                }
              />
            </div>

            {/* Social buttons */}
            <div
              className="flex gap-3 pt-2"
              style={{
                opacity:    visible ? 1 : 0,
                transform:  visible ? 'translateY(0)' : 'translateY(12px)',
                transition: `opacity 0.5s ease 0.57s, transform 0.5s ease 0.57s`,
              }}
            >
              <a
                href={personal.github}
                target="_blank" rel="noreferrer"
                aria-label="GitHub"
                className="social-btn flex items-center gap-2.5 px-5 py-3 rounded-xl border text-sm font-mono flex-1 justify-center"
                style={{ borderColor: 'rgba(255,255,255,0.1)', color: 'var(--slate-light)', background: 'var(--navy-light)' }}
              >
                <FaGithub size={18} /> GitHub
              </a>
              <a
                href={personal.linkedin}
                target="_blank" rel="noreferrer"
                aria-label="LinkedIn"
                className="social-btn flex items-center gap-2.5 px-5 py-3 rounded-xl border text-sm font-mono flex-1 justify-center"
                style={{ borderColor: 'rgba(255,255,255,0.1)', color: 'var(--slate-light)', background: 'var(--navy-light)' }}
              >
                <FaLinkedinIn size={18} /> LinkedIn
              </a>
            </div>
          </div>

          {/* RIGHT — CTA card */}
          <div
            className="rounded-xl p-6 flex flex-col"
            style={{
              background:  'var(--navy-light)',
              border:      '1px solid rgba(255,255,255,0.07)',
              opacity:     visible ? 1 : 0,
              transform:   visible ? 'translateY(0)' : 'translateY(28px)',
              transition:  `opacity 0.6s ease 0.35s, transform 0.6s ease 0.35s`,
            }}
          >
            <p className="font-mono text-xs tracking-widest uppercase mb-5" style={{ color: 'var(--teal)' }}>
              Get In Touch
            </p>

            <a
              href="/Mohammed_Shanid_T_FlowCV_Resume_2026-06-11.pdf"
              download
              className="resume-btn flex items-center gap-3 w-full py-3.5 px-5 rounded-lg border text-sm font-mono font-semibold mb-4"
              style={{ borderColor: 'var(--teal-border)', background: 'rgba(100,255,218,0.07)', color: 'var(--teal)' }}
            >
              <Download size={16} />
              Download Resume
              <span className="ml-auto text-xs opacity-50">PDF</span>
            </a>

            <div className="space-y-2 mb-5">
              <CTARow icon={<FaGithub size={14} />}    label="GitHub"   href={personal.github}   external />
              <CTARow icon={<FaLinkedinIn size={14} />} label="LinkedIn" href={personal.linkedin} external />
            </div>

            <a
              href={`mailto:${personal.email}?subject=Let's work together&body=Hi Shanid,%0D%0A%0D%0AI'd like to discuss...`}
              className="email-btn flex items-center justify-center gap-2 w-full py-3.5 rounded-lg font-semibold text-sm mt-auto"
              style={{ background: 'var(--teal)', color: 'var(--navy)' }}
            >
              <Send size={15} />
              Open Email Client
            </a>

            <div
              className="mt-5 pt-4 flex items-center gap-2.5"
              style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
            >
              <span className="avail-dot w-2 h-2 rounded-full flex-shrink-0" style={{ background: 'var(--teal)' }} />
              <span className="text-xs font-mono" style={{ color: 'var(--slate)' }}>
                Currently available for new opportunities
              </span>
            </div>
          </div>
        </div>

        {/* ── Bottom tagline ── */}
        <div style={fadeStyle(visible, 0.6)} className="mt-10 text-center">
          <p className="text-xs font-mono" style={{ color: 'var(--slate-dark)' }}>
            Based in India ·{' '}
            <span style={{ color: 'var(--teal)' }}>Open to relocate → Dubai 🇦🇪</span>
            {' '}· Remote-friendly
          </p>
        </div>

      </div>
    </section>
  )
}

function ContactRow({ icon, label, value }) {
  return (
    <div
      className="contact-row flex items-center gap-4 p-3 rounded-xl border"
      style={{ borderColor: 'rgba(255,255,255,0.07)', background: 'var(--navy-light)' }}
    >
      <div
        className="contact-row-icon w-9 h-9 rounded-lg border flex items-center justify-center flex-shrink-0"
        style={{ background: 'rgba(100,255,218,0.07)', borderColor: 'rgba(100,255,218,0.15)', color: 'var(--teal)' }}
      >
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-mono mb-0.5" style={{ color: 'var(--slate-dark)' }}>{label}</p>
        <div
          className="contact-row-value text-sm break-words"
          style={{ color: 'var(--slate-light)', wordBreak: 'break-word' }}
        >
          {value}
        </div>
      </div>
    </div>
  )
}

function CTARow({ icon, label, href, external }) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className="cta-row flex items-center gap-3 w-full py-2.5 px-4 rounded-lg border text-sm font-mono"
      style={{ borderColor: 'rgba(255,255,255,0.07)', color: 'var(--slate-light)', background: 'transparent' }}
    >
      <span style={{ color: 'var(--teal)' }}>{icon}</span>
      <span>{label}</span>
      <span className="ml-auto text-xs opacity-30">↗</span>
    </a>
  )
}