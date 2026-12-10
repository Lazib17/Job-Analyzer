import { useEffect, useState } from 'react';

export function useWebGLAllowed() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.matchMedia('(max-width: 767px)').matches;
    const saveData = navigator.connection?.saveData;
    let gl = false;
    try {
      gl = !!document.createElement('canvas').getContext('webgl2');
    } catch {
      gl = false;
    }
    setOk(gl && !reduce && !small && !saveData);
  }, []);
  return ok;
}
