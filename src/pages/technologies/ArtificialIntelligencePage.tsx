import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, BrainCircuit, CheckCircle2, Cpu, Database, Workflow } from 'lucide-react';
import { NeuralNetwork3D } from '../../components/three/NeuralNetwork3D';
import { CtaBanner, PageHero, Reveal, SectionHeader } from '../../components/ui/SectionComponents';

const AGENT_SCENARIOS = [
  {
    id: 'quantum-solver',
    name: 'Quantum Optimization Agents (QAOA & QUBO)',
    domain: 'Quantum-AI Integration',
    steps: [
      'Problem Ingestion Agent parses logistics, tower, or portfolio constraints into mathematical form.',
      'QUBO Formulation Agent maps objective penalties and binary decision variables.',
      'Variational Parameter Agent tunes QAOA angles (γ, β) iteratively to accelerate convergence.',
      'Validation Agent compares hybrid quantum output against classical baselines and reports KPIs.',
    ],
  },
  {
    id: 'telecom-mesh',
    name: 'Telecom Self-Healing Mesh Agents',
    domain: '5G / 4G Telecommunications',
    steps: [
      'Telemetry Monitor Agent tracks cell load, RF interference, and node latency continuously.',
      'Spectrum Allocation Agent redistributes frequency resources across congested towers.',
      'Routing Coordinator Agent executes dynamic traffic rerouting to bypass degraded links.',
      'Recovery Agent validates mesh stability and logs deterministic audit telemetry.',
    ],
  },
  {
    id: 'avionics-validation',
    name: 'Deterministic Avionics Validation Agents',
    domain: 'Avionics & Defense Communication',
    steps: [
      'Telemetry Ingestion Agent monitors flight-system sensor streams with strict rule checks.',
      'Fault Isolation Agent correlates multi-channel anomalies to pinpoint root subsystems.',
      'Control Validation Agent runs adaptive verification scenarios for flight control reliability.',
      'Compliance Reporter generates deterministic engineering audit summaries.',
    ],
  },
  {
    id: 'enterprise-ops',
    name: 'Enterprise Automation & RAG Agents',
    domain: 'Software QA, HR, Healthcare & E-Commerce',
    steps: [
      'QuantumGPT RAG Agent retrieves verified domain documentation and technical context.',
      'QA Automation Agent executes automated software testing suites and regression checks.',
      'HR Operations Agent streamlines resume screening and structured candidate workflows.',
      'Workflow Orchestrator (n8n / APIs) coordinates cross-departmental enterprise notifications.',
    ],
  },
];

export function ArtificialIntelligencePage() {
  const [selectedScenario, setSelectedScenario] = useState(AGENT_SCENARIOS[0]);

  return (
    <div>
      <PageHero
        eyebrow="Artificial Intelligence Division"
        title="Autonomous AI Agents, Multi-Agent Systems & QuantumGPT RAG"
        subtitle="Engineering intelligent, domain-adapted AI systems—from autonomous agents enhancing QAOA and QUBO quantum solvers to multi-agent automation across telecommunications, avionics, healthcare, and enterprise operations."
        rightContent={<NeuralNetwork3D />}
      >
        <Link
          to="/products/quantumgpt"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 hover:brightness-110 transition-all"
        >
          Explore QuantumGPT <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/contact?type=enterprise"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-200 glass-panel hover:border-violet-400/50 transition-all"
        >
          Enterprise AI Consultation
        </Link>
      </PageHero>

      {/* Core AI Pillars */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow="AI Engineering Capabilities"
              title="Enterprise-Grade Agentic & Generative AI"
              description="Built for reliability, domain grounding, and deep synergy with quantum optimization pipelines."
            />
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {[
              {
                icon: Bot,
                title: 'Agentic AI & Multi-Agent Systems',
                desc: 'Self-governing specialized agents coordinating across complex enterprise and industrial control problems in telecom, avionics, healthcare, defense, and e-commerce.',
              },
              {
                icon: Database,
                title: 'Generative AI & Technical RAG',
                desc: 'Domain-adapted Retrieval-Augmented Generation powering QuantumGPT for physical simulation datasets, quantum circuit syntax, and linear algebra workflows.',
              },
              {
                icon: Cpu,
                title: 'Quantum-AI Integration',
                desc: 'Autonomous AI agents specifically trained to enhance QAOA and QUBO combinatorial solvers, plus neural compilers translating algorithms to quantum pulses.',
              },
              {
                icon: Workflow,
                title: 'Enterprise Process Automation',
                desc: 'Intelligent automation pipelines for automated software testing, HR operations, resume screening, hospitality, real estate, and n8n workflow orchestration.',
              },
              {
                icon: BrainCircuit,
                title: 'Quantum Machine Learning (QML)',
                desc: 'Applied research across QSVM, Quantum Neural Networks (QNN), Variational Quantum Regression, and QCNN for remote sensing and forecasting.',
              },
              {
                icon: CheckCircle2,
                title: 'Real-Time Autonomous Diagnostics',
                desc: 'High-throughput neural pipelines engineered for rapid signal processing, industrial fault isolation, and intelligent operational chatbots.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="h-full glass-panel glass-panel-hover rounded-2xl p-6 space-y-3">
                    <div className="h-10 w-10 rounded-xl bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-300">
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

      {/* Interactive Multi-Agent Collaboration Architecture */}
      <section className="py-20 border-y border-slate-800/80 bg-[#050A18]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow="Multi-Agent Collaboration"
              title="How Specialized AI Agents Solve Enterprise Problems"
              description="Select an operational domain to inspect how autonomous agents coordinate from ingestion to validated execution."
            />
          </Reveal>

          <div className="mt-12 grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-3">
              {AGENT_SCENARIOS.map((sc) => {
                const active = selectedScenario.id === sc.id;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setSelectedScenario(sc)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                      active
                        ? 'glass-panel border-violet-400/60 shadow-[0_0_24px_rgba(139,92,246,0.18)]'
                        : 'bg-slate-900/45 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">{sc.domain}</div>
                    <div className={`font-display font-bold mt-1 ${active ? 'text-white' : 'text-slate-200'}`}>
                      {sc.name}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 glass-panel rounded-3xl p-7 sm:p-8 border border-violet-500/25 space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-violet-300">
                  Orchestration Pipeline // {selectedScenario.domain}
                </span>
                <h3 className="font-display text-2xl font-bold text-white mt-1">
                  {selectedScenario.name}
                </h3>
              </div>
              <div className="space-y-4">
                {selectedScenario.steps.map((step, i) => (
                  <div
                    key={step}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-slate-900/75 border border-slate-800/90"
                  >
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-500/20 to-violet-600/30 border border-cyan-400/30 flex items-center justify-center font-mono text-xs font-bold text-cyan-300 shrink-0">
                      0{i + 1}
                    </div>
                    <p className="text-sm text-slate-200 leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Deploy Multi-Agent AI & QuantumGPT in Your Organization"
        description="Work with TechworldQuantumAI to design autonomous AI workflows, domain-adapted RAG platforms, and Quantum-AI optimization pipelines."
      />
    </div>
  );
}
