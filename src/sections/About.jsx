import { GraduationCap, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react'
import { personal, education, about } from '../data'
import SectionHeading from '../components/ui/SectionHeading'
import useReveal from '../hooks/useReveal'
import useCounter from '../hooks/useCounter'

const box = 'bg-surface border border-surface-2 rounded-xl'

function StatCard({ num, label, sub, trigger }) {
  const count = useCounter(num, 1000, trigger)
  return (
    <div className={`${box} p-5 text-center`}>
      <p className="font-display text-3xl font-bold text-accent">
        {count}
        {num.endsWith('+') && '+'}
      </p>
      <p className="mt-2 text-xs font-semibold text-foreground-dim">{label}</p>
      <p className="mt-0.5 text-xs font-mono text-muted-light">{sub}</p>
    </div>
  )
}

export default function About() {
  const [ref, visible] = useReveal()

  const contacts = [
    { Icon: Mail, value: personal.email, href: `mailto:${personal.email}` },
    { Icon: Phone, value: personal.phone, href: `tel:${personal.phone.replaceAll(' ', '')}` },
    { Icon: MapPin, value: personal.location },
  ]

  return (
    <section
      id="about"
      ref={ref}
      className={`py-20 px-5 sm:px-6 transition-all duration-700 ${visible ? 'opacity-100' : 'opacity-0 translate-y-6'}`}
    >
      <div className="max-w-3xl mx-auto">
        <SectionHeading eyebrow="01 · About" title="Who I Am" subtitle={about.subtitle} />

        <p className="mb-8 leading-relaxed text-foreground-dim">
          {about.introStart} <span className="text-accent">{about.company}</span> {about.introEnd}
        </p>

        <ul className="space-y-2 mb-10">
          {about.pillars.map((pillar) => (
            <li key={pillar} className="flex gap-3 px-3 py-2.5 rounded-lg border border-white/5 text-sm text-muted-light">
              <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-accent" />
              {pillar}
            </li>
          ))}
        </ul>

        <div className="grid md:grid-cols-2 gap-5">
          <div className={`${box} p-6`}>
            <p className="flex items-center gap-2 mb-3 font-mono text-accent">
              <GraduationCap size={18} /> Education
            </p>
            {education.map((edu) => (
              <div key={edu.degree}>
                <h3 className="font-semibold text-foreground">{edu.degree}</h3>
                <p className="mt-1 text-sm text-muted-light">{edu.institution}</p>
                <p className="text-xs text-foreground">{edu.university}</p>
                <p className="mt-2 text-xs font-mono text-foreground">{edu.period} · {edu.location}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {about.stats.map((stat) => (
              <StatCard key={stat.label} {...stat} trigger={visible} />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-6">
          {contacts.map(({ Icon, value, href }) => (
            <a key={value} href={href} className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 text-xs font-mono break-all">
              <Icon size={13} className="shrink-0 text-accent" />
              {value}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}