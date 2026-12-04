import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { SceneCanvas } from './SceneCanvas';

export type DomainVisualMode = 'molecular' | 'routing' | 'telecom' | 'crypto' | 'campus';

function MolecularScene() {
  const ref = useRef<THREE.Group>(null);
  const { atoms, bonds } = useMemo(() => {
    const pts = [
      { pos: new THREE.Vector3(0, 0, 0), color: '#22D3EE', r: 0.28 },
      { pos: new THREE.Vector3(1.15, 0.65, 0.35), color: '#3B82F6', r: 0.2 },
      { pos: new THREE.Vector3(-1.15, 0.65, -0.35), color: '#3B82F6', r: 0.2 },
      { pos: new THREE.Vector3(0.45, -1.15, 0.65), color: '#8B5CF6', r: 0.22 },
      { pos: new THREE.Vector3(-0.65, -1.05, -0.65), color: '#8B5CF6', r: 0.22 },
      { pos: new THREE.Vector3(1.8, -0.1, 0.95), color: '#E2E8F0', r: 0.13 },
      { pos: new THREE.Vector3(-1.75, -0.2, -0.95), color: '#E2E8F0', r: 0.13 },
      { pos: new THREE.Vector3(0, 1.45, 0), color: '#22D3EE', r: 0.16 },
    ];
    const links: [THREE.Vector3, THREE.Vector3][] = [
      [pts[0].pos, pts[1].pos],
      [pts[0].pos, pts[2].pos],
      [pts[0].pos, pts[3].pos],
      [pts[0].pos, pts[4].pos],
      [pts[0].pos, pts[7].pos],
      [pts[1].pos, pts[5].pos],
      [pts[2].pos, pts[6].pos],
      [pts[1].pos, pts[7].pos],
      [pts[2].pos, pts[7].pos],
      [pts[3].pos, pts[4].pos],
    ];
    return { atoms: pts, bonds: links };
  }, []);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.3;
      ref.current.rotation.x += delta * 0.08;
    }
  });

  return (
    <group ref={ref}>
      {atoms.map((a, i) => (
        <mesh key={i} position={a.pos}>
          <sphereGeometry args={[a.r, 24, 24]} />
          <meshStandardMaterial color={a.color} emissive={a.color} emissiveIntensity={0.85} metalness={0.4} roughness={0.2} />
        </mesh>
      ))}
      {bonds.map(([a, b], i) => (
        <Line key={i} points={[a, b]} color="#38BDF8" lineWidth={2.2} transparent opacity={0.7} />
      ))}
      <mesh rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[1.9, 0.012, 12, 80]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.4} />
      </mesh>
      <Sparkles count={35} scale={4.2} size={1.6} color="#22D3EE" opacity={0.5} />
    </group>
  );
}

function RoutingGraphScene() {
  const ref = useRef<THREE.Group>(null);
  const { nodes, edges } = useMemo(() => {
    const n: { pos: THREE.Vector3; group: 0 | 1 }[] = [
      { pos: new THREE.Vector3(-1.5, 0.9, 0.4), group: 0 },
      { pos: new THREE.Vector3(-0.9, -0.9, 0.9), group: 0 },
      { pos: new THREE.Vector3(-0.3, 0.2, -1.1), group: 0 },
      { pos: new THREE.Vector3(0.4, 1.2, -0.3), group: 1 },
      { pos: new THREE.Vector3(1.5, 0.5, 0.6), group: 1 },
      { pos: new THREE.Vector3(1.1, -1.0, -0.5), group: 1 },
      { pos: new THREE.Vector3(0.0, -0.2, 0.2), group: 0 },
    ];
    const e: { a: THREE.Vector3; b: THREE.Vector3; cut: boolean }[] = [];
    for (let i = 0; i < n.length; i++) {
      for (let j = i + 1; j < n.length; j++) {
        if (n[i].pos.distanceTo(n[j].pos) < 2.25) {
          e.push({ a: n[i].pos, b: n[j].pos, cut: n[i].group !== n[j].group });
        }
      }
    }
    return { nodes: n, edges: e };
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.25;
  });

  return (
    <group ref={ref}>
      {nodes.map((node, i) => (
        <mesh key={i} position={node.pos}>
          <octahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial
            color={node.group === 0 ? '#22D3EE' : '#A78BFA'}
            emissive={node.group === 0 ? '#06B6D4' : '#7C3AED'}
            emissiveIntensity={1.4}
            toneMapped={false}
          />
        </mesh>
      ))}
      {edges.map((edge, i) => (
        <Line
          key={i}
          points={[edge.a, edge.b]}
          color={edge.cut ? '#38BDF8' : '#475569'}
          lineWidth={edge.cut ? 2.4 : 1.1}
          transparent
          opacity={edge.cut ? 0.9 : 0.4}
        />
      ))}
      <Sparkles count={35} scale={4.2} size={1.6} color="#38BDF8" opacity={0.45} />
    </group>
  );
}

