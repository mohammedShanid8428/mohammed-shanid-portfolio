import { skills, skillLevels, headings } from '../data'
import SectionHeading from '../components/ui/SectionHeading'
import useReveal from '../hooks/useReveal'

const LEVELS = {
  '1+ yr': ['Hands-on', 'text-[var(--teal)]'],
  Familiar: ['Working Knowledge', 'text-amber-300'],
  Learning: ['Learning', 'text-blue-300'],
  Beginner: ['Beginner', 'text-violet-300'],
}

export default function Skills() {
  const [ref, visible] = useReveal(0.05)

  return (
    <section
      id="skills"
      ref={ref}
      className={`py-20 px-5 sm:px-6 transition-all duration-700 ${visible ? 'opacity-100' : 'opacity-0 translate-y-6'}`}
    >
      <div className="max-w-3xl mx-auto">
        <SectionHeading eyebrow="04 · Skills" title="My Tech Stack" subtitle={headings.skills} />

        <div className="grid sm:grid-cols-2 gap-4">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="rounded-xl border border-white/10 bg-[var(--navy-light)] p-4 hover:border-[var(--teal-border)]">
              <h3 className="mb-3 text-sm font-semibold text-[var(--white-ish)]">{category}</h3>
              <ul className="space-y-2">
                {items.map((skill) => {
                  const [label, color] = LEVELS[skillLevels[skill]] ?? []
                  return (
                    <li key={skill} className="flex justify-between gap-2 text-sm font-mono text-[var(--slate-light)]">
                      {skill}
                      {label && <span className={`text-[10px] text-right ${color}`}>{label}</span>}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}