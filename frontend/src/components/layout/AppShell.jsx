import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import ShaderBackground from '@/components/three/ShaderBackground';
import { presetKeyForPath } from '@/components/three/presets';

export function AtmosphericBackground({ presetKey = 'midnight' }) {
  return <ShaderBackground presetKey={presetKey} />;
}

export function AppShell({ children }) {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen relative">
      <AtmosphericBackground presetKey={presetKeyForPath(pathname, true)} />
      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8"
      >
        {children}
      </motion.main>
    </div>
  );
}

export function PageHeader({ eyebrow, title, subtitle, actions }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 lg:mb-16"
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white/50"
          >
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-white/60 align-middle" />
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.45 }}
            className="mt-3 max-w-xl text-base leading-relaxed text-white/55"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
      {actions && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="flex flex-wrap gap-3 shrink-0"
        >
          {actions}
        </motion.div>
      )}
    </motion.header>
  );
}

export function SectionTitle({ children, action }) {
  return (
    <div className="flex items-center justify-between mb-5">
      <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/50">
        <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-white/60 align-middle" />
        {children}
      </h2>
      {action}
    </div>
  );
}

export function LoadingState({ message = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
      <div className="w-5 h-5 border border-white/10 border-t-white/60 rounded-full animate-spin" />
      <p className="text-sm text-white/40 tracking-wide">{message}</p>
    </div>
  );
}

export function FadeInSection({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
