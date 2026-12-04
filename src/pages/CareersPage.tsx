import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  FileUp,
  Info,
  Loader2,
  Send,
} from 'lucide-react';
import { CAREER_PATHWAYS, COMPANY_INFO } from '../data/companyData';
import { submitCareerApplication } from '../lib/firebase';
import { NeuralNetwork3D } from '../components/three/NeuralNetwork3D';
import { PageHero, Reveal, SectionHeader } from '../components/ui/SectionComponents';

export function CareersPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [domain, setDomain] = useState(CAREER_PATHWAYS[0].domain);
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [experienceSummary, setExperienceSummary] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string; refId?: string } | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file && file.size > 5 * 1024 * 1024) {
      setFeedback({ ok: false, text: 'Resume file must be under 5 MB (PDF, DOC, or DOCX).' });
      setResumeFile(null);
      return;
    }
    setFeedback(null);
    setResumeFile(file);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFeedback({ ok: false, text: 'Please enter your full name and a valid email address.' });
      return;
    }
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await submitCareerApplication({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        domain,
        linkedinUrl: linkedinUrl.trim(),
        experienceSummary: experienceSummary.trim(),
        resumeFile,
      });
      setFeedback({ ok: true, text: res.message, refId: res.referenceId });
      setFullName('');
      setEmail('');
      setPhone('');
      setLinkedinUrl('');
      setExperienceSummary('');
      setResumeFile(null);
    } catch (err) {
      setFeedback({
        ok: false,
        text: err instanceof Error ? err.message : 'Unable to submit application right now.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHero
        eyebrow="Careers & Talent Network"
        title="Build the Next Generation of Quantum & AI Engineering"
        subtitle="Explore deep-tech career pathways in quantum algorithms, electromagnetic hardware simulation, autonomous AI agents, and post-quantum security."
        rightContent={<NeuralNetwork3D />}
      />

      {/* Transparent Current Requisitions Status (Never display fake vacancies) */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="glass-panel rounded-2xl p-6 border border-cyan-400/30 flex items-start gap-4">
            <Info className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-cyan-300">
                Current Openings Status
              </div>
              <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                TechworldQuantumAI does not list unverified or placeholder job vacancies. While no public fixed
                requisitions are currently posted, we welcome speculative profiles, research collaborations, and
                fellowship applications across the core engineering tracks below.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Engineering Tracks */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow="Engineering Disciplines"
              title="Quantum & AI Career Pathways"
              description="Skills and research backgrounds that align with TechworldQuantumAI’s R&D and enterprise programs."
            />
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {CAREER_PATHWAYS.map((path, idx) => (
              <Reveal key={path.domain} delay={idx * 0.06}>
                <div className="h-full glass-panel rounded-3xl p-7 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300">
                        <Briefcase className="h-3.5 w-3.5" />
                        {path.workModel}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">{path.domain}</h3>
                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">{path.focus}</p>
                  </div>
                  <div className="pt-4 border-t border-slate-800/80">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                      Key Competencies
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {path.skills.map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-1 rounded-md text-xs bg-slate-900/90 border border-slate-800 text-slate-300"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Application & Resume Upload Form */}
      <section className="py-20 border-t border-slate-800/80 bg-[#050A18]/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Reveal className="glass-panel rounded-3xl p-7 sm:p-10 border border-cyan-500/25">
            <div className="text-xs font-mono uppercase tracking-wider text-cyan-300">Talent Submission</div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
              Submit Your Profile &amp; Resume
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              Join our engineering &amp; research talent pool. Many AI roles support remote collaboration, while
              quantum hardware simulation and laboratory engagements may involve hybrid/on-site collaboration.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 ..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Primary Discipline *</label>
                  <select
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                  >
                    {CAREER_PATHWAYS.map((p) => (
                      <option key={p.domain} value={p.domain}>
                        {p.domain}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  LinkedIn / GitHub / Google Scholar Profile
                </label>
                <input
                  type="url"
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Experience &amp; Research Summary *
                </label>
                <textarea
                  rows={4}
                  required
                  value={experienceSummary}
                  onChange={(e) => setExperienceSummary(e.target.value)}
                  placeholder="Share your background in quantum algorithms, HFSS simulation, AI agents, RAG, or software engineering..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Resume / CV Upload (PDF, DOC, DOCX — max 5 MB)
                </label>
                <label className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-slate-900/80 border border-dashed border-slate-700 hover:border-cyan-400/60 cursor-pointer transition-colors">
                  <div className="flex items-center gap-3 text-sm text-slate-300 truncate">
                    <FileUp className="h-4 w-4 text-cyan-400 shrink-0" />
                    <span className="truncate">
                      {resumeFile ? resumeFile.name : 'Choose resume file...'}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-cyan-300 shrink-0">Browse</span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              {feedback && (
                <div
                  className={`p-4 rounded-xl text-xs flex items-start gap-2.5 ${
                    feedback.ok
                      ? 'bg-cyan-500/10 border border-cyan-400/30 text-cyan-200'
                      : 'bg-rose-500/10 border border-rose-400/30 text-rose-200'
                  }`}
                >
                  {feedback.ok ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-cyan-400" />
                  ) : (
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-400" />
                  )}
                  <div className="space-y-1">
                    <p>{feedback.text}</p>
                    {feedback.refId && <p className="font-mono text-[11px] opacity-80">Reference: {feedback.refId}</p>}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 disabled:opacity-60 transition-all cursor-pointer"
                >
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  {submitting ? 'Submitting Profile...' : 'Submit Application'}
                </button>
                <a
                  href={`mailto:${COMPANY_INFO.contact.email}?subject=Career%20Inquiry`}
                  className="text-xs text-slate-400 hover:text-cyan-300"
                >
                  Or email directly: {COMPANY_INFO.contact.email}
                </a>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
