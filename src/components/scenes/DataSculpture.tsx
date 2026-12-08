"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** Lightweight abstract "data sculpture": a torus-knot of points with a faint wire. Not a full scene. */
function Sculpture() {
  const group = useRef<THREE.Group>(null);
  const positions = useMemo(() => {
    const count = 900;
    const arr = new Float32Array(count * 3);
    const p = 2;
    const q = 3;
    for (let i = 0; i < count; i++) {
      const t = (i / count) * Math.PI * 2 * p;
      const r = 0.9 + 0.35 * Math.cos((q * t) / p);
      const spread = (Math.random() - 0.5) * 0.28;
      const spreadB = (Math.random() - 0.5) * 0.28;
      const x = r * Math.cos(t) + spread;
      const y = r * Math.sin(t) + spreadB;
      const z = 0.35 * Math.sin((q * t) / p) + (Math.random() - 0.5) * 0.22;
      arr.set([x, y, z], i * 3);
    }
    return arr;
  }, []);

  useFrame(({ pointer }, dt) => {
    if (!group.current) return;
    group.current.rotation.y += dt * 0.2 + (pointer.x * 0.6 - 0) * dt * 0.5;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -pointer.y * 0.5 + 0.4, 0.05);
  });

  return (
    <group ref={group} scale={1.25}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#22D3EE" size={0.03} sizeAttenuation transparent opacity={0.85} depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      <mesh>
        <torusKnotGeometry args={[0.9, 0.2, 160, 10, 2, 3]} />
        <meshBasicMaterial color="#22D3EE" wireframe transparent opacity={0.06} />
      </mesh>
    </group>
  );
}

export default function DataSculpture({ active, label, onReady }: { active: boolean; label: string; onReady: () => void }) {
  return (
    <Canvas
      aria-label={label}
      role="img"
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 4.4], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={onReady}
    >
      <Sculpture />
    </Canvas>
  );
}
