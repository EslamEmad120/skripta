import { cn } from '@/lib/utils'

export function Button({ className, variant = 'primary', ...props }) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-300',
        variant === 'primary' && 'bg-accent text-white shadow-glow hover:bg-accent/90',
        variant === 'ghost' && 'bg-card text-foreground hover:bg-white/10',
        variant === 'outline' && 'border border-theme bg-transparent text-foreground hover:bg-card',
        className
      )}
      {...props}
    />
  )
}
