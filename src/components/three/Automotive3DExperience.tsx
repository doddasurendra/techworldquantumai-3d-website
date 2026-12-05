import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import {
  Activity,
  BatteryCharging,
  Cpu,
  FlaskConical,
  Gauge,
  Radar,
  ShieldCheck,
  Wifi,
} from 'lucide-react';
import { SceneCanvas } from './SceneCanvas';

export type VehicleComponentId = 'all' | 'lidar' | 'battery' | 'powertrain' | 'v2x' | 'twin';

interface ComponentSpec {
  id: VehicleComponentId;
  title: string;
  subtitle: string;
  desc: string;
}

const VEHICLE_COMPONENTS: ComponentSpec[] = [
  {
    id: 'all',
    title: 'Full EV Digital Twin',
    subtitle: 'Integrated Vehicle Telemetry',
    desc: 'Complete 3D electric vehicle digital twin uniting sensor fusion, EV battery diagnostics, autonomous AI control, and V2X cloud telemetry.',
  },
  {
    id: 'lidar',
    title: 'Autonomous LiDAR & Vision',
    subtitle: 'Perception & Safety Array',
    desc: 'Roof-mounted LiDAR dome and forward optical sensors supporting autonomous driving research, real-time hazard perception, and safety monitoring.',
  },
  {
    id: 'battery',
    title: 'EV Battery Pack & Analytics',
    subtitle: 'Underbody Thermal & Cell Matrix',
    desc: 'High-density skateboard EV battery array monitored by AI battery performance analytics and explored through quantum battery-material research.',
  },
  {
    id: 'powertrain',
    title: 'AI Diagnostics & Powertrain',
    subtitle: 'Predictive Maintenance Engine',
    desc: 'Dual-motor electric drive units paired with AI-based fault detection and predictive maintenance algorithms for continuous vehicle performance optimization.',
  },
  {
    id: 'v2x',
    title: 'Connected V2X Telemetry',
    subtitle: '5G Smart Mobility Link',
    desc: 'Low-latency Vehicle-to-Everything data channels connecting fleets, traffic management systems, and QUBO-based route optimization clouds.',
  },
  {
    id: 'twin',
    title: 'Holographic Digital Twin Shell',
    subtitle: 'Simulation & Aerodynamics',
    desc: 'Real-time aerodynamic and structural digital twin mesh enabling virtual validation, simulation testing, and manufacturing optimization.',
  },
];

