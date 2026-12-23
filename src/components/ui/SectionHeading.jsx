export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-10">
      {eyebrow && <p className="mb-3 text-xs font-mono uppercase tracking-widest text-accent">{eyebrow}</p>}
      <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">{title}</h2>
      {subtitle && <p className="mt-3 max-w-xl leading-relaxed text-muted-light">{subtitle}</p>}
    </div>
  )
}
