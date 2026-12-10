// Landing-only R3F scene: three frosted-glass "job cards" + a white score ring.
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, RoundedBox } from '@react-three/drei';
import { useEffect, useRef, useState } from 'react';

function Cards() {
  const group = useRef();
  useFrame(({ pointer }, dt) => {
    const g = group.current;
    if (!g) return;
    const k = Math.min(1, dt * 3);
    g.rotation.y += (pointer.x * 0.35 - g.rotation.y) * k;
    g.rotation.x += (-pointer.y * 0.2 - g.rotation.x) * k;
  });

  const glass = {
    transmission: 1,
    roughness: 0.2,
    thickness: 0.6,
    ior: 1.3,
    color: '#FFFFFF',
    attenuationColor: '#0A1428',
    attenuationDistance: 0.9,
  };

  return (
    <group ref={group}>
      {[0, 1, 2].map((i) => (
        <Float key={i} speed={1.1 + i * 0.25} rotationIntensity={0.25} floatIntensity={0.6}>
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
        <mesh rotation={[Math.PI / 2.4, 0, 0]} position={[0.95, 0.6, 0.4]}>
          <torusGeometry args={[0.42, 0.018, 32, 128]} />
          <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={0.35} />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroScene() {
  const wrap = useRef(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 35 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 4, 5]} intensity={1.1} color="#FFFFFF" />
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={3} color="#FFFFFF" position={[0, 3, 2]} scale={[6, 1, 1]} />
          <Lightformer form="rect" intensity={2} color="#1E3566" position={[-4, -1, 1]} scale={[3, 3, 1]} />
        </Environment>
        <Cards />
      </Canvas>
    </div>
  );
}
