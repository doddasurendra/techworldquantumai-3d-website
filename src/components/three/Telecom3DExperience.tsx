import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import {
  Activity,
  Cpu,
  FlaskConical,
  Gauge,
  Radio,
  ShieldAlert,
  Signal,
  Sparkles as SparklesIcon,
  Wifi,
} from 'lucide-react';
import { SceneCanvas } from './SceneCanvas';

export type TelecomExploreMode =
  | 'connections'
  | 'coverage'
  | 'signals'
  | 'traffic'
  | 'optimization'
  | 'ai-monitoring';

export type OptimizationMode = 'conventional' | 'hybrid-ai-quantum';

interface TowerSpec {
  id: string;
  label: string;
  band: string;
  pos: [number, number, number];
  height: number;
  baseLoad: number;
  optLoad: number;
  role: string;
}

const TOWERS: TowerSpec[] = [
  {
    id: 'T1',
    label: 'Core 5G Macro Hub',
    band: '5G NR / 3.5 GHz',
    pos: [0, 0, 0],
    height: 1.85,
    baseLoad: 88,
    optLoad: 64,
    role: 'Central urban aggregation base station',
  },
  {
    id: 'T2',
    label: 'North Business Sector',
    band: '5G-Advanced / mmWave',
    pos: [-1.75, 0, -1.25],
    height: 1.5,
    baseLoad: 92,
    optLoad: 67,
    role: 'High-density enterprise corridor',
  },
  {
    id: 'T3',
    label: 'East Transit Node',
    band: '4G LTE + 5G NSA',
    pos: [1.85, 0, -1.1],
    height: 1.45,
    baseLoad: 79,
    optLoad: 58,
    role: 'Highway & logistics corridor relay',
  },
  {
    id: 'T4',
    label: 'South Metro Cell',
    band: '5G NR / Sub-6 GHz',
    pos: [-1.6, 0, 1.45],
    height: 1.38,
    baseLoad: 84,
    optLoad: 61,
    role: 'Residential & campus edge node',
  },
  {
    id: 'T5',
    label: 'West Industrial Base',
    band: '4G/5G Dual-Band',
    pos: [1.7, 0, 1.35],
    height: 1.42,
    baseLoad: 74,
    optLoad: 56,
    role: 'IoT & industrial edge coverage',
  },
];

const TOWER_LINKS: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [1, 2],
  [2, 4],
  [4, 3],
  [3, 1],
];

