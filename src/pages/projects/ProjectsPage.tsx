import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Filter, Layers } from 'lucide-react';
import { PROJECTS, type ProjectCategory } from '../../data/companyData';
import { DomainVisual3D } from '../../components/three/DomainVisual3D';
import { CtaBanner, PageHero, Reveal, SectionHeader } from '../../components/ui/SectionComponents';

const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Quantum Computing',
  'AI',
  'Medical',
  'Logistics',
  'Telecom',
  'Cryptography',
  'Optimization',
  'Other Technology Projects',
];

export function ProjectsPage({ isPortfolioView = false }: { isPortfolioView?: boolean }) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');

  const filtered =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <PageHero
        eyebrow={isPortfolioView ? 'Engineering Portfolio' : 'Projects & R&D'}
        title={
          isPortfolioView
            ? 'Quantum & AI Engineering Portfolio'
            : 'Applied Quantum Computing & Artificial Intelligence Projects'
        }
        subtitle="Explore TechworldQuantumAI’s verified engineering initiatives across Quantum Hardware Simulation, Agentic AI, QuantumGPT, Drug Discovery, Logistics, 5G Telecom, Post-Quantum Cryptography, Finance, Avionics, and Energy Systems."
        rightContent={<DomainVisual3D mode="routing" />}
      />

      {/* Portfolio 3-Stage Methodology Strip (from verified /portfolio page) */}
      {isPortfolioView && (
        <section className="py-14 border-b border-slate-800/80 bg-[#050A18]/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  step: '01',
                  title: 'Algorithm Design',
                  desc: 'Crafting quantum and hybrid AI algorithms tailored to domain constraints across logistics, finance, telecom, and molecular systems.',
                },
                {
                  step: '02',
                  title: 'Simulation Tests',
                  desc: 'Running structured HFSS electromagnetic and quantum circuit simulations to validate theoretical models and noise behavior.',
                },
                {
                  step: '03',
                  title: 'Performance Review',
                  desc: 'Analyzing simulation outcomes against classical baselines to iteratively refine optimization and engineering architectures.',
                },
              ].map((stage) => (
                <div key={stage.step} className="glass-panel rounded-2xl p-6 space-y-2">
                  <span className="font-mono text-xs text-cyan-300">PHASE {stage.step}</span>
                  <h3 className="font-display text-lg font-bold text-white">{stage.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{stage.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Filterable Project Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <SectionHeader
                eyebrow="Project Directory"
                title="Browse by Technology & Industry Domain"
                description={`Showing ${filtered.length} verified engineering initiative${filtered.length === 1 ? '' : 's'}.`}
              />
              <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-400">
                <Filter className="h-3.5 w-3.5 text-cyan-400" />
                Select Category
              </div>
            </div>
          </Reveal>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 mt-8">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_20px_rgba(34,211,238,0.3)]'
                      : 'bg-slate-900/70 border border-slate-800 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {filtered.map((project, idx) => (
              <Reveal key={project.slug} delay={Math.min(idx * 0.04, 0.25)}>
                <Link
                  to={`/projects/${project.slug}`}
                  className="group h-full glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-2.5 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                        {project.category}
                      </span>
                      <Layers className="h-4 w-4 text-slate-600 group-hover:text-cyan-400 transition-colors" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm text-slate-400 leading-relaxed">{project.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-cyan-300">
                    <span>Read Technical Brief</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
