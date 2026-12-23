export default function badge({ children }) {
  return (
    <span className="self-start rounded-full border border-[var(--teal-border)] px-2.5 py-0.5 text-xs font-mono text-[var(--teal)]">
      {children}
    </span>
  )
}
