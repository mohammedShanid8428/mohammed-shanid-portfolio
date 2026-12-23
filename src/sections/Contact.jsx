import { Mail, Phone, MapPin, Download, Send } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { personal, headings } from '../data'
import SectionHeading from '../components/ui/SectionHeading'
import useReveal from '../hooks/useReveal'

const box = 'flex items-center gap-3 p-4 rounded-xl border border-white/10 bg-[var(--navy-light)] text-sm break-all'

export default function Contact() {
  const [ref, visible] = useReveal()

  const links = [
    { Icon: Mail, text: personal.email, href: `mailto:${personal.email}` },
    { Icon: Phone, text: personal.phone, href: `tel:${personal.phone.replaceAll(' ', '')}` },
    { Icon: MapPin, text: personal.city },
    { Icon: FaGithub, text: 'GitHub', href: personal.github },
    { Icon: FaLinkedinIn, text: 'LinkedIn', href: personal.linkedin },
  ]

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-20 px-5 sm:px-6 transition-all duration-700 ${visible ? 'opacity-100' : 'opacity-0 translate-y-6'}`}
    >
      <div className="max-w-3xl mx-auto">
        <SectionHeading eyebrow="05 · Contact" title="Let's Work Together" subtitle={headings.contact} />

        <div className="grid sm:grid-cols-2 gap-3 mb-6 text-[var(--slate-light)]">
          {links.map(({ Icon, text, href }) => (
            <a key={text} href={href} target={href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={`${box} ${href ? 'hover:border-[var(--teal-border)]' : ''}`}>
              <Icon size={16} className="shrink-0 text-[var(--teal)]" />
              {text}
            </a>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 text-sm font-semibold">
          <a href={`mailto:${personal.email}?subject=${encodeURIComponent("Let's work together")}`} className="flex flex-1 items-center justify-center gap-2 py-3.5 rounded-lg bg-[var(--teal)] text-[var(--navy)]">
            <Send size={15} /> Email Me
          </a>
          <a href={personal.resume} download className="flex flex-1 items-center justify-center gap-2 py-3.5 rounded-lg border border-[var(--teal-border)] text-[var(--teal)]">
            <Download size={15} /> Download Resume
          </a>
        </div>
      </div>
    </section>
  )
}