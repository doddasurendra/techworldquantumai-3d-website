import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Info, Layers } from 'lucide-react';
import { PROJECTS } from '../../data/companyData';
import { QuantumProcessor3D } from '../../components/three/QuantumProcessor3D';
import { NeuralNetwork3D } from '../../components/three/NeuralNetwork3D';
import { DomainVisual3D } from '../../components/three/DomainVisual3D';
import { CtaBanner, PageHero, Reveal } from '../../components/ui/SectionComponents';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const visual =
    project.visualType === 'processor' ? (
      <QuantumProcessor3D activeLayer="all" />
    ) : project.visualType === 'neural' ? (
      <NeuralNetwork3D />
    ) : (
      <DomainVisual3D mode={project.visualType} />
    );

  return (
    <div>
      <PageHero
        eyebrow={`Project Brief // ${project.category}`}
        title={project.title}
        subtitle={project.summary}
        rightContent={visual}
      >
        <Link
          to={`/contact?type=enterprise&topic=${encodeURIComponent(project.title)}`}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 transition-all"
        >
          Inquire About This Capability <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-200 glass-panel hover:border-cyan-400/50 transition-all"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Projects
        </Link>
      </PageHero>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="grid lg:grid-cols-3 gap-6">
            <Reveal className="glass-panel rounded-3xl p-7 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-cyan-300">01 // Overview</div>
              <h2 className="font-display text-xl font-bold text-white">Engineering Overview</h2>
              <p className="text-sm text-slate-300 leading-relaxed">{project.overview}</p>
            </Reveal>

            <Reveal delay={0.07} className="glass-panel rounded-3xl p-7 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-rose-300">02 // Problem Statement</div>
              <h2 className="font-display text-xl font-bold text-white">Technical Challenge</h2>
              <p className="text-sm text-slate-300 leading-relaxed">{project.problemStatement}</p>
            </Reveal>

            <Reveal delay={0.14} className="glass-panel rounded-3xl p-7 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-violet-300">03 // Approach</div>
              <h2 className="font-display text-xl font-bold text-white">Methodology</h2>
              <p className="text-sm text-slate-300 leading-relaxed">{project.approach}</p>
            </Reveal>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            <Reveal className="lg:col-span-7 glass-panel rounded-3xl p-8 space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-cyan-300">
                04 // Implementation Architecture
              </div>
              <h3 className="font-display text-2xl font-bold text-white">Key Engineering Workstreams</h3>
              <ul className="space-y-3 pt-2">
                {project.implementation.map((step) => (
                  <li key={step} className="flex items-start gap-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                    <CheckCircle2 className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5 space-y-6">
              <div className="glass-panel rounded-3xl p-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-300">
                  <Layers className="h-4 w-4" /> Technologies Applied
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono bg-blue-500/10 border border-blue-400/25 text-blue-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="glass-panel rounded-3xl p-7 space-y-3 border border-cyan-500/25">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300">
                  <Info className="h-4 w-4" /> Verified Program Scope
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{project.verifiedScopeNote}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
