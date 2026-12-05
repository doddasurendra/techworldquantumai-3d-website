import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { SceneCanvas } from './SceneCanvas';

function FloatingLogoMedallion({ interactiveMouse = true }: { interactiveMouse?: boolean }) {
  const medallionRef = useRef<THREE.Group>(null);
  const ringsRef = useRef<THREE.Group>(null);

  // Load the EXACT original uploaded logo texture
  const logoTexture = useTexture('/assets/techworldquantumai-logo.webp');

  useMemo(() => {
    logoTexture.colorSpace = THREE.SRGBColorSpace;
    logoTexture.anisotropy = 8;
    logoTexture.needsUpdate = true;
  }, [logoTexture]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (medallionRef.current) {
      // Smooth continuous 360-degree rotation
      medallionRef.current.rotation.y += delta * 0.55;
      if (interactiveMouse) {
        const targetX = -state.pointer.y * 0.22;
        const targetZ = state.pointer.x * 0.08;
        medallionRef.current.rotation.x = THREE.MathUtils.lerp(
          medallionRef.current.rotation.x,
          targetX,
          0.05
        );
        medallionRef.current.rotation.z = THREE.MathUtils.lerp(
          medallionRef.current.rotation.z,
          targetZ,
          0.05
        );
      }
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.z += delta * 0.22;
      ringsRef.current.rotation.x = Math.sin(t * 0.45) * 0.32;
      ringsRef.current.rotation.y -= delta * 0.16;
    }
  });

  return (
    <group>
      <Float speed={1.7} rotationIntensity={0.08} floatIntensity={0.28}>
        {/* 3D Rotating Official Logo Medallion */}
        <group ref={medallionRef}>
          {/* Metallic Beveled Disc Edge (Cylinder rotated so faces point along +Z / -Z) */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[1.48, 1.48, 0.16, 64]} />
            <meshStandardMaterial
              color="#0B1530"
              metalness={0.85}
              roughness={0.2}
              emissive="#1D4ED8"
              emissiveIntensity={0.25}
            />
          </mesh>

          {/* Brand Red Luminous Outer Bezel Ring */}
          <mesh>
            <torusGeometry args={[1.5, 0.042, 20, 80]} />
            <meshStandardMaterial
              color="#E52435"
              emissive="#E52435"
              emissiveIntensity={1.15}
              metalness={0.6}
              roughness={0.25}
            />
          </mesh>

          {/* Crisp White Backing Plates (ensures exact original logo colors remain vivid) */}
          <mesh position={[0, 0, 0.082]}>
            <circleGeometry args={[1.42, 64]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <mesh position={[0, 0, -0.082]} rotation={[0, Math.PI, 0]}>
            <circleGeometry args={[1.42, 64]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>

          {/* Exact Uploaded Official Logo — Front Face */}
          <mesh position={[0, 0, 0.088]}>
            <circleGeometry args={[1.38, 64]} />
            <meshBasicMaterial map={logoTexture} transparent={false} />
          </mesh>

          {/* Exact Uploaded Official Logo — Back Face (readable cleanly as it rotates 360°) */}
          <mesh position={[0, 0, -0.088]} rotation={[0, Math.PI, 0]}>
            <circleGeometry args={[1.38, 64]} />
            <meshBasicMaterial map={logoTexture} transparent={false} />
          </mesh>
        </group>

        {/* Holographic Quantum Orbit Rings Surrounding the Logo */}
        <group ref={ringsRef}>
          <mesh rotation={[Math.PI / 2.6, 0.35, 0]}>
            <torusGeometry args={[1.95, 0.016, 16, 96]} />
            <meshBasicMaterial color="#22D3EE" transparent opacity={0.75} />
          </mesh>
          <mesh rotation={[-Math.PI / 3, -0.4, 0.4]}>
            <torusGeometry args={[2.18, 0.013, 16, 96]} />
            <meshBasicMaterial color="#3B82F6" transparent opacity={0.55} />
          </mesh>
          <mesh rotation={[0.45, 0.8, Math.PI / 2]}>
            <torusGeometry args={[1.82, 0.012, 16, 84]} />
            <meshBasicMaterial color="#E52435" transparent opacity={0.48} />
          </mesh>
          {/* Orbiting Qubit Nodes */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const a = (i / 6) * Math.PI * 2;
            return (
              <mesh
                key={i}
                position={[Math.cos(a) * 1.95, Math.sin(a) * 0.6, Math.sin(a) * 1.95]}
              >
                <sphereGeometry args={[0.055, 16, 16]} />
                <meshStandardMaterial
                  color={i % 3 === 0 ? '#E52435' : i % 3 === 1 ? '#22D3EE' : '#3B82F6'}
                  emissive={i % 3 === 0 ? '#E52435' : i % 3 === 1 ? '#22D3EE' : '#3B82F6'}
                  emissiveIntensity={1.8}
                  toneMapped={false}
                />
              </mesh>
            );
          })}
        </group>
      </Float>

      {/* Ambient Quantum Sparkles */}
      <Sparkles count={55} scale={5.8} size={2} speed={0.35} opacity={0.5} color="#22D3EE" />
      <Sparkles count={25} scale={5.2} size={1.6} speed={0.25} opacity={0.45} color="#E52435" />
    </group>
  );
}

export function RotatingLogo3D({
  lazy = false,
  compact = false,
}: {
  lazy?: boolean;
  compact?: boolean;
}) {
  return (
    <SceneCanvas
      cameraPosition={compact ? [0, 0.1, 5.1] : [0, 0.1, 5.3]}
      fov={44}
      className="w-full h-full"
      fallbackLabel="3D Rotating TechworldQuantumAI Official Logo"
      lazy={lazy}
    >
      <ambientLight intensity={0.85} />
      <pointLight position={[5, 4, 6]} intensity={2.2} color="#38BDF8" />
      <pointLight position={[-5, -3, 5]} intensity={1.8} color="#E52435" />
      <spotLight position={[0, 6, 4]} angle={0.5} penumbra={0.8} intensity={1.8} color="#FFFFFF" />
      <FloatingLogoMedallion interactiveMouse={!compact} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </SceneCanvas>
  );
}
