import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Car,
  CheckCircle2,
  ChevronDown,
  Cpu,
  FileEdit,
  Globe2,
  Layers,
  Network,
  Radio,
  ShieldCheck,
  Signal,
  Sparkles,
} from 'lucide-react';
import {
  COMPANY_INFO,
  INDUSTRY_SOLUTIONS,
  PRODUCTS,
  PROJECTS,
  STRATEGIC_OBJECTIVES,
  VERIFIED_PARTNERSHIPS,
} from '../data/companyData';
import { RotatingLogo3D } from '../components/three/RotatingLogo3D';
import { AutomotiveMini3D } from '../components/three/Automotive3DExperience';
import { TelecomMini3D, TelecomTowerShowcase3D } from '../components/three/Telecom3DExperience';
import { DomainVisual3D } from '../components/three/DomainVisual3D';
import { NeuralNetwork3D } from '../components/three/NeuralNetwork3D';
import { QuantumProcessor3D } from '../components/three/QuantumProcessor3D';
import { BrandLogo, BrandName } from '../components/ui/BrandLogo';
import { CtaBanner, Reveal, SectionHeader } from '../components/ui/SectionComponents';

gsap.registerPlugin(ScrollTrigger);

type DivisionKey =
  | 'quantum'
  | 'ai'
  | 'telecom'
  | 'automotive'
  | 'ai-content'
  | 'digital-tech'
  | 'optimization'
  | 'hardware'
  | 'cryptography';

interface BusinessDivision {
  key: DivisionKey;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  services: string[];
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: 'cyan' | 'violet' | 'blue' | 'red';
}

