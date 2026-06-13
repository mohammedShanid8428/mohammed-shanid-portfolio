import { cn } from '../../lib/utils'

export default function Badge({ children, variant = 'default', className }) {
  return (
    <span
      className={cn(
        'inline-block px-2.5 py-0.5 rounded text-xs font-mono',
        variant === 'default' && 'bg-surface-2 text-muted-light border border-surface-2',
        variant === 'accent' && 'bg-accent-dim text-accent border border-accent-border',
        variant === 'outline' && 'border border-surface-2 text-muted',
        className
      )}
    >
      {children}
    </span>
  )
}
