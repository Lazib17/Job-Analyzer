// Login / Register right-side 3D object: a navy glass core inside a slowly
// counter-rotating white wireframe shell, with two orbit rings whose white
// "matches" circle the core. Dark navy, black and white only.
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, Sparkles } from '@react-three/drei';
import { useEffect, useRef, useState } from 'react';

function Orbit({ radius, tilt, speed, beads, phase = 0 }) {
  const ring = useRef();
  useFrame((_, dt) => {
    if (ring.current) ring.current.rotation.z += dt * speed;
  });
  return (
    <group rotation={tilt}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.006, 16, 200]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.35} />
      </mesh>
      <group ref={ring} rotation={[Math.PI / 2, 0, phase]}>
        {Array.from({ length: beads }).map((_, i) => {
          const a = (i / beads) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * radius, Math.sin(a) * radius, 0]}>
              <sphereGeometry args={[i === 0 ? 0.07 : 0.04, 24, 24]} />
              <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={i === 0 ? 1.2 : 0.6} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function Core() {
  const root = useRef();
  const core = useRef();
  const shell = useRef();
  useFrame(({ pointer }, dt) => {
    if (core.current) {
      core.current.rotation.y += dt * 0.18;
      core.current.rotation.x += dt * 0.07;
    }
    if (shell.current) {
      shell.current.rotation.y -= dt * 0.1;
      shell.current.rotation.z += dt * 0.04;
    }
    if (root.current) {
      const k = Math.min(1, dt * 2.5);
      root.current.rotation.y += (pointer.x * 0.3 - root.current.rotation.y) * k;
      root.current.rotation.x += (-pointer.y * 0.2 - root.current.rotation.x) * k;
    }
  });

  return (
    <group ref={root}>
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh ref={core}>
          <icosahedronGeometry args={[1.05, 2]} />
          <meshPhysicalMaterial
            color="#1E3566"
            metalness={0.3}
            roughness={0.15}
            clearcoat={1}
            clearcoatRoughness={0.1}
            flatShading
          />
        </mesh>
        <mesh ref={shell} scale={1.45}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#FFFFFF" wireframe transparent opacity={0.18} />
        </mesh>
      </Float>
      <Orbit radius={2.0} tilt={[0.35, 0, 0.25]} speed={0.35} beads={3} />
      <Orbit radius={2.45} tilt={[-0.5, 0.3, -0.35]} speed={-0.22} beads={2} phase={1.2} />
      <Sparkles count={60} scale={[6, 6, 4]} size={1.6} speed={0.25} opacity={0.5} color="#FFFFFF" />
    </group>
  );
}

export default function AuthScene() {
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
        camera={{ position: [0, 0, 9], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.25} />
        <directionalLight position={[4, 5, 5]} intensity={1.4} color="#FFFFFF" />
        <pointLight position={[-4, -2, 3]} intensity={8} color="#1E3566" />
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={1.2} color="#FFFFFF" position={[0, 4, 3]} scale={[8, 1.5, 1]} />
          <Lightformer form="rect" intensity={1.5} color="#1E3566" position={[-5, 0, 2]} scale={[3, 5, 1]} />
        </Environment>
        <Core />
      </Canvas>
    </div>
  );
}
