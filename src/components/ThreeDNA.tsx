import React, { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera } from '@react-three/drei';
import { Bloom, EffectComposer } from '@react-three/postprocessing';

function DNAStrand() {
  const groupRef = useRef<THREE.Group>(null);
  const count = 40;
  
  const { spheres, connectors } = useMemo(() => {
    const s: any[] = [];
    const c: any[] = [];
    
    for (let i = 0; i < count; i++) {
      const y = (i - count/2) * 0.4;
      const angle = i * 0.4;
      const radius = 2.5;
      const x1 = Math.cos(angle) * radius;
      const z1 = Math.sin(angle) * radius;
      const x2 = Math.cos(angle + Math.PI) * radius;
      const z2 = Math.sin(angle + Math.PI) * radius;
      
      s.push({ pos: [x1, y, z1], color: '#00f2ff' });
      s.push({ pos: [x2, y, z2], color: '#ff00ff' });
      c.push({ pos1: [x1, y, z1], pos2: [x2, y, z2] });
    }
    return { spheres: s, connectors: c };
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
      groupRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      {spheres.map((s, i) => (
        <Float key={i} speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <mesh position={s.pos as any}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial 
              color={s.color} 
              emissive={s.color} 
              emissiveIntensity={4} 
              toneMapped={false}
            />
          </mesh>
        </Float>
      ))}
      {connectors.map((conn, i) => {
        const start = new THREE.Vector3(...(conn.pos1 as [number, number, number]));
        const end = new THREE.Vector3(...(conn.pos2 as [number, number, number]));
        const center = start.clone().lerp(end, 0.5);
        const length = start.distanceTo(end);
        
        return (
          <mesh key={i} position={center} onUpdate={(self) => self.lookAt(end)}>
            <cylinderGeometry args={[0.01, 0.01, length, 8]} />
            <meshStandardMaterial color="#00f2ff" transparent opacity={0.1} />
          </mesh>
        );
      })}
    </group>
  );
}

export default function DNAViewport() {
  return (
    <div className="absolute inset-0 z-0 bg-[#020617]">
      <Canvas dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 12]} />
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00f2ff" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#ff00ff" />
        <DNAStrand />
        <EffectComposer>
          <Bloom luminanceThreshold={1} luminanceSmoothing={0.9} height={300} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
