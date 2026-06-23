import { cn } from '@/lib/utils'

export function Button({ className, variant = 'primary', ...props }) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-300',
        variant === 'primary' && 'bg-white text-surface shadow-glow hover:bg-slate-100',
        variant === 'ghost' && 'bg-white/5 text-white hover:bg-white/10',
        variant === 'outline' && 'border border-white/10 bg-transparent text-white hover:bg-white/5',
        className
      )}
      {...props}
    />
  )
}
