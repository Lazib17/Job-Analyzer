import { ShaderGradient, ShaderGradientCanvas } from '@shadergradient/react';

export default function GradientLayer({ preset, paused }) {
  return (
    <ShaderGradientCanvas
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      pixelDensity={preset.pixelDensity ?? 1}
      fov={45}
      powerPreference="low-power"
    >
      <ShaderGradient
        control="props"
        {...preset.props}
        animate={paused ? 'off' : 'on'}
        enableTransition
        smoothTime={0.6}
      />
    </ShaderGradientCanvas>
  );
}
