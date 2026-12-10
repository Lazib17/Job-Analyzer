import { lazy, Suspense } from 'react';
import { OVERLAYS, PRESETS, STATIC_BG } from './presets';
import { usePageHidden, useWebGLAllowed } from './useWebGLAllowed';

const GradientLayer = lazy(() => import('./GradientLayer'));

/**
 * Fixed, full-screen animated background. Mount ONCE per page (AppShell / Landing / auth).
 * presetKey: 'hero' | 'orb' | 'midnight'
 */
export default function ShaderBackground({ presetKey = 'midnight' }) {
  const allowed = useWebGLAllowed();
  const hidden = usePageHidden();
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      <div className="absolute inset-0" style={{ background: STATIC_BG[presetKey] }} />
      {allowed && (
        <Suspense fallback={null}>
          <div className="absolute inset-0 animate-fade-slow">
            <GradientLayer preset={PRESETS[presetKey]} paused={hidden} />
          </div>
        </Suspense>
      )}
      <div className="absolute inset-0" style={{ background: OVERLAYS[presetKey] }} />
      <div className="bg-grain absolute inset-0 opacity-[0.03] mix-blend-overlay" />
    </div>
  );
}
