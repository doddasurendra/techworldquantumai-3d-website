import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Cpu, Layers } from 'lucide-react';
import { PRODUCTS } from '../../data/companyData';
import { NeuralNetwork3D } from '../../components/three/NeuralNetwork3D';
import { QuantumProcessor3D } from '../../components/three/QuantumProcessor3D';
import { DomainVisual3D } from '../../components/three/DomainVisual3D';
import { CtaBanner, PageHero, Reveal } from '../../components/ui/SectionComponents';

export function ProductDetailPage() {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const visual =
    product.visualMode === 'compiler' ? (
      <QuantumProcessor3D activeLayer="qubits" />
    ) : product.visualMode === 'enablement' ? (
      <DomainVisual3D mode="routing" />
    ) : (
      <NeuralNetwork3D />
    );

  return (
    <div>
      <PageHero
        eyebrow={product.category}
        title={product.name}
        subtitle={product.tagline}
        rightContent={visual}
      >
        <Link
          to={`/contact?type=demo&topic=${encodeURIComponent(product.name)}`}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 transition-all"
        >
          Request a Demo <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-200 glass-panel hover:border-cyan-400/50 transition-all"
        >
          <ArrowLeft className="h-4 w-4" /> All Products
        </Link>
      </PageHero>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="grid lg:grid-cols-2 gap-8">
            <Reveal className="glass-panel rounded-3xl p-8 space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-cyan-300">Product Overview</div>
              <h2 className="font-display text-2xl font-bold text-white">Architecture &amp; Purpose</h2>
              <p className="text-slate-300 leading-relaxed">{product.overview}</p>
            </Reveal>

            <Reveal delay={0.08} className="glass-panel rounded-3xl p-8 space-y-4 border-l-2 border-l-violet-400">
              <div className="text-xs font-mono uppercase tracking-wider text-violet-300">Business Problem</div>
              <h2 className="font-display text-2xl font-bold text-white">Enterprise Challenge Solved</h2>
              <p className="text-slate-300 leading-relaxed">{product.businessProblem}</p>
            </Reveal>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            <Reveal className="lg:col-span-7 glass-panel rounded-3xl p-8 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300">
                <Cpu className="h-4 w-4" /> Verified Capabilities
              </div>
              <ul className="space-y-3.5">
                {product.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                    <CheckCircle2 className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5 space-y-6">
              <div className="glass-panel rounded-3xl p-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-300">
                  <Layers className="h-4 w-4" /> Technology Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono bg-blue-500/10 border border-blue-400/25 text-blue-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="glass-panel rounded-3xl p-7 space-y-4">
                <div className="text-xs font-mono uppercase tracking-wider text-violet-300">
                  Enterprise Applications
                </div>
                <ul className="space-y-2.5">
                  {product.applications.map((app) => (
                    <li key={app} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-violet-400 mt-2 shrink-0" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner
        title={`Schedule a Technical Walkthrough of ${product.name}`}
        description="Connect with TechworldQuantumAI’s engineering leadership to discuss architecture alignment and deployment requirements."
        primaryLabel="Request Demo"
        primaryTo={`/contact?type=demo&topic=${encodeURIComponent(product.name)}`}
      />
    </div>
  );
}
