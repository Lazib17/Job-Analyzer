import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export function VetraButton({
  children,
  variant = 'primary',
  className,
  loading,
  disabled,
  ...props
}) {
  const isPrimary = variant === 'primary';

  return (
    <motion.button
      whileHover={disabled || loading ? {} : { scale: 1.02 }}
      whileTap={disabled || loading ? {} : { scale: 0.98 }}
      disabled={disabled || loading}
      className={cn(
        'relative overflow-hidden inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed',
        isPrimary
          ? 'h-11 px-5 rounded-[12px] bg-white text-navy-950 text-sm font-semibold shadow-glow hover:bg-navy-100'
          : 'h-10 px-4 rounded-[12px] bg-navy-800/70 text-white text-sm border border-white/[0.10] hover:bg-navy-700 hover:border-white/[0.18] hover:text-white',
        className
      )}
      {...props}
    >
      {isPrimary && !loading && (
        <motion.span
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
          initial={{ x: '-150%' }}
          animate={{ x: '250%' }}
          transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 4, ease: 'easeInOut' }}
        />
      )}
      <span className="relative flex items-center gap-2">
        {loading ? (
          <span className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
        ) : null}
        {children}
      </span>
    </motion.button>
  );
}

export function VetraCard({ children, className, hover = false }) {
  return (
    <div
      className={cn(
        'rounded-[20px] border border-white/[0.08] bg-[var(--surface)] p-6 shadow-card',
        hover && 'spotlight transition-all duration-200 hover:-translate-y-0.5 hover:border-white/[0.14] hover:shadow-lift',
        className
      )}
      onPointerMove={
        hover
          ? (event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
              event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
            }
          : undefined
      }
    >
      {children}
    </div>
  );
}

export function VetraInput({ label, className, ...props }) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-[11px] uppercase tracking-[0.12em] text-white/35 font-medium">
          {label}
        </label>
      )}
      <input
        className={cn(
          'h-12 w-full appearance-none rounded-[12px] border border-white/[0.10] bg-navy-900/80 px-4',
          'text-sm text-white placeholder:text-white/35',
          'focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-500/40',
          className
        )}
        {...props}
      />
    </div>
  );
}

export function VetraSelect({ label, children, className, ...props }) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-[11px] uppercase tracking-[0.12em] text-white/35 font-medium">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          className={cn(
            'h-12 w-full appearance-none rounded-[12px] border border-white/[0.10] bg-navy-900/80 px-4 pr-10',
            'text-sm text-white',
            'focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-500/40',
            className
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
      </div>
    </div>
  );
}
