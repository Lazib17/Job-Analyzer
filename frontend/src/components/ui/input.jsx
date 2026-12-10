import { cn } from '@/lib/utils';

export function Input({ className, type, ...props }) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'h-12 w-full min-w-0 rounded-xl border border-white/[0.10] bg-navy-950/70 px-4 text-sm text-white outline-none placeholder:text-white/30',
        'focus:border-white/30 focus:bg-navy-900/80 focus:shadow-[0_0_0_3px_rgba(255,255,255,0.06)]',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  );
}
