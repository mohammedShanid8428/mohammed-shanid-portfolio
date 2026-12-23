import { CheckCircle2, MapPin, Calendar } from 'lucide-react'
import { experience, headings } from '../data'
import SectionHeading from '../components/ui/SectionHeading'
import Badge from '../components/ui/badge'
import useReveal from '../hooks/useReveal'

export default function Experience() {
  const [ref, visible] = useReveal(0.05)

  return (
    <section
      id="experience"
      ref={ref}
      className={`py-20 px-5 sm:px-6 transition-all duration-700 ${visible ? 'opacity-100' : 'opacity-0 translate-y-6'}`}
    >
      <div className="max-w-3xl mx-auto">
        <SectionHeading eyebrow="02 · Experience" title={headings.experienceTitle} subtitle={headings.experience} />

        <div className="space-y-8 border-l border-white/10 pl-6">
          {experience.map((job) => (
            <article key={job.company} className="relative bg-surface border border-surface-2 rounded-xl p-5 sm:p-6 hover:border-[var(--teal-border)]">
              <span className="absolute -left-[30px] top-7 w-3 h-3 rounded-full bg-[var(--teal)]" />

              <div className="flex flex-wrap justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-[var(--white-ish)]">{job.company}</h3>
                  <p className="text-xs font-mono text-[var(--teal)]">{job.role}</p>
                </div>
                <Badge variant="accent">{job.type}</Badge>
              </div>

              <div className="flex flex-wrap gap-4 my-4 pt-3 border-t border-white/5 text-xs font-mono text-[var(--slate)]">
                <span className="flex items-center gap-1.5"><Calendar size={11} /> {job.period}</span>
                <span className="flex items-center gap-1.5"><MapPin size={11} /> {job.location}</span>
              </div>

              <ul className="space-y-2.5">
                {job.highlights.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-[var(--slate-light)]">
                    <CheckCircle2 size={13} className="mt-1 shrink-0 text-[var(--teal)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}