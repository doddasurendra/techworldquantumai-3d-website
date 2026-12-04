import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Cpu, FlaskConical, ShieldCheck, Users } from 'lucide-react';
import { VERIFIED_TEAM } from '../data/companyData';
import { QuantumProcessor3D } from '../components/three/QuantumProcessor3D';
import { CtaBanner, PageHero, Reveal, SectionHeader } from '../components/ui/SectionComponents';

export function TeamPage() {
  return (
    <div>
      <PageHero
        eyebrow="Our Leadership"
        title="Technical Founders Driving Quantum & AI Innovation"
        subtitle="Meet the verified executive leadership steering TechworldQuantumAI’s Quantum Hardware Simulation, Algorithmic R&D, QuantumGPT, and Agentic AI engineering initiatives."
        rightContent={<QuantumProcessor3D activeLayer="all" />}
      >
        <Link
          to="/careers"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 transition-all"
        >
          Join Our Talent Network <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <Reveal>
            <SectionHeader
              eyebrow="Executive Profiles"
              title="Verified Leadership Team"
              description="Only verified founding leadership published on TechworldQuantumAI’s official corporate profile are displayed below."
            />
          </Reveal>

          <div className="grid md:grid-cols-2 gap-8">
            {VERIFIED_TEAM.map((member, idx) => (
              <Reveal key={member.id} delay={idx * 0.1}>
                <div className="h-full glass-panel hologram-border rounded-3xl p-8 space-y-6">
                  <div className="flex items-center gap-5">
                    <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-cyan-500/25 via-blue-600/25 to-violet-600/30 border border-cyan-400/40 flex items-center justify-center font-display text-2xl font-bold text-white shadow-[0_0_28px_rgba(34,211,238,0.2)]">
                      {member.initials}
                    </div>
                    <div>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">{member.name}</h2>
                      <div className="text-sm font-medium text-cyan-300 mt-1">{member.designation}</div>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{member.biography}</p>

                  <div className="pt-4 border-t border-slate-800/80 space-y-3">
                    <div className="text-xs font-mono uppercase tracking-wider text-violet-300">
                      Core Technical Focus
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {member.expertise.map((exp) => (
                        <div key={exp} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{exp}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Research & Engineering Divisions */}
      <section className="py-20 border-y border-slate-800/80 bg-[#050A18]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow="Engineering Structure"
              title="Multidisciplinary R&D Focus Areas"
              description="Our technical operations unite physicists, algorithmic researchers, and AI systems engineers."
            />
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              { icon: Cpu, title: 'Quantum Hardware & HFSS', desc: 'Electromagnetic resonator modeling and superconducting architecture simulation.' },
              { icon: FlaskConical, title: 'Quantum Algorithms & QML', desc: 'QAOA, QUBO, VQE, Grover, Max-Cut, and variational machine learning.' },
              { icon: Users, title: 'Agentic AI & QuantumGPT', desc: 'Multi-agent orchestration, RAG pipelines, and enterprise automation.' },
              { icon: ShieldCheck, title: 'Post-Quantum Security', desc: 'Quantum-safe encryption research and secure telecom/satellite protocols.' },
            ].map((div) => {
              const Icon = div.icon;
              return (
                <div key={div.title} className="glass-panel rounded-2xl p-6 space-y-3">
                  <Icon className="h-5 w-5 text-cyan-400" />
                  <h3 className="font-display font-bold text-white">{div.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{div.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