function DigitalCityTelecomScene({
  exploreMode,
  optMode,
  selectedTowerId,
  onSelectTower,
}: {
  exploreMode: TelecomExploreMode;
  optMode: OptimizationMode;
  selectedTowerId: string;
  onSelectTower?: (id: string) => void;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const waveRefs = useRef<THREE.Mesh[]>([]);
  const packetRefs = useRef<THREE.Mesh[]>([]);

  const buildings = useMemo(() => {
    const list: { pos: [number, number, number]; size: [number, number, number]; tint: string }[] = [
      { pos: [-0.85, 0.35, -0.65], size: [0.42, 0.7, 0.42], tint: '#1E3A8A' },
      { pos: [0.82, 0.48, -0.58], size: [0.46, 0.96, 0.42], tint: '#1E40AF' },
      { pos: [-0.75, 0.28, 0.78], size: [0.44, 0.56, 0.48], tint: '#0F172A' },
      { pos: [0.92, 0.34, 0.65], size: [0.4, 0.68, 0.45], tint: '#1E293B' },
      { pos: [-2.4, 0.22, 0.1], size: [0.38, 0.44, 0.55], tint: '#172554' },
      { pos: [2.45, 0.25, 0.15], size: [0.4, 0.5, 0.5], tint: '#172554' },
      { pos: [0.05, 0.24, -2.05], size: [0.65, 0.48, 0.36], tint: '#1E293B' },
      { pos: [-0.1, 0.22, 2.05], size: [0.6, 0.44, 0.38], tint: '#1E293B' },
      { pos: [-2.25, 0.3, -1.95], size: [0.35, 0.6, 0.35], tint: '#1E3A8A' },
      { pos: [2.25, 0.32, 1.95], size: [0.38, 0.64, 0.38], tint: '#312E81' },
    ];
    return list;
  }, []);

  const mobileDevices = useMemo(
    () => [
      { pos: new THREE.Vector3(-0.9, 0.08, -1.55), towerIdx: 1 },
      { pos: new THREE.Vector3(-2.3, 0.08, -0.65), towerIdx: 1 },
      { pos: new THREE.Vector3(1.15, 0.08, -1.75), towerIdx: 2 },
      { pos: new THREE.Vector3(2.35, 0.08, -0.45), towerIdx: 2 },
      { pos: new THREE.Vector3(-1.1, 0.08, 1.95), towerIdx: 3 },
      { pos: new THREE.Vector3(-2.2, 0.08, 0.95), towerIdx: 3 },
      { pos: new THREE.Vector3(1.15, 0.08, 1.9), towerIdx: 4 },
      { pos: new THREE.Vector3(2.35, 0.08, 0.85), towerIdx: 4 },
      { pos: new THREE.Vector3(0.45, 0.08, 0.35), towerIdx: 0 },
      { pos: new THREE.Vector3(-0.48, 0.08, -0.25), towerIdx: 0 },
    ],
    []
  );

  const linkVectors = useMemo(
    () =>
      TOWER_LINKS.map(([a, b]) => [
        new THREE.Vector3(TOWERS[a].pos[0], TOWERS[a].height, TOWERS[a].pos[2]),
        new THREE.Vector3(TOWERS[b].pos[0], TOWERS[b].height, TOWERS[b].pos[2]),
      ] as [THREE.Vector3, THREE.Vector3]),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (rootRef.current) {
      rootRef.current.rotation.y += delta * 0.11;
    }

    // Expanding wireless RF signal waves around each tower top
    waveRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const speed = optMode === 'hybrid-ai-quantum' ? 0.72 : 0.45;
      const phase = (t * speed + i * 0.22) % 1;
      const scale = 0.35 + phase * (exploreMode === 'signals' ? 2.4 : 1.65);
      mesh.scale.set(scale, scale, 1);
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - phase) * (exploreMode === 'signals' ? 0.9 : 0.55);
    });

    // Animated data transmission packets along tower backhaul & device connections
    packetRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const speed =
        optMode === 'hybrid-ai-quantum'
          ? exploreMode === 'traffic'
            ? 0.95
            : 0.65
          : 0.38;
      if (i < linkVectors.length) {
        const [a, b] = linkVectors[i];
        const alpha = (t * speed + i * 0.17) % 1;
        mesh.position.lerpVectors(a, b, alpha);
      } else {
        const dev = mobileDevices[(i - linkVectors.length) % mobileDevices.length];
        const tw = TOWERS[dev.towerIdx];
        const start = new THREE.Vector3(tw.pos[0], tw.height, tw.pos[2]);
        const alpha = (t * (speed + 0.15) + i * 0.19) % 1;
        mesh.position.lerpVectors(start, dev.pos, alpha);
      }
    });
  });

  const isHybrid = optMode === 'hybrid-ai-quantum';

  return (
    <group ref={rootRef} position={[0, -0.55, 0]}>
      {/* Digital City Ground Plane & Urban Grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <circleGeometry args={[3.35, 48]} />
        <meshStandardMaterial color="#050C1F" metalness={0.6} roughness={0.5} />
      </mesh>
      <gridHelper args={[5.8, 18, '#1D4ED8', '#0F172A']} position={[0, 0.005, 0]} />
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <torusGeometry args={[3.35, 0.02, 12, 80]} />
        <meshBasicMaterial color={isHybrid ? '#22D3EE' : '#3B82F6'} transparent opacity={0.65} />
      </mesh>

      {/* Stylized Digital City Skyline */}
      {buildings.map((b, i) => (
        <group key={i} position={b.pos}>
          <mesh>
            <boxGeometry args={b.size} />
            <meshStandardMaterial
              color={b.tint}
              metalness={0.65}
              roughness={0.3}
              emissive="#1D4ED8"
              emissiveIntensity={0.22}
              transparent
              opacity={0.82}
            />
          </mesh>
          <mesh>
            <boxGeometry args={[b.size[0] + 0.015, b.size[1] + 0.015, b.size[2] + 0.015]} />
            <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.18} />
          </mesh>
        </group>
      ))}

      {/* Futuristic 4G/5G Telecom Towers & Coverage Domes */}
      {TOWERS.map((tower, idx) => {
        const isSelected = tower.id === selectedTowerId;
        const isHotspot = !isHybrid && tower.baseLoad >= 85;
        const beaconColor = isSelected
          ? '#FFFFFF'
          : isHotspot
          ? '#F59E0B'
          : isHybrid
          ? '#22D3EE'
          : '#38BDF8';
        const domeColor =
          exploreMode === 'ai-monitoring' && idx === 1
            ? isHybrid
              ? '#22D3EE'
              : '#F43F5E'
            : isHotspot
            ? '#F59E0B'
            : isHybrid
            ? '#22D3EE'
            : '#3B82F6';

        return (
          <group
            key={tower.id}
            position={tower.pos}
            onClick={(e) => {
              e.stopPropagation();
              onSelectTower?.(tower.id);
            }}
          >
            {/* Base Station Pedestal */}
            <mesh position={[0, 0.08, 0]}>
              <cylinderGeometry args={[0.18, 0.22, 0.16, 6]} />
              <meshStandardMaterial color="#0F172A" metalness={0.85} roughness={0.25} />
            </mesh>
            {/* Lattice Mast */}
            <mesh position={[0, tower.height / 2, 0]}>
              <coneGeometry args={[0.14, tower.height, 4]} />
              <meshStandardMaterial
                color={isSelected ? '#38BDF8' : '#94A3B8'}
                metalness={0.85}
                roughness={0.2}
                wireframe
              />
            </mesh>
            {/* 5G Sector Antenna Array */}
            <mesh position={[0, tower.height - 0.15, 0]}>
              <cylinderGeometry args={[0.11, 0.11, 0.22, 6]} />
              <meshStandardMaterial
                color="#0B1530"
                emissive={beaconColor}
                emissiveIntensity={0.8}
              />
            </mesh>
            {/* Glowing Transceiver Beacon */}
            <mesh position={[0, tower.height + 0.05, 0]}>
              <sphereGeometry args={[isSelected ? 0.12 : 0.085, 16, 16]} />
              <meshStandardMaterial
                color={beaconColor}
                emissive={beaconColor}
                emissiveIntensity={2}
                toneMapped={false}
              />
            </mesh>

            {/* Expanding Wireless Signal Wave Ring */}
            <mesh
              ref={(el) => {
                if (el) waveRefs.current[idx] = el;
              }}
              rotation={[-Math.PI / 2, 0, 0]}
              position={[0, tower.height - 0.05, 0]}
            >
              <ringGeometry args={[0.26, 0.31, 36]} />
              <meshBasicMaterial color={domeColor} side={THREE.DoubleSide} transparent opacity={0.6} />
            </mesh>

            {/* Network Coverage Zone Dome */}
            {(exploreMode === 'coverage' ||
              exploreMode === 'optimization' ||
              exploreMode === 'ai-monitoring' ||
              isSelected) && (
              <mesh position={[0, 0.02, 0]}>
                <sphereGeometry
                  args={[isHybrid ? 1.18 : 0.96, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]}
                />
                <meshBasicMaterial
                  color={domeColor}
                  transparent
                  opacity={exploreMode === 'coverage' ? 0.2 : 0.12}
                  wireframe={exploreMode === 'optimization'}
                />
              </mesh>
            )}
          </group>
        );
      })}

      {/* Connected Backhaul & Mesh Tower Links */}
      {linkVectors.map(([a, b], i) => {
        const emphasized =
          exploreMode === 'connections' ||
          exploreMode === 'optimization' ||
          exploreMode === 'traffic';
        const linkColor =
          exploreMode === 'optimization' && isHybrid
            ? '#A78BFA'
            : isHybrid
            ? '#22D3EE'
            : '#3B82F6';
        return (
          <Line
            key={`link-${i}`}
            points={[a, b]}
            color={linkColor}
            lineWidth={emphasized ? 2.2 : 1.2}
            transparent
            opacity={emphasized ? 0.85 : 0.45}
          />
        );
      })}

      {/* Connected Mobile Devices & Edge Endpoints */}
      {mobileDevices.map((dev, i) => {
        const tw = TOWERS[dev.towerIdx];
        const towerTop = new THREE.Vector3(tw.pos[0], tw.height, tw.pos[2]);
        return (
          <group key={`dev-${i}`}>
            <mesh position={dev.pos}>
              <boxGeometry args={[0.1, 0.14, 0.05]} />
              <meshStandardMaterial
                color="#E2E8F0"
                emissive={isHybrid ? '#22D3EE' : '#60A5FA'}
                emissiveIntensity={1.2}
              />
            </mesh>
            <Line
              points={[towerTop, dev.pos]}
              color={isHybrid ? '#38BDF8' : '#475569'}
              lineWidth={1}
              transparent
              opacity={exploreMode === 'connections' || exploreMode === 'traffic' ? 0.55 : 0.22}
            />
          </group>
        );
      })}

      {/* Animated Data Transmission Packets */}
      {Array.from({ length: 14 }, (_, i) => (
        <mesh
          key={`pkt-${i}`}
          ref={(el) => {
            if (el) packetRefs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshBasicMaterial color={i % 2 === 0 ? '#FFFFFF' : isHybrid ? '#22D3EE' : '#F59E0B'} />
        </mesh>
      ))}

      <Sparkles count={45} scale={6.5} size={1.7} speed={0.28} opacity={0.45} color="#22D3EE" />
    </group>
  );
}

