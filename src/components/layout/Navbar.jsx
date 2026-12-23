import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { personal } from '../../data'
import useActiveSection, { NAV_ITEMS } from '../../hooks/useActiveSection'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection()

  const links = NAV_ITEMS.map((id) => (
    <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className={`text-xs font-mono uppercase tracking-wider ${active === id ? 'text-[var(--teal)]' : 'text-[var(--slate)]'}`}>
      {id}
    </a>
  ))

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[var(--navy)]/90 backdrop-blur border-b border-white/5">
      <div className="max-w-screen-xl mx-auto h-16 px-6 lg:px-16 flex items-center justify-between">
        <a href="#hero" className="text-sm font-bold font-mono text-[var(--white-ish)]">&lt;Shanid.dev/&gt;</a>
        <nav className="hidden md:flex lg:hidden gap-6">{links}</nav>
        <a href={`mailto:${personal.email}`} className="hidden md:block rounded-lg border border-[var(--teal-border)] px-4 py-1.5 text-xs font-mono text-[var(--teal)]">
          Let's Connect
        </a>
        <button className="md:hidden text-[var(--slate)]" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && <nav className="md:hidden flex flex-col gap-4 px-6 pb-5">{links}</nav>}
    </header>
  )
}