function FuturisticElectricVehicle({
  activeComponent = 'all',
  autoRotateSpeed = 0.28,
}: {
  activeComponent?: VehicleComponentId;
  autoRotateSpeed?: number;
}) {
  const carRef = useRef<THREE.Group>(null);
  const headlightMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const lidarRingRef = useRef<THREE.Mesh>(null);
  const wheelRefs = useRef<THREE.Group[]>([]);
  const packetRefs = useRef<THREE.Mesh[]>([]);

  const isHighlighted = (id: VehicleComponentId) =>
    activeComponent === 'all' || activeComponent === id;

  const dataLinks = useMemo<[THREE.Vector3, THREE.Vector3][]>(
    () => [
      [new THREE.Vector3(0, 0.92, 0.1), new THREE.Vector3(1.5, 1.85, 1.1)],
      [new THREE.Vector3(0, 0.92, 0.1), new THREE.Vector3(-1.5, 1.75, 1.0)],
      [new THREE.Vector3(0, 0.92, 0.1), new THREE.Vector3(0, 2.05, -1.4)],
      [new THREE.Vector3(0, 0.28, 0), new THREE.Vector3(1.9, 0.65, -1.3)],
      [new THREE.Vector3(0, 0.28, 0), new THREE.Vector3(-1.9, 0.65, -1.3)],
    ],
    []
  );

  const wheelPositions: [number, number, number][] = [
    [-0.96, 0.32, 1.22],
    [0.96, 0.32, 1.22],
    [-0.96, 0.32, -1.18],
    [0.96, 0.32, -1.18],
  ];

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (carRef.current) {
      carRef.current.rotation.y += delta * autoRotateSpeed;
    }
    // Animated pulsing headlights
    if (headlightMatRef.current) {
      headlightMatRef.current.emissiveIntensity = 1.6 + Math.sin(t * 3.5) * 0.55;
    }
    // Rotating LiDAR scan pulse
    if (lidarRingRef.current) {
      const s = 1 + ((t * 0.9) % 1) * 2.2;
      lidarRingRef.current.scale.set(s, s, 1);
      const m = lidarRingRef.current.material as THREE.MeshBasicMaterial;
      m.opacity = (1 - ((t * 0.9) % 1)) * (isHighlighted('lidar') ? 0.85 : 0.35);
    }
    // Subtle wheel spin
    wheelRefs.current.forEach((w) => {
      if (w) w.rotation.x += delta * 2.4;
    });
    // Glowing V2X telemetry packets
    packetRefs.current.forEach((mesh, idx) => {
      if (!mesh || !dataLinks[idx]) return;
      const [a, b] = dataLinks[idx];
      const alpha = (t * 0.75 + idx * 0.2) % 1;
      mesh.position.lerpVectors(a, b, alpha);
    });
  });

  return (
    <group ref={carRef} position={[0, -0.42, 0]}>
      {/* Futuristic Showroom Turntable Platform */}
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[2.55, 2.68, 0.08, 64]} />
        <meshStandardMaterial color="#060D20" metalness={0.85} roughness={0.22} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <torusGeometry args={[2.58, 0.022, 16, 96]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.75} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <torusGeometry args={[2.05, 0.012, 12, 80]} />
        <meshBasicMaterial color="#E52435" transparent opacity={0.45} />
      </mesh>

      {/* Main Lower Chassis Body */}
      <mesh position={[0, 0.44, 0]}>
        <boxGeometry args={[1.82, 0.38, 3.85]} />
        <meshStandardMaterial
          color="#0D1B36"
          metalness={0.88}
          roughness={0.18}
          emissive="#1E3A8A"
          emissiveIntensity={0.22}
          wireframe={activeComponent === 'twin'}
        />
      </mesh>

      {/* Sculpted Front Aero Nose */}
      <mesh position={[0, 0.38, 2.02]} rotation={[0.22, 0, 0]}>
        <boxGeometry args={[1.74, 0.24, 0.56]} />
        <meshStandardMaterial
          color="#0F2244"
          metalness={0.9}
          roughness={0.16}
          wireframe={activeComponent === 'twin'}
        />
      </mesh>

      {/* Sleek Glass Panoramic Canopy */}
      <mesh position={[0, 0.78, -0.15]}>
        <boxGeometry args={[1.48, 0.36, 1.98]} />
        <meshStandardMaterial
          color="#0A1931"
          metalness={0.95}
          roughness={0.08}
          emissive="#38BDF8"
          emissiveIntensity={activeComponent === 'twin' ? 0.55 : 0.18}
          transparent
          opacity={0.86}
          wireframe={activeComponent === 'twin'}
        />
      </mesh>

      {/* Holographic Digital Twin Wireframe Shell */}
      <mesh position={[0, 0.56, 0]}>
        <boxGeometry args={[1.94, 0.68, 4.18]} />
        <meshBasicMaterial
          color="#22D3EE"
          wireframe
          transparent
          opacity={activeComponent === 'twin' ? 0.55 : 0.11}
        />
      </mesh>

      {/* Animated Futuristic Front LED Headlights */}
      <mesh position={[-0.62, 0.43, 2.26]}>
        <boxGeometry args={[0.42, 0.075, 0.08]} />
        <meshStandardMaterial
          ref={headlightMatRef}
          color="#E0F2FE"
          emissive="#22D3EE"
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0.62, 0.43, 2.26]}>
        <boxGeometry args={[0.42, 0.075, 0.08]} />
        <meshStandardMaterial
          color="#E0F2FE"
          emissive="#22D3EE"
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>
      {/* Front Center Lightbar */}
      <mesh position={[0, 0.43, 2.27]}>
        <boxGeometry args={[0.78, 0.03, 0.05]} />
        <meshBasicMaterial color="#38BDF8" />
      </mesh>

      {/* Rear Brand Red LED Tail Lightbar */}
      <mesh position={[0, 0.5, -1.94]}>
        <boxGeometry args={[1.64, 0.075, 0.06]} />
        <meshStandardMaterial
          color="#E52435"
          emissive="#E52435"
          emissiveIntensity={1.9}
          toneMapped={false}
        />
      </mesh>

      {/* Underbody Skateboard EV Battery Pack */}
      <group position={[0, 0.21, 0]}>
        <mesh>
          <boxGeometry args={[1.38, 0.09, 2.25]} />
          <meshStandardMaterial
            color={isHighlighted('battery') ? '#22D3EE' : '#1E293B'}
            emissive="#06B6D4"
            emissiveIntensity={activeComponent === 'battery' ? 1.8 : 0.55}
          />
        </mesh>
      </group>

      {/* Dual-Motor AI Powertrain Blocks */}
      {[-1.18, 1.22].map((zPos, i) => (
        <mesh key={`motor-${i}`} position={[0, 0.34, zPos]}>
          <cylinderGeometry args={[0.2, 0.2, 1.15, 16]} />
          <meshStandardMaterial
            color={isHighlighted('powertrain') ? '#8B5CF6' : '#334155'}
            emissive="#8B5CF6"
            emissiveIntensity={activeComponent === 'powertrain' ? 1.6 : 0.35}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* Roof Autonomous LiDAR Dome + Pulse Ring */}
      <group position={[0, 1.0, 0.1]}>
        <mesh>
          <cylinderGeometry args={[0.18, 0.22, 0.11, 24]} />
          <meshStandardMaterial
            color="#0B1530"
            emissive="#22D3EE"
            emissiveIntensity={isHighlighted('lidar') ? 1.5 : 0.4}
          />
        </mesh>
        <mesh ref={lidarRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
          <ringGeometry args={[0.26, 0.31, 36]} />
          <meshBasicMaterial color="#22D3EE" side={THREE.DoubleSide} transparent opacity={0.7} />
        </mesh>
      </group>

      {/* 4 Futuristic Alloy Wheels */}
      {wheelPositions.map((pos, idx) => (
        <group
          key={`wheel-${idx}`}
          position={pos}
          ref={(el) => {
            if (el) wheelRefs.current[idx] = el;
          }}
        >
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.32, 0.32, 0.24, 28]} />
            <meshStandardMaterial color="#0F172A" metalness={0.4} roughness={0.6} />
          </mesh>
          <mesh rotation={[0, Math.PI / 2, 0]} position={[pos[0] > 0 ? 0.125 : -0.125, 0, 0]}>
            <torusGeometry args={[0.21, 0.028, 12, 24]} />
            <meshStandardMaterial
              color="#38BDF8"
              emissive="#22D3EE"
              emissiveIntensity={1.2}
            />
          </mesh>
        </group>
      ))}

      {/* Glowing V2X Cloud Data Connections */}
      {(isHighlighted('v2x') || activeComponent === 'all') &&
        dataLinks.map(([a, b], i) => (
          <group key={`v2x-${i}`}>
            <Line
              points={[a, b]}
              color={i % 2 === 0 ? '#22D3EE' : '#A78BFA'}
              lineWidth={activeComponent === 'v2x' ? 2.2 : 1.2}
              transparent
              opacity={activeComponent === 'v2x' ? 0.9 : 0.45}
            />
            <mesh position={b}>
              <octahedronGeometry args={[0.09, 0]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? '#22D3EE' : '#A78BFA'}
                emissive={i % 2 === 0 ? '#22D3EE' : '#8B5CF6'}
                emissiveIntensity={1.6}
                toneMapped={false}
              />
            </mesh>
          </group>
        ))}

      {/* Animated Telemetry Packets */}
      {dataLinks.map((_, i) => (
        <mesh
          key={`car-pkt-${i}`}
          ref={(el) => {
            if (el) packetRefs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
      ))}

      <Sparkles count={40} scale={5.8} size={1.7} speed={0.28} opacity={0.45} color="#22D3EE" />
    </group>
  );
}

export function AutomotiveMini3D({ lazy = false }: { lazy?: boolean }) {
  return (
    <SceneCanvas
      cameraPosition={[4.1, 1.85, 4.35]}
      fov={42}
      className="w-full h-full"
      fallbackLabel="3D Futuristic Electric Vehicle Digital Twin"
      lazy={lazy}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 6]} intensity={2.4} color="#38BDF8" />
      <pointLight position={[-5, 3, -4]} intensity={1.8} color="#8B5CF6" />
      <spotLight position={[0, 6, 2]} angle={0.55} penumbra={0.8} intensity={2.0} color="#E0F2FE" />
      <FuturisticElectricVehicle activeComponent="all" autoRotateSpeed={0.32} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </SceneCanvas>
  );
}