export function TelecomMini3D({
  mode = 'hybrid-ai-quantum',
  lazy = false,
}: {
  mode?: OptimizationMode;
  lazy?: boolean;
}) {
  return (
    <SceneCanvas
      cameraPosition={[3.9, 2.7, 4.3]}
      fov={43}
      className="w-full h-full"
      fallbackLabel="3D Telecommunications Digital City & 4G/5G Tower Network"
      lazy={lazy}
    >
      <ambientLight intensity={0.55} />
      <pointLight position={[5, 6, 5]} intensity={2.2} color="#38BDF8" />
      <pointLight position={[-5, 3, -4]} intensity={1.6} color="#8B5CF6" />
      <DigitalCityTelecomScene
        exploreMode="connections"
        optMode={mode}
        selectedTowerId="T1"
      />
      <OrbitControls enableZoom={false} enablePan={false} />
    </SceneCanvas>
  );
}

function HeroTelecomTowerAssembly() {
  const towerRef = useRef<THREE.Group>(null);
  const waveRefs = useRef<THREE.Mesh[]>([]);
  const packetRefs = useRef<THREE.Mesh[]>([]);

  const satelliteNodes = useMemo(
    () => [
      new THREE.Vector3(1.85, 0.9, 0.85),
      new THREE.Vector3(-1.85, 0.75, 0.9),
      new THREE.Vector3(1.5, 0.65, -1.35),
      new THREE.Vector3(-1.6, 0.8, -1.2),
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (towerRef.current) {
      towerRef.current.rotation.y += delta * 0.34;
    }
    waveRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const phase = (t * 0.65 + i * 0.33) % 1;
      const scale = 0.45 + phase * 3.1;
      mesh.scale.set(scale, scale, 1);
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - phase) * 0.85;
    });
    packetRefs.current.forEach((mesh, i) => {
      if (!mesh || !satelliteNodes[i]) return;
      const top = new THREE.Vector3(0, 1.55, 0);
      const alpha = (t * 0.75 + i * 0.24) % 1;
      mesh.position.lerpVectors(top, satelliteNodes[i], alpha);
    });
  });

  return (
    <group ref={towerRef} position={[0, -0.55, 0]}>
      {/* Network Coverage Base & Translucent Dome */}
      <mesh position={[0, -0.04, 0]}>
        <cylinderGeometry args={[2.1, 2.2, 0.08, 48]} />
        <meshStandardMaterial color="#060D20" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <torusGeometry args={[2.12, 0.02, 12, 80]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.75} />
      </mesh>
      <mesh position={[0, 0.02, 0]}>
        <sphereGeometry args={[1.95, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.08} wireframe />
      </mesh>

      {/* Main Lattice 5G/6G Telecom Tower Structure */}
      <mesh position={[0, 0.85, 0]}>
        <coneGeometry args={[0.42, 1.75, 4]} />
        <meshStandardMaterial color="#94A3B8" metalness={0.88} roughness={0.22} wireframe />
      </mesh>
      <mesh position={[0, 0.85, 0]}>
        <cylinderGeometry args={[0.06, 0.14, 1.75, 8]} />
        <meshStandardMaterial color="#0F172A" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Stacked Massive MIMO 5G Antenna Arrays */}
      {[1.18, 1.48].map((y, idx) => (
        <group key={`mimo-${idx}`} position={[0, y, 0]}>
          {[0, 1, 2, 3].map((s) => {
            const a = (s / 4) * Math.PI * 2;
            return (
              <mesh
                key={s}
                position={[Math.cos(a) * 0.22, 0, Math.sin(a) * 0.22]}
                rotation={[0, -a, 0]}
              >
                <boxGeometry args={[0.06, 0.24, 0.14]} />
                <meshStandardMaterial
                  color="#0B1530"
                  emissive={idx === 0 ? '#3B82F6' : '#22D3EE'}
                  emissiveIntensity={1.1}
                />
              </mesh>
            );
          })}
        </group>
      ))}

      {/* Top Signal Beacon */}
      <mesh position={[0, 1.82, 0]}>
        <sphereGeometry args={[0.11, 20, 20]} />
        <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={2.2} toneMapped={false} />
      </mesh>

      {/* 3 Expanding Concentric 5G Signal Waves */}
      {[0, 1, 2].map((i) => (
        <mesh
          key={`hw-${i}`}
          ref={(el) => {
            if (el) waveRefs.current[i] = el;
          }}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 1.55, 0]}
        >
          <ringGeometry args={[0.32, 0.37, 48]} />
          <meshBasicMaterial color={i % 2 === 0 ? '#22D3EE' : '#8B5CF6'} side={THREE.DoubleSide} transparent opacity={0.75} />
        </mesh>
      ))}

      {/* Glowing Communication Connections to Surrounding Edge Nodes */}
      {satelliteNodes.map((pos, i) => (
        <group key={`sat-${i}`}>
          <Line
            points={[new THREE.Vector3(0, 1.55, 0), pos]}
            color={i % 2 === 0 ? '#22D3EE' : '#3B82F6'}
            lineWidth={1.8}
            transparent
            opacity={0.75}
          />
          <mesh position={pos}>
            <octahedronGeometry args={[0.11, 0]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#22D3EE' : '#A78BFA'}
              emissive={i % 2 === 0 ? '#22D3EE' : '#8B5CF6'}
              emissiveIntensity={1.5}
              toneMapped={false}
            />
          </mesh>
          <mesh
            ref={(el) => {
              if (el) packetRefs.current[i] = el;
            }}
          >
            <sphereGeometry args={[0.045, 10, 10]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
        </group>
      ))}

      <Sparkles count={40} scale={5.2} size={1.6} speed={0.3} opacity={0.5} color="#22D3EE" />
    </group>
  );
}

