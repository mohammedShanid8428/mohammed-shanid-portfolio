import { personal } from '../../data'

export default function Footer() {
  return (
    <footer className="py-8 text-center text-xs font-mono text-[var(--slate)]">
      © {new Date().getFullYear()} {personal.name}
    </footer>
  )
}