export function Automotive3DExperience() {
  const [activeComponent, setActiveComponent] = useState<VehicleComponentId>('all');
  const current = VEHICLE_COMPONENTS.find((c) => c.id === activeComponent) || VEHICLE_COMPONENTS[0];

  return (
    <div className="space-y-6">
      {/* Explicit Simulated Demo Notice */}
      <div className="p-4 rounded-2xl glass-panel border border-amber-400/30 bg-amber-500/5 flex items-start gap-3">
        <FlaskConical className="h-5 w-5 text-amber-300 shrink-0 mt-0.5" />
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-amber-200">
            Interactive 3D Automotive Digital Twin — Simulated Demonstration Telemetry
          </div>
          <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
            Drag to rotate the 3D electric vehicle via mouse or touch and inspect individual AI/EV subsystems.
            Displayed telemetry parameters illustrate digital-twin monitoring concepts rather than live OEM fleet data.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Component Inspector */}
        <div className="lg:col-span-4 space-y-2.5">
          {VEHICLE_COMPONENTS.map((comp) => {
            const active = activeComponent === comp.id;
            return (
              <button
                key={comp.id}
                type="button"
                onClick={() => setActiveComponent(comp.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                  active
                    ? 'glass-panel border-cyan-400/60 shadow-[0_0_24px_rgba(34,211,238,0.16)]'
                    : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`font-display font-bold text-sm ${active ? 'text-cyan-300' : 'text-white'}`}>
                    {comp.title}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">{comp.subtitle}</span>
                </div>
                <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{comp.desc}</p>
              </button>
            );
          })}
        </div>

        {/* 3D Vehicle Canvas + Automotive AI Dashboard */}
        <div className="lg:col-span-8 glass-panel hologram-border rounded-3xl overflow-hidden flex flex-col">
          <div className="relative h-[370px] sm:h-[440px] bg-[#040814]">
            <SceneCanvas
              cameraPosition={[4.2, 1.9, 4.4]}
              fov={42}
              className="w-full h-full"
              fallbackLabel="Interactive 3D Electric Vehicle Digital Twin"
            >
              <ambientLight intensity={0.62} />
              <pointLight position={[5, 5, 6]} intensity={2.5} color="#38BDF8" />
              <pointLight position={[-5, 3, -4]} intensity={1.8} color="#8B5CF6" />
              <spotLight position={[0, 6, 3]} angle={0.55} penumbra={0.8} intensity={2.1} color="#FFFFFF" />
              <FuturisticElectricVehicle activeComponent={activeComponent} autoRotateSpeed={0.25} />
              <OrbitControls enableZoom={false} enablePan={false} />
            </SceneCanvas>

            <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
              <div className="px-3 py-1.5 rounded-lg bg-[#03060E]/85 border border-cyan-500/30 text-[11px] font-mono text-cyan-300">
                SUBSYSTEM // {current.title.toUpperCase()}
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-[#03060E]/85 border border-slate-700 text-[11px] text-slate-300">
                Mouse / Touch Drag to Orbit 360°
              </div>
            </div>
          </div>

          {/* Automotive AI Dashboard (Illustrative Demo Telemetry) */}
          <div className="p-5 sm:p-6 bg-[#060D20]/95 border-t border-slate-800/80">
            <div className="text-xs font-mono uppercase tracking-wider text-cyan-300 mb-3.5">
              Automotive AI Digital Twin Dashboard (Simulated Demonstration Data)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {[
                { icon: BatteryCharging, label: 'Battery Health', value: '98.2% (Demo)' },
                { icon: Cpu, label: 'AI Diagnostics', value: 'Nominal (Demo)' },
                { icon: Radar, label: 'LiDAR Array', value: '360° Active' },
                { icon: Gauge, label: 'Thermal Load', value: '31.4°C (Demo)' },
                { icon: Wifi, label: 'V2X Latency', value: '12 ms (Demo)' },
                { icon: ShieldCheck, label: 'Safety Status', value: 'Verified (Demo)' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5"
                  >
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                      <Icon className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </div>
                    <div className="font-mono text-xs font-semibold text-cyan-200">{item.value}</div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
              <Activity className="h-3.5 w-3.5 text-violet-400 shrink-0" />
              <span>{current.desc}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
