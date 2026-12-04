import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Bot,
  Building2,
  CheckCircle2,
  Cpu,
  Globe2,
  Network,
  Radio,
  Server,
  ShieldCheck,
  Signal,
  Sparkles,
} from 'lucide-react';
import { Telecom3DExperience, TelecomMini3D } from '../components/three/Telecom3DExperience';
import { BrandName } from '../components/ui/BrandLogo';
import { CtaBanner, PageHero, Reveal, SectionHeader } from '../components/ui/SectionComponents';

const TELECOM_PILLARS = [
  {
    code: 'A',
    title: 'Network Optimization',
    badge: 'Core Engineering & R&D',
    icon: Network,
    summary:
      'Mathematical modeling and algorithmic engineering targeting performance, capacity, and congestion challenges across modern cellular generations.',
    items: [
      '4G network optimization',
      '5G network optimization',
      '5G-Advanced research',
      'Network performance optimization',
      'Network resource allocation',
      'Network capacity planning',
      'Traffic management',
      'Network congestion reduction',
    ],
  },
  {
    code: 'B',
    title: 'Telecom Tower Optimization',
    badge: 'Applied Engineering & Modeling',
    icon: Radio,
    summary:
      'Spatial and combinatorial planning for cellular tower siting, coverage geometry, signal distribution, and energy-conscious base station operations.',
    items: [
      'Telecom tower location optimization',
      'Tower placement analysis',
      'Coverage optimization',
      'Signal distribution analysis',
      'Energy-efficient tower operations',
      'Network infrastructure planning',
    ],
  },
  {
    code: 'C',
    title: 'AI-Powered Telecommunications',
    badge: 'Agentic AI & Analytics',
    icon: Bot,
    summary:
      'Autonomous multi-agent AI architectures and machine learning analytics designed for continuous monitoring, fault isolation, and dynamic resource control.',
    items: [
      'AI-based network monitoring',
      'Predictive maintenance',
      'Network fault detection',
      'Intelligent traffic prediction',
      'Autonomous network management',
      'AI-based resource allocation',
      'Network performance analytics',
    ],
  },
  {
    code: 'D',
    title: 'Quantum Computing for Telecommunications',
    badge: 'Active Quantum R&D',
    icon: Cpu,
    summary:
      'Translating NP-hard telecom planning and scheduling problems into QUBO and QAOA formulations for hybrid classical-quantum optimization.',
    items: [
      'QUBO-based network optimization',
      'QAOA-based optimization research',
      'Combinatorial optimization',
      'Network topology optimization',
      'Resource allocation optimization',
      'Quantum-inspired optimization',
      'Classical and quantum hybrid optimization',
    ],
  },
  {
    code: 'E',
    title: 'Advanced Communication Technologies',
    badge: 'Forward Research & Architecture',
    icon: Signal,
    summary:
      'Forward-looking communication systems research preparing enterprise and national networks for intelligent slicing, spectrum agility, and future 6G paradigms.',
    items: [
      '5G and future 6G research',
      'Intelligent communication networks',
      'Network slicing optimization',
      'Spectrum allocation research',
      'Low-latency network optimization',
      'Communication infrastructure planning',
    ],
  },
];

const MATURITY_TIERS = [
  {
    stage: 'Existing Engineering Capabilities',
    accent: 'cyan',
    points: [
      'QUBO & QAOA combinatorial modeling for cellular tower placement and routing graphs',
      'Autonomous AI agent frameworks for telecom traffic monitoring and fault workflows',
      'Quantum-safe communication protocol modeling (Post-Quantum Cryptography, BB84/E91)',
    ],
  },
  {
    stage: 'Active Research & Development',
    accent: 'blue',
    points: [
      'Hybrid classical-quantum optimization workflows for 5G/4G interference & capacity balancing',
      'AI-driven signal sensing and satellite/optical link optimization',
      'Multi-agent self-healing mesh topology simulation and dynamic spectrum allocation',
    ],
  },
  {
    stage: 'Proposed Enterprise Solutions',
    accent: 'violet',
    points: [
      'Custom pilot architectures for telecom tower placement analysis and congestion modeling',
      'Predictive maintenance and network performance analytics dashboards integrated with operator telemetry',
      'Post-quantum security readiness assessments for backhaul and core communications',
    ],
  },
  {
    stage: 'Future 6G & Quantum Opportunities',
    accent: 'silver',
    points: [
      '5G-Advanced and early 6G intelligent slicing and ultra-low-latency optimization studies',
      'Fault-tolerant distributed quantum networking alignment as QPU/QNU hardware matures',
      'Joint academic-industry research test beds in alignment with emerging Quantum Valley ecosystems',
    ],
  },
];

