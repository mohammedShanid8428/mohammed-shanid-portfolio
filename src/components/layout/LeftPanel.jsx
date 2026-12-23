import { MapPin, Mail, Download } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { personal, sidebarTagline } from '../../data'
import useActiveSection, { NAV_ITEMS } from '../../hooks/useActiveSection'

export default function LeftPanel() {
  const active = useActiveSection()
  const socials = [
    { label: 'GitHub', href: personal.github, Icon: FaGithub },
    { label: 'LinkedIn', href: personal.linkedin, Icon: FaLinkedinIn },
    { label: 'Email', href: `mailto:${personal.email}`, Icon: Mail },
  ]

  return (
    <div className="flex flex-col h-full gap-10">
      <div>
        <h2 className="text-4xl font-bold leading-tight text-[var(--white-ish)]">
          {personal.firstName}
          <br />
          <span className="text-[var(--teal)]">{personal.lastName}</span>
        </h2>
        <p className="mt-2 mb-3 text-sm font-mono text-[var(--slate-light)]">{personal.role}</p>
        <p className="max-w-[17rem] text-sm leading-relaxed text-[var(--slate)]">{sidebarTagline}</p>
        <p className="flex items-center gap-1.5 mt-3 text-xs font-mono text-[var(--slate)]">
          <MapPin size={11} className="text-[var(--teal)]" />
          {personal.city} · {personal.availability}
        </p>
      </div>

      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map((id) => (
          <a key={id} href={`#${id}`} className={`flex items-center gap-4 py-2 text-xs font-mono uppercase tracking-widest ${active === id ? 'text-[var(--white-ish)]' : 'text-[var(--slate)]'}`}>
            <span className={`h-px transition-all ${active === id ? 'w-16 bg-[var(--teal)]' : 'w-7 bg-white/20'}`} />
            {id}
          </a>
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-4">
        <div className="flex gap-4 text-[var(--slate)]">
          {socials.map(({ label, href, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="hover:text-[var(--teal)]">
              <Icon size={18} />
            </a>
          ))}
        </div>
        <a href={personal.resume} download className="flex items-center gap-2 text-xs font-mono text-[var(--slate)] hover:text-[var(--teal)]">
          <Download size={12} /> Download CV
        </a>
      </div>
    </div>
  )
}