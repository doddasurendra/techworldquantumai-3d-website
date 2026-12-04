import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Line, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { SceneCanvas } from './SceneCanvas';

function QuantumChandelierCore() {
  const rootRef = useRef<THREE.Group>(null);
  const outerRingsRef = useRef<THREE.Group>(null);
  const qubitsRef = useRef<THREE.Group>(null);
  const neuralRef = useRef<THREE.Group>(null);

  // Neural network nodes & connections wrapping the quantum core
  const { neuralNodes, neuralLines } = useMemo(() => {
    const nodes: THREE.Vector3[] = [];
    const count = 26;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.65 + (i % 3) * 0.28;
      nodes.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.cos(phi) * 0.78,
          r * Math.sin(phi) * Math.sin(theta)
        )
      );
    }
    const lines: [THREE.Vector3, THREE.Vector3][] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 1.95) {
          lines.push([nodes[i], nodes[j]]);
        }
      }
    }
    return { neuralNodes: nodes, neuralLines: lines };
  }, []);

  // Qubit orbital positions
  const qubitOrbitals = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        return {
          angle,
          radius: 1.65 + (i % 2) * 0.25,
          y: ((i % 4) - 1.5) * 0.32,
          color: i % 3 === 0 ? '#22D3EE' : i % 3 === 1 ? '#3B82F6' : '#A78BFA',
        };
      }),
    []
  );

  // Cryogenic chandelier cooling plates
  const plates = [
    { y: 1.45, radius: 1.05, height: 0.08, color: '#CBD5E1' },
    { y: 0.95, radius: 0.88, height: 0.07, color: '#94A3B8' },
    { y: 0.45, radius: 0.72, height: 0.06, color: '#E2B866' },
    { y: -0.05, radius: 0.56, height: 0.06, color: '#D4A853' },
  ];

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (rootRef.current) {
      // Smooth subtle mouse-responsive parallax
      const targetRotY = state.pointer.x * 0.35 + t * 0.12;
      const targetRotX = -state.pointer.y * 0.18;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, 0.05);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, 0.05);
    }
    if (outerRingsRef.current) {
      outerRingsRef.current.rotation.z += delta * 0.18;
      outerRingsRef.current.rotation.x = Math.sin(t * 0.35) * 0.28;
    }
    if (qubitsRef.current) {
      qubitsRef.current.rotation.y -= delta * 0.42;
    }
    if (neuralRef.current) {
      neuralRef.current.rotation.y += delta * 0.08;
      neuralRef.current.rotation.z = Math.cos(t * 0.2) * 0.08;
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.05, 0]}>
      <Float speed={1.6} rotationIntensity={0.12} floatIntensity={0.25}>
        {/* Cryogenic Dilution Chandelier Plates */}
        {plates.map((plate, idx) => (
          <group key={idx} position={[0, plate.y, 0]}>
            <mesh>
              <cylinderGeometry args={[plate.radius, plate.radius, plate.height, 48]} />
              <meshStandardMaterial
                color={plate.color}
                metalness={0.88}
                roughness={0.22}
                emissive={idx > 1 ? '#1E3A8A' : '#0F172A'}
                emissiveIntensity={0.25}
              />
            </mesh>
            {/* Glowing rim ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
              <torusGeometry args={[plate.radius + 0.02, 0.012, 12, 64]} />
              <meshBasicMaterial color={idx % 2 === 0 ? '#22D3EE' : '#8B5CF6'} transparent opacity={0.75} />
            </mesh>
          </group>
        ))}

        {/* Vertical cryogenic coax rods */}
        {Array.from({ length: 6 }, (_, i) => {
          const angle = (i / 6) * Math.PI * 2;
          const r = 0.42;
          return (
            <mesh key={i} position={[Math.cos(angle) * r, 0.7, Math.sin(angle) * r]}>
              <cylinderGeometry args={[0.018, 0.018, 1.55, 12]} />
              <meshStandardMaterial color="#E2B866" metalness={0.92} roughness={0.18} />
            </mesh>
          );
        })}

        {/* Central Quantum Processor Chip Housing */}
        <group position={[0, -0.68, 0]}>
          <mesh>
            <boxGeometry args={[0.88, 0.14, 0.88]} />
            <meshStandardMaterial
              color="#0B1530"
              metalness={0.85}
              roughness={0.2}
              emissive="#0EA5E9"
              emissiveIntensity={0.45}
            />
          </mesh>
          {/* Glowing Qubit Array on Die */}
          {[-0.22, 0, 0.22].map((x, xi) =>
            [-0.22, 0, 0.22].map((z, zi) => (
              <mesh key={`${xi}-${zi}`} position={[x, 0.09, z]}>
                <boxGeometry args={[0.11, 0.03, 0.11]} />
                <meshStandardMaterial
                  color="#22D3EE"
                  emissive="#22D3EE"
                  emissiveIntensity={1.6}
                  toneMapped={false}
                />
              </mesh>
            ))
          )}
          {/* Inner Radiant Quantum Core */}
          <mesh position={[0, -0.45, 0]}>
            <octahedronGeometry args={[0.34, 1]} />
            <meshStandardMaterial
              color="#22D3EE"
              emissive="#3B82F6"
              emissiveIntensity={1.5}
              wireframe
            />
          </mesh>
        </group>

        {/* Holographic Orbital Rings */}
        <group ref={outerRingsRef} position={[0, -0.1, 0]}>
          <mesh rotation={[Math.PI / 2.6, 0.3, 0]}>
            <torusGeometry args={[1.95, 0.014, 16, 100]} />
            <meshBasicMaterial color="#22D3EE" transparent opacity={0.65} />
          </mesh>
          <mesh rotation={[-Math.PI / 3, -0.4, 0.4]}>
            <torusGeometry args={[2.22, 0.012, 16, 100]} />
            <meshBasicMaterial color="#8B5CF6" transparent opacity={0.55} />
          </mesh>
          <mesh rotation={[0.25, 0.8, Math.PI / 2]}>
            <torusGeometry args={[1.65, 0.01, 16, 90]} />
            <meshBasicMaterial color="#3B82F6" transparent opacity={0.5} />
          </mesh>
        </group>

        {/* Orbiting Glowing Qubits */}
        <group ref={qubitsRef} position={[0, -0.1, 0]}>
          {qubitOrbitals.map((q, i) => (
            <mesh
              key={i}
              position={[Math.cos(q.angle) * q.radius, q.y, Math.sin(q.angle) * q.radius]}
            >
              <sphereGeometry args={[0.068, 20, 20]} />
              <meshStandardMaterial
                color={q.color}
                emissive={q.color}
                emissiveIntensity={2}
                toneMapped={false}
              />
            </mesh>
          ))}
        </group>

        {/* AI Neural Network Halo */}
        <group ref={neuralRef}>
          {neuralNodes.map((pos, idx) => (
            <mesh key={idx} position={pos}>
              <sphereGeometry args={[0.036, 12, 12]} />
              <meshBasicMaterial color={idx % 2 === 0 ? '#38BDF8' : '#A78BFA'} />
            </mesh>
          ))}
          {neuralLines.map(([a, b], idx) => (
            <Line
              key={idx}
              points={[a, b]}
              color={idx % 2 === 0 ? '#2563EB' : '#7C3AED'}
              transparent
              opacity={0.22}
              lineWidth={1}
            />
          ))}
        </group>
      </Float>

      {/* Quantum Particle Field */}
      <Sparkles count={90} scale={7.5} size={2.2} speed={0.35} opacity={0.55} color="#22D3EE" />
      <Sparkles count={50} scale={8} size={1.8} speed={0.25} opacity={0.45} color="#A78BFA" />
    </group>
  );
}

export function QuantumHeroScene() {
  return (
    <SceneCanvas
      cameraPosition={[0, 0.25, 6.4]}
      fov={44}
      className="w-full h-full"
      fallbackLabel="TechworldQuantumAI 3D Quantum Processor & Neural Network"
    >
      <ambientLight intensity={0.45} />
      <pointLight position={[5, 5, 6]} intensity={2.4} color="#38BDF8" />
      <pointLight position={[-5, -3, 4]} intensity={1.8} color="#8B5CF6" />
      <spotLight position={[0, 6, 3]} angle={0.45} penumbra={0.8} intensity={2.2} color="#E0F2FE" />
      <QuantumChandelierCore />
    </SceneCanvas>
  );
}
