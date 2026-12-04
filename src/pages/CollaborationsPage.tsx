import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  BookOpen,
  Building2,
  CheckCircle2,
  ExternalLink,
  Handshake,
  Loader2,
  Send,
} from 'lucide-react';
import { COMPANY_INFO, VERIFIED_PARTNERSHIPS } from '../data/companyData';
import { submitInquiry } from '../lib/firebase';
import { NeuralNetwork3D } from '../components/three/NeuralNetwork3D';
import { PageHero, Reveal, SectionHeader } from '../components/ui/SectionComponents';

export function CollaborationsPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [focus, setFocus] = useState('Enterprise Partnership');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; text: string; refId?: string; mode?: string } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.trim().length < 10) {
      setResult({
        ok: false,
        text: 'Please provide your name, a valid email address, and at least 10 characters describing your partnership inquiry.',
      });
      return;
    }

    setSubmitting(true);
    setResult(null);
    try {
      const res = await submitInquiry({
        name: name.trim(),
        email: email.trim(),
        organization: organization.trim(),
        inquiryType: 'Technology Partnership Inquiry',
        productOrTopic: focus,
        message: message.trim(),
      });
      setResult({ ok: true, text: res.message, refId: res.referenceId, mode: res.mode });
      setName('');
      setEmail('');
      setOrganization('');
      setMessage('');
    } catch (err) {
      setResult({
        ok: false,
        text: err instanceof Error ? err.message : 'Unable to submit partnership inquiry right now.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHero
        eyebrow="Collaborations & Partnerships"
        title="Strategic Technology & Research Partnerships"
        subtitle="Advancing quantum research, published scientific studies, and enterprise technology integration through verified academic and industrial collaborations."
        rightContent={<NeuralNetwork3D />}
      />

      {/* Verified Partner Highlight: KwantumG */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <Reveal>
            <SectionHeader
              eyebrow="Verified Collaboration"
              title="Active Research & Technology Partnership"
              description="We publish only verified collaborations and research milestones documented by TechworldQuantumAI."
            />
          </Reveal>

          <div className="grid lg:grid-cols-12 gap-8">
            <Reveal className="lg:col-span-5 glass-panel hologram-border rounded-3xl p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono uppercase">
                  <Handshake className="h-3.5 w-3.5" /> Verified Partner
                </div>
                <h2 className="font-display text-3xl font-bold text-white">
                  {VERIFIED_PARTNERSHIPS.primaryPartner.name}
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {VERIFIED_PARTNERSHIPS.primaryPartner.description}
                </p>
                <a
                  href={VERIFIED_PARTNERSHIPS.primaryPartner.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200"
                >
                  Visit www.kwantumg.com <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              <div className="pt-5 border-t border-slate-800/80 space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-violet-300">
                  Documented Engagements &amp; MOUs
                </div>
                <div className="space-y-2">
                  {VERIFIED_PARTNERSHIPS.listedEngagements.map((eng) => (
                    <div key={eng.name} className="p-3 rounded-xl bg-slate-900/75 border border-slate-800 flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-white">{eng.name}</span>
                      <span className="text-[11px] text-slate-400">{eng.type}</span>
                    </div>
                  ))}
                  <div className="p-3 rounded-xl bg-cyan-500/5 border border-cyan-500/20 text-xs text-cyan-200">
                    Academic MOUs: {VERIFIED_PARTNERSHIPS.academicMousSummary}
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7 glass-panel rounded-3xl p-8 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300">
                <BookOpen className="h-4 w-4" /> Published Research Papers
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                Collaborative Scientific Publications
              </h3>
              <div className="space-y-4">
                {VERIFIED_PARTNERSHIPS.publishedPapers.map((paper, i) => (
                  <div
                    key={paper.title}
                    className="p-5 rounded-2xl bg-slate-900/75 border border-slate-800 hover:border-cyan-500/30 transition-colors"
                  >
                    <div className="flex items-center gap-2 text-[11px] font-mono text-cyan-300 mb-1.5">
                      <span>PAPER 0{i + 1}</span>
                      <span>·</span>
                      <span>{paper.domain}</span>
                    </div>
                    <h4 className="font-display font-semibold text-white text-base leading-snug">
                      {paper.title}
                    </h4>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Partnership Opportunities + Inquiry Form */}
      <section className="py-20 border-t border-slate-800/80 bg-[#050A18]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-5 space-y-6">
            <SectionHeader
              eyebrow="Partner With Us"
              title="Collaboration Models"
              description="We partner with enterprises, government bodies, research labs, and universities to advance quantum-AI engineering."
            />
            <div className="space-y-3">
              {[
                { title: 'Enterprise Partnerships', desc: 'Co-developing quantum optimization, PQC security, and autonomous AI workflows.' },
                { title: 'Research Collaborations', desc: 'Joint R&D publications, HFSS simulation studies, and variational algorithm testing.' },
                { title: 'Technology Integration', desc: 'Embedding QuantumGPT RAG and multi-agent systems into existing enterprise stacks.' },
                { title: 'Industry & Academic Innovation', desc: 'Institutional MOUs, technical enablement, and Quantum Valley ecosystem programs.' },
              ].map((m) => (
                <div key={m.title} className="glass-panel rounded-2xl p-4 flex items-start gap-3">
                  <Building2 className="h-4 w-4 text-cyan-400 shrink-0 mt-1" />
                  <div>
                    <div className="font-display font-bold text-white text-sm">{m.title}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{m.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 glass-panel rounded-3xl p-7 sm:p-9 border border-cyan-500/20">
            <h3 className="font-display text-2xl font-bold text-white">Partnership Inquiry Form</h3>
            <p className="text-sm text-slate-400 mt-1">
              Submit your organization’s collaboration proposal directly to TechworldQuantumAI.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Work Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@organization.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Organization / Institution</label>
                  <input
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Company, University, or Research Lab"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Collaboration Track</label>
                  <select
                    value={focus}
                    onChange={(e) => setFocus(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option>Enterprise Partnership</option>
                    <option>Research Collaboration</option>
                    <option>Technology Integration</option>
                    <option>Academic / University MOU</option>
                    <option>Strategic Investment / Advisory</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Proposal Summary *</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your target technology domain, research goals, or integration scope..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              {result && (
                <div
                  className={`p-4 rounded-xl text-xs flex items-start gap-2.5 ${
                    result.ok
                      ? 'bg-cyan-500/10 border border-cyan-400/30 text-cyan-200'
                      : 'bg-rose-500/10 border border-rose-400/30 text-rose-200'
                  }`}
                >
                  {result.ok ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-cyan-400" />
                  ) : (
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-400" />
                  )}
                  <div className="space-y-1">
                    <p>{result.text}</p>
                    {result.refId && <p className="font-mono text-[11px] opacity-80">Reference ID: {result.refId}</p>}
                    {result.mode === 'mailto-fallback' && (
                      <a
                        href={`mailto:${COMPANY_INFO.contact.email}?subject=${encodeURIComponent(`Partnership Inquiry: ${focus}`)}`}
                        className="inline-block underline text-cyan-300"
                      >
                        Email {COMPANY_INFO.contact.email} directly →
                      </a>
                    )}
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 disabled:opacity-60 transition-all cursor-pointer"
              >
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                {submitting ? 'Submitting Proposal...' : 'Submit Partnership Inquiry'}
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
