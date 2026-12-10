import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export default function StatCard({ icon: Icon, label, value, suffix = '', isText = false }) {
  const motionVal = useMotionValue(0);
  const rounded = useTransform(motionVal, (latest) => Math.round(latest));
  const [display, setDisplay] = useState(0);

  useEffect(() => rounded.on('change', (v) => setDisplay(v)), [rounded]);

  useEffect(() => {
    if (isText || typeof value !== 'number') return undefined;
    const controls = animate(motionVal, value, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [isText, motionVal, value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
      }}
      className="spotlight relative overflow-hidden rounded-2xl border border-white/[0.07] bg-navy-900/70 p-5 shadow-soft"
    >
      <span className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-700 text-white ring-1 ring-inset ring-white/10">
        {Icon ? <Icon className="h-4 w-4" strokeWidth={1.75} /> : null}
      </div>
      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/45">{label}</p>
      <p className={cn('num mt-1 text-3xl font-semibold tracking-tight text-white sm:text-4xl')}>
        {isText ? value : `${display.toLocaleString()}${suffix}`}
      </p>
    </motion.div>
  );
}
