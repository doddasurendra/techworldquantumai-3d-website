import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Globe2,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  COMPANY_INFO,
  INDUSTRY_SOLUTIONS,
  PRODUCTS,
  PROJECTS,
  STRATEGIC_OBJECTIVES,
  TECHNOLOGY_CAPABILITIES,
  VERIFIED_PARTNERSHIPS,
} from '../data/companyData';
import { QuantumHeroScene } from '../components/three/QuantumHeroScene';
import { DomainVisual3D } from '../components/three/DomainVisual3D';
import { NeuralNetwork3D } from '../components/three/NeuralNetwork3D';
import { QuantumProcessor3D } from '../components/three/QuantumProcessor3D';
import {
  CapabilityIcon,
  CtaBanner,
  Reveal,
  SectionHeader,
} from '../components/ui/SectionComponents';

export function HomePage() {
  const [selectedIndustry, setSelectedIndustry] = useState(INDUSTRY_SOLUTIONS[0]);

  const featuredProducts = PRODUCTS.filter((p) => p.featured);
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 6);

  return (
    <div className="relative">
      {/* 1. IMMERSIVE 3D HERO SECTION */}
      <section className="relative min-h-[calc(100vh-102px)] flex items-center overflow-hidden border-b border-slate-800/80">
        <div className="absolute inset-0 quantum-radial-glow pointer-events-none" />
        <div className="absolute inset-0 quantum-grid-bg opacity-45 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-20 w-full relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Hero Typography & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 min-w-0 max-w-full space-y-5"
            >
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-[11px] sm:text-xs font-mono uppercase tracking-[0.12em] sm:tracking-[0.18em] max-w-full">
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse shrink-0" />
                <span className="leading-snug">{COMPANY_INFO.brandMessage}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl xl:text-[54px] font-bold tracking-tight leading-[1.1] text-white break-words">
                Engineering the Next Era of{' '}
                <span className="text-quantum-gradient">
                  Quantum Computing &amp; Artificial Intelligence
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                {COMPANY_INFO.heroSubheading}
              </p>

              {/* Enterprise Pillars Strip */}
              <div className="flex flex-wrap gap-2.5 pt-1">
                {[
                  'HFSS Hardware Simulation',
                  'QAOA & QUBO Optimization',
                  'Post-Quantum Cryptography',
                  'QuantumGPT RAG',
                  'Autonomous AI Agents',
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
              <div className="flex flex-wrap items-center gap-3.5 pt-3">
                <Link
                  to="/technologies/quantum-computing"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 shadow-[0_0_32px_rgba(34,211,238,0.3)] transition-all"
                >
                  Explore Our Technologies
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/solutions"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-slate-100 glass-panel hover:border-cyan-400/50 transition-all"
                >
                  Discover Our Solutions
                </Link>
                <Link
                  to="/collaborations"
                  className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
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
                {/* Subtle Holographic HUD Readouts */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <div className="px-3 py-1.5 rounded-lg bg-[#03060E]/75 backdrop-blur-md border border-cyan-500/30 text-[11px] font-mono text-cyan-300">
                    QPU // HFSS + NEURAL ENGINE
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
                    QAOA · VQE · QUBO · RAG
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Transition Cue */}
        <a
          href="#company-introduction"
          aria-label="Scroll to company introduction"
          className="hidden sm:flex flex-col items-center gap-1.5 absolute bottom-5 left-1/2 -translate-x-1/2 text-slate-400 hover:text-cyan-300 transition-colors z-20"
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.22em]">Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </section>

      {/* 2. COMPANY INTRODUCTION — VISION & STRATEGIC OBJECTIVES */}
      <section id="company-introduction" className="py-20 lg:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <SectionHeader
                eyebrow="About TechworldQuantumAI"
                title="Converging Quantum Physics with Enterprise AI"
                description={COMPANY_INFO.visionStatement}
              />
              <div className="glass-panel rounded-2xl p-6 space-y-3 border-l-2 border-l-cyan-400">
                <div className="text-xs font-mono uppercase tracking-wider text-cyan-300">
                  Dual-Core Architecture
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  TechworldQuantumAI focuses on both Quantum Computing and Artificial Intelligence—and their
                  combinational engineering across Quantum Machine Learning, Hardware Simulation, Telecommunications,
                  Energy &amp; Power, Avionics, Healthcare, Finance, and Logistics.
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

      {/* 3. TECHNOLOGY CAPABILITIES OVERVIEW (8 PREMIUM CARDS) */}
      <section className="py-20 lg:py-28 border-y border-slate-800/80 bg-[#050A18]/80 relative">
        <div className="absolute inset-0 quantum-grid-bg opacity-35 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <Reveal>
            <SectionHeader
              eyebrow="Core Capabilities"
              title="Full-Stack Quantum & AI Engineering"
              description="From chip-level HFSS electromagnetic simulation to autonomous multi-agent systems and domain-adapted RAG platforms."
              align="center"
            />
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {TECHNOLOGY_CAPABILITIES.map((cap, idx) => {
              const accentClass =
                cap.accent === 'cyan'
                  ? 'text-cyan-400 border-cyan-400/30 bg-cyan-500/10'
                  : cap.accent === 'violet'
                  ? 'text-violet-400 border-violet-400/30 bg-violet-500/10'
                  : 'text-blue-400 border-blue-400/30 bg-blue-500/10';

              return (
                <Reveal key={cap.id} delay={idx * 0.05}>
                  <Link
                    to={cap.href}
                    className="group h-full glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className={`h-11 w-11 rounded-xl border flex items-center justify-center mb-5 ${accentClass}`}>
                        <CapabilityIcon name={cap.icon} className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {cap.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">{cap.shortDesc}</p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {cap.tags.slice(0, 2).map((t) => (
                          <span
                            key={t}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900/90 text-slate-300 border border-slate-800"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-slate-500 group-hover:text-cyan-300 shrink-0 transition-colors" />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE 3D INDUSTRIES SHOWCASE */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <SectionHeader
                eyebrow="Industry Applications"
                title="Transforming Mission-Critical Industries"
                description="Applied quantum optimization, post-quantum cryptography, and autonomous AI systems tailored for complex enterprise verticals."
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
            {/* Industry Selector Tabs */}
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

            {/* Live 3D Visual + Industry Brief */}
            <div className="lg:col-span-7 glass-panel rounded-3xl overflow-hidden border border-cyan-500/20 flex flex-col">
              <div className="h-[290px] sm:h-[330px] relative border-b border-slate-800/80 bg-[#040814]">
                {selectedIndustry.visualType === 'processor' ? (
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
                    to={`/solutions/${selectedIndustry.slug}`}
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

      {/* 5. FLAGSHIP PRODUCTS & PORTFOLIO HIGHLIGHTS */}
      <section className="py-20 lg:py-28 border-y border-slate-800/80 bg-[#050A18]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-20">
          {/* Flagship Products */}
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

          {/* Featured Engineering Projects */}
          <div>
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <SectionHeader
                  eyebrow="Research & Engineering Portfolio"
                  title="Applied Quantum & AI Projects"
                  description="Explore verified research initiatives spanning HFSS simulation, VQE drug discovery, QAOA logistics, 5G telecom optimization, and deterministic avionics AI."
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

      {/* 6. WHY TECHWORLDQUANTUMAI */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow="Why TechworldQuantumAI"
              title="Rigorous Physics, Production AI & Collaborative R&D"
              description="Our engineering model combines physical-layer quantum insight with enterprise software and multi-agent AI execution."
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
                icon: Layers,
                title: 'True Quantum + AI Synergy',
                desc: 'Autonomous AI agents engineered specifically to enhance quantum solvers alongside proprietary RAG systems like QuantumGPT.',
              },
              {
                icon: ShieldCheck,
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

      {/* 7. CONTACT CTA BANNER */}
      <CtaBanner />
    </div>
  );
}