const NINE_BUSINESS_DIVISIONS: BusinessDivision[] = [
  {
    key: 'quantum',
    number: '01',
    title: 'Quantum Computing',
    subtitle: 'Superconducting QPU Architectures & Applied R&D',
    description:
      'Hybrid quantum-classical architectures, superconducting processor engineering, and applied quantum research across enterprise verticals.',
    services: ['Hybrid QPU & Classical Workflows', 'IBM Qiskit Simulation Pipelines', 'Foundational & Variational Algorithms'],
    to: '/technologies/quantum-computing',
    icon: Cpu,
    accent: 'cyan',
  },
  {
    key: 'ai',
    number: '02',
    title: 'Artificial Intelligence',
    subtitle: 'Autonomous Agents, Multi-Agent Systems & QuantumGPT',
    description:
      'Domain-adapted generative AI (QuantumGPT RAG) and autonomous multi-agent frameworks enhancing enterprise operations and quantum solvers.',
    services: ['Autonomous QAOA/QUBO AI Agents', 'QuantumGPT Technical RAG', 'Enterprise QA & HR Automation'],
    to: '/technologies/artificial-intelligence',
    icon: BrainCircuit,
    accent: 'violet',
  },
  {
    key: 'telecom',
    number: '03',
    title: 'Telecommunications',
    subtitle: '4G/5G/6G Network & Telecom Tower Optimization',
    description:
      'Dedicated telecommunications engineering uniting 4G/5G optimization, tower placement analysis, AI monitoring, and QUBO/QAOA research.',
    services: ['4G, 5G & 5G-Advanced / 6G Research', 'Tower Location & Coverage Analysis', 'AI Fault Detection & QUBO Networks'],
    to: '/telecommunications',
    icon: Signal,
    accent: 'cyan',
  },
  {
    key: 'automotive',
    number: '04',
    title: 'Automotive Technology',
    subtitle: 'EV Digital Twins, AI Diagnostics & Smart Mobility',
    description:
      'AI-powered vehicle diagnostics, predictive maintenance, EV battery performance analytics, automotive digital twins, and QUBO mobility optimization.',
    services: ['AI Vehicle Diagnostics & Maintenance', 'Automotive Digital Twins & EV Analytics', 'QUBO Routing & Battery Material R&D'],
    to: '/automotive',
    icon: Car,
    accent: 'red',
  },
  {
    key: 'ai-content',
    number: '05',
    title: 'AI Content Writing',
    subtitle: 'Enterprise Content Generation & Editorial Automation',
    description:
      'AI-powered corporate website copywriting, technical documentation, SEO content generation, multilingual publishing, and multi-agent editorial workflows.',
    services: ['Website & Technical Documentation', 'SEO, Blog & Multilingual Content', '8-Stage Human-Approved AI Workflow'],
    to: '/ai-content-digital#ai-content-writing',
    icon: FileEdit,
    accent: 'violet',
  },
  {
    key: 'digital-tech',
    number: '06',
    title: 'Digital Technology Solutions',
    subtitle: 'AI Marketing, Web Engineering & Business Automation',
    description:
      'Enterprise AI website development, SEO & marketing automation, intelligent chatbots, lead generation, CMS engineering, and business analytics.',
    services: ['AI Website & CMS Development', 'AI Chatbots & Lead Generation', 'SEO, Marketing & Business Automation'],
    to: '/ai-content-digital#ai-digital-solutions',
    icon: Layers,
    accent: 'blue',
  },
  {
    key: 'optimization',
    number: '07',
    title: 'Advanced Optimization',
    subtitle: 'QAOA, QUBO, VQE, Grover & Max-Cut Modeling',
    description:
      'Translating NP-hard routing, cellular capacity, manufacturing scheduling, and portfolio allocation into mathematical QUBO and variational quantum circuits.',
    services: ['QUBO & Ising Formulations', 'Max-Cut & QAOA Graph Solvers', 'Interactive Algorithm Simulators'],
    to: '/technologies/quantum-algorithms',
    icon: Network,
    accent: 'cyan',
  },
  {
    key: 'hardware',
    number: '08',
    title: 'Hardware Simulation',
    subtitle: 'Electromagnetic & HFSS Chip-Level Modeling',
    description:
      'High-Frequency Structure Simulation (HFSS) and 3D electromagnetic cavity analysis modeling superconducting resonators, crosstalk, and chip fidelity.',
    services: ['HFSS 3D Cavity Eigenmodes', 'Superconducting Crosstalk Analysis', 'Cryogenic Control Interface Studies'],
    to: '/technologies/hardware-simulation',
    icon: Radio,
    accent: 'blue',
  },
  {
    key: 'cryptography',
    number: '09',
    title: 'Post-Quantum Cryptography',
    subtitle: 'Quantum-Safe Security & QKD Protocol Research',
    description:
      'Preparing enterprise networks, satellite backhaul, and government infrastructure with quantum-resistant encryption, BB84/B92/E91 protocols, and AI defense.',
    services: ['Post-Quantum Cryptographic Schemes', 'BB84 / B92 / E91 QKD Modeling', 'Satellite & Telecom Channel Hardening'],
    to: '/technologies/post-quantum-cryptography',
    icon: ShieldCheck,
    accent: 'violet',
  },
];

