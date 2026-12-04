import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, Cpu, FlaskConical, Target, Users } from 'lucide-react';
import {
  COMPANY_INFO,
  INDUSTRY_SOLUTIONS,
  STRATEGIC_OBJECTIVES,
  VERIFIED_TEAM,
} from '../data/companyData';
import { QuantumProcessor3D } from '../components/three/QuantumProcessor3D';
import { BrandLogo } from '../components/ui/BrandLogo';
import { CtaBanner, PageHero, Reveal, SectionHeader } from '../components/ui/SectionComponents';

export function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="Corporate Profile"
        title="Engineering the Convergence of Quantum Computing, AI & Telecommunications"
        subtitle="TechworldQuantumAI is an advanced technology and R&D engineering company focused on Quantum Computing, Artificial Intelligence, Telecommunications Network Optimization, Hardware Simulation, and enterprise solutions."
        rightContent={<QuantumProcessor3D activeLayer="all" />}
      >
        <Link
          to="/technologies/quantum-computing"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 transition-all"
        >
          Our Technologies <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/telecommunications"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-cyan-200 glass-panel border border-cyan-400/30 hover:border-cyan-300 transition-all"
        >
          Telecommunications Division
        </Link>
        <Link
          to="/team"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-200 glass-panel hover:border-cyan-400/50 transition-all"
        >
          Executive Leadership
        </Link>
      </PageHero>

      {/* Official Corporate Identity Banner */}
      <section className="pt-14 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="glass-panel hologram-border rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
            <BrandLogo size="xl" showText={false} />
            <div className="text-center sm:text-left space-y-2">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-300">
                Official Corporate Emblem · Tomorrow&apos;s Technology
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                TechworldQuantumAI
              </h2>
              <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
                Uniting Quantum Computing hardware simulation and algorithms, Artificial Intelligence agents and
                QuantumGPT, and next-generation Telecommunications (4G/5G/6G) engineering under one corporate vision.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview, Vision & Mission */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8">
          <Reveal className="lg:col-span-6 glass-panel rounded-3xl p-8 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300">
              <Compass className="h-4 w-4" /> Our Vision
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Transformative Progress Through Quantum Intelligence
            </h2>
            <p className="text-slate-300 leading-relaxed">{COMPANY_INFO.visionStatement}</p>
            <div className="pt-4 border-t border-slate-800/80 grid sm:grid-cols-2 gap-3 text-sm text-slate-300">
              {[
                'Software & Automation Engineering',
                'Telecommunications & 5G/4G Networks',
                'Finance & Portfolio Optimization',
                'Logistics & Supply Chain',
                'Healthcare, Drug Discovery & RNA',
                'Energy, Power, Avionics & Agriculture',
              ].map((domain) => (
                <div key={domain} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                  <span>{domain}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 glass-panel rounded-3xl p-8 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-300">
              <Target className="h-4 w-4" /> Our Mission &amp; Approach
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Physical Principles, Mathematical Rigor &amp; Enterprise Execution
            </h2>
            <ul className="space-y-4">
              {COMPANY_INFO.missionPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-violet-400 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Strategic Objectives Roadmap */}
      <section className="py-20 border-y border-slate-800/80 bg-[#050A18]/75">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow="Strategic Framework"
              title="Four Core Engineering & R&D Pillars"
              description="Every initiative at TechworldQuantumAI aligns with four verifiable technology objectives spanning hardware modeling, industry R&D, autonomous agents, and generative quantum products."
            />
          </Reveal>
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {STRATEGIC_OBJECTIVES.map((obj, idx) => (
              <Reveal key={obj.number} delay={idx * 0.08}>
                <div className="glass-panel rounded-2xl p-7 h-full space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold text-cyan-300">{obj.number} // {obj.subtitle}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">{obj.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{obj.description}</p>
                  <div className="pt-3 space-y-2">
                    {obj.highlights.map((h) => (
                      <div key={h} className="flex items-center gap-2.5 text-xs text-slate-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dual R&D Divisions */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow="Research & Development"
              title="Dedicated Quantum & Artificial Intelligence Divisions"
              description="Integrated R&D bridging fundamental quantum mechanics and practical enterprise automation."
            />
          </Reveal>
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <Reveal className="glass-panel rounded-3xl p-8 space-y-4">
              <div className="h-11 w-11 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                <Cpu className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white">Quantum Computing R&amp;D</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Developing computational solutions grounded in physical principles and mathematical algorithms across:
              </p>
              <ul className="grid sm:grid-cols-2 gap-2.5 text-sm text-slate-300 pt-2">
                {[
                  'HFSS Hardware Simulation',
                  'Logistics Optimization',
                  '5G Telecom Tower Optimization',
                  'High-Accuracy RNA & Drug Discovery',
                  'Post-Quantum Cybersecurity',
                  'Avionics & Energy Systems',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="glass-panel rounded-3xl p-8 space-y-4">
              <div className="h-11 w-11 rounded-xl bg-violet-500/10 border border-violet-400/30 flex items-center justify-center text-violet-400">
                <FlaskConical className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white">Artificial Intelligence R&amp;D</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Building domain-adapted generative AI and autonomous enterprise automation systems focused on:
              </p>
              <ul className="grid sm:grid-cols-2 gap-2.5 text-sm text-slate-300 pt-2">
                {[
                  'QuantumGPT (RAG Platform)',
                  'QAOA & QUBO AI Agents',
                  'Automated Software Testing',
                  'HR & Resume Screening Automation',
                  'Intelligent Enterprise Chatbots',
                  'E-Commerce, Hospitality & Healthcare AI',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-violet-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Industry Reach & Leadership Preview */}
      <section className="py-20 border-t border-slate-800/80 bg-[#050A18]/65">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <SectionHeader
              eyebrow="Industry Footprint"
              title="Built for Complex Enterprise Sectors"
              description="Explore dedicated solution architectures across six core industrial verticals."
            />
            <div className="grid sm:grid-cols-2 gap-3.5">
              {INDUSTRY_SOLUTIONS.map((ind) => (
                <Link
                  key={ind.slug}
                  to={`/solutions/${ind.slug}`}
                  className="glass-panel glass-panel-hover rounded-2xl p-4 flex items-center justify-between"
                >
                  <span className="font-display font-semibold text-white">{ind.name}</span>
                  <ArrowRight className="h-4 w-4 text-cyan-400" />
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 glass-panel rounded-3xl p-7 space-y-5">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300">
                <Users className="h-4 w-4" /> Leadership
              </div>
              <Link to="/team" className="text-xs font-semibold text-cyan-300 hover:text-cyan-200">
                Full Team Page →
              </Link>
            </div>
            <div className="space-y-4">
              {VERIFIED_TEAM.map((member) => (
                <div key={member.id} className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800">
                  <div className="flex items-center gap-3.5">
                    <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-cyan-500/30 to-violet-600/30 border border-cyan-400/30 flex items-center justify-center font-display font-bold text-white">
                      {member.initials}
                    </div>
                    <div>
                      <div className="font-display font-bold text-white">{member.name}</div>
                      <div className="text-xs text-cyan-300">{member.designation}</div>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-slate-400 leading-relaxed">{member.biography}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
