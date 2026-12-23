import { motion } from 'framer-motion'
import { MapPin, Mail, Download, Code2, Link } from 'lucide-react'
import { personal, hero } from '../data'
import useTypewriter from '../hooks/useTypewriter'
import profileImg from '../assets/profile.jpeg'

const muted = 'text-[var(--slate)]'
const card = 'rounded-xl border border-white/10 bg-[var(--navy-light)]'

export default function Hero() {
  const role = useTypewriter(hero.roles)

  const socials = [
    { label: 'GitHub', href: personal.github, Icon: Code2 },
    { label: 'LinkedIn', href: personal.linkedin, Icon: Link },
    { label: 'Email', href: `mailto:${personal.email}`, Icon: Mail },
  ]

  return (
    <section id="hero" className="min-h-screen flex items-center px-5 pt-24 pb-16 bg-[var(--navy)]">
      <motion.div
        className="max-w-screen-xl mx-auto w-full grid lg:grid-cols-2 gap-10 items-center lg:px-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div>
          {personal.openToWork && (
            <p className="inline-block mb-6 rounded-full border border-[var(--teal-border)] px-4 py-1.5 text-xs font-mono text-[var(--teal)]">
              Open to Work · Available Now
            </p>
          )}

          <h1 className="text-4xl sm:text-6xl font-bold leading-tight mb-4 text-[var(--white-ish)]">
            {personal.firstName}
            <br />
            <span className="text-[var(--teal)]">{personal.lastName}</span>
          </h1>

          <p className="h-6 mb-4 font-mono text-[var(--teal)]">
            {role}
            <span className="animate-pulse">|</span>
          </p>

          <p className={`max-w-sm mb-4 leading-relaxed ${muted}`}>{personal.tagline}</p>

          <p className={`flex items-center gap-2 mb-6 text-xs ${muted}`}>
            <MapPin size={12} className="text-[var(--teal)]" />
            {personal.city} · {personal.availability}
          </p>

          <div className="grid grid-cols-3 gap-3 mb-8">
            {hero.stats.map(({ value, label }) => (
              <div key={label} className={`${card} p-3 text-center`}>
                <p className="text-xl font-bold text-[var(--teal)]">{value}</p>
                <p className={`text-xs font-mono ${muted}`}>{label}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6 text-sm">
            <a href={`mailto:${personal.email}`} className="rounded-lg px-6 py-2.5 text-center font-semibold bg-[var(--teal)] text-[var(--navy)]">
              Get In Touch
            </a>
            <a href="#projects" className="rounded-lg border border-white/10 px-6 py-2.5 text-center text-[var(--slate-light)]">
              View Projects
            </a>
            <a href={personal.resume} download className={`flex items-center justify-center gap-1.5 font-mono ${muted} hover:text-[var(--teal)]`}>
              <Download size={13} /> Download Resume
            </a>
          </div>

          <div className="flex gap-5">
            {socials.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className={`${muted} hover:text-[var(--teal)]`}>
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-8 min-w-0">
          <img
            src={profileImg}
            alt={personal.name}
            className="w-52 h-52 lg:w-80 lg:h-80 rounded-full object-cover border-2 border-[var(--teal-border)]"
          />
          <CodeCard />
        </div>
      </motion.div>
    </section>
  )
}

function CodeCard() {
  const fields = {
    name: personal.name,
    role: personal.role,
    experience: hero.code.experience,
    location: personal.city,
    stack: hero.code.stack,
    realtime: hero.code.realtime,
    cloud: hero.code.cloud,
    openToWork: personal.openToWork,
  }

  return (
    <div className={`${card} w-full max-w-md overflow-hidden font-mono text-xs sm:text-sm`}>
      <p className={`px-5 py-3 border-b border-white/10 text-right ${muted}`}>developer.js</p>
      <div className="p-5 leading-7 text-[var(--slate-light)] break-words">
        <p>
          <span className="text-[#c792ea]">const</span> <span className="text-[var(--teal)]">developer</span> = {'{'}
        </p>
        {Object.entries(fields).map(([key, value]) => (
          <p key={key} className="pl-4">
            {key}: <span className="text-[#c3e88d]">{JSON.stringify(value).replaceAll(',"', ', "')}</span>,
          </p>
        ))}
        <p>{'};'}</p>
      </div>
    </div>
  )
}