import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../../data/companyData';
import { NeuralNetwork3D } from '../../components/three/NeuralNetwork3D';
import { CtaBanner, PageHero, Reveal, SectionHeader } from '../../components/ui/SectionComponents';

export function ProductsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Products & Platforms"
        title="Proprietary Quantum-AI Products Built for Technical Depth"
        subtitle="Explore TechworldQuantumAI’s genuine software products and engineering platforms—led by QuantumGPT, our Autonomous Quantum-AI Agent Suite, and our Hybrid Quantum Optimization & Compilation Stack."
        rightContent={<NeuralNetwork3D />}
      >
        <Link
          to="/products/quantumgpt"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 transition-all"
        >
          Explore QuantumGPT <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/contact?type=demo"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-200 glass-panel hover:border-cyan-400/50 transition-all"
        >
          Request Product Demo
        </Link>
      </PageHero>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <Reveal>
            <SectionHeader
              eyebrow="Product Catalog"
              title="Enterprise Quantum & AI Solutions"
              description="Every product reflects genuine capabilities verified across TechworldQuantumAI’s R&D roadmap."
            />
          </Reveal>

          <div className="grid lg:grid-cols-2 gap-8">
            {PRODUCTS.map((product, idx) => (
              <Reveal key={product.slug} delay={idx * 0.08}>
                <div className="h-full glass-panel glass-panel-hover rounded-3xl p-8 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300 mb-3">
                      <Sparkles className="h-3.5 w-3.5" />
                      {product.category}
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                      {product.name}
                    </h2>
                    <p className="mt-3 text-sm text-slate-300 leading-relaxed">{product.overview}</p>

                    <div className="mt-5 p-4 rounded-2xl bg-slate-900/75 border border-slate-800/90">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                        Business Problem Addressed
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{product.businessProblem}</p>
                    </div>

                    <div className="mt-5">
                      <div className="text-xs font-mono uppercase tracking-wider text-violet-300 mb-2.5">
                        Key Capabilities
                      </div>
                      <ul className="space-y-2">
                        {product.capabilities.map((cap) => (
                          <li key={cap} className="flex items-start gap-2 text-xs text-slate-300">
                            <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {product.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-blue-500/10 border border-blue-400/20 text-blue-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
                    <Link
                      to={`/products/${product.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 transition-all"
                    >
                      Learn More <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to={`/contact?type=demo&topic=${encodeURIComponent(product.name)}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-200 border border-slate-700 bg-slate-900/70 hover:border-cyan-400/50 transition-all"
                    >
                      Request a Demo
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
