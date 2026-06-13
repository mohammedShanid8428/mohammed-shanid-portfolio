import { personal } from '../../data'
import { Mail, Code2, Link } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-surface-2 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted text-sm font-mono">
          © {new Date().getFullYear()} Mohammed Shanid T · Built with React + Tailwind
        </p>
        <div className="flex items-center gap-5">
          <a href={personal.github} target="_blank" rel="noreferrer" className="text-muted hover:text-accent transition-colors">
            <Code2 size={18} />
          </a>
          <a href={personal.linkedin} target="_blank" rel="noreferrer" className="text-muted hover:text-accent transition-colors">
            <Link size={18} />
          </a>
          <a href={`mailto:${personal.email}`} className="text-muted hover:text-accent transition-colors">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
