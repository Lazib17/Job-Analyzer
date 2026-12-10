import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, RoundedBox } from '@react-three/drei';
import { useRef } from 'react';

function Cards() {
  const group = useRef();
  useFrame(({ pointer }, dt) => {
    if (!group.current) return;
    group.current.rotation.y += (pointer.x * 0.35 - group.current.rotation.y) * Math.min(1, dt * 3);
    group.current.rotation.x += (-pointer.y * 0.2 - group.current.rotation.x) * Math.min(1, dt * 3);
  });
  const glass = {
    transmission: 1,
    roughness: 0.18,
    thickness: 0.6,
    ior: 1.3,
    color: '#D9E1F5',
    attenuationColor: '#24408A',
    attenuationDistance: 2.5,
  };
  return (
    <group ref={group}>
      {[0, 1, 2].map((i) => (
        <Float key={i} speed={1.2 + i * 0.2} rotationIntensity={0.25} floatIntensity={0.6}>
          <RoundedBox
            args={[2.4, 1.5, 0.06]}
            radius={0.12}
            smoothness={6}
            position={[i * 0.35 - 0.35, i * -0.28 + 0.3, -i * 0.7]}
            rotation={[0, -0.35, 0.04]}
          >
            <meshPhysicalMaterial {...glass} />
          </RoundedBox>
        </Float>
      ))}
      <Float speed={0.8} floatIntensity={0.4}>
        <mesh rotation={[Math.PI / 2.4, 0, 0]} position={[0.9, 0.55, 0.4]}>
          <torusGeometry args={[0.42, 0.018, 32, 128]} />
          <meshStandardMaterial color="#FFFFFF" emissive="#8FA6E0" emissiveIntensity={0.6} />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroScene({ frameloop = 'always' }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={frameloop}
      style={{ background: 'transparent' }}
      camera={{ position: [0, 0, 5], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} color="#D9E1F5" />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} color="#FFFFFF" position={[0, 3, 2]} scale={[6, 1, 1]} />
        <Lightformer form="rect" intensity={2} color="#3557B5" position={[-4, -1, 1]} scale={[3, 3, 1]} />
      </Environment>
      <Cards />
    </Canvas>
  );
}