function TelecomMeshScene() {
  const ref = useRef<THREE.Group>(null);
  const towers = useMemo(
    () => [
      new THREE.Vector3(0, -0.5, 0),
      new THREE.Vector3(1.5, -0.5, 0.9),
      new THREE.Vector3(-1.5, -0.5, 0.9),
      new THREE.Vector3(1.3, -0.5, -1.1),
      new THREE.Vector3(-1.3, -0.5, -1.1),
    ],
    []
  );

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.2;
  });

  return (
    <group ref={ref}>
      {/* Ground Grid Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.95, 0]}>
        <circleGeometry args={[2.5, 36]} />
        <meshBasicMaterial color="#0B1530" wireframe transparent opacity={0.6} />
      </mesh>
      {towers.map((t, i) => (
        <group key={i} position={t}>
          <mesh position={[0, 0.35, 0]}>
            <coneGeometry args={[0.16, 1.25, 4]} />
            <meshStandardMaterial color="#94A3B8" metalness={0.85} roughness={0.25} wireframe />
          </mesh>
          <mesh position={[0, 1.0, 0]}>
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={2} toneMapped={false} />
          </mesh>
          {/* Signal coverage ring */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.95, 0]}>
            <ringGeometry args={[0.32, 0.36, 32]} />
            <meshBasicMaterial color={i === 0 ? '#22D3EE' : '#3B82F6'} side={THREE.DoubleSide} transparent opacity={0.65} />
          </mesh>
        </group>
      ))}
      {/* Mesh links between tower tips */}
      {towers.slice(1).map((t, i) => (
        <Line
          key={`hub-${i}`}
          points={[
            new THREE.Vector3(towers[0].x, 0.5, towers[0].z),
            new THREE.Vector3(t.x, 0.5, t.z),
          ]}
          color="#22D3EE"
          lineWidth={1.8}
          transparent
          opacity={0.75}
        />
      ))}
      <Sparkles count={40} scale={4.8} size={1.6} color="#38BDF8" opacity={0.5} />
    </group>
  );
}

function CryptoLatticeScene() {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.22;
      outerRef.current.rotation.x += delta * 0.1;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.38;
      innerRef.current.rotation.z += delta * 0.2;
    }
  });

  return (
    <group>
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshStandardMaterial color="#3B82F6" emissive="#2563EB" emissiveIntensity={0.8} wireframe />
      </mesh>
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.85, 0]} />
        <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={1.4} metalness={0.7} roughness={0.15} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.0, 0.016, 12, 80]} />
        <meshBasicMaterial color="#A78BFA" transparent opacity={0.6} />
      </mesh>
      <Sparkles count={45} scale={4.6} size={1.8} color="#22D3EE" opacity={0.5} />
    </group>
  );
}

function QuantumCampusScene() {
  const ref = useRef<THREE.Group>(null);
  const buildings = useMemo(
    () => [
      { pos: [0, 0.55, 0] as [number, number, number], size: [0.85, 1.5, 0.85] as [number, number, number], color: '#22D3EE' },
      { pos: [-1.15, 0.2, 0.65] as [number, number, number], size: [0.6, 0.8, 0.6] as [number, number, number], color: '#3B82F6' },
      { pos: [1.15, 0.3, 0.5] as [number, number, number], size: [0.65, 1.0, 0.65] as [number, number, number], color: '#8B5CF6' },
      { pos: [0.85, 0.12, -1.05] as [number, number, number], size: [0.7, 0.65, 0.55] as [number, number, number], color: '#3B82F6' },
      { pos: [-0.95, 0.25, -0.85] as [number, number, number], size: [0.6, 0.9, 0.65] as [number, number, number], color: '#06B6D4' },
    ],
    []
  );

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.16;
  });

  return (
    <group ref={ref} position={[0, -0.35, 0]}>
      {/* Holographic Base Platform */}
      <mesh position={[0, -0.22, 0]}>
        <cylinderGeometry args={[2.25, 2.35, 0.12, 48]} />
        <meshStandardMaterial color="#070E20" metalness={0.85} roughness={0.2} emissive="#1D4ED8" emissiveIntensity={0.3} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.15, 0]}>
        <torusGeometry args={[2.32, 0.02, 12, 80]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.8} />
      </mesh>
      {buildings.map((b, i) => (
        <group key={i} position={b.pos}>
          <mesh>
            <boxGeometry args={b.size} />
            <meshStandardMaterial
              color="#0B1530"
              emissive={b.color}
              emissiveIntensity={0.35}
              metalness={0.7}
              roughness={0.2}
              transparent
              opacity={0.9}
            />
          </mesh>
          <mesh>
            <boxGeometry args={[b.size[0] + 0.02, b.size[1] + 0.02, b.size[2] + 0.02]} />
            <meshBasicMaterial color={b.color} wireframe transparent opacity={0.45} />
          </mesh>
        </group>
      ))}
      {/* Quantum Dome Ring over Main Center */}
      <mesh rotation={[Math.PI / 2.2, 0.2, 0]} position={[0, 1.35, 0]}>
        <torusGeometry args={[1.15, 0.015, 12, 64]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.75} />
      </mesh>
      <Sparkles count={45} scale={5} size={1.7} color="#22D3EE" opacity={0.5} />
    </group>
  );
}

export function DomainVisual3D({ mode }: { mode: DomainVisualMode }) {
  return (
    <SceneCanvas
      cameraPosition={mode === 'campus' ? [3.4, 2.2, 3.8] : [0, 0.4, 4.6]}
      fov={44}
      className="w-full h-full"
      fallbackLabel={`3D ${mode} visualization`}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={2.2} color="#38BDF8" />
      <pointLight position={[-4, -3, 4]} intensity={1.6} color="#8B5CF6" />
      {mode === 'molecular' && <MolecularScene />}
      {mode === 'routing' && <RoutingGraphScene />}
      {mode === 'telecom' && <TelecomMeshScene />}
      {mode === 'crypto' && <CryptoLatticeScene />}
      {mode === 'campus' && <QuantumCampusScene />}
      <OrbitControls enableZoom={false} enablePan={false} />
    </SceneCanvas>
  );
}