export function TelecomTowerShowcase3D({ lazy = false }: { lazy?: boolean }) {
  return (
    <SceneCanvas
      cameraPosition={[3.6, 1.85, 3.85]}
      fov={43}
      className="w-full h-full"
      fallbackLabel="3D Rotating 5G Telecommunications Tower with Signal Waves"
      lazy={lazy}
    >
      <ambientLight intensity={0.55} />
      <pointLight position={[5, 5, 5]} intensity={2.4} color="#38BDF8" />
      <pointLight position={[-4, 2, -4]} intensity={1.7} color="#8B5CF6" />
      <HeroTelecomTowerAssembly />
      <OrbitControls enableZoom={false} enablePan={false} />
    </SceneCanvas>
  );
}

const EXPLORE_MODES: {
  id: TelecomExploreMode;
  label: string;
  desc: string;
}[] = [
  {
    id: 'connections',
    label: '1. Telecom Tower Connections',
    desc: 'Inspect 4G/5G base station mesh links and backhaul connectivity across urban sectors.',
  },
  {
    id: 'coverage',
    label: '2. Network Coverage',
    desc: 'Visualize overlapping cell coverage domes and gap mitigation across macro and metro towers.',
  },
  {
    id: 'signals',
    label: '3. Signal Distribution',
    desc: 'Observe concentric RF propagation waves radiating across dense city blocks and transit corridors.',
  },
  {
    id: 'traffic',
    label: '4. Network Traffic',
    desc: 'Follow animated packet streams moving between base stations and connected mobile devices.',
  },
  {
    id: 'optimization',
    label: '5. Optimization Concepts',
    desc: 'Explore QUBO/QAOA combinatorial topology balancing and interference-aware resource allocation.',
  },
  {
    id: 'ai-monitoring',
    label: '6. AI Network Monitoring',
    desc: 'Illustrate autonomous fault isolation, congestion alerts, and predictive rerouting across nodes.',
  },
];

