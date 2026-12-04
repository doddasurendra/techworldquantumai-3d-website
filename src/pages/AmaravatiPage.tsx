import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Calendar, Info, MapPin } from 'lucide-react';
import { AMARAVATI_QUANTUM_VALLEY } from '../data/companyData';
import { DomainVisual3D } from '../components/three/DomainVisual3D';
import { CtaBanner, PageHero, Reveal, SectionHeader } from '../components/ui/SectionComponents';

export function AmaravatiPage() {
  return (
    <div>
      <PageHero
        eyebrow="Regional Quantum Ecosystem"
        title={AMARAVATI_QUANTUM_VALLEY.title}
        subtitle="A strategic quantum innovation hub in Amaravati, Andhra Pradesh, accelerating quantum hardware labs, academic-industry collaboration, and deep-tech commercialization."
        rightContent={<DomainVisual3D mode="campus" />}
      >
        <Link
          to="/collaborations"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 transition-all"
        >
          Research Collaborations <ArrowRight className="h-4 w-4" />
        </Link>
        <div className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-mono text-cyan-200 glass-panel">
          <MapPin className="h-4 w-4 text-cyan-400" />
          Amaravati, Andhra Pradesh, India
        </div>
      </PageHero>

      {/* Clear Governance & Ecosystem Distinction Banner */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="glass-panel rounded-2xl p-6 border border-amber-400/30 bg-amber-500/5 flex items-start gap-4">
            <Info className="h-5 w-5 text-amber-300 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="text-xs font-mono uppercase tracking-wider text-amber-300">
                Verified Attribution &amp; Ecosystem Scope
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {AMARAVATI_QUANTUM_VALLEY.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem Milestones Timeline */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow="Key Milestones"
              title="Amaravati Quantum Valley Roadmap & Developments"
              description="Documented public milestones establishing Andhra Pradesh’s dedicated quantum innovation ecosystem."
            />
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {AMARAVATI_QUANTUM_VALLEY.milestones.map((m, idx) => (
              <Reveal key={m.title} delay={idx * 0.08}>
                <div className="h-full glass-panel rounded-3xl p-7 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 text-xs font-mono">
                    <Calendar className="h-3.5 w-3.5" />
                    {m.date}
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">{m.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{m.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem Pillars */}
      <section className="py-20 border-y border-slate-800/80 bg-[#050A18]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow="Strategic Significance"
              title="Why Amaravati Quantum Valley Matters to Quantum Innovation"
              description="Connecting hardware test beds, academic talent pipelines, and industrial R&D enterprises."
            />
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {AMARAVATI_QUANTUM_VALLEY.pillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.07}>
                <div className="h-full glass-panel rounded-2xl p-7 flex items-start gap-4">
                  <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 shrink-0">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{pillar.title}</h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">{pillar.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Collaborate on Quantum Research & Regional Innovation"
        description="Connect with TechworldQuantumAI to explore joint quantum R&D, academic-industry programs, and enterprise optimization initiatives."
      />
    </div>
  );
}
