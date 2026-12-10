import { lazy, Suspense, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { PRESETS, STATIC_BG, presetForPath } from './gradientPresets';
import { useWebGLAllowed } from './useWebGLAllowed';

const GradientLayer = lazy(() => import('./GradientLayer'));

export default function AmbientBackground() {
  const { pathname } = useLocation();
  const signedIn = typeof window !== 'undefined' && Boolean(localStorage.getItem('token'));
  const preset = presetForPath(pathname, signedIn);
  const key = Object.keys(PRESETS).find((name) => PRESETS[name] === preset);
  const allowed = useWebGLAllowed();
  const [hidden, setHidden] = useState(typeof document !== 'undefined' && document.hidden);

  useEffect(() => {
    const onChange = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onChange);
    return () => document.removeEventListener('visibilitychange', onChange);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 transition-[background] duration-700" style={{ background: STATIC_BG[key] }} />
      {allowed && (
        <Suspense fallback={null}>
          <div className="absolute inset-0 animate-[fadeIn_1.2s_ease-out_both]">
            <GradientLayer preset={preset} paused={hidden} />
          </div>
        </Suspense>
      )}
      <div className="absolute inset-0 transition-[background] duration-700" style={{ background: preset.overlay }} />
      <div className="grain absolute inset-0 opacity-[0.035] mix-blend-overlay" />
    </div>
  );
}
