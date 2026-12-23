import { ExternalLink, Code2 } from 'lucide-react'
import { projects, foundationProjects, headings } from '../data'
import SectionHeading from '../components/ui/SectionHeading'
import useReveal from '../hooks/useReveal'

export default function Projects() {
  const [ref, visible] = useReveal(0.05)

  return (
    <section
      id="projects"
      ref={ref}
      className={`py-20 px-5 sm:px-6 transition-all duration-700 ${visible ? 'opacity-100' : 'opacity-0 translate-y-6'}`}
    >
      <div className="max-w-3xl mx-auto">
        <SectionHeading eyebrow="03 · Projects" title="Things I've Built" subtitle={headings.projects} />

        <div className="divide-y divide-white/5">
          {projects.map((project) => (
            <ProjectRow key={project.name} project={project} />
          ))}
        </div>

        <h3 className="mt-10 mb-3 text-center text-xs font-mono text-[var(--slate)]">Frontend Foundations</h3>

        <div className="divide-y divide-white/5 opacity-80">
          {foundationProjects.map((project) => (
            <ProjectRow key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectRow({ project }) {
  const { name, tagline, description, screenshot, live, github, tech, stats = [], period, featured, collab } = project
  const labels = [featured && 'Featured', collab && 'Collaborated', ...stats.map((s) => `${s.value} ${s.label}`)].filter(Boolean)

  return (
    <article className="group flex flex-col sm:flex-row gap-5 p-4 rounded-lg hover:bg-white/[0.02]">
      <a href={live} target="_blank" rel="noreferrer" aria-label={`Visit ${name}`} className="w-full h-44 sm:w-36 sm:h-24 shrink-0 overflow-hidden rounded-md border border-white/10">
        <img src={screenshot} alt={name} loading="lazy" className="w-full h-full object-cover object-top transition-transform group-hover:scale-105" />
      </a>

      <div className="flex-1 min-w-0">
        <p className="text-xs font-mono text-[var(--teal)]">{tagline}</p>

        <div className="flex justify-between gap-3 my-1">
          <h3 className="font-semibold text-[var(--white-ish)] group-hover:text-[var(--teal)]">{name}</h3>
          <div className="flex gap-3 text-[var(--slate)]">
            <a href={github} target="_blank" rel="noreferrer" aria-label={`${name} code`}><Code2 size={15} /></a>
            <a href={live} target="_blank" rel="noreferrer" aria-label={`${name} live site`}><ExternalLink size={15} /></a>
          </div>
        </div>

        {labels.length > 0 && <p className="mb-1 text-xs font-mono text-[var(--slate-light)]">{labels.join(' · ')}</p>}

        <p className="mb-2 text-xs leading-relaxed line-clamp-3 text-[var(--slate)]">{description}</p>

        <div className="flex flex-wrap gap-1.5 text-xs font-mono text-[var(--slate)]">
          {tech.slice(0, 4).map((t) => (
            <span key={t} className="px-2 py-0.5 rounded border border-white/10">{t}</span>
          ))}
          {tech.length > 4 && <span>+{tech.length - 4}</span>}
          <span className="ml-auto">{period}</span>
        </div>
      </div>
    </article>
  )
}