import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const fieldClass =
  'h-12 w-full rounded-xl border border-white/[0.10] bg-navy-950/70 px-4 text-sm text-white placeholder:text-white/30 focus:border-white/30 focus:bg-navy-900/80 focus:outline-none focus:shadow-[0_0_0_3px_rgba(255,255,255,0.06)]';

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
        'inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50',
        isPrimary
          ? 'h-11 rounded-xl bg-white px-5 font-semibold text-ink shadow-glow hover:bg-white/90'
          : 'h-11 rounded-xl border border-white/[0.10] bg-navy-900/70 px-5 text-white/85 hover:border-white/[0.18] hover:bg-navy-800 hover:text-white',
        className
      )}
      {...props}
    >
      {loading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current/30 border-t-current" />
      ) : null}
      {children}
    </motion.button>
  );
}

export function VetraCard({ children, className, hover = false }) {
  return (
    <div
      className={cn(
        'rounded-3xl border border-white/[0.07] bg-navy-900/70 p-6 shadow-soft',
        hover && 'transition-all duration-soft hover:-translate-y-0.5 hover:border-white/[0.14] hover:bg-navy-900/85 hover:shadow-lift',
        className
      )}
    >
      {children}
    </div>
  );
}

export function VetraInput({ label, className, ...props }) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-white/45">
          {label}
        </label>
      )}
      <input className={cn(fieldClass, className)} {...props} />
    </div>
  );
}

export function VetraSelect({ label, children, className, ...props }) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-white/45">
          {label}
        </label>
      )}
      <div className="relative">
        <select className={cn(fieldClass, 'appearance-none pr-10', className)} {...props}>
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
      </div>
    </div>
  );
}
