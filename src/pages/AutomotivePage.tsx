import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  BatteryCharging,
  Bot,
  Car,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Automotive3DExperience, AutomotiveMini3D } from '../components/three/Automotive3DExperience';
import { BrandName } from '../components/ui/BrandLogo';
import { CtaBanner, PageHero, Reveal, SectionHeader } from '../components/ui/SectionComponents';

const AUTOMOTIVE_PILLARS = [
  {
    code: '01',
    badge: 'AI & Connected Mobility',
    title: 'AI-Powered Automotive Solutions',
    icon: Bot,
    summary:
      'Intelligent vehicle diagnostics, predictive maintenance, real-time telemetry analytics, and autonomous AI monitoring for modern mobility platforms.',
    items: [
      'AI-powered vehicle diagnostics',
      'Predictive vehicle maintenance',
      'Intelligent vehicle monitoring',
      'Automotive data analytics',
      'Vehicle performance optimization',
      'AI-based fault detection',
      'Smart mobility solutions',
      'Connected vehicle technology',
      'Automotive automation',
    ],
  },
  {
    code: '02',
    badge: 'EV & Digital Engineering',
    title: 'Advanced Automotive Engineering',
    icon: BatteryCharging,
    summary:
      'Next-generation vehicle simulation, automotive digital twins, electric vehicle optimization, battery performance analytics, and intelligent traffic systems.',
    items: [
      'Vehicle simulation',
      'Automotive digital twins',
      'Intelligent traffic management',
      'Autonomous driving research',
      'EV technology and optimization',
      'Battery performance analytics',
      'Fleet management',
      'Vehicle safety monitoring',
    ],
  },
  {
    code: '03',
    badge: 'Quantum-AI Research',
    title: 'Quantum & AI Applications in Automotive',
    icon: Cpu,
    summary:
      'Applying QUBO optimization research, hybrid quantum-classical solvers, and AI models to manufacturing, routing, supply chains, and battery materials.',
    items: [
      'QUBO-based optimization research',
      'AI-based manufacturing optimization',
      'Vehicle routing optimization',
      'Supply chain optimization',
      'Battery material research',
      'Hybrid quantum-classical optimization',
    ],
  },
];

const AUTOMOTIVE_TRANSPARENCY = [
  {
    tier: 'Verified Core Capabilities',
    items: [
      'QUBO & QAOA combinatorial routing and fleet dispatch modeling (building on TechworldQuantumAI’s logistics & optimization R&D)',
      'Battery management optimization and electrical system analytics (documented across Energy & Quantum-AI projects)',
      'Real-time autonomous industrial diagnostics and AI fault detection pipelines',
    ],
  },
  {
    tier: 'Proposed Enterprise Solutions',
    items: [
      'Custom automotive digital twin dashboards integrating connected EV telemetry and predictive maintenance models',
      'AI-powered vehicle diagnostics and fleet analytics software tailored for OEMs and mobility operators',
      'Supply chain and smart manufacturing scheduling prototypes powered by hybrid optimization workflows',
    ],
  },
  {
    tier: 'Active & Future Research Horizons',
    items: [
      'Variational quantum simulation (VQE) research opportunities for next-generation EV battery materials',
      'Autonomous driving sensor-fusion safety monitoring and intelligent urban traffic coordination studies',
      'Scalable hybrid classical-quantum optimization as fault-tolerant quantum hardware evolves',
    ],
  },
];

export function AutomotivePage() {
  return (
    <div>
      {/* 1. AUTOMOTIVE DIVISION HERO */}
      <PageHero
        eyebrow="Major Business Division // Automotive Technology"
        title="Next-Generation Automotive Engineering, EV Intelligence & Quantum Optimization"
        subtitle="Combining AI-powered vehicle diagnostics, automotive digital twins, electric vehicle battery analytics, and QUBO/hybrid quantum optimization research for connected smart mobility."
        rightContent={<AutomotiveMini3D />}
      >
        <a
          href="#automotive-3d-twin"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 transition-all"
        >
          Explore 3D Electric Vehicle <ArrowRight className="h-4 w-4" />
        </a>
        <Link
          to="/contact?type=enterprise&topic=Automotive%20Technology%20Consultation"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-100 glass-panel hover:border-cyan-400/50 transition-all"
        >
          Discuss an Automotive Project
        </Link>
      </PageHero>

      {/* 2. INTERACTIVE 3D AUTOMOTIVE DIGITAL TWIN */}
      <section id="automotive-3d-twin" className="py-20 border-b border-slate-800/80 bg-[#050A18]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <Reveal>
            <SectionHeader
              eyebrow="Interactive 3D Automotive Experience"
              title="Futuristic Electric Vehicle Digital Twin & AI Telemetry"
              description="Rotate and inspect the 3D electric vehicle with mouse or touch, explore autonomous LiDAR, underbody EV battery pack, dual-motor powertrain diagnostics, and connected V2X data links."
            />
          </Reveal>
          <Automotive3DExperience />
        </div>
      </section>

      {/* 3. THREE CORE AUTOMOTIVE ENGINEERING PILLARS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <Reveal>
            <SectionHeader
              eyebrow="Automotive Solutions & R&D"
              title={
                <>
                  How <BrandName /> Engineers Intelligent Mobility Systems
                </>
              }
              description="From AI-based fault detection and EV battery analytics to QUBO route optimization and automotive digital twin architectures."
            />
          </Reveal>

          <div className="grid lg:grid-cols-3 gap-6">
            {AUTOMOTIVE_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.code} delay={idx * 0.08}>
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

      {/* 4. VERIFIED CAPABILITIES VS PROPOSED SOLUTIONS & RESEARCH */}
      <section className="py-20 border-y border-slate-800/80 bg-[#050A18]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <Reveal>
            <SectionHeader
              eyebrow="Capability Transparency"
              title="Verified Capabilities, Proposed Solutions & Research Opportunities"
              description="We transparently separate active engineering foundations from proposed OEM solutions and long-term quantum automotive research."
            />
          </Reveal>

          <div className="grid lg:grid-cols-3 gap-6">
            {AUTOMOTIVE_TRANSPARENCY.map((tier, idx) => (
              <Reveal key={tier.tier} delay={idx * 0.08}>
                <div className="h-full glass-panel rounded-2xl p-6 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300">
                    {idx === 0 ? (
                      <ShieldCheck className="h-4 w-4" />
                    ) : idx === 1 ? (
                      <Car className="h-4 w-4" />
                    ) : (
                      <Sparkles className="h-4 w-4" />
                    )}
                    Track 0{idx + 1}
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{tier.tier}</h3>
                  <ul className="space-y-2.5">
                    {tier.items.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        <Activity className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-1" />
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

      <CtaBanner
        title="Partner With Our Automotive Technology Engineers"
        description="Connect with TechworldQuantumAI to discuss EV battery analytics, predictive vehicle diagnostics, fleet optimization, or automotive digital twin R&D."
        primaryLabel="Discuss an Automotive Project"
        primaryTo="/contact?type=enterprise&topic=Automotive%20Technology"
      />
    </div>
  );
}
