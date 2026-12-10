/**
 * ShaderGradient presets — dark navy, black and white ONLY.
 * Route → preset mapping lives in presetForPath().
 */
const base = {
  control: 'props',
  animate: 'on',
  lightType: '3d',      // no HDR download
  grain: 'off',
  shader: 'defaults',
  cameraZoom: 1,
  wireframe: false,
  reflection: 0.1,
  range: 'disabled',
};

export const PRESETS = {
  // Landing hero: slow ink-and-silk waves (geometry from ShaderGradient's "universe" preset)
  hero: {
    ...base,
    type: 'waterPlane',
    color1: '#1E3566',
    color2: '#FFFFFF',
    color3: '#05060A',
    uSpeed: 0.1,
    uStrength: 2.4,
    uDensity: 1.1,
    uFrequency: 5.5,
    uAmplitude: 0,
    positionX: -0.5,
    positionY: 0.1,
    positionZ: 0,
    rotationX: 0,
    rotationY: 0,
    rotationZ: 235,
    cAzimuthAngle: 180,
    cPolarAngle: 115,
    cDistance: 3.9,
    cameraZoom: 1,
    brightness: 0.9,
  },
  // Login / Register / Upload: a dark navy orb with a white rim
  orb: {
    ...base,
    type: 'sphere',
    color1: '#1E3566',
    color2: '#8D9AB5',
    color3: '#05060A',
    uSpeed: 0.08,
    uStrength: 1,
    uDensity: 1.1,
    uFrequency: 5.5,
    uAmplitude: 7,
    positionX: 0,
    positionY: 0,
    positionZ: 0,
    rotationX: 0,
    rotationY: 0,
    rotationZ: 0,
    cAzimuthAngle: 250,
    cPolarAngle: 140,
    cDistance: 1.5,
    cameraZoom: 10,
    brightness: 0.4,
  },


  // Dashboard / Search / Results / Job details: deep and quiet (geometry from "mandarin")
  midnight: {
    ...base,
    type: 'waterPlane',
    color1: '#1E3566',
    color2: '#05060A',
    color3: '#FFFFFF',
    uSpeed: 0.06,
    uStrength: 3,
    uDensity: 1.8,
    uFrequency: 5.5,
    uAmplitude: 0,
    positionX: 0,
    positionY: -2.1,
    positionZ: 0,
    rotationX: 0,
    rotationY: 0,
    rotationZ: 225,
    cAzimuthAngle: 180,
    cPolarAngle: 95,
    cDistance: 2.4,
    cameraZoom: 1,
    brightness: 0.6,
  },

};

/** Dark veil on top of the shader so text always reads. */
export const OVERLAYS = {
  hero: 'radial-gradient(120% 90% at 50% 40%, rgba(5,6,10,0.05) 0%, rgba(5,6,10,0.55) 70%, rgba(5,6,10,0.9) 100%)',
  orb: 'linear-gradient(90deg, rgba(5,6,10,0.88) 0%, rgba(5,6,10,0.6) 50%, rgba(5,6,10,0.3) 100%)',
  midnight: 'linear-gradient(180deg, rgba(5,6,10,0.25) 0%, rgba(5,6,10,0.6) 100%)',
};

/** Static fallback (mobile, reduced motion, no WebGL, and while loading). */
export const STATIC_BG = {
  hero: 'radial-gradient(70% 55% at 50% 15%, #1E3566 0%, transparent 65%), radial-gradient(50% 40% at 85% 90%, #0F1D3A 0%, transparent 60%), #05060A',
  orb: 'radial-gradient(35% 45% at 75% 50%, #1E3566 0%, #0A1428 45%, transparent 70%), #05060A',
  midnight: 'radial-gradient(70% 50% at 85% 0%, #16284F 0%, transparent 60%), radial-gradient(50% 40% at 0% 100%, #0A1428 0%, transparent 60%), #05060A',
};

export function presetKeyForPath(pathname, signedIn) {
  if (pathname === '/' && !signedIn) return 'hero';
  if (/^\/(login|register|upload)/.test(pathname)) return 'orb';
  return 'midnight';
}
