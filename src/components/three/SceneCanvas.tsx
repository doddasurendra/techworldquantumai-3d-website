import React, { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';

interface ErrorBoundaryState {
  hasError: boolean;
}

class ThreeErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function StaticQuantumFallback({ label = 'Quantum 3D Visualization' }: { label?: string }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-2xl bg-[#050B1C] border border-cyan-500/20">
      <div className="absolute inset-0 quantum-radial-glow opacity-80" />
      <div className="absolute inset-0 quantum-grid-bg opacity-50" />
      <svg viewBox="0 0 320 320" className="w-56 h-56 relative z-10 opacity-90" aria-label={label}>
        <defs>
          <linearGradient id="fbCyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        <circle cx="160" cy="160" r="110" fill="none" stroke="url(#fbCyan)" strokeWidth="1.2" strokeDasharray="6 6" />
        <ellipse cx="160" cy="160" rx="105" ry="38" transform="rotate(30 160 160)" fill="none" stroke="#22D3EE" strokeOpacity="0.65" strokeWidth="1.5" />
        <ellipse cx="160" cy="160" rx="105" ry="38" transform="rotate(-30 160 160)" fill="none" stroke="#8B5CF6" strokeOpacity="0.65" strokeWidth="1.5" />
        <ellipse cx="160" cy="160" rx="105" ry="38" transform="rotate(90 160 160)" fill="none" stroke="#3B82F6" strokeOpacity="0.55" strokeWidth="1.5" />
        <circle cx="160" cy="160" r="22" fill="url(#fbCyan)" fillOpacity="0.25" stroke="#22D3EE" strokeWidth="1.5" />
        <circle cx="160" cy="160" r="7" fill="#FFFFFF" />
      </svg>
    </div>
  );
}

interface SceneCanvasProps {
  children: React.ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
  className?: string;
  fallbackLabel?: string;
  lazy?: boolean;
}

export function SceneCanvas({
  children,
  cameraPosition = [0, 0.4, 6.2],
  fov = 45,
  className = 'w-full h-full',
  fallbackLabel,
  lazy = false,
}: SceneCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState<boolean>(true);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [inView, setInView] = useState<boolean>(!lazy);

  useEffect(() => {
    setWebglReady(detectWebGLSupport());
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);

    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => {
      mq.removeEventListener('change', onChange);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  useEffect(() => {
    if (!lazy || !containerRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { rootMargin: '180px' }
    );
    obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, [lazy]);

  if (!webglReady || reducedMotion) {
    return (
      <div ref={containerRef} className={`${className} max-w-full overflow-hidden`}>
        <StaticQuantumFallback label={fallbackLabel} />
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`${className} max-w-full overflow-hidden`}>
      {!inView ? (
        <StaticQuantumFallback label={fallbackLabel} />
      ) : (
        <ThreeErrorBoundary fallback={<StaticQuantumFallback label={fallbackLabel} />}>
          <Canvas
            dpr={isMobile ? [1, 1.2] : [1, 1.5]}
            camera={{ position: cameraPosition, fov, near: 0.1, far: 100 }}
            gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
          >
            <Suspense fallback={null}>{children}</Suspense>
          </Canvas>
        </ThreeErrorBoundary>
      )}
    </div>
  );
}
