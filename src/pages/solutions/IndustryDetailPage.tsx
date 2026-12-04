import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { INDUSTRY_SOLUTIONS, PROJECTS } from '../../data/companyData';
import { DomainVisual3D } from '../../components/three/DomainVisual3D';
import { QuantumProcessor3D } from '../../components/three/QuantumProcessor3D';
import { NeuralNetwork3D } from '../../components/three/NeuralNetwork3D';
import { CtaBanner, PageHero, Reveal, SectionHeader } from '../../components/ui/SectionComponents';

export function IndustryDetailPage({ forcedSlug }: { forcedSlug?: string }) {
  const { slug: paramSlug } = useParams();
  const slug = forcedSlug || paramSlug;
  const industry = INDUSTRY_SOLUTIONS.find((i) => i.slug === slug);

  if (!industry) {
    return <Navigate to="/solutions" replace />;
  }

  const relatedProjects = PROJECTS.filter((p) => {
    if (industry.slug === 'healthcare') return p.category === 'Medical';
    if (industry.slug === 'logistics') return p.category === 'Logistics';
    if (industry.slug === 'telecommunications') return p.category === 'Telecom';
    if (industry.slug === 'finance') return p.category === 'Optimization';
    if (industry.slug === 'cybersecurity') return p.category === 'Cryptography';
    return p.category === 'Other Technology Projects';
  });

  const visual =
    industry.visualType === 'processor' ? (
      <QuantumProcessor3D activeLayer="all" />
    ) : industry.visualType === 'neural' ? (
      <NeuralNetwork3D />
    ) : (
      <DomainVisual3D mode={industry.visualType} />
    );

  return (
    <div>
      <PageHero
        eyebrow={`Industry Solution // ${industry.name}`}
        title={industry.headline}
        subtitle={industry.summary}
        rightContent={visual}
      >
        <Link
          to={`/contact?type=enterprise&topic=${encodeURIComponent(industry.name)}`}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 transition-all"
        >
          Discuss {industry.name} Solution <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/solutions"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-200 glass-panel hover:border-cyan-400/50 transition-all"
        >
          <ArrowLeft className="h-4 w-4" /> All Industries
        </Link>
      </PageHero>

      {/* Challenge & Engineering Approach */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8">
          <Reveal className="glass-panel rounded-3xl p-8 space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-rose-300">Enterprise Challenge</div>
            <h2 className="font-display text-2xl font-bold text-white">Why Classical Methods Hit Complexity Walls</h2>
            <p className="text-slate-300 leading-relaxed">{industry.challenge}</p>
          </Reveal>
          <Reveal delay={0.08} className="glass-panel rounded-3xl p-8 space-y-4 border-l-2 border-l-cyan-400">
            <div className="text-xs font-mono uppercase tracking-wider text-cyan-300">TechworldQuantumAI Approach</div>
            <h2 className="font-display text-2xl font-bold text-white">Hybrid Quantum &amp; Agentic AI Architecture</h2>
            <p className="text-slate-300 leading-relaxed">{industry.approach}</p>
          </Reveal>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-20 border-y border-slate-800/80 bg-[#050A18]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow="Core Capabilities"
              title={`${industry.name} Engineering Modules`}
              description="Modular algorithmic, simulation, and autonomous agent capabilities tailored to operational requirements."
            />
          </Reveal>
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {industry.capabilities.map((cap, idx) => (
              <Reveal key={cap.title} delay={idx * 0.06}>
                <div className="h-full glass-panel rounded-2xl p-6 space-y-3">
                  <div className="font-mono text-xs text-cyan-400">CAPABILITY 0{idx + 1}</div>
                  <h3 className="font-display text-xl font-bold text-white">{cap.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{cap.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Technology Stack & Use Cases */}
          <div className="grid lg:grid-cols-2 gap-8 mt-12">
            <div className="glass-panel rounded-2xl p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300">
                <Layers className="h-4 w-4" /> Algorithms &amp; Technologies
              </div>
              <div className="flex flex-wrap gap-2">
                {industry.algorithmsAndTech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-blue-500/10 border border-blue-400/25 text-blue-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="glass-panel rounded-2xl p-6 space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-violet-300">Target Use Cases</div>
              <ul className="grid sm:grid-cols-2 gap-2.5">
                {industry.useCases.map((u) => (
                  <li key={u} className="flex items-start gap-2 text-sm text-slate-300">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{u}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <SectionHeader
              eyebrow="Related R&D"
              title="Associated Portfolio Projects"
            />
            <div className="grid md:grid-cols-2 gap-6 mt-8">
              {relatedProjects.map((proj) => (
                <Link
                  key={proj.slug}
                  to={`/projects/${proj.slug}`}
                  className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between gap-4"
                >
                  <div>
                    <span className="text-xs font-mono text-cyan-300">{proj.category}</span>
                    <h3 className="font-display text-xl font-bold text-white mt-1">{proj.title}</h3>
                    <p className="text-sm text-slate-400 mt-2">{proj.summary}</p>
                  </div>
                  <span className="text-sm font-semibold text-cyan-300 inline-flex items-center gap-1.5">
                    Inspect Project Details <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </div>
  );
}