export function Telecom3DExperience() {
  const [exploreMode, setExploreMode] = useState<TelecomExploreMode>('connections');
  const [optMode, setOptMode] = useState<OptimizationMode>('hybrid-ai-quantum');
  const [selectedTowerId, setSelectedTowerId] = useState<string>('T1');

  const selectedTower = TOWERS.find((t) => t.id === selectedTowerId) || TOWERS[0];
  const isHybrid = optMode === 'hybrid-ai-quantum';

  // Clearly labeled illustrative demonstration values (NOT commercial benchmark claims)
  const demoMetrics = isHybrid
    ? {
        latency: '14 ms (Demo)',
        signalStrength: '-71 dBm (Demo)',
        bandwidth: '1.45 Gbps (Demo)',
        traffic: 'Balanced Load (Demo)',
        resourceUtil: '64% Balanced (Demo)',
        towerCoverage: '96.5% Grid (Demo)',
        availability: '99.8% Sim (Demo)',
      }
    : {
        latency: '31 ms (Demo)',
        signalStrength: '-84 dBm (Demo)',
        bandwidth: '0.82 Gbps (Demo)',
        traffic: 'Peak Congestion (Demo)',
        resourceUtil: '89% Hotspot (Demo)',
        towerCoverage: '86.0% Grid (Demo)',
        availability: '98.4% Sim (Demo)',
      };

  const activeExplore = EXPLORE_MODES.find((m) => m.id === exploreMode) || EXPLORE_MODES[0];

  return (
    <div className="space-y-6">
      {/* Explicit Demonstration Disclaimer + Comparison Toggle */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl glass-panel border border-amber-400/30 bg-amber-500/5">
        <div className="flex items-start gap-3">
          <FlaskConical className="h-5 w-5 text-amber-300 shrink-0 mt-0.5" />
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-amber-200">
              Interactive Simulation — Simulated Demonstration Data
            </div>
            <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
              All network metrics and visual comparisons below represent conceptual demonstration data illustrating
              optimization principles—not verified commercial operator telemetry or guaranteed production benchmarks.
            </p>
          </div>
        </div>

        {/* Animated Visual Comparison Toggle */}
        <div className="inline-flex rounded-xl p-1 bg-[#03060E] border border-slate-700/80 shrink-0">
          <button
            type="button"
            onClick={() => setOptMode('conventional')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              !isHybrid
                ? 'bg-amber-500/20 text-amber-200 border border-amber-400/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Conventional Static
          </button>
          <button
            type="button"
            onClick={() => setOptMode('hybrid-ai-quantum')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
              isHybrid
                ? 'bg-gradient-to-r from-cyan-500/25 to-violet-600/25 text-cyan-200 border border-cyan-400/50'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <SparklesIcon className="h-3.5 w-3.5 text-cyan-300" />
            AI + Quantum-Inspired
          </button>
        </div>
      </div>

      {/* Main Interactive 3D Viewport + Exploration Controls */}
      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: 6 Exploration Modes + Clickable Tower Inspector */}
        <div className="lg:col-span-4 space-y-4">
          <div className="glass-panel rounded-2xl p-4 space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 px-1">
              Explore 3D Network Layers
            </div>
            <div className="space-y-1.5">
              {EXPLORE_MODES.map((m) => {
                const active = exploreMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setExploreMode(m.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                      active
                        ? 'bg-cyan-500/15 border-cyan-400/50 text-cyan-200'
                        : 'bg-slate-900/50 border-slate-800/80 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Node Inspector */}
          <div className="glass-panel rounded-2xl p-5 space-y-3 border border-blue-500/25">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-blue-300">
                Selected Tower Node
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-cyan-300">
                {selectedTower.id}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {TOWERS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedTowerId(t.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono cursor-pointer transition-colors ${
                    selectedTowerId === t.id
                      ? 'bg-cyan-500 text-slate-950 font-bold'
                      : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-cyan-400/40'
                  }`}
                >
                  {t.id}
                </button>
              ))}
            </div>
            <div>
              <div className="font-display font-bold text-white text-base">{selectedTower.label}</div>
              <div className="text-xs text-cyan-300 font-mono mt-0.5">{selectedTower.band}</div>
              <p className="text-xs text-slate-400 mt-1.5">{selectedTower.role}</p>
            </div>
            <div className="pt-2 border-t border-slate-800/80 space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Simulated Node Load</span>
                <span className={`font-mono font-semibold ${isHybrid ? 'text-cyan-300' : 'text-amber-300'}`}>
                  {isHybrid ? selectedTower.optLoad : selectedTower.baseLoad}% (Demo)
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    isHybrid
                      ? 'bg-gradient-to-r from-cyan-400 to-blue-500'
                      : 'bg-gradient-to-r from-amber-500 to-rose-500'
                  }`}
                  style={{ width: `${isHybrid ? selectedTower.optLoad : selectedTower.baseLoad}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Live 3D Digital City & Telecom Canvas */}
        <div className="lg:col-span-8 glass-panel hologram-border rounded-3xl overflow-hidden flex flex-col">
          <div className="relative h-[380px] sm:h-[460px] bg-[#040814]">
            <SceneCanvas
              cameraPosition={[4.2, 2.85, 4.65]}
              fov={44}
              className="w-full h-full"
              fallbackLabel="Interactive 3D Telecommunications Network & Digital City"
            >
              <ambientLight intensity={0.55} />
              <pointLight position={[5, 6, 5]} intensity={2.4} color="#38BDF8" />
              <pointLight position={[-5, 3, -4]} intensity={1.8} color="#8B5CF6" />
              <DigitalCityTelecomScene
                exploreMode={exploreMode}
                optMode={optMode}
                selectedTowerId={selectedTowerId}
                onSelectTower={setSelectedTowerId}
              />
              <OrbitControls enableZoom={false} enablePan={false} />
            </SceneCanvas>

            {/* Top HUD Overlay */}
            <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
              <div className="px-3 py-1.5 rounded-lg bg-[#03060E]/85 backdrop-blur-md border border-cyan-500/30 text-[11px] font-mono text-cyan-300">
                MODE // {activeExplore.label.toUpperCase()}
              </div>
              <div
                className={`px-3 py-1.5 rounded-lg bg-[#03060E]/85 backdrop-blur-md border text-[11px] font-mono ${
                  isHybrid
                    ? 'border-cyan-400/40 text-cyan-200'
                    : 'border-amber-400/40 text-amber-200'
                }`}
              >
                {isHybrid ? 'AI + QUANTUM-INSPIRED MODEL (DEMO)' : 'CONVENTIONAL STATIC MODEL (DEMO)'}
              </div>
            </div>

            {/* Bottom Caption */}
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
              <div className="px-3 py-1.5 rounded-lg bg-[#03060E]/85 backdrop-blur-md border border-slate-700/80 text-xs text-slate-200">
                {activeExplore.desc}
              </div>
              <div className="px-2.5 py-1 rounded-lg bg-[#03060E]/85 border border-slate-700 text-[11px] text-slate-400">
                Drag to orbit · Click any tower
              </div>
            </div>
          </div>

          {/* Illustrative Network Parameters Dashboard */}
          <div className="p-5 sm:p-6 bg-[#060D20]/95 border-t border-slate-800/80">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="text-xs font-mono uppercase tracking-wider text-cyan-300">
                Illustrative Network Telemetry Dashboard (Simulated Demonstration Values)
              </div>
              <span className="text-[11px] text-slate-400">
                Toggle model above to compare conceptual behavior
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {[
                { icon: Gauge, label: 'Network Latency', val: demoMetrics.latency },
                { icon: Signal, label: 'Signal Strength', val: demoMetrics.signalStrength },
                { icon: Wifi, label: 'Bandwidth', val: demoMetrics.bandwidth },
                { icon: Activity, label: 'Network Traffic', val: demoMetrics.traffic },
                { icon: Cpu, label: 'Resource Util.', val: demoMetrics.resourceUtil },
                { icon: Radio, label: 'Tower Coverage', val: demoMetrics.towerCoverage },
                { icon: ShieldAlert, label: 'Availability', val: demoMetrics.availability },
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <div
                    key={m.label}
                    className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/90 space-y-1.5"
                  >
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                      <Icon className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                      <span className="truncate">{m.label}</span>
                    </div>
                    <div
                      className={`font-mono text-xs font-semibold leading-tight ${
                        isHybrid ? 'text-cyan-200' : 'text-amber-200'
                      }`}
                    >
                      {m.val}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
