import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Cpu, Layers, Radio, Zap } from 'lucide-react';
import { QUANTUM_ALGORITHMS_MATRIX } from '../../data/companyData';
import { QuantumProcessor3D, type ProcessorLayer } from '../../components/three/QuantumProcessor3D';
import { CtaBanner, PageHero, Reveal, SectionHeader } from '../../components/ui/SectionComponents';

const PROCESSOR_LAYERS: { id: ProcessorLayer; title: string; subtitle: string; detail: string }[] = [
  {
    id: 'all',
    title: 'Full Quantum Stack',
    subtitle: 'Integrated Hybrid View',
    detail: 'End-to-end architectural visualization combining cryogenic cooling, HFSS electromagnetic cavities, superconducting qubits, and classical control.',
  },
  {
    id: 'cryo',
    title: 'Cryogenic Mixing Stage',
    subtitle: 'Millikelvin Isolation',
    detail: 'Multi-stage cryogenic hardware architecture shielding superconducting processors from thermal noise and environmental decoherence.',
  },
  {
    id: 'hfss',
    title: 'HFSS EM Resonator Cavity',
    subtitle: 'High-Frequency Structure Simulation',
    detail: 'Electromagnetic simulation modeling microwave waveguide modes, resonator quality factors, and inter-qubit coupling fidelity prior to fabrication.',
  },
  {
    id: 'qubits',
    title: 'Superconducting Qubit Lattice',
    subtitle: 'Quantum Circuit Plane',
    detail: 'Two-dimensional array of coupled transmon qubits executing native single- and two-qubit gate operations for variational and foundational algorithms.',
  },
  {
    id: 'readout',
    title: 'Classical Control & Readout',
    subtitle: 'Hybrid Interface',
    detail: 'Low-latency classical compute interface translating compiled algorithms into control pulses and performing real-time state readout and error mitigation.',
  },
];

export function QuantumComputingPage() {
  const [activeLayer, setActiveLayer] = useState<ProcessorLayer>('all');
  const currentLayer = PROCESSOR_LAYERS.find((l) => l.id === activeLayer) || PROCESSOR_LAYERS[0];

  return (
    <div>
      <PageHero
        eyebrow="Quantum Computing Division"
        title="Quantum Hardware Simulation, Hybrid Systems & Applied Algorithms"
        subtitle="Advancing electromagnetic HFSS hardware simulation, superconducting architecture research, quantum circuits, and real-world optimization across telecommunications, healthcare, logistics, finance, and cybersecurity."
        rightContent={<QuantumProcessor3D activeLayer={activeLayer} />}
      >
        <Link
          to="/technologies/hardware-simulation"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 transition-all"
        >
          HFSS Simulation Deep Dive <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/technologies/quantum-algorithms"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-200 glass-panel hover:border-cyan-400/50 transition-all"
        >
          Interactive Algorithm Lab
        </Link>
      </PageHero>

      {/* Interactive 3D Processor Inspector */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow="Interactive Architecture"
              title="Inspect the 3D Superconducting Quantum Stack"
              description="Select any hardware-software layer below to isolate its role inside the interactive 3D quantum processor model (drag to rotate)."
            />
          </Reveal>

          <div className="mt-12 grid lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 space-y-3">
              {PROCESSOR_LAYERS.map((layer) => {
                const selected = activeLayer === layer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveLayer(layer.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                      selected
                        ? 'glass-panel border-cyan-400/60 shadow-[0_0_24px_rgba(34,211,238,0.16)]'
                        : 'bg-slate-900/45 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`font-display font-bold ${selected ? 'text-cyan-300' : 'text-white'}`}>
                        {layer.title}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">{layer.subtitle}</span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{layer.detail}</p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 glass-panel rounded-3xl overflow-hidden border border-cyan-500/20 flex flex-col">
              <div className="h-[360px] sm:h-[420px] relative bg-[#040814]">
                <QuantumProcessor3D activeLayer={activeLayer} />
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-[#03060E]/80 border border-cyan-500/30 text-[11px] font-mono text-cyan-300">
                  ACTIVE LAYER // {currentLayer.title.toUpperCase()}
                </div>
                <div className="absolute bottom-4 right-4 px-3 py-1 rounded-lg bg-[#03060E]/80 border border-slate-700 text-[11px] text-slate-300">
                  Drag 3D model to orbit
                </div>
              </div>
              <div className="p-6 bg-[#060D1E]/90 border-t border-slate-800/80">
                <div className="text-xs font-mono uppercase tracking-wider text-cyan-300">{currentLayer.subtitle}</div>
                <h3 className="font-display text-xl font-bold text-white mt-1">{currentLayer.title}</h3>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">{currentLayer.detail}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Quantum Engineering Capabilities */}
      <section className="py-20 border-y border-slate-800/80 bg-[#050A18]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow="Engineering Depth"
              title="Core Quantum Computing Research & Capabilities"
              description="Our Quantum Computing division bridges physical-layer simulation, circuit compilation, and domain-specific R&D."
            />
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              {
                icon: Radio,
                title: 'HFSS & EM Simulation',
                desc: 'High-Frequency Structure Simulation modeling superconducting cavities, waveguides, and chip-level electromagnetic fidelity.',
              },
              {
                icon: Cpu,
                title: 'Hybrid QPU Architecture',
                desc: 'Low-latency classical-quantum orchestration enabling variational optimization, adaptive circuit scheduling, and error mitigation.',
              },
              {
                icon: Layers,
                title: 'Algorithmic Compilation',
                desc: 'Transforming mathematical formulations into low-depth quantum gate and pulse-level control sequences compatible with Qiskit.',
              },
              {
                icon: Zap,
                title: 'Applied Industry R&D',
                desc: 'Targeted engineering in drug discovery, RNA accuracy, 5G telecom towers, logistics, quantitative finance, avionics, and energy.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="h-full glass-panel rounded-2xl p-6 space-y-3">
                    <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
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

      {/* Quantum Algorithms Taxonomy */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow="Algorithmic Breadth"
              title="Quantum Algorithms & Error-Correction Taxonomy"
              description="Foundational, variational, machine learning, cryptographic, and fault-tolerant algorithms researched and implemented across TechworldQuantumAI."
            />
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {QUANTUM_ALGORITHMS_MATRIX.map((cat, idx) => (
              <Reveal key={cat.category} delay={idx * 0.05}>
                <div className="h-full glass-panel rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg font-bold text-cyan-300">{cat.category}</h3>
                    <p className="mt-2 text-xs text-slate-400 leading-relaxed">{cat.description}</p>
                    <ul className="mt-4 space-y-2">
                      {cat.algorithms.map((alg) => (
                        <li key={alg} className="flex items-center gap-2 text-sm text-slate-200">
                          <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                          <span>{alg}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Accelerate Your Quantum Computing Initiative"
        description="Collaborate with our quantum engineers on HFSS hardware simulation, hybrid optimization prototyping, or custom algorithmic R&D."
      />
    </div>
  );
}