const BUSINESS_SECTORS = [
  {
    icon: Signal,
    title: 'Telecom Operators',
    desc: 'Supporting mobile network operators exploring 4G/5G tower optimization, traffic congestion analysis, predictive fault detection, and quantum-inspired capacity planning.',
  },
  {
    icon: Globe2,
    title: 'Internet Service Providers (ISPs)',
    desc: 'Assisting broadband and regional ISPs with network topology optimization, dynamic traffic routing analytics, and AI-assisted monitoring workflows.',
  },
  {
    icon: Server,
    title: 'Network Infrastructure Companies',
    desc: 'Collaborating with tower and infrastructure engineering firms on tower placement analysis, coverage modeling, and energy-efficient site operations.',
  },
  {
    icon: Cpu,
    title: 'Communication Technology Companies',
    desc: 'Partnering on hybrid quantum-AI optimization prototypes, intelligent network slicing concepts, and post-quantum security integration.',
  },
  {
    icon: Building2,
    title: 'Government Telecommunications Departments',
    desc: 'Supporting public-sector connectivity planning, resilient communication infrastructure analysis, and quantum-safe cryptographic preparedness.',
  },
  {
    icon: Sparkles,
    title: '5G / 6G Research Organizations',
    desc: 'Co-authoring applied R&D studies across QAOA/QUBO resource allocation, 5G-Advanced/6G intelligent networks, and autonomous multi-agent control.',
  },
];

