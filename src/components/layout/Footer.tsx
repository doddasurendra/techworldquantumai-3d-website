import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight, CheckCircle2, Youtube, Shield } from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';
import { submitNewsletter } from '../../lib/firebase';

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      setFeedback('Please enter a valid corporate or personal email address.');
      return;
    }
    setStatus('loading');
    try {
      const res = await submitNewsletter(email.trim());
      setStatus('success');
      setFeedback(res.message);
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback('Unable to process subscription right now. Please try again.');
    }
  };

  return (
    <footer className="relative border-t border-slate-800/80 bg-[#02050C] pt-16 pb-10 overflow-hidden">
      <div className="absolute inset-0 quantum-grid-bg opacity-30 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Top Row: Brand + Newsletter */}
        <div className="grid lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-[#070E20] border border-cyan-400/40 flex items-center justify-center">
                <svg viewBox="0 0 40 40" className="h-6 w-6" aria-hidden="true">
                  <ellipse cx="20" cy="20" rx="14" ry="5.5" transform="rotate(30 20 20)" fill="none" stroke="#22D3EE" strokeWidth="1.6" />
                  <ellipse cx="20" cy="20" rx="14" ry="5.5" transform="rotate(-30 20 20)" fill="none" stroke="#3B82F6" strokeWidth="1.6" />
                  <ellipse cx="20" cy="20" rx="14" ry="5.5" transform="rotate(90 20 20)" fill="none" stroke="#8B5CF6" strokeWidth="1.6" />
                  <circle cx="20" cy="20" r="3.2" fill="#FFFFFF" />
                </svg>
              </div>
              <span className="font-display font-bold text-xl text-white">
                Techworld<span className="text-cyan-400">Quantum</span>
                <span className="text-violet-400">AI</span>
              </span>
            </Link>
            <p className="text-sm text-cyan-300/90 font-medium">{COMPANY_INFO.brandMessage}</p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Advanced technology and engineering company advancing Quantum Computing, Hardware Simulation (HFSS),
              Post-Quantum Cryptography, Autonomous AI Agents, and domain-adapted Generative AI solutions.
            </p>
            <div className="space-y-2 pt-2 text-sm text-slate-300">
              <a
                href={`mailto:${COMPANY_INFO.contact.email}`}
                className="flex items-center gap-2.5 hover:text-cyan-300 transition-colors"
              >
                <Mail className="h-4 w-4 text-cyan-400 shrink-0" />
                {COMPANY_INFO.contact.email}
              </a>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
                {COMPANY_INFO.contact.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-2 hover:text-cyan-300 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-blue-400 shrink-0" />
                    {phone}
                  </a>
                ))}
              </div>
              <div className="flex items-center gap-2.5 text-slate-400">
                <MapPin className="h-4 w-4 text-violet-400 shrink-0" />
                {COMPANY_INFO.contact.ecosystemRegion}
              </div>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-7 grid sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-cyan-400 mb-4">
                Technologies
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <Link to="/technologies/quantum-computing" className="hover:text-white transition-colors">
                    Quantum Computing
                  </Link>
                </li>
                <li>
                  <Link to="/technologies/artificial-intelligence" className="hover:text-white transition-colors">
                    Artificial Intelligence
                  </Link>
                </li>
                <li>
                  <Link to="/technologies/hardware-simulation" className="hover:text-white transition-colors">
                    Hardware Simulation (HFSS)
                  </Link>
                </li>
                <li>
                  <Link to="/technologies/quantum-algorithms" className="hover:text-white transition-colors">
                    Quantum Algorithms
                  </Link>
                </li>
                <li>
                  <Link to="/technologies/post-quantum-cryptography" className="hover:text-white transition-colors">
                    Post-Quantum Cryptography
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-blue-400 mb-4">
                Industry Solutions
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <Link to="/solutions/healthcare" className="hover:text-white transition-colors">
                    Healthcare &amp; Medical
                  </Link>
                </li>
                <li>
                  <Link to="/solutions/logistics" className="hover:text-white transition-colors">
                    Logistics &amp; Supply Chain
                  </Link>
                </li>
                <li>
                  <Link to="/solutions/telecommunications" className="hover:text-white transition-colors">
                    Telecommunications (5G/4G)
                  </Link>
                </li>
                <li>
                  <Link to="/solutions/finance" className="hover:text-white transition-colors">
                    Financial Services
                  </Link>
                </li>
                <li>
                  <Link to="/solutions/cybersecurity" className="hover:text-white transition-colors">
                    Cybersecurity
                  </Link>
                </li>
                <li>
                  <Link to="/solutions/avionics-defense" className="hover:text-white transition-colors">
                    Avionics &amp; Defense
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-violet-400 mb-4">
                Enterprise
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/products" className="hover:text-white transition-colors">
                    Products &amp; QuantumGPT
                  </Link>
                </li>
                <li>
                  <Link to="/projects" className="hover:text-white transition-colors">
                    Projects &amp; Portfolio
                  </Link>
                </li>
                <li>
                  <Link to="/amaravati-quantum-valley" className="hover:text-white transition-colors">
                    Amaravati Quantum Valley
                  </Link>
                </li>
                <li>
                  <Link to="/collaborations" className="hover:text-white transition-colors">
                    Collaborations
                  </Link>
                </li>
                <li>
                  <Link to="/team" className="hover:text-white transition-colors">
                    Our Team
                  </Link>
                </li>
                <li>
                  <Link to="/news" className="hover:text-white transition-colors">
                    Technology News
                  </Link>
                </li>
                <li>
                  <Link to="/careers" className="hover:text-white transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Briefing Subscription Strip */}
        <div className="py-8 border-b border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h4 className="font-display font-semibold text-white text-base">
              Quantum &amp; AI Technology Briefings
            </h4>
            <p className="text-xs text-slate-400 mt-1">
              Receive verified R&amp;D updates, algorithmic insights, and quantum ecosystem developments.
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="w-full md:w-auto flex flex-col sm:flex-row gap-2.5">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter work email"
              aria-label="Email address for newsletter"
              className="w-full sm:w-72 px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 disabled:opacity-60 transition-all cursor-pointer"
            >
              {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
        {feedback && (
          <div
            className={`mt-4 text-xs flex items-center gap-2 ${
              status === 'success' ? 'text-cyan-300' : 'text-rose-400'
            }`}
          >
            {status === 'success' && <CheckCircle2 className="h-4 w-4" />}
            {feedback}
          </div>
        )}

        {/* Bottom Copyright & Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} TechworldQuantumAI. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a
              href={COMPANY_INFO.contact.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-cyan-300 transition-colors"
            >
              <Youtube className="h-4 w-4" />
              YouTube
            </a>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-300 transition-colors"
            >
              <Shield className="h-3.5 w-3.5" />
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
