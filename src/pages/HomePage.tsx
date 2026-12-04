import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  ChevronDown,
  Cpu,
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
import { QuantumHeroScene } from '../components/three/QuantumHeroScene';
import { DomainVisual3D } from '../components/three/DomainVisual3D';
import { NeuralNetwork3D } from '../components/three/NeuralNetwork3D';
import { QuantumProcessor3D } from '../components/three/QuantumProcessor3D';
import { TelecomMini3D } from '../components/three/Telecom3DExperience';
import { BrandLogo, BrandName } from '../components/ui/BrandLogo';
import { CtaBanner, Reveal, SectionHeader } from '../components/ui/SectionComponents';

type DivisionKey =
  | 'quantum'
  | 'ai'
  | 'telecom'
  | 'optimization'
  | 'hardware'
  | 'cryptography';

interface MainDivision {
  key: DivisionKey;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  to: string;
  ctaLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: 'cyan' | 'violet' | 'blue';
}

const SIX_MAIN_DIVISIONS: MainDivision[] = [
  {
    key: 'quantum',
    number: '01',
    title: 'Quantum Computing',
    subtitle: 'Superconducting QPU Architectures & Applied R&D',
    description:
      'Hybrid quantum-classical architectures, superconducting processor engineering, and applied quantum computing research across healthcare, finance, energy, and telecom.',
    highlights: ['Hybrid QPU & Classical Workflows', 'IBM Qiskit Simulation Pipelines', 'Foundational & Variational Algorithms'],
    to: '/technologies/quantum-computing',
    ctaLabel: 'Explore Quantum Computing',
    icon: Cpu,
    accent: 'cyan',
  },
  {
    key: 'ai',
    number: '02',
    title: 'Artificial Intelligence',
    subtitle: 'Autonomous Agents, Multi-Agent Systems & QuantumGPT',
    description:
      'Domain-adapted generative AI (QuantumGPT RAG) and autonomous multi-agent frameworks accelerating enterprise automation and hybrid quantum solvers.',
    highlights: ['Autonomous QAOA/QUBO AI Agents', 'QuantumGPT Technical RAG', 'Enterprise QA & HR Automation'],
    to: '/technologies/artificial-intelligence',
    ctaLabel: 'Explore Artificial Intelligence',
    icon: BrainCircuit,
    accent: 'violet',
  },
  {
    key: 'telecom',
    number: '03',
    title: 'Telecommunications',
    subtitle: '4G/5G/6G Network & Telecom Tower Optimization',
    description:
      'Dedicated telecommunications engineering uniting 4G/5G network optimization, tower placement analysis, AI network monitoring, and QUBO/QAOA optimization research.',
    highlights: ['4G, 5G & 5G-Advanced / 6G Research', 'Tower Location & Coverage Planning', 'AI Monitoring & QUBO/QAOA Research'],
    to: '/telecommunications',
    ctaLabel: 'Explore Telecommunications',
    icon: Signal,
    accent: 'cyan',
  },
  {
    key: 'optimization',
    number: '04',
    title: 'Advanced Optimization',
    subtitle: 'QAOA, QUBO, VQE, Grover & Max-Cut Modeling',
    description:
      'Translating NP-hard routing, cellular capacity, molecular energy, and portfolio allocation problems into mathematical QUBO and variational quantum circuits.',
    highlights: ['QUBO & Ising Formulations', 'Max-Cut & QAOA Graph Solvers', 'Interactive Algorithm Simulators'],
    to: '/technologies/quantum-algorithms',
    ctaLabel: 'Explore Advanced Optimization',
    icon: Network,
    accent: 'blue',
  },
  {
    key: 'hardware',
    number: '05',
    title: 'Hardware Simulation',
    subtitle: 'Electromagnetic & HFSS Chip-Level Modeling',
    description:
      'High-Frequency Structure Simulation (HFSS) and 3D electromagnetic cavity analysis modeling superconducting resonators, crosstalk, and chip-level fidelity.',
    highlights: ['HFSS 3D Cavity Eigenmodes', 'Superconducting Crosstalk Analysis', 'Cryogenic Control Interface Studies'],
    to: '/technologies/hardware-simulation',
    ctaLabel: 'Explore Hardware Simulation',
    icon: Radio,
    accent: 'blue',
  },
  {
    key: 'cryptography',
    number: '06',
    title: 'Post-Quantum Cryptography',
    subtitle: 'Quantum-Safe Security & QKD Protocol Research',
    description:
      'Preparing enterprise networks, satellite backhaul, and government infrastructure with quantum-resistant encryption, BB84/B92/E91 protocols, and AI defense.',
    highlights: ['Post-Quantum Cryptographic Schemes', 'BB84 / B92 / E91 QKD Modeling', 'Satellite & Telecom Channel Hardening'],
    to: '/technologies/post-quantum-cryptography',
    ctaLabel: 'Explore Post-Quantum Security',
    icon: ShieldCheck,
    accent: 'violet',
  },
];