export function HomePage() {
  const [selectedDivision, setSelectedDivision] = useState<BusinessDivision>(NINE_BUSINESS_DIVISIONS[0]);
  const [selectedIndustry, setSelectedIndustry] = useState(INDUSTRY_SOLUTIONS[2]);
  const trioSectionRef = useRef<HTMLDivElement>(null);

  const featuredProducts = PRODUCTS.filter((p) => p.featured);
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 6);

  // Scroll-triggered GSAP stagger reveal for the 3 Major 3D Objects
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !trioSectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.trio-3d-card', {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: trioSectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, trioSectionRef);

    return () => ctx.revert();
  }, []);

  const renderDivisionVisual = (key: DivisionKey) => {
    switch (key) {
      case 'quantum':
        return <QuantumProcessor3D activeLayer="all" />;
      case 'ai':
      case 'ai-content':
      case 'digital-tech':
        return <NeuralNetwork3D />;
      case 'telecom':
        return <TelecomMini3D mode="hybrid-ai-quantum" />;
      case 'automotive':
        return <AutomotiveMini3D />;
      case 'optimization':
        return <DomainVisual3D mode="routing" />;
      case 'hardware':
        return <QuantumProcessor3D activeLayer="hfss" />;
      case 'cryptography':
        return <DomainVisual3D mode="crypto" />;
    }
  };

  return (
    <div className="relative">
      {/* 1. IMMERSIVE HERO WITH LARGE RED BRAND INTRODUCTION + 3D ROTATING OFFICIAL LOGO */}
      <section className="relative min-h-[calc(100vh-114px)] flex items-center overflow-hidden border-b border-slate-800/80">
        <div className="absolute inset-0 quantum-radial-glow pointer-events-none" />
        <div className="absolute inset-0 quantum-grid-bg opacity-45 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-14 w-full relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Large Brand Introduction in Official Brand Red (#E52435) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 min-w-0 max-w-full space-y-5"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#071629]/90 border border-[#E52435]/40 text-slate-200 text-[11px] font-mono uppercase tracking-[0.16em] max-w-full">
                <span className="h-2 w-2 rounded-full bg-[#E52435] animate-pulse shrink-0" />
                <span>Tomorrow&apos;s Technology · Enterprise Technology Group</span>
              </div>

              {/* Commanding Brand Name Wordmark in #E52435 */}
              <div className="space-y-2.5">
                <h1 className="font-display text-4xl sm:text-5xl xl:text-[58px] font-bold tracking-tight leading-[1.06] break-words">
                  <BrandName className="block" />
                </h1>
                <p className="font-display text-xl sm:text-2xl xl:text-[28px] font-semibold text-white leading-snug">
                  &ldquo;{COMPANY_INFO.brandMessage}&rdquo;
                </p>
              </div>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                A diversified enterprise technology and engineering company uniting Quantum Computing,
                Artificial Intelligence, Telecommunications, Automotive Technology, and AI-powered Digital Solutions.
              </p>

              {/* Diversified Enterprise Verticals Pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  'Quantum Computing',
                  'Artificial Intelligence',
                  'Telecommunications',
                  'Automotive Technology',
                  'AI Content & Digital Solutions',
                  'Post-Quantum Cryptography',
                ].map((pill) => (
                  <span
                    key={pill}
                    className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-900/85 border border-slate-700/80 text-slate-200"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              {/* Primary Enterprise CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#business-divisions"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#E52435] to-[#C8172A] hover:brightness-110 shadow-[0_0_28px_rgba(229,36,53,0.35)] transition-all"
                >
                  Explore 9 Divisions
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  to="/automotive"
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl text-sm font-semibold text-cyan-200 glass-panel border border-cyan-400/35 hover:border-cyan-300 transition-all"
                >
                  <Car className="h-4 w-4 text-cyan-400" />
                  Automotive 3D
                </Link>
                <Link
                  to="/telecommunications"
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl text-sm font-semibold text-cyan-200 glass-panel border border-cyan-400/35 hover:border-cyan-300 transition-all"
                >
                  <Signal className="h-4 w-4 text-cyan-400" />
                  Telecom 3D
                </Link>
              </div>
            </motion.div>

            {/* OBJECT 1 IN HERO: 3D ROTATING OFFICIAL TECHWORLDQUANTUMAI LOGO */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.15 }}
              className="lg:col-span-6 min-w-0 max-w-full relative h-[350px] sm:h-[460px] lg:h-[520px]"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#E52435]/15 via-transparent to-cyan-500/15 blur-2xl pointer-events-none" />
              <div className="relative w-full h-full rounded-3xl glass-panel hologram-border overflow-hidden">
                <RotatingLogo3D />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <div className="px-3 py-1.5 rounded-lg bg-[#03060E]/80 backdrop-blur-md border border-[#E52435]/40 text-[11px] font-mono text-white">
                    OFFICIAL 3D EMBLEM // 360° ROTATION
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-[#03060E]/80 backdrop-blur-md border border-cyan-500/30 text-[11px] font-mono text-cyan-300">
                    INTERACTIVE 3D
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                  <div className="px-3 py-1.5 rounded-lg bg-[#03060E]/85 backdrop-blur-md border border-slate-700/80 text-[11px] text-slate-300">
                    Drag or move cursor to inspect 3D brand medallion
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-[#03060E]/85 backdrop-blur-md border border-slate-700/80 text-[11px] font-mono text-cyan-300">
                    QUANTUM · AI · TELECOM · AUTO
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Transition Cue */}
        <a
          href="#three-3d-objects"
          aria-label="Scroll to 3D flagship objects showcase"
          className="hidden sm:flex flex-col items-center gap-1.5 absolute bottom-5 left-1/2 -translate-x-1/2 text-slate-400 hover:text-cyan-300 transition-colors z-20"
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.22em]">Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </section>

      {/* 2. THREE MAJOR 3D ROTATING OBJECTS SHOWCASE (LOGO + EV CAR + 5G TELECOM TOWER) */}
      <section
        id="three-3d-objects"
        ref={trioSectionRef}
        className="py-20 lg:py-28 border-b border-slate-800/80 bg-[#050A18]/85 relative overflow-hidden"
      >
        <div className="absolute inset-0 quantum-grid-bg opacity-35 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 space-y-12">
          <Reveal>
            <SectionHeader
              eyebrow="Interactive 3D Flagship Composition"
              title={
                <>
                  <BrandName /> 3D Brand, Automotive &amp; Telecommunications Showcase
                </>
              }
              description="Rotate and explore our three signature 3D interactive models—the floating official TechworldQuantumAI emblem, our futuristic Electric Vehicle Digital Twin, and our animated 5G Telecommunications Tower."
              align="center"
            />
          </Reveal>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Object 1: TechworldQuantumAI Official Logo */}
            <div className="trio-3d-card glass-panel hologram-border rounded-3xl overflow-hidden flex flex-col">
              <div className="relative h-[280px] sm:h-[310px] bg-[#040814] border-b border-slate-800/80">
                <RotatingLogo3D lazy compact />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#03060E]/85 border border-[#E52435]/40 text-[10px] font-mono text-white">
                  OBJECT 01 // OFFICIAL BRAND LOGO
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold">
                    <BrandName />
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Floating 3D medallion rendering our original official corporate emblem with smooth 360°
                    rotation, holographic quantum rings, and interactive lighting.
                  </p>
                </div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200"
                >
                  Corporate Identity <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Object 2: Futuristic 3D Electric Vehicle */}
            <div className="trio-3d-card glass-panel hologram-border rounded-3xl overflow-hidden flex flex-col">
              <div className="relative h-[280px] sm:h-[310px] bg-[#040814] border-b border-slate-800/80">
                <AutomotiveMini3D lazy />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#03060E]/85 border border-cyan-500/30 text-[10px] font-mono text-cyan-300">
                  OBJECT 02 // AUTOMOTIVE EV TWIN
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Futuristic Electric Vehicle
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Rotating 3D EV digital twin with animated LED headlights, LiDAR dome, skateboard battery
                    analytics, and connected V2X telemetry streams.
                  </p>
                </div>
                <Link
                  to="/automotive"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200"
                >
                  Explore Automotive Division <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Object 3: Detailed 3D Telecommunications Tower */}
            <div className="trio-3d-card glass-panel hologram-border rounded-3xl overflow-hidden flex flex-col">
              <div className="relative h-[280px] sm:h-[310px] bg-[#040814] border-b border-slate-800/80">
                <TelecomTowerShowcase3D lazy />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#03060E]/85 border border-cyan-500/30 text-[10px] font-mono text-cyan-300">
                  OBJECT 03 // 5G TELECOM TOWER
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    5G Telecommunications Tower
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Rotating 3D 5G/6G MIMO tower with expanding RF wireless signal waves, coverage dome, and
                    glowing multi-node communication links.
                  </p>
                </div>
                <Link
                  to="/telecommunications"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200"
                >
                  Explore Telecommunications <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ALL 9 HOMEPAGE BUSINESS DIVISIONS WITH DEDICATED 3D STAGE */}
      <section id="business-divisions" className="py-20 lg:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <Reveal>
            <SectionHeader
              eyebrow="Nine Diversified Business Domains"
              title="Enterprise Engineering Across Quantum, AI, Telecom, Automotive & Digital"
              description="Select any of our nine business divisions to inspect its dedicated 3D visualization, core capabilities, and detail page."
              align="center"
            />
          </Reveal>

          {/* Interactive 3D Division Spotlight Panel */}
          <div className="glass-panel hologram-border rounded-3xl overflow-hidden grid lg:grid-cols-12">
            <div className="lg:col-span-6 relative h-[320px] sm:h-[380px] lg:h-[420px] bg-[#040814] border-b lg:border-b-0 lg:border-r border-slate-800/80">
              {renderDivisionVisual(selectedDivision.key)}
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-[#03060E]/85 border border-cyan-500/30 text-[11px] font-mono text-cyan-300">
                DOMAIN {selectedDivision.number} // {selectedDivision.title.toUpperCase()}
              </div>
              <div className="absolute bottom-3 right-4 px-2.5 py-1 rounded-lg bg-[#03060E]/85 border border-slate-700 text-[11px] text-slate-300">
                Drag 3D scene to inspect
              </div>
            </div>
            <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="text-xs font-mono uppercase tracking-wider text-cyan-300">
                  Division {selectedDivision.number} · {selectedDivision.subtitle}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {selectedDivision.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {selectedDivision.description}
                </p>
                <ul className="space-y-2.5 pt-2">
                  {selectedDivision.services.map((srv) => (
                    <li key={srv} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{srv}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to={selectedDivision.to}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 transition-all"
                >
                  Explore More <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={`/contact?type=enterprise&topic=${encodeURIComponent(selectedDivision.title)}`}
                  className="px-4 py-3 rounded-xl text-xs font-semibold text-slate-200 border border-slate-700 bg-slate-900/70 hover:border-cyan-400/50 transition-all"
                >
                  Inquire About {selectedDivision.title}
                </Link>
              </div>
            </div>
          </div>

          {/* 9-Card Complete Domain Directory */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {NINE_BUSINESS_DIVISIONS.map((div) => {
              const Icon = div.icon;
              const active = selectedDivision.key === div.key;
              return (
                <div
                  key={div.key}
                  onClick={() => setSelectedDivision(div)}
                  className={`rounded-2xl p-6 border transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                    active
                      ? 'glass-panel border-cyan-400/60 shadow-[0_0_28px_rgba(34,211,238,0.16)]'
                      : 'glass-panel glass-panel-hover border-slate-800/80'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div
                        className={`h-10 w-10 rounded-xl border flex items-center justify-center ${
                          div.accent === 'red'
                            ? 'text-[#E52435] border-[#E52435]/40 bg-[#E52435]/10'
                            : div.accent === 'cyan'
                            ? 'text-cyan-400 border-cyan-400/30 bg-cyan-500/10'
                            : div.accent === 'violet'
                            ? 'text-violet-400 border-violet-400/30 bg-violet-500/10'
                            : 'text-blue-400 border-blue-400/30 bg-blue-500/10'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-[11px] text-slate-400">
                        {active ? '3D ACTIVE' : `0${div.number.slice(-1)}`}
                      </span>
                    </div>
                    <h3 className={`font-display text-lg font-bold ${active ? 'text-cyan-300' : 'text-white'}`}>
                      {div.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{div.description}</p>
                    <ul className="space-y-1.5 pt-1">
                      {div.services.map((s) => (
                        <li key={s} className="text-[11px] text-slate-300 flex items-center gap-1.5">
                          <span className="h-1 w-1 rounded-full bg-cyan-400 shrink-0" />
                          <span className="truncate">{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-400">
                      {active ? 'Viewing 3D above' : 'Click card for 3D'}
                    </span>
                    <Link
                      to={div.to}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
                    >
                      Explore More <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. COMPANY INTRODUCTION & STRATEGIC OBJECTIVES */}
      <section id="company-introduction" className="py-20 lg:py-28 border-y border-slate-800/80 bg-[#050A18]/80 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="glass-panel rounded-2xl p-5 flex items-center gap-4 border border-[#E52435]/30">
                <BrandLogo size="lg" showText={false} />
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Official Corporate Identity
                  </div>
                  <div className="mt-0.5">
                    <BrandName className="text-xl sm:text-2xl" />
                  </div>
                  <div className="text-xs text-slate-300 font-medium mt-0.5">Tomorrow&apos;s Technology</div>
                </div>
              </div>

              <SectionHeader
                eyebrow={
                  <span>
                    About <BrandName className="normal-case tracking-tight" />
                  </span>
                }
                title="Converging Quantum Physics, AI, Telecommunications & Automotive"
                description={COMPANY_INFO.visionStatement}
              />

              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
              >
                Explore Corporate Profile &amp; Mission
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              {STRATEGIC_OBJECTIVES.map((obj, idx) => (
                <Reveal key={obj.number} delay={idx * 0.08}>
                  <div className="h-full glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-300 border border-cyan-400/25">
                          OBJECTIVE {obj.number}
                        </span>
                        <span className="text-[11px] text-slate-400">{obj.subtitle}</span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-white">{obj.title}</h3>
                      <p className="mt-2.5 text-sm text-slate-300/90 leading-relaxed">{obj.description}</p>
                    </div>
                    <ul className="mt-5 pt-4 border-t border-slate-800/80 space-y-2">
                      {obj.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs text-slate-400">
                          <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE 3D INDUSTRIES SHOWCASE */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <SectionHeader
                eyebrow="Industry Applications"
                title="Transforming Mission-Critical Industries"
                description="Applied quantum optimization, telecommunications intelligence, automotive digital twins, post-quantum cryptography, and autonomous AI."
              />
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200 shrink-0"
              >
                View All Industry Solutions
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col gap-2.5">
              {INDUSTRY_SOLUTIONS.map((ind) => {
                const active = selectedIndustry.slug === ind.slug;
                return (
                  <button
                    key={ind.slug}
                    type="button"
                    onClick={() => setSelectedIndustry(ind)}
                    className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                      active
                        ? 'glass-panel border-cyan-400/50 shadow-[0_0_24px_rgba(34,211,238,0.14)]'
                        : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className={`font-display font-bold text-base ${active ? 'text-cyan-300' : 'text-white'}`}>
                        {ind.name}
                      </span>
                      <ArrowRight
                        className={`h-4 w-4 transition-transform ${
                          active ? 'text-cyan-400 translate-x-1' : 'text-slate-600'
                        }`}
                      />
                    </div>
                    <p className="mt-1.5 text-xs text-slate-400 line-clamp-2">{ind.summary}</p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 glass-panel rounded-3xl overflow-hidden border border-cyan-500/20 flex flex-col">
              <div className="h-[290px] sm:h-[330px] relative border-b border-slate-800/80 bg-[#040814]">
                {selectedIndustry.slug === 'telecommunications' ? (
                  <TelecomMini3D mode="hybrid-ai-quantum" lazy />
                ) : selectedIndustry.visualType === 'processor' ? (
                  <QuantumProcessor3D activeLayer="all" />
                ) : selectedIndustry.visualType === 'neural' ? (
                  <NeuralNetwork3D />
                ) : (
                  <DomainVisual3D mode={selectedIndustry.visualType} />
                )}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-[#03060E]/80 backdrop-blur-md border border-cyan-500/30 text-[11px] font-mono text-cyan-300">
                  3D DOMAIN MODEL // {selectedIndustry.name.toUpperCase()}
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {selectedIndustry.headline}
                  </h3>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">{selectedIndustry.approach}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {selectedIndustry.algorithmsAndTech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-blue-500/10 border border-blue-400/25 text-blue-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <Link
                    to={
                      selectedIndustry.slug === 'telecommunications'
                        ? '/telecommunications'
                        : `/solutions/${selectedIndustry.slug}`
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 transition-all"
                  >
                    Explore {selectedIndustry.name}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FLAGSHIP PRODUCTS & PORTFOLIO HIGHLIGHTS */}
      <section className="py-20 lg:py-28 border-y border-slate-800/80 bg-[#050A18]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-20">
          <div>
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <SectionHeader
                  eyebrow="Flagship Platforms"
                  title="Proprietary Products & Engineering Frameworks"
                  description="Built on genuine TechworldQuantumAI research spanning QuantumGPT RAG, autonomous multi-agent suites, and hybrid quantum compilation."
                />
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200 shrink-0"
                >
                  All Products
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <div className="grid lg:grid-cols-3 gap-6 mt-10">
              {featuredProducts.map((product, idx) => (
                <Reveal key={product.slug} delay={idx * 0.08}>
                  <div className="h-full glass-panel glass-panel-hover rounded-2xl p-7 flex flex-col justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-violet-300 mb-3">
                        <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                        {product.category}
                      </div>
                      <h3 className="font-display text-2xl font-bold text-white">{product.name}</h3>
                      <p className="mt-3 text-sm text-slate-300 leading-relaxed">{product.tagline}</p>
                      <ul className="mt-5 space-y-2">
                        {product.capabilities.slice(0, 3).map((cap) => (
                          <li key={cap} className="flex items-start gap-2 text-xs text-slate-400">
                            <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-7 pt-5 border-t border-slate-800/80 flex items-center justify-between gap-3">
                      <Link
                        to={`/products/${product.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200"
                      >
                        Learn More <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        to={`/contact?type=demo&topic=${encodeURIComponent(product.name)}`}
                        className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white/5 border border-slate-700 hover:border-cyan-400/50 text-slate-200"
                      >
                        Request Demo
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <SectionHeader
                  eyebrow="Research & Engineering Portfolio"
                  title="Applied Quantum, AI, Telecom & Energy Projects"
                  description="Explore verified initiatives spanning HFSS simulation, 5G telecom tower optimization, VQE drug discovery, QAOA logistics, and deterministic avionics AI."
                />
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200 shrink-0"
                >
                  Browse Full Portfolio
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
              {featuredProjects.map((project, idx) => (
                <Reveal key={project.slug} delay={idx * 0.06}>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="group h-full glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <span className="inline-block px-2.5 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 mb-4">
                        {project.category}
                      </span>
                      <h3 className="font-display text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">{project.summary}</p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-300">
                      <span className="truncate pr-3">{project.technologies.slice(0, 2).join(' · ')}</span>
                      <span className="text-cyan-400 inline-flex items-center gap-1 shrink-0 font-semibold">
                        Details <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY TECHWORLDQUANTUMAI */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow={
                <span>
                  Why <BrandName className="normal-case tracking-tight" />
                </span>
              }
              title="Diversified Enterprise Technology Powered by Quantum & AI"
              description="Combining physical-layer quantum modeling, multi-agent AI, 4G/5G/6G telecom optimization, automotive digital twins, and AI digital services."
              align="center"
            />
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            {[
              {
                icon: Cpu,
                title: 'Hardware-to-Algorithm Depth',
                desc: 'Spans HFSS electromagnetic hardware modeling, cryogenic control concepts, and high-level QAOA/VQE/QUBO algorithmic workflows.',
              },
              {
                icon: Signal,
                title: 'Telecom & Automotive Engineering',
                desc: 'Dedicated focus on 4G/5G/6G tower optimization, EV battery analytics, predictive diagnostics, and interactive 3D digital twins.',
              },
              {
                icon: Layers,
                title: 'Peer-Collaborated Research',
                desc: `Active research collaboration with ${VERIFIED_PARTNERSHIPS.primaryPartner.name}, contributing published studies across quantum blockchain, variational regression, and QCNN.`,
              },
              {
                icon: Globe2,
                title: 'Amaravati Ecosystem Momentum',
                desc: 'Aligned with the rapidly emerging Amaravati Quantum Valley ecosystem in Andhra Pradesh to advance deep-tech research and industry collaboration.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.07}>
                  <div className="h-full glass-panel rounded-2xl p-6 space-y-4">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-600/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CONTACT CTA BANNER */}
      <CtaBanner />
    </div>
  );
}
