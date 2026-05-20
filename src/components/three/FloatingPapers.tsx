import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, Suspense, useMemo } from "react";
import * as THREE from "three";

function Paper({ index, total }: { index: number; total: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  const seed = useMemo(() => Math.random() * Math.PI * 2, []);
  const radius = 2.6 + (index % 3) * 0.6;
  const speed = 0.15 + (index % 5) * 0.04;
  useFrame(({ clock, mouse }) => {
    if (!mesh.current) return;
    const t = clock.getElapsedTime() * speed + seed;
    mesh.current.position.x = Math.cos(t) * radius + mouse.x * 0.5;
    mesh.current.position.y = Math.sin(t * 1.2) * (radius * 0.45) + mouse.y * 0.4;
    mesh.current.position.z = Math.sin(t * 0.7) * 1.5;
    mesh.current.rotation.x = Math.sin(t) * 0.6;
    mesh.current.rotation.y = t * 0.7;
    mesh.current.rotation.z = Math.cos(t * 0.5) * 0.3;
  });
  const angle = (index / total) * Math.PI * 2;
  return (
    <mesh ref={mesh} position={[Math.cos(angle) * radius, Math.sin(angle) * radius * 0.5, 0]}>
      <planeGeometry args={[1.1, 1.5, 1, 1]} />
      <meshStandardMaterial color="#f1ead8" side={THREE.DoubleSide} roughness={0.95} metalness={0} />
    </mesh>
  );
}

function Scene() {
  const total = 14;
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#fff5dd" />
      <directionalLight position={[-5, -3, 2]} intensity={0.3} color="#1a1410" />
      {Array.from({ length: total }, (_, i) => <Paper key={i} index={i} total={total} />)}
    </>
  );
}

export function FloatingPapers({ className = "" }: { className?: string }) {
  return (
    <div className={className} aria-hidden>
      <Canvas camera={{ position: [0, 0, 6], fov: 55 }} dpr={[1, 1.5]}>
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}