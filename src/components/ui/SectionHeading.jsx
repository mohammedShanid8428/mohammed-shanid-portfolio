export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-12">
      {eyebrow && (
        <p className="font-mono text-accent text-xs tracking-widest uppercase mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-muted-light text-md max-w-xl leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="mt-6 glow-line w-16" />
    </div>
  )
}
