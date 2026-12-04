import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FlaskConical, Play, RotateCcw, Sparkles } from 'lucide-react';
import { DomainVisual3D } from '../../components/three/DomainVisual3D';
import { CtaBanner, PageHero, Reveal, SectionHeader } from '../../components/ui/SectionComponents';

const MAX_CUT_NODES = [
  { id: 0, label: 'N0', x: 70, y: 75 },
  { id: 1, label: 'N1', x: 220, y: 45 },
  { id: 2, label: 'N2', x: 350, y: 95 },
  { id: 3, label: 'N3', x: 105, y: 215 },
  { id: 4, label: 'N4', x: 245, y: 235 },
  { id: 5, label: 'N5', x: 365, y: 210 },
];

const MAX_CUT_EDGES: [number, number][] = [
  [0, 1],
  [0, 3],
  [1, 2],
  [1, 3],
  [1, 4],
  [2, 4],
  [2, 5],
  [3, 4],
  [4, 5],
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Problem Definition',
    desc: 'Identify high-complexity enterprise problems such as logistics routing, cellular tower interference, portfolio allocation, or molecular energy.',
  },
  {
    step: '02',
    title: 'Mathematical Formulation (QUBO / Ising)',
    desc: 'Encode decision variables and constraints into a QUBO matrix Q or Ising cost Hamiltonian H_C acting on Pauli-Z operators.',
  },
  {
    step: '03',
    title: 'Quantum Circuit Construction',
    desc: 'Build parameterized variational circuits (QAOA alternating cost/mixer layers, VQE ansatz, or Grover oracle & diffusion operators).',
  },
  {
    step: '04',
    title: 'Hybrid Optimization Loop',
    desc: 'Classical optimizers and autonomous AI agents iteratively update circuit parameters (γ, β, θ) to minimize expectation energy ⟨ψ|H|ψ⟩.',
  },
  {
    step: '05',
    title: 'Measurement & Result Interpretation',
    desc: 'Sample bitstrings from the optimized quantum state and decode high-probability solutions into actionable industrial decisions.',
  },
];

