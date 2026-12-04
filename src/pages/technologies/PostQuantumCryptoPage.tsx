import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, KeyRound, Lock, Radio, ShieldCheck } from 'lucide-react';
import { DomainVisual3D } from '../../components/three/DomainVisual3D';
import { CtaBanner, PageHero, Reveal, SectionHeader } from '../../components/ui/SectionComponents';

export function PostQuantumCryptoPage() {
  return (
    <div>
      <PageHero
        eyebrow="Post-Quantum Cryptography"
        title="Quantum-Safe Security & Quantum Communication Protocols"
        subtitle="Engineering Post-Quantum Cryptography (PQC) research, BB84/B92/E91 quantum key distribution modeling, and AI-augmented defense for telecommunications, satellite links, and enterprise infrastructure."
        rightContent={<DomainVisual3D mode="crypto" />}
      >
        <Link
          to="/solutions/cybersecurity"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 transition-all"
        >
          Cybersecurity Solutions <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/contact?type=enterprise"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-200 glass-panel hover:border-cyan-400/50 transition-all"
        >
          Request Security Briefing
        </Link>
      </PageHero>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow="Layered Quantum Defense"
              title="Securing Critical Channels Against Quantum Threats"
              description="Combining mathematical post-quantum encryption, physics-based quantum key distribution, and AI anomaly detection."
            />
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              {
                icon: ShieldCheck,
                title: 'Post-Quantum Algorithms',
                desc: 'Evaluating quantum-resistant cryptographic schemes engineered to withstand Shor’s factoring and discrete-log attacks.',
              },
              {
                icon: KeyRound,
                title: 'QKD Protocols (BB84 / B92 / E91)',
                desc: 'Protocol research and simulation leveraging quantum superposition and entanglement to detect eavesdropping on optical channels.',
              },
              {
                icon: Radio,
                title: 'Satellite & Telecom Hardening',
                desc: 'Quantum-secured satellite links and AI-driven signal optimization protecting high-value telecommunication backhaul.',
              },
              {
                icon: Lock,
                title: 'Hybrid Quantum-AI Defense',
                desc: 'Pairing quantum-safe encryption layers with autonomous AI anomaly detection for proactive cyber threat mitigation.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="h-full glass-panel rounded-2xl p-6 space-y-3">
                    <div className="h-10 w-10 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-cyan-300">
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

      <section className="py-20 border-y border-slate-800/80 bg-[#050A18]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8">
          <Reveal className="glass-panel rounded-3xl p-8 space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-cyan-300">Protocol Research</div>
            <h3 className="font-display text-2xl font-bold text-white">Quantum Communication Primitives</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              {[
                'BB84: Prepare-and-measure polarized photon key exchange with eavesdropper detection',
                'B92: Two non-orthogonal quantum state key distribution protocol analysis',
                'E91: Entanglement-based key distribution utilizing Bell-inequality verification',
                'Quantum Teleportation & Superdense Coding: Quantum state transfer modeling',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="glass-panel rounded-3xl p-8 space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-violet-300">Enterprise Readiness</div>
            <h3 className="font-display text-2xl font-bold text-white">Transitioning to Quantum-Safe Infrastructure</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Organizations operating long-retention data in government, banking, healthcare, telecom, and defense
              cannot wait until large-scale fault-tolerant QPUs arrive. TechworldQuantumAI supports cryptographic
              assessment, PQC architecture R&amp;D, and AI-augmented network security engineering.
            </p>
            <div className="pt-2">
              <Link
                to="/projects/post-quantum-cryptography-secure-comms"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200"
              >
                Explore Cryptography R&amp;D Project <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
