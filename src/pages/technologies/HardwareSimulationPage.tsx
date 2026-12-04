import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Cpu, Layers, Radio, Shield } from 'lucide-react';
import { QuantumProcessor3D } from '../../components/three/QuantumProcessor3D';
import { CtaBanner, PageHero, Reveal, SectionHeader } from '../../components/ui/SectionComponents';

const SIMULATION_STAGES = [
  {
    step: '01',
    title: '3D Superconducting Geometry Design',
    desc: 'Parametric modeling of transmon qubit pads, Josephson junction interconnects, coplanar waveguide resonators, and shielding cavities.',
  },
  {
    step: '02',
    title: 'HFSS Electromagnetic & Eigenmode Analysis',
    desc: 'High-Frequency Structure Simulation solving Maxwell’s equations to characterize resonant frequencies, electric/magnetic field concentration, and surface participation.',
  },
  {
    step: '03',
    title: 'Coupling & Crosstalk Extraction',
    desc: 'Extracting S-parameters, dispersive shifts, and inter-qubit parasitic coupling to pinpoint crosstalk channels before silicon fabrication.',
  },
  {
    step: '04',
    title: 'Chip-Level Fidelity Optimization',
    desc: 'Iterative refinement of cavity geometry and cryogenic control routing to maximize simulated coherence budgets and gate fidelity.',
  },
];

export function HardwareSimulationPage() {
  return (
    <div>
      <PageHero
        eyebrow="Quantum Hardware Simulation"
        title="Electromagnetic & High-Frequency Structure Simulation (HFSS)"
        subtitle="Modeling superconducting quantum processor chips, microwave resonators, and cryogenic control interfaces at the electromagnetic physics layer to engineer higher chip-level fidelity."
        rightContent={<QuantumProcessor3D activeLayer="hfss" />}
      >
        <Link
          to="/projects/hfss-quantum-hardware-simulation"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 transition-all"
        >
          View HFSS R&amp;D Project <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/technologies/quantum-computing"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-200 glass-panel hover:border-cyan-400/50 transition-all"
        >
          Quantum Computing Division
        </Link>
      </PageHero>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow="Simulation Methodology"
              title="From Electromagnetic Physics to Chip-Level Fidelity"
              description="High-frequency electromagnetic simulation is essential for validating superconducting quantum architectures prior to costly fabrication cycles."
            />
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {SIMULATION_STAGES.map((s, idx) => (
              <Reveal key={s.step} delay={idx * 0.07}>
                <div className="h-full glass-panel rounded-2xl p-6 space-y-3">
                  <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-blue-500/15 text-cyan-300 border border-cyan-400/25">
                    STAGE {s.step}
                  </span>
                  <h3 className="font-display text-lg font-bold text-white pt-1">{s.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-y border-slate-800/80 bg-[#050A18]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <SectionHeader
              eyebrow="Key Engineering Focus"
              title="Why Electromagnetic Simulation Drives Quantum Readiness"
              description="Objective 01 of TechworldQuantumAI’s strategic roadmap focuses on advancing quantum hardware simulation capabilities."
            />
            <ul className="space-y-3 text-sm text-slate-300">
              {[
                'Modeling high-frequency microwave resonators and coplanar waveguides using HFSS methodologies',
                'Evaluating electromagnetic crosstalk and radiative losses across multi-qubit layouts',
                'Supporting cryogenic control synthesizer engineering and low-distortion signal routing',
                'Complementing exploratory research into topological qubit stability and quantum memory',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            {[
              { icon: Radio, title: 'HFSS Cavity Modeling', text: '3D full-wave electromagnetic modeling of resonator eigenmodes.' },
              { icon: Cpu, title: 'Transmon Coupling', text: 'Analyzing dispersive coupling strength and anharmonicity parameters.' },
              { icon: Layers, title: 'Cryogenic Interposers', text: 'Evaluating signal integrity from classical clusters into cryogenic stages.' },
              { icon: Shield, title: 'Noise Mitigation', text: 'Identifying dielectric loss and crosstalk sources before fabrication.' },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.title} className="glass-panel rounded-2xl p-5 space-y-2.5">
                  <Icon className="h-5 w-5 text-cyan-400" />
                  <h4 className="font-display font-bold text-white">{card.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{card.text}</p>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