export function QuantumAlgorithmsPage() {
  // Interactive Demonstration 1: Max-Cut / QAOA Cost Hamiltonian Explorer
  const [spins, setSpins] = useState<number[]>([1, -1, 1, -1, 1, -1]);

  const cutCount = useMemo(
    () => MAX_CUT_EDGES.filter(([u, v]) => spins[u] !== spins[v]).length,
    [spins]
  );

  // Brute-force exact maximum cut for this 6-node demo graph (for comparison)
  const exactBest = useMemo(() => {
    let bestCut = -1;
    let bestAssign = [1, -1, 1, -1, 1, -1];
    for (let mask = 0; mask < 64; mask++) {
      const candidate = Array.from({ length: 6 }, (_, i) => ((mask >> i) & 1 ? 1 : -1));
      const c = MAX_CUT_EDGES.filter(([u, v]) => candidate[u] !== candidate[v]).length;
      if (c > bestCut) {
        bestCut = c;
        bestAssign = candidate;
      }
    }
    return { bestCut, bestAssign };
  }, []);

  const toggleNode = (idx: number) => {
    setSpins((prev) => prev.map((v, i) => (i === idx ? -v : v)));
  };

  // Interactive Demonstration 2: Grover's Algorithm Exact Probability Formula
  const [groverQubits, setGroverQubits] = useState<number>(4);
  const [groverIter, setGroverIter] = useState<number>(3);

  const groverMetrics = useMemo(() => {
    const N = Math.pow(2, groverQubits);
    const theta = Math.asin(1 / Math.sqrt(N));
    const optimalK = Math.max(1, Math.round((Math.PI / 4) * Math.sqrt(N) - 0.5));
    const probability = Math.pow(Math.sin((2 * groverIter + 1) * theta), 2);
    return { N, optimalK, probability };
  }, [groverQubits, groverIter]);

  return (
    <div>
      <PageHero
        eyebrow="Quantum Algorithms & Optimization"
        title="QAOA, QUBO, VQE, Grover & Combinatorial Optimization"
        subtitle="Translating complex industrial optimization, molecular simulation, and unstructured search problems into rigorous quantum mathematical formulations and hybrid execution workflows."
        rightContent={<DomainVisual3D mode="routing" />}
      >
        <a
          href="#interactive-demos"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 transition-all"
        >
          Try Interactive Demos <ArrowRight className="h-4 w-4" />
        </a>
        <Link
          to="/solutions/logistics"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-200 glass-panel hover:border-cyan-400/50 transition-all"
        >
          Logistics Applications
        </Link>
      </PageHero>

      {/* 5-Stage End-to-End Quantum Optimization Workflow */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow="Engineering Pipeline"
              title="From Business Problem to Quantum Result Interpretation"
              description="A disciplined five-stage methodology uniting mathematical optimization, parameterized circuits, and AI-guided hybrid execution."
            />
          </Reveal>

          <div className="grid md:grid-cols-5 gap-4 mt-12">
            {WORKFLOW_STEPS.map((wf, idx) => (
              <Reveal key={wf.step} delay={idx * 0.06}>
                <div className="h-full glass-panel rounded-2xl p-5 flex flex-col justify-between">
                  <div>
                    <div className="font-mono text-xs text-cyan-300 mb-3">STEP {wf.step}</div>
                    <h3 className="font-display font-bold text-white text-base">{wf.title}</h3>
                    <p className="mt-2 text-xs text-slate-400 leading-relaxed">{wf.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core Algorithmic Capabilities Cards */}
      <section className="py-20 border-y border-slate-800/80 bg-[#050A18]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow="Mathematical Foundations"
              title="Core Quantum Optimization & Search Primitives"
              description="Real mathematical formulations powering TechworldQuantumAI’s R&D across healthcare, logistics, telecom, and finance."
            />
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {[
              {
                name: 'QAOA (Quantum Approximate Optimization Algorithm)',
                formula: 'U(γ, β) = ∏ exp(-iβ_p H_M) exp(-iγ_p H_C)',
                desc: 'Alternates problem cost and mixer Hamiltonians in a hybrid loop—enhanced by TechworldQuantumAI’s autonomous AI agents for logistics and telecom.',
              },
              {
                name: 'QUBO (Quadratic Unconstrained Binary Optimization)',
                formula: 'min xᵀ Q x,  x ∈ {0, 1}ⁿ',
                desc: 'Universal mathematical encoding converting vehicle routing, cellular tower placement, and portfolio selection into quantum-compatible Hamiltonians.',
              },
              {
                name: 'VQE (Variational Quantum Eigensolver)',
                formula: 'E₀ ≤ ⟨ψ(θ)| H_mol |ψ(θ)⟩',
                desc: 'Applies the Rayleigh-Ritz variational principle to estimate molecular ground-state energies for quantum drug discovery and chemistry.',
              },
              {
                name: "Grover's Search Algorithm",
                formula: 'O(√N) oracle queries vs. O(N) classical',
                desc: 'Iterative amplitude amplification accelerating unstructured database search—researched for chemical compound screening.',
              },
              {
                name: 'Max-Cut Graph Partitioning',
                formula: 'C(z) = ½ ∑_{(i,j)∈E} (1 − z_i z_j),  z_i ∈ {-1, +1}',
                desc: 'Partitions weighted graphs into balanced subsets to isolate bottlenecks in logistics networks and cluster telecom regions.',
              },
              {
                name: 'Combinatorial Hybrid Solvers',
                formula: 'AI-Agent Guided Parameter Optimization',
                desc: 'Integrates IBM Qiskit simulation workflows with classical optimizers and autonomous AI agents to improve convergence stability.',
              },
            ].map((alg, idx) => (
              <Reveal key={alg.name} delay={idx * 0.05}>
                <div className="h-full glass-panel rounded-2xl p-6 space-y-3">
                  <h3 className="font-display font-bold text-lg text-white">{alg.name}</h3>
                  <div className="px-3 py-2 rounded-xl bg-[#03060E]/90 border border-cyan-500/20 font-mono text-xs text-cyan-300 overflow-x-auto">
                    {alg.formula}
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">{alg.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Mathematical Demonstrations */}
      <section id="interactive-demos" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <SectionHeader
                eyebrow="Interactive Demonstrations"
                title="Live Quantum Algorithm Simulators"
                description="Explore real mathematical mechanics of Max-Cut / QAOA partitioning and Grover’s amplitude amplification directly in your browser."
              />
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-200 text-xs">
                <FlaskConical className="h-4 w-4 shrink-0" />
                <span>Simulated Educational Demonstrations — Not Proprietary Company Research Benchmarks</span>
              </div>
            </div>
          </Reveal>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Demo 1: Max-Cut / QAOA Partitioning */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5 border border-cyan-500/25">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
                    Simulated Demo 01 // QAOA &amp; Max-Cut
                  </span>
                  <h3 className="font-display text-xl font-bold text-white mt-1">
                    Interactive Max-Cut Cost Hamiltonian Explorer
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-cyan-500/15 border border-cyan-400/30 font-mono text-xs text-cyan-200">
                  Cut: {cutCount} / {MAX_CUT_EDGES.length}
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Click any node below to flip its Ising spin z_i ∈ {'{-1, +1}'} (cyan vs. violet partition).
                Highlighted blue edges cross the cut and contribute +1 to the Max-Cut objective C(z).
              </p>

              <div className="rounded-2xl bg-[#03060E]/90 border border-slate-800 p-4">
                <svg viewBox="0 0 430 280" className="w-full h-56 select-none">
                  {MAX_CUT_EDGES.map(([u, v], idx) => {
                    const isCut = spins[u] !== spins[v];
                    return (
                      <line
                        key={idx}
                        x1={MAX_CUT_NODES[u].x}
                        y1={MAX_CUT_NODES[u].y}
                        x2={MAX_CUT_NODES[v].x}
                        y2={MAX_CUT_NODES[v].y}
                        stroke={isCut ? '#22D3EE' : '#334155'}
                        strokeWidth={isCut ? 3 : 1.5}
                        strokeDasharray={isCut ? undefined : '5 4'}
                      />
                    );
                  })}
                  {MAX_CUT_NODES.map((node, i) => {
                    const isPos = spins[i] === 1;
                    return (
                      <g
                        key={node.id}
                        onClick={() => toggleNode(i)}
                        className="cursor-pointer"
                      >
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={22}
                          fill={isPos ? '#083344' : '#2E1065'}
                          stroke={isPos ? '#22D3EE' : '#A78BFA'}
                          strokeWidth={2.5}
                        />
                        <text
                          x={node.x}
                          y={node.y + 4}
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize="12"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs font-mono text-slate-300">
                  State: |{spins.map((s) => (s === 1 ? '0' : '1')).join('')}⟩ · Exact Max-Cut = {exactBest.bestCut}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSpins(exactBest.bestAssign)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5" /> Find Optimal Cut
                  </button>
                  <button
                    type="button"
                    onClick={() => setSpins([1, 1, 1, 1, 1, 1])}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 bg-slate-900 border border-slate-700 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Reset
                  </button>
                </div>
              </div>
            </div>

            {/* Demo 2: Grover Amplitude Amplification */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5 border border-violet-500/25 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-violet-300">
                      Simulated Demo 02 // Grover Search
                    </span>
                    <h3 className="font-display text-xl font-bold text-white mt-1">
                      Grover Amplitude Amplification Simulator
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-violet-500/15 border border-violet-400/30 font-mono text-xs text-violet-200">
                    N = {groverMetrics.N} states
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Adjust the register size n and number of Grover iterations k to observe exact theoretical
                  target-state measurement probability P(k) = sin²((2k + 1)θ), where sin(θ) = 1/√N.
                </p>

                <div className="space-y-4 pt-2">
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-slate-300">Qubits (n)</span>
                      <span className="font-mono text-cyan-300">{groverQubits} qubits ({groverMetrics.N} basis states)</span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={6}
                      value={groverQubits}
                      onChange={(e) => {
                        const nextQ = Number(e.target.value);
                        setGroverQubits(nextQ);
                        const nextOpt = Math.max(1, Math.round((Math.PI / 4) * Math.sqrt(Math.pow(2, nextQ)) - 0.5));
                        setGroverIter(nextOpt);
                      }}
                      className="w-full accent-cyan-400"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-slate-300">Grover Iterations (k)</span>
                      <span className="font-mono text-violet-300">
                        k = {groverIter} (Optimal ≈ {groverMetrics.optimalK})
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={10}
                      value={groverIter}
                      onChange={(e) => setGroverIter(Number(e.target.value))}
                      className="w-full accent-violet-400"
                    />
                  </div>
                </div>

                {/* Probability Gauge */}
                <div className="p-5 rounded-2xl bg-[#03060E]/90 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">Marked State Measurement Probability</span>
                    <span className="font-mono text-lg font-bold text-cyan-300">
                      {(groverMetrics.probability * 100).toFixed(2)}%
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 transition-all duration-300"
                      style={{ width: `${Math.min(100, groverMetrics.probability * 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] font-mono text-slate-400">
                    <span>Classical 1-query chance: {(100 / groverMetrics.N).toFixed(2)}%</span>
                    <span>Notice over-rotation when k &gt; {groverMetrics.optimalK}!</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-slate-400 inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-violet-400" />
                  Exact analytical statevector model
                </span>
                <button
                  type="button"
                  onClick={() => setGroverIter(groverMetrics.optimalK)}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-violet-600 to-blue-600 cursor-pointer"
                >
                  Jump to Optimal k = {groverMetrics.optimalK}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
