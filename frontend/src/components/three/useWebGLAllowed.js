import { useEffect, useState } from 'react';

/** True only when an animated WebGL background is a good idea on this device. */
export function useWebGLAllowed() {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.matchMedia('(max-width: 767px)').matches;
    const saveData = navigator.connection && navigator.connection.saveData;
    let gl = false;
    try {
      gl = !!document.createElement('canvas').getContext('webgl2');
    } catch {
      gl = false;
    }
    setAllowed(gl && !reduce && !small && !saveData);
  }, []);
  return allowed;
}

/** True while the browser tab is hidden (pause animations). */
export function usePageHidden() {
  const [hidden, setHidden] = useState(typeof document !== 'undefined' ? document.hidden : false);
  useEffect(() => {
    const onChange = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onChange);
    return () => document.removeEventListener('visibilitychange', onChange);
  }, []);
  return hidden;
}