export function TelecommunicationsPage() {
  return (
    <div>
      {/* 1. TELECOMMUNICATIONS DIVISION HERO */}
      <PageHero
        eyebrow="Major Business Division // Telecommunications"
        title="Next-Generation Telecommunications Powered by AI & Quantum Optimization"
        subtitle="Advancing 4G/5G/6G network optimization, telecom tower placement analysis, autonomous AI network monitoring, and QUBO/QAOA hybrid optimization research for modern communication infrastructure."
        rightContent={<TelecomMini3D mode="hybrid-ai-quantum" />}
      >
        <a
          href="#telecom-business-solutions"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 transition-all"
        >
          Explore Telecom Solutions <ArrowRight className="h-4 w-4" />
        </a>
        <Link
          to="/contact?type=enterprise&topic=Telecommunications%20Technical%20Consultation"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-100 glass-panel hover:border-cyan-400/50 transition-all"
        >
          Request a Technical Consultation
        </Link>
        <a
          href="#telecom-3d-experience"
          className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
        >
          Launch 3D Network Demo →
        </a>
      </PageHero>

      {/* 2. INTERACTIVE 3D TELECOMMUNICATIONS EXPERIENCE */}
      <section id="telecom-3d-experience" className="py-20 border-b border-slate-800/80 bg-[#050A18]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <Reveal>
            <SectionHeader
              eyebrow="Interactive 3D Telecommunications Experience"
              title="Explore Digital City 4G/5G Infrastructure & Optimization Concepts"
              description="Interact with futuristic telecom towers, base stations, connected mobile devices, animated RF waves, and traffic streams—and compare conventional static allocation against AI & quantum-inspired modeling."
            />
          </Reveal>
          <Telecom3DExperience />
        </div>
      </section>

      {/* 3. FIVE CORE TELECOMMUNICATIONS TECHNOLOGY & SERVICE PILLARS (A–E) */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <Reveal>
            <SectionHeader
              eyebrow="Telecommunications Technology & Services"
              title="Five Pillars of Intelligent Telecom Engineering"
              description="Comprehensive capabilities spanning 4G/5G optimization, tower planning, AI-powered network operations, QUBO/QAOA quantum optimization research, and future 6G communication technologies."
            />
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TELECOM_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal
                  key={pillar.code}
                  delay={idx * 0.06}
                  className={idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''}
                >
                  <div className="h-full glass-panel glass-panel-hover rounded-3xl p-7 flex flex-col justify-between space-y-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="h-11 w-11 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider bg-slate-900 border border-slate-700 text-cyan-300">
                          {pillar.code} · {pillar.badge}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-white">{pillar.title}</h3>
                      <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">{pillar.summary}</p>
                    </div>

                    <ul className="pt-4 border-t border-slate-800/80 space-y-2">
                      {pillar.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-200">
                          <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. TRANSPARENT MATURITY & RESEARCH CLASSIFICATION */}
      <section className="py-20 border-y border-slate-800/80 bg-[#050A18]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <Reveal>
            <SectionHeader
              eyebrow="Engineering Transparency"
              title="Capabilities, Active Research, Proposed Solutions & Future Horizons"
              description="TechworldQuantumAI clearly distinguishes verified engineering capabilities from active R&D, proposed pilot solutions, and long-term 6G/quantum opportunities—without fabricating unverified commercial claims."
            />
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {MATURITY_TIERS.map((tier, idx) => (
              <Reveal key={tier.stage} delay={idx * 0.06}>
                <div className="h-full glass-panel rounded-2xl p-6 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300">
                    <Activity className="h-3.5 w-3.5" />
                    Tier 0{idx + 1}
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{tier.stage}</h3>
                  <ul className="space-y-2.5">
                    {tier.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TELECOMMUNICATIONS BUSINESS SOLUTIONS */}
      <section id="telecom-business-solutions" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <Reveal>
            <SectionHeader
              eyebrow="Telecommunications Business Solutions"
              title={
                <>
                  How <BrandName /> Supports the Telecom Ecosystem
                </>
              }
              description="Tailored R&D, optimization prototyping, and AI engineering engagements designed for operators, infrastructure providers, public agencies, and 5G/6G researchers."
            />
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BUSINESS_SECTORS.map((sec, idx) => {
              const Icon = sec.icon;
              return (
                <Reveal key={sec.title} delay={idx * 0.05}>
                  <div className="h-full glass-panel glass-panel-hover rounded-2xl p-6 space-y-3">
                    <div className="h-10 w-10 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">{sec.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{sec.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Dedicated Business Inquiry Action Bar (All 4 Required Buttons) */}
          <Reveal>
            <div className="glass-panel hologram-border rounded-3xl p-7 sm:p-9 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300">
                    <ShieldCheck className="h-4 w-4" /> Engage Our Telecommunications Division
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                    Initiate a Telecommunications Optimization or Research Engagement
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/projects/5g-4g-telecom-tower-multi-agent-mesh"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 transition-all"
                >
                  Explore Telecom Solutions <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact?type=enterprise&topic=Telecommunications%20Technical%20Consultation"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-slate-900 border border-cyan-400/40 hover:border-cyan-300 transition-all"
                >
                  Request a Technical Consultation
                </Link>
                <Link
                  to="/contact?type=enterprise&topic=Network%20Optimization%20Project"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-200 bg-slate-900/80 border border-slate-700 hover:border-blue-400/50 transition-all"
                >
                  Discuss a Network Optimization Project
                </Link>
                <Link
                  to="/collaborations"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 hover:bg-cyan-500/20 transition-all"
                >
                  Partner With Us
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Ready to Explore AI & Quantum Optimization for Telecommunications?"
        description="Connect with TechworldQuantumAI’s engineers to discuss 4G/5G tower optimization modeling, autonomous AI monitoring, or joint 5G-Advanced & 6G research."
        primaryLabel="Request a Technical Consultation"
        primaryTo="/contact?type=enterprise&topic=Telecommunications%20Division"
      />
    </div>
  );
}
