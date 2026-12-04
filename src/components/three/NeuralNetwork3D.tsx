import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { SceneCanvas } from './SceneCanvas';

function MultiAgentNeuralLattice() {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRefs = useRef<THREE.Mesh[]>([]);

  const { clusters, edges } = useMemo(() => {
    const clusterCenters = [
      { name: 'QAOA/QUBO Agent', pos: new THREE.Vector3(0, 1.45, 0), color: '#22D3EE' },
      { name: 'Telecom Mesh Agent', pos: new THREE.Vector3(1.65, 0.3, 0.8), color: '#3B82F6' },
      { name: 'Avionics Validation Agent', pos: new THREE.Vector3(-1.65, 0.35, 0.7), color: '#8B5CF6' },
      { name: 'Healthcare Research Agent', pos: new THREE.Vector3(1.25, -1.25, -0.7), color: '#06B6D4' },
      { name: 'QuantumGPT RAG Core', pos: new THREE.Vector3(-1.25, -1.2, -0.7), color: '#A78BFA' },
      { name: 'Central Orchestrator', pos: new THREE.Vector3(0, 0, 0), color: '#FFFFFF' },
    ];

    const subNodes: { pos: THREE.Vector3; color: string; size: number }[] = [];
    clusterCenters.forEach((c, cIdx) => {
      subNodes.push({ pos: c.pos, color: c.color, size: cIdx === 5 ? 0.2 : 0.13 });
      const satellites = cIdx === 5 ? 0 : 4;
      for (let s = 0; s < satellites; s++) {
        const a = (s / satellites) * Math.PI * 2 + cIdx;
        subNodes.push({
          pos: new THREE.Vector3(
            c.pos.x + Math.cos(a) * 0.48,
            c.pos.y + Math.sin(a * 1.3) * 0.35,
            c.pos.z + Math.sin(a) * 0.48
          ),
          color: c.color,
          size: 0.055,
        });
      }
    });

    const linkPairs: [THREE.Vector3, THREE.Vector3, string][] = [];
    // Connect every cluster hub to Central Orchestrator and neighbors
    for (let i = 0; i < 5; i++) {
      linkPairs.push([clusterCenters[i].pos, clusterCenters[5].pos, clusterCenters[i].color]);
      linkPairs.push([clusterCenters[i].pos, clusterCenters[(i + 1) % 5].pos, '#3B82F6']);
    }
    // Connect satellite nodes to nearest hub
    for (let i = 0; i < subNodes.length; i++) {
      for (let j = i + 1; j < subNodes.length; j++) {
        const dist = subNodes[i].pos.distanceTo(subNodes[j].pos);
        if (dist < 0.78) {
          linkPairs.push([subNodes[i].pos, subNodes[j].pos, subNodes[i].color]);
        }
      }
    }

    return { clusters: subNodes, edges: linkPairs };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16;
      groupRef.current.rotation.x = Math.sin(t * 0.3) * 0.12;
    }
    // Animate signal packets along the first 10 hub edges
    pulseRefs.current.forEach((mesh, idx) => {
      if (!mesh || !edges[idx]) return;
      const [start, end] = edges[idx];
      const alpha = (t * 0.65 + idx * 0.21) % 1;
      mesh.position.lerpVectors(start, end, alpha);
    });
  });

  return (
    <group ref={groupRef}>
      {clusters.map((node, i) => (
        <mesh key={i} position={node.pos}>
          <sphereGeometry args={[node.size, 20, 20]} />
          <meshStandardMaterial
            color={node.color}
            emissive={node.color}
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>
      ))}
      {edges.map(([a, b, color], idx) => (
        <Line key={idx} points={[a, b]} color={color} transparent opacity={0.35} lineWidth={1.2} />
      ))}
      {edges.slice(0, 10).map((_, idx) => (
        <mesh
          key={`pulse-${idx}`}
          ref={(el) => {
            if (el) pulseRefs.current[idx] = el;
          }}
        >
          <sphereGeometry args={[0.042, 12, 12]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
      ))}
      <Sparkles count={40} scale={5} size={1.6} speed={0.3} opacity={0.45} color="#A78BFA" />
    </group>
  );
}

export function NeuralNetwork3D() {
  return (
    <SceneCanvas
      cameraPosition={[0, 0.3, 5.1]}
      fov={44}
      className="w-full h-full"
      fallbackLabel="3D Autonomous Multi-Agent AI Neural Network"
    >
      <ambientLight intensity={0.45} />
      <pointLight position={[4, 4, 4]} intensity={2} color="#38BDF8" />
      <pointLight position={[-4, -3, 4]} intensity={1.8} color="#8B5CF6" />
      <MultiAgentNeuralLattice />
      <OrbitControls enableZoom={false} enablePan={false} />
    </SceneCanvas>
  );
}
