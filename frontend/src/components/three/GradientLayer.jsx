// Lazy-loaded: keeps three.js out of the main bundle.
import { ShaderGradient, ShaderGradientCanvas } from '@shadergradient/react';

export default function GradientLayer({ preset, paused }) {
  return (
    <ShaderGradientCanvas
      style={{ position: 'absolute', inset: 0 }}
      pointerEvents="none"
      pixelDensity={1}
      fov={45}
      powerPreference="low-power"
    >
      <ShaderGradient {...preset} animate={paused ? 'off' : 'on'} enableTransition smoothTime={0.6} />
    </ShaderGradientCanvas>
  );
}