export function HomePage() {
  const [selectedDivision, setSelectedDivision] = useState<MainDivision>(SIX_MAIN_DIVISIONS[0]);
  const [selectedIndustry, setSelectedIndustry] = useState(INDUSTRY_SOLUTIONS[2]); // Start highlighting Telecom/Industries cleanly

  const featuredProducts = PRODUCTS.filter((p) => p.featured);
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 6);

  const renderDivisionVisual = (key: DivisionKey) => {
    switch (key) {
      case 'quantum':
        return <QuantumProcessor3D activeLayer="all" />;
      case 'ai':
        return <NeuralNetwork3D />;
      case 'telecom':
        return <TelecomMini3D mode="hybrid-ai-quantum" />;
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
      {/* 1. IMMERSIVE 3D HERO SECTION */}
      <section className="relative min-h-[calc(100vh-102px)] flex items-center overflow-hidden border-b border-slate-800/80">
        <div className="absolute inset-0 quantum-radial-glow pointer-events-none" />
        <div className="absolute inset-0 quantum-grid-bg opacity-45 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16 w-full relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Hero Typography, Official Emblem & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 min-w-0 max-w-full space-y-5"
            >
              {/* Official Brand Identity Strip */}
              <div className="flex flex-wrap items-center gap-3.5">
                <BrandLogo size="sm" showText showTagline={false} />
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#071629]/90 border border-[#E52435]/35 text-slate-200 text-[11px] font-mono uppercase tracking-[0.14em] max-w-full">
                  <span className="h-2 w-2 rounded-full bg-[#E52435] animate-pulse shrink-0" />
                  <span className="leading-snug">Tomorrow&apos;s Technology</span>
                </div>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl xl:text-[52px] font-bold tracking-tight leading-[1.1] text-white break-words">
                Engineering the Next Era of{' '}
                <span className="text-quantum-gradient">
                  Quantum Computing, AI &amp; Telecommunications
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                {COMPANY_INFO.heroSubheading} Advancing enterprise Quantum Computing, Autonomous AI Agents,
                and 4G/5G/6G Telecommunications Optimization.
              </p>

              {/* Core Pillars Strip */}
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  'Quantum Computing',
                  'Artificial Intelligence',
                  'Telecommunications (4G/5G/6G)',
                  'HFSS Hardware Simulation',
                  'QAOA & QUBO Optimization',
                  'Post-Quantum Cryptography',
                ].map((pill) => (
                  <span
                    key={pill}
                    className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-900/85 border border-slate-700/80 text-slate-300"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              {/* Primary Enterprise CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/technologies/quantum-computing"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 shadow-[0_0_32px_rgba(34,211,238,0.3)] transition-all"
                >
                  Explore Our Technologies
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/telecommunications"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-cyan-200 glass-panel border border-cyan-400/35 hover:border-cyan-300 transition-all"
                >
                  <Signal className="h-4 w-4 text-cyan-400" />
                  Telecommunications
                </Link>
                <Link
                  to="/collaborations"
                  className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl text-sm font-semibold text-slate-200 hover:text-cyan-200 transition-colors"
                >
                  Partner With Us
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            {/* Interactive 3D Quantum Processor + AI Neural Scene */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.15 }}
              className="lg:col-span-6 min-w-0 max-w-full relative h-[340px] sm:h-[460px] lg:h-[540px]"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-cyan-500/10 via-transparent to-violet-600/15 blur-2xl pointer-events-none" />
              <div className="relative w-full h-full rounded-3xl glass-panel hologram-border overflow-hidden">
                <QuantumHeroScene />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <div className="px-3 py-1.5 rounded-lg bg-[#03060E]/75 backdrop-blur-md border border-cyan-500/30 text-[11px] font-mono text-cyan-300">
                    QPU // AI + TELECOM ENGINE
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-[#03060E]/75 backdrop-blur-md border border-violet-500/30 text-[11px] font-mono text-violet-300">
                    INTERACTIVE 3D VIEW
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                  <div className="px-3 py-1.5 rounded-lg bg-[#03060E]/80 backdrop-blur-md border border-slate-700/80 text-[11px] text-slate-300">
                    Move cursor to inspect quantum-neural field
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-[#03060E]/80 backdrop-blur-md border border-slate-700/80 text-[11px] font-mono text-cyan-300">
                    QUANTUM · AI · 5G/6G TELECOM
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Transition Cue */}
        <a
          href="#main-technology-divisions"
          aria-label="Scroll to main technology divisions"
          className="hidden sm:flex flex-col items-center gap-1.5 absolute bottom-5 left-1/2 -translate-x-1/2 text-slate-400 hover:text-cyan-300 transition-colors z-20"
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.22em]">Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </section>

      {/* 2. SIX MAIN TECHNOLOGY DIVISIONS WITH DISTINCTIVE 3D VISUALIZATIONS */}
      <section id="main-technology-divisions" className="py-20 lg:py-28 border-b border-slate-800/80 bg-[#050A18]/85 relative">
        <div className="absolute inset-0 quantum-grid-bg opacity-35 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 space-y-12">
          <Reveal>
            <SectionHeader
              eyebrow="Six Core Technology Divisions"
              title="Quantum Computing, Artificial Intelligence, Telecommunications & Beyond"
              description="Explore each of TechworldQuantumAI’s six flagship engineering divisions—each backed by its own interactive 3D visualization and dedicated division architecture."
              align="center"
            />
          </Reveal>

          {/* Interactive 6-Division 3D Stage */}
          <div className="grid lg:grid-cols-12 gap-7 items-stretch">
            {/* 6 Division Selector Cards */}
            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-3.5">
              {SIX_MAIN_DIVISIONS.map((div) => {
                const Icon = div.icon;
                const active = selectedDivision.key === div.key;
                return (
                  <button
                    key={div.key}
                    type="button"
                    onClick={() => setSelectedDivision(div)}
                    className={`text-left p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                      active
                        ? 'glass-panel border-cyan-400/60 shadow-[0_0_28px_rgba(34,211,238,0.18)]'
                        : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div
                          className={`h-9 w-9 rounded-xl border flex items-center justify-center ${
                            div.accent === 'cyan'
                              ? 'text-cyan-400 border-cyan-400/30 bg-cyan-500/10'
                              : div.accent === 'violet'
                              ? 'text-violet-400 border-violet-400/30 bg-violet-500/10'
                              : 'text-blue-400 border-blue-400/30 bg-blue-500/10'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="font-mono text-[11px] text-slate-400">DIV {div.number}</span>
                      </div>
                      <h3 className={`font-display font-bold text-base ${active ? 'text-cyan-300' : 'text-white'}`}>
                        {div.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-400 leading-relaxed line-clamp-2">
                        {div.subtitle}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className={active ? 'text-cyan-300' : 'text-slate-500'}>
                        {active ? '3D Active' : 'View 3D Model'}
                      </span>
                      <ArrowRight
                        className={`h-3.5 w-3.5 transition-transform ${
                          active ? 'text-cyan-400 translate-x-0.5' : 'text-slate-600'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Live Distinctive 3D Visualization Panel for Active Division */}
            <div className="lg:col-span-6 glass-panel hologram-border rounded-3xl overflow-hidden flex flex-col">
              <div className="relative h-[300px] sm:h-[340px] bg-[#040814] border-b border-slate-800/80">
                {renderDivisionVisual(selectedDivision.key)}
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-[#03060E]/85 border border-cyan-500/30 text-[11px] font-mono text-cyan-300">
                  DIVISION {selectedDivision.number} // {selectedDivision.title.toUpperCase()}
                </div>
                <div className="absolute bottom-3 right-4 px-2.5 py-1 rounded-lg bg-[#03060E]/85 border border-slate-700 text-[11px] text-slate-300">
                  Drag to orbit 3D model
                </div>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-cyan-300">
                    {selectedDivision.subtitle}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">{selectedDivision.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{selectedDivision.description}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {selectedDivision.highlights.map((h) => (
                      <span
                        key={h}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-blue-500/10 border border-blue-400/25 text-blue-200"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={selectedDivision.to}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 transition-all"
                  >
                    {selectedDivision.ctaLabel} <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to={`/contact?type=enterprise&topic=${encodeURIComponent(selectedDivision.title)}`}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-200 border border-slate-700 bg-slate-900/70 hover:border-cyan-400/50 transition-all"
                  >
                    Request Consultation
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMPANY INTRODUCTION WITH OFFICIAL LOGO — VISION & STRATEGIC OBJECTIVES */}
      <section id="company-introduction" className="py-20 lg:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="glass-panel rounded-2xl p-5 flex items-center gap-4 border border-[#E52435]/25">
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
                title="Converging Quantum Physics, Enterprise AI & Telecommunications"
                description={COMPANY_INFO.visionStatement}
              />

              <div className="glass-panel rounded-2xl p-6 space-y-3 border-l-2 border-l-cyan-400">
                <div className="text-xs font-mono uppercase tracking-wider text-cyan-300">
                  Tri-Pillar Engineering Focus
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  TechworldQuantumAI integrates Quantum Computing, Artificial Intelligence, and Telecommunications
                  engineering—advancing HFSS hardware simulation, 4G/5G/6G tower and network optimization, QuantumGPT,
                  and autonomous multi-agent systems.
                </p>
              </div>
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

      {/* 4. TELECOMMUNICATIONS MAJOR DIVISION SPOTLIGHT */}
      <section className="py-20 border-y border-slate-800/80 bg-[#050A18]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="glass-panel hologram-border rounded-3xl p-7 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono uppercase tracking-[0.16em]">
                <Signal className="h-3.5 w-3.5" /> Major Business Division
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                Telecommunications: 4G/5G/6G, Tower Optimization &amp; AI/Quantum Networks
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Dedicated R&amp;D and engineering for telecom operators, ISPs, infrastructure providers, government
                telecom agencies, and 5G/6G researchers—combining interactive 3D network modeling, AI monitoring,
                and QUBO/QAOA combinatorial optimization.
              </p>
              <div className="grid sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-200">
                {[
                  '4G, 5G & 5G-Advanced / 6G Research',
                  'Telecom Tower Placement & Coverage',
                  'AI Fault Detection & Traffic Prediction',
                  'QUBO & QAOA Resource Optimization',
                ].map((pt) => (
                  <div key={pt} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/telecommunications"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 transition-all"
                >
                  Explore Telecom Solutions <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact?type=enterprise&topic=Network%20Optimization%20Project"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-200 border border-slate-700 bg-slate-900/70 hover:border-cyan-400/50 transition-all"
                >
                  Discuss a Network Optimization Project
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 h-[300px] sm:h-[340px] rounded-2xl overflow-hidden border border-cyan-500/25 bg-[#040814] relative">
              <TelecomMini3D mode="hybrid-ai-quantum" />
              <div className="absolute bottom-3 left-3 px-3 py-1 rounded-lg bg-[#03060E]/85 border border-cyan-500/30 text-[11px] font-mono text-cyan-300">
                3D DIGITAL CITY 5G NETWORK
              </div>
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
                description="Applied quantum optimization, telecommunications intelligence, post-quantum cryptography, and autonomous AI systems."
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
                  <TelecomMini3D mode="hybrid-ai-quantum" />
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
                  title="Applied Quantum, AI & Telecom Projects"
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
              title="Rigorous Physics, Production AI & Telecommunications Engineering"
              description="Combining physical-layer quantum modeling, multi-agent AI, and 4G/5G/6G telecom network optimization."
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
                title: 'Telecommunications Engineering',
                desc: 'Dedicated focus on 4G/5G/6G optimization, tower placement analysis, AI network monitoring, and quantum-inspired capacity planning.',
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
