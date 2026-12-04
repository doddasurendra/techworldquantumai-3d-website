import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { SceneCanvas } from './SceneCanvas';

export type ProcessorLayer = 'all' | 'cryo' | 'hfss' | 'qubits' | 'readout';

function InteractiveChipAssembly({ activeLayer }: { activeLayer: ProcessorLayer }) {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.22;
    }
    if (pulseRef.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 2.5) * 0.08;
      pulseRef.current.scale.set(s, 1, s);
    }
  });

  const highlight = (layer: ProcessorLayer) => activeLayer === 'all' || activeLayer === layer;

  return (
    <group ref={groupRef}>
      {/* Layer 1: Cryogenic Mixing Chamber Stage */}
      <group position={[0, 1.35, 0]}>
        <mesh>
          <cylinderGeometry args={[1.35, 1.35, 0.12, 48]} />
          <meshStandardMaterial
            color={highlight('cryo') ? '#E2B866' : '#334155'}
            metalness={0.9}
            roughness={0.2}
            emissive={activeLayer === 'cryo' ? '#F59E0B' : '#000000'}
            emissiveIntensity={activeLayer === 'cryo' ? 0.5 : 0}
          />
        </mesh>
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 0.85, -0.58, Math.sin(a) * 0.85]}>
              <cylinderGeometry args={[0.025, 0.025, 1.15, 12]} />
              <meshStandardMaterial
                color={highlight('cryo') ? '#CBD5E1' : '#334155'}
                metalness={0.85}
                roughness={0.25}
              />
            </mesh>
          );
        })}
      </group>

      {/* Layer 2: HFSS Electromagnetic Resonator Cavity */}
      <group position={[0, 0.38, 0]}>
        <mesh ref={pulseRef} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.42, 0.025, 16, 80]} />
          <meshBasicMaterial
            color="#22D3EE"
            transparent
            opacity={highlight('hfss') ? 0.9 : 0.2}
          />
        </mesh>
        <mesh>
          <cylinderGeometry args={[1.05, 1.15, 0.22, 6]} />
          <meshStandardMaterial
            color="#0B1530"
            metalness={0.75}
            roughness={0.25}
            emissive="#2563EB"
            emissiveIntensity={highlight('hfss') ? 0.8 : 0.15}
            wireframe={activeLayer === 'hfss'}
          />
        </mesh>
      </group>

      {/* Layer 3: Superconducting Qubit Lattice Die */}
      <group position={[0, -0.35, 0]}>
        <mesh>
          <boxGeometry args={[1.85, 0.14, 1.85]} />
          <meshStandardMaterial
            color="#070E20"
            metalness={0.8}
            roughness={0.22}
            emissive="#0EA5E9"
            emissiveIntensity={highlight('qubits') ? 0.35 : 0.05}
          />
        </mesh>
        {[-0.6, -0.2, 0.2, 0.6].map((x, xi) =>
          [-0.6, -0.2, 0.2, 0.6].map((z, zi) => (
            <mesh key={`${xi}-${zi}`} position={[x, 0.11, z]}>
              <boxGeometry args={[0.2, 0.06, 0.2]} />
              <meshStandardMaterial
                color={highlight('qubits') ? '#22D3EE' : '#1E293B'}
                emissive={highlight('qubits') ? ((xi + zi) % 2 === 0 ? '#22D3EE' : '#8B5CF6') : '#000000'}
                emissiveIntensity={highlight('qubits') ? 1.5 : 0}
                toneMapped={false}
              />
            </mesh>
          ))
        )}
      </group>

      {/* Layer 4: Classical Control & Readout Interposer */}
      <group position={[0, -1.05, 0]}>
        <mesh>
          <cylinderGeometry args={[1.55, 1.65, 0.14, 32]} />
          <meshStandardMaterial
            color={highlight('readout') ? '#1E293B' : '#0F172A'}
            metalness={0.85}
            roughness={0.25}
            emissive={activeLayer === 'readout' ? '#8B5CF6' : '#1D4ED8'}
            emissiveIntensity={highlight('readout') ? 0.65 : 0.1}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
          <torusGeometry args={[1.72, 0.018, 12, 80]} />
          <meshBasicMaterial color="#8B5CF6" transparent opacity={highlight('readout') ? 0.85 : 0.2} />
        </mesh>
      </group>

      <Sparkles count={45} scale={4.6} size={1.8} speed={0.3} opacity={0.5} color="#22D3EE" />
    </group>
  );
}

export function QuantumProcessor3D({ activeLayer = 'all' }: { activeLayer?: ProcessorLayer }) {
  return (
    <SceneCanvas
      cameraPosition={[2.8, 1.8, 3.8]}
      fov={42}
      className="w-full h-full"
      fallbackLabel="Interactive 3D Superconducting Quantum Processor"
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={2.2} color="#38BDF8" />
      <pointLight position={[-4, -2, 4]} intensity={1.6} color="#A78BFA" />
      <InteractiveChipAssembly activeLayer={activeLayer} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
    </SceneCanvas>
  );
}
