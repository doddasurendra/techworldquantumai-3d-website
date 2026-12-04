import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { submitInquiry, type InquiryType } from '../lib/firebase';
import { QuantumProcessor3D } from '../components/three/QuantumProcessor3D';
import { BrandLogo, BrandName } from '../components/ui/BrandLogo';
import { PageHero, Reveal } from '../components/ui/SectionComponents';

const INQUIRY_TYPES: InquiryType[] = [
  'General Inquiry',
  'Enterprise Solutions Inquiry',
  'Technology Partnership Inquiry',
  'Product Demonstration Request',
  'Career Inquiry',
];

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const [inquiryType, setInquiryType] = useState<InquiryType>('General Inquiry');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [productOrTopic, setProductOrTopic] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; text: string; refId?: string; mode?: string } | null>(null);

  useEffect(() => {
    const typeParam = searchParams.get('type');
    const topicParam = searchParams.get('topic');
    if (typeParam === 'demo') setInquiryType('Product Demonstration Request');
    else if (typeParam === 'enterprise') setInquiryType('Enterprise Solutions Inquiry');
    else if (typeParam === 'partnership') setInquiryType('Technology Partnership Inquiry');
    else if (typeParam === 'career') setInquiryType('Career Inquiry');
    if (topicParam) setProductOrTopic(topicParam);
  }, [searchParams]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setResult({ ok: false, text: 'Please enter your full name (at least 2 characters).' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setResult({ ok: false, text: 'Please enter a valid email address.' });
      return;
    }
    if (message.trim().length < 10) {
      setResult({ ok: false, text: 'Please include a brief description of your inquiry (at least 10 characters).' });
      return;
    }

    setSubmitting(true);
    setResult(null);
    try {
      const res = await submitInquiry({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        organization: organization.trim(),
        inquiryType,
        productOrTopic: productOrTopic.trim(),
        message: message.trim(),
      });
      setResult({ ok: true, text: res.message, refId: res.referenceId, mode: res.mode });
      setName('');
      setEmail('');
      setPhone('');
      setOrganization('');
      setProductOrTopic('');
      setMessage('');
    } catch (err) {
      setResult({
        ok: false,
        text: err instanceof Error ? err.message : 'Unable to send inquiry. Please email Contact@techworldquantumai.com.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHero
        eyebrow="Contact & Business Inquiries"
        title="Let's Build the Future Together"
        subtitle="Connect with TechworldQuantumAI for enterprise quantum-AI solutions, product demonstrations of QuantumGPT, strategic technology partnerships, or technical inquiries."
        rightContent={<QuantumProcessor3D activeLayer="readout" />}
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10">
          {/* Verified Corporate Contact Details */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="glass-panel rounded-3xl p-7 space-y-6">
              <div className="flex items-center gap-4 pb-4 border-b border-slate-800/80">
                <BrandLogo size="lg" showText={false} />
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-cyan-300">Direct Channels</div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5">
                    <BrandName /> Corporate Desk
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">Tomorrow&apos;s Technology</p>
                </div>
              </div>

              <div className="space-y-4">
                <a
                  href={`mailto:${COMPANY_INFO.contact.email}`}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-slate-900/75 border border-slate-800 hover:border-cyan-400/40 transition-colors"
                >
                  <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Official Email</div>
                    <div className="font-semibold text-white break-all">{COMPANY_INFO.contact.email}</div>
                  </div>
                </a>

                <div className="p-4 rounded-2xl bg-slate-900/75 border border-slate-800 flex items-start gap-4">
                  <div className="h-10 w-10 rounded-xl bg-blue-500/10 border border-blue-400/30 flex items-center justify-center text-blue-400 shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs text-slate-400">Direct Phone Lines</div>
                    {COMPANY_INFO.contact.phones.map((ph) => (
                      <a
                        key={ph}
                        href={`tel:${ph.replace(/\s+/g, '')}`}
                        className="block font-semibold text-white hover:text-cyan-300 transition-colors"
                      >
                        {ph}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/75 border border-slate-800 flex items-start gap-4">
                  <div className="h-10 w-10 rounded-xl bg-violet-500/10 border border-violet-400/30 flex items-center justify-center text-violet-400 shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Regional Ecosystem</div>
                    <div className="font-semibold text-white">{COMPANY_INFO.contact.ecosystemRegion}</div>
                  </div>
                </div>

                <a
                  href={COMPANY_INFO.contact.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-2xl bg-slate-900/75 border border-slate-800 hover:border-cyan-400/40 transition-colors"
                >
                  <Youtube className="h-5 w-5 text-cyan-400" />
                  <span className="text-sm font-medium text-slate-200">
                    Official YouTube: @TechworldQuantumAI-n9s
                  </span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Enterprise Multi-Category Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7 glass-panel hologram-border rounded-3xl p-7 sm:p-9">
            <div className="text-xs font-mono uppercase tracking-wider text-cyan-300">Inquiry Routing</div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
              Submit a Business or Technical Inquiry
            </h2>

            {/* Inquiry Type Selector Pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {INQUIRY_TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setInquiryType(t)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    inquiryType === t
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                      : 'bg-slate-900/80 border border-slate-800 text-slate-300 hover:border-cyan-400/40'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter full name"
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
                    placeholder="name@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Organization / Company</label>
                  <input
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Enterprise, Government, or University"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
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
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Product, Technology, or Industry Topic
                </label>
                <input
                  type="text"
                  value={productOrTopic}
                  onChange={(e) => setProductOrTopic(e.target.value)}
                  placeholder="e.g., QuantumGPT Demo, HFSS Simulation, 5G Telecom Optimization"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Message *</label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share project goals, technical context, timeline, or demo requirements..."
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
                  <div className="space-y-1.5">
                    <p>{result.text}</p>
                    {result.refId && <p className="font-mono text-[11px] opacity-80">Reference ID: {result.refId}</p>}
                    {result.mode === 'mailto-fallback' && (
                      <a
                        href={`mailto:${COMPANY_INFO.contact.email}?subject=${encodeURIComponent(
                          `${inquiryType}${productOrTopic ? ` - ${productOrTopic}` : ''}`
                        )}`}
                        className="inline-block underline text-cyan-300"
                      >
                        Send directly via Email ({COMPANY_INFO.contact.email}) →
                      </a>
                    )}
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 disabled:opacity-60 transition-all cursor-pointer"
              >
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                {submitting ? 'Submitting Inquiry...' : `Submit ${inquiryType}`}
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
