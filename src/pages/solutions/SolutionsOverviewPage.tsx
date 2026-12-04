import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { INDUSTRY_SOLUTIONS } from '../../data/companyData';
import { DomainVisual3D } from '../../components/three/DomainVisual3D';
import { CtaBanner, PageHero, Reveal, SectionHeader } from '../../components/ui/SectionComponents';

export function SolutionsOverviewPage() {
  return (
    <div>
      <PageHero
        eyebrow="Industry Solutions"
        title="Applied Quantum & AI Solutions Across Enterprise Verticals"
        subtitle="TechworldQuantumAI engineers specialized quantum optimization, post-quantum cryptography, and multi-agent AI solutions across Healthcare, Logistics, Telecommunications, Finance, Cybersecurity, and Avionics & Defense."
        rightContent={<DomainVisual3D mode="telecom" />}
      >
        <Link
          to="/contact?type=enterprise"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 transition-all"
        >
          Discuss Your Industry Challenge <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow="Sector Practices"
              title="Dedicated Engineering for Six Strategic Sectors"
              description="Select an industry below to examine dedicated 3D models, problem formulations, algorithms, and applied capabilities."
            />
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {INDUSTRY_SOLUTIONS.map((ind, idx) => (
              <Reveal key={ind.slug} delay={idx * 0.06}>
                <Link
                  to={ind.slug === 'telecommunications' ? '/telecommunications' : `/solutions/${ind.slug}`}
                  className="group h-full glass-panel glass-panel-hover rounded-3xl p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 mb-2">
                      Industry Practice
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {ind.name}
                    </h3>
                    <p className="mt-3 text-sm text-slate-300 leading-relaxed">{ind.summary}</p>
                    <ul className="mt-5 space-y-2">
                      {ind.useCases.slice(0, 3).map((u) => (
                        <li key={u} className="flex items-start gap-2 text-xs text-slate-400">
                          <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{u}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-sm font-semibold text-cyan-300">
                    <span>Explore {ind.name}</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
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
