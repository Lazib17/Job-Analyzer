const base = {
  animate: 'on',
  lightType: '3d',
  grain: 'on',
  shader: 'defaults',
  cameraZoom: 1,
  wireframe: false,
  reflection: 0.1,
};

export const PRESETS = {
  hero: {
    props: {
      ...base,
      type: 'waterPlane',
      color1: '#24408A',
      color2: '#05070D',
      color3: '#D9E1F5',
      uSpeed: 0.14,
      uStrength: 3.2,
      uDensity: 1.3,
      uFrequency: 5.5,
      uAmplitude: 1,
      positionX: 0,
      positionY: 0.9,
      positionZ: -0.3,
      rotationX: 45,
      rotationY: 0,
      rotationZ: 0,
      cDistance: 3.4,
      cPolarAngle: 115,
      cAzimuthAngle: 180,
      brightness: 1.15,
    },
    overlay: 'radial-gradient(120% 80% at 20% 30%, rgba(5,7,13,0.15), rgba(5,7,13,0.75))',
    pixelDensity: 1.25,
  },
  orb: {
    props: {
      ...base,
      type: 'sphere',
      color1: '#3557B5',
      color2: '#0A1330',
      color3: '#FFFFFF',
      uSpeed: 0.1,
      uStrength: 0.35,
      uDensity: 0.9,
      uFrequency: 5.5,
      uAmplitude: 3.2,
      positionX: 1.6,
      positionY: 0,
      positionZ: 0,
      rotationX: 0,
      rotationY: 0,
      rotationZ: 0,
      cDistance: 7.5,
      cPolarAngle: 90,
      cAzimuthAngle: 180,
      brightness: 0.9,
    },
    overlay: 'linear-gradient(90deg, rgba(5,7,13,0.9) 0%, rgba(5,7,13,0.55) 55%, rgba(5,7,13,0.2) 100%)',
    pixelDensity: 1,
  },
  midnight: {
    props: {
      ...base,
      type: 'plane',
      color1: '#0A1330',
      color2: '#1A2F66',
      color3: '#05070D',
      uSpeed: 0.06,
      uStrength: 2.0,
      uDensity: 1.1,
      uFrequency: 5.5,
      uAmplitude: 1,
      positionX: -1.4,
      positionY: 0,
      positionZ: 0,
      rotationX: 0,
      rotationY: 10,
      rotationZ: 50,
      cDistance: 3.6,
      cPolarAngle: 90,
      cAzimuthAngle: 180,
      brightness: 1.0,
    },
    overlay: 'linear-gradient(180deg, rgba(5,7,13,0.55), rgba(5,7,13,0.82))',
    pixelDensity: 1,
  },
};

export function presetForPath(path, signedIn) {
  if (path === '/' && !signedIn) return PRESETS.hero;
  if (/^\/(login|register|upload)/.test(path)) return PRESETS.orb;
  return PRESETS.midnight;
}

export const STATIC_BG = {
  hero: 'radial-gradient(80% 60% at 70% 20%, #24408A 0%, transparent 60%), radial-gradient(60% 50% at 10% 90%, #10204A 0%, transparent 60%), #05070D',
  orb: 'radial-gradient(40% 50% at 78% 50%, #3557B5 0%, #0A1330 45%, transparent 70%), #05070D',
  midnight: 'radial-gradient(70% 50% at 85% 0%, #1A2F66 0%, transparent 60%), radial-gradient(50% 40% at 0% 100%, #0A1330 0%, transparent 60%), #05070D',
};
