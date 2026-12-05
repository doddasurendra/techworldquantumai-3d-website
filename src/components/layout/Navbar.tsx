import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Menu,
  X,
  Cpu,
  BrainCircuit,
  Radio,
  Network,
  ShieldCheck,
  HeartPulse,
  Truck,
  Signal,
  Landmark,
  Lock,
  Plane,
  FolderKanban,
  Briefcase,
  Building2,
  Handshake,
  Users,
  ArrowUpRight,
  Car,
  Sparkles,
  Newspaper,
  GraduationCap,
} from 'lucide-react';
import { BrandLogo } from '../ui/BrandLogo';

interface DropdownLink {
  label: string;
  desc: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
}

const DIVISIONS_LINKS: DropdownLink[] = [
  {
    label: 'Quantum Computing',
    desc: 'Hybrid QPU architectures, circuits & quantum R&D',
    to: '/technologies/quantum-computing',
    icon: Cpu,
  },
  {
    label: 'Artificial Intelligence',
    desc: 'Agentic AI, multi-agent systems & QuantumGPT',
    to: '/technologies/artificial-intelligence',
    icon: BrainCircuit,
  },
  {
    label: 'Telecommunications',
    desc: '4G/5G/6G networks, tower optimization & AI/QAOA',
    to: '/telecommunications',
    icon: Signal,
  },
  {
    label: 'Automotive',
    desc: 'EV digital twins, AI diagnostics & QUBO mobility',
    to: '/automotive',
    icon: Car,
  },
  {
    label: 'AI Content & Digital Solutions',
    desc: 'AI content automation, SEO, websites & chatbots',
    to: '/ai-content-digital',
    icon: Sparkles,
  },
  {
    label: 'Hardware Simulation',
    desc: 'HFSS & electromagnetic superconducting chip modeling',
    to: '/technologies/hardware-simulation',
    icon: Radio,
  },
  {
    label: 'Advanced Optimization',
    desc: 'QAOA, QUBO, VQE, Grover & Max-Cut optimization',
    to: '/technologies/quantum-algorithms',
    icon: Network,
  },
  {
    label: 'Post-Quantum Cryptography',
    desc: 'Quantum-safe encryption & BB84/E91 protocols',
    to: '/technologies/post-quantum-cryptography',
    icon: ShieldCheck,
  },
];

const SOLUTIONS_LINKS: DropdownLink[] = [
  {
    label: 'Telecommunications',
    desc: '4G/5G/6G optimization & autonomous network AI',
    to: '/telecommunications',
    icon: Signal,
  },
  {
    label: 'Automotive Technology',
    desc: 'EV battery analytics, diagnostics & digital twins',
    to: '/automotive',
    icon: Car,
  },
  {
    label: 'AI Content & Digital',
    desc: 'Enterprise AI writing, marketing & automation',
    to: '/ai-content-digital',
    icon: Sparkles,
  },
  {
    label: 'Healthcare & Medical',
    desc: 'VQE drug discovery, molecular simulation & RNA',
    to: '/solutions/healthcare',
    icon: HeartPulse,
  },
  {
    label: 'Logistics & Supply Chain',
    desc: 'QAOA routing, fleet dispatch & Max-Cut',
    to: '/solutions/logistics',
    icon: Truck,
  },
  {
    label: 'Financial Services',
    desc: 'Quantitative finance & portfolio modeling',
    to: '/solutions/finance',
    icon: Landmark,
  },
  {
    label: 'Cybersecurity',
    desc: 'Post-quantum security & quantum-safe networks',
    to: '/solutions/cybersecurity',
    icon: Lock,
  },
  {
    label: 'Avionics & Defense',
    desc: 'Deterministic validation & resilient comms',
    to: '/solutions/avionics-defense',
    icon: Plane,
  },
];

const COMPANY_WORK_LINKS: DropdownLink[] = [
  {
    label: 'Projects',
    desc: 'Applied R&D engineering across quantum, AI & telecom',
    to: '/projects',
    icon: FolderKanban,
  },
  {
    label: 'Portfolio',
    desc: 'Structured portfolio workflows & quantum case studies',
    to: '/portfolio',
    icon: Briefcase,
  },
  {
    label: 'Amaravati Quantum Valley',
    desc: 'Andhra Pradesh quantum innovation ecosystem context',
    to: '/amaravati-quantum-valley',
    icon: Building2,
  },
  {
    label: 'Collaborations',
    desc: 'KwantumG research collaboration & partnerships',
    to: '/collaborations',
    icon: Handshake,
  },
  {
    label: 'Our Team',
    desc: 'Executive technical leadership & research divisions',
    to: '/team',
    icon: Users,
  },
  {
    label: 'Careers',
    desc: 'Quantum, AI & Telecom engineering talent network',
    to: '/careers',
    icon: GraduationCap,
  },
  {
    label: 'News',
    desc: 'Breaking quantum computing, AI & telecom insights',
    to: '/news',
    icon: Newspaper,
  },
];

export function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header
      ref={navRef}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#03060E]/94 backdrop-blur-xl border-b border-slate-800/80 shadow-[0_12px_40px_rgba(0,0,0,0.68)]'
          : 'bg-gradient-to-b from-[#03060E]/96 via-[#03060E]/80 to-transparent border-b border-transparent'
      }`}
    >
      {/* Top Enterprise Quick-Access Strip */}
      <div className="hidden lg:block border-b border-slate-800/60 bg-[#040915]/95">
        <div className="max-w-7xl mx-auto px-6 h-8 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-4">
            <Link to="/technologies/quantum-computing" className="hover:text-cyan-300 transition-colors">
              Quantum Computing
            </Link>
            <Link to="/technologies/artificial-intelligence" className="hover:text-cyan-300 transition-colors">
              Artificial Intelligence
            </Link>
            <Link to="/telecommunications" className="text-cyan-300 hover:text-cyan-200 transition-colors">
              Telecommunications
            </Link>
            <Link to="/automotive" className="text-cyan-300 hover:text-cyan-200 transition-colors">
              Automotive
            </Link>
            <Link to="/ai-content-digital" className="text-violet-300 hover:text-violet-200 transition-colors">
              AI Content &amp; Digital
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/collaborations" className="hover:text-cyan-300 transition-colors">
              Collaborations
            </Link>
            <Link to="/team" className="hover:text-cyan-300 transition-colors">
              Our Team
            </Link>
            <Link to="/careers" className="hover:text-cyan-300 transition-colors">
              Careers
            </Link>
            <Link to="/news" className="hover:text-cyan-300 transition-colors">
              News
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[72px] lg:h-[82px] flex items-center justify-between gap-6">
        {/* Larger Prominent Official Company Logo & Red Brand Wordmark (Unrotated) */}
        <Link to="/" className="group shrink-0" aria-label="TechworldQuantumAI Home">
          <BrandLogo size="header" showText showTagline />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Primary Navigation">
          <Link
            to="/"
            className={`px-2.5 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive('/') ? 'text-cyan-300 bg-cyan-500/10' : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={`px-2.5 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive('/about') ? 'text-cyan-300 bg-cyan-500/10' : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            About Us
          </Link>

          {/* Divisions Dropdown (Quantum, AI, Telecom, Automotive, AI Content & Digital, Hardware, Optimization, PQC) */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('divisions')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'divisions' ? null : 'divisions')}
              aria-expanded={openMenu === 'divisions'}
              className={`flex items-center gap-1 px-2.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive('/technologies') ||
                isActive('/telecommunications') ||
                isActive('/automotive') ||
                isActive('/ai-content-digital')
                  ? 'text-cyan-300 bg-cyan-500/10'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Divisions
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openMenu === 'divisions' ? 'rotate-180 text-cyan-400' : ''
                }`}
              />
            </button>
            <AnimatePresence>
              {openMenu === 'divisions' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full pt-2 w-[540px] z-[80]"
                >
                  <div className="rounded-2xl p-3 bg-[#060D20]/98 backdrop-blur-2xl border border-cyan-500/30 shadow-[0_24px_64px_rgba(0,0,0,0.92)]">
                    <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.18em] text-cyan-400">
                      Core Technology &amp; Business Divisions
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 mt-1">
                      {DIVISIONS_LINKS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            className="flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-cyan-500/10 transition-colors group"
                          >
                            <div className="mt-0.5 h-8 w-8 rounded-lg bg-slate-900/90 border border-slate-700/80 flex items-center justify-center text-cyan-400 group-hover:border-cyan-400/50 shrink-0">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-white group-hover:text-cyan-300">
                                {item.label}
                              </div>
                              <div className="text-[11px] text-slate-400 leading-snug">{item.desc}</div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Direct Prominent Business Verticals */}
          <Link
            to="/telecommunications"
            className={`px-2.5 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive('/telecommunications')
                ? 'text-cyan-300 bg-cyan-500/15'
                : 'text-slate-200 hover:text-cyan-300 hover:bg-white/5'
            }`}
          >
            Telecom
          </Link>
          <Link
            to="/automotive"
            className={`px-2.5 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive('/automotive')
                ? 'text-cyan-300 bg-cyan-500/15'
                : 'text-slate-200 hover:text-cyan-300 hover:bg-white/5'
            }`}
          >
            Automotive
          </Link>
          <Link
            to="/ai-content-digital"
            className={`px-2.5 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive('/ai-content-digital')
                ? 'text-violet-300 bg-violet-500/15'
                : 'text-slate-200 hover:text-violet-300 hover:bg-white/5'
            }`}
          >
            AI Digital
          </Link>

          {/* Industry Solutions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('solutions')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'solutions' ? null : 'solutions')}
              aria-expanded={openMenu === 'solutions'}
              className={`flex items-center gap-1 px-2.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive('/solutions')
                  ? 'text-cyan-300 bg-cyan-500/10'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Solutions
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openMenu === 'solutions' ? 'rotate-180 text-cyan-400' : ''
                }`}
              />
            </button>
            <AnimatePresence>
              {openMenu === 'solutions' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 top-full pt-2 w-[500px] z-[80]"
                >
                  <div className="rounded-2xl p-3 bg-[#060D20]/98 backdrop-blur-2xl border border-cyan-500/30 shadow-[0_24px_64px_rgba(0,0,0,0.92)]">
                    <div className="flex items-center justify-between px-3 py-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-cyan-400">
                        Industry Solutions
                      </span>
                      <Link
                        to="/solutions"
                        className="text-xs text-cyan-300 hover:text-cyan-200 flex items-center gap-1"
                      >
                        All Industries <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 mt-1">
                      {SOLUTIONS_LINKS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            className="flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-blue-500/10 transition-colors group"
                          >
                            <div className="mt-0.5 h-8 w-8 rounded-lg bg-slate-900/90 border border-slate-700/80 flex items-center justify-center text-blue-400 group-hover:border-cyan-400/50 shrink-0">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-white group-hover:text-cyan-300">
                                {item.label}
                              </div>
                              <div className="text-[11px] text-slate-400 leading-snug">{item.desc}</div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/products"
            className={`px-2.5 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive('/products')
                ? 'text-cyan-300 bg-cyan-500/10'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            Products
          </Link>

          {/* Work & Company Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('work')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'work' ? null : 'work')}
              aria-expanded={openMenu === 'work'}
              className={`flex items-center gap-1 px-2.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive('/projects') ||
                isActive('/portfolio') ||
                isActive('/collaborations') ||
                isActive('/team') ||
                isActive('/careers') ||
                isActive('/news')
                  ? 'text-cyan-300 bg-cyan-500/10'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Company
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openMenu === 'work' ? 'rotate-180 text-cyan-400' : ''
                }`}
              />
            </button>
            <AnimatePresence>
              {openMenu === 'work' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 top-full pt-2 w-[380px] z-[80]"
                >
                  <div className="rounded-2xl p-3 bg-[#060D20]/98 backdrop-blur-2xl border border-violet-500/35 shadow-[0_24px_64px_rgba(0,0,0,0.92)]">
                    <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.18em] text-violet-300">
                      Projects, Portfolio &amp; Corporate
                    </div>
                    <div className="space-y-1 mt-1">
                      {COMPANY_WORK_LINKS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-violet-500/10 transition-colors group"
                          >
                            <div className="mt-0.5 h-8 w-8 rounded-lg bg-slate-900/90 border border-slate-700/80 flex items-center justify-center text-violet-400 group-hover:border-violet-400/50 shrink-0">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-white group-hover:text-cyan-300">
                                {item.label}
                              </div>
                              <div className="text-xs text-slate-400 leading-snug">{item.desc}</div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Desktop Right CTA */}
        <div className="hidden xl:flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#E52435] to-[#C8172A] hover:brightness-110 shadow-[0_0_24px_rgba(229,36,53,0.35)] transition-all"
          >
            Contact
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Tablet & Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="xl:hidden p-2 rounded-xl border border-slate-700/80 bg-slate-900/70 text-slate-200 hover:border-cyan-400/50"
          aria-label="Toggle Navigation Menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="xl:hidden overflow-hidden border-t border-slate-800 bg-[#040915]/98 backdrop-blur-2xl"
          >
            <div className="min-h-[calc(100vh-72px)] max-h-[calc(100vh-72px)] overflow-y-auto px-5 py-5 space-y-5">
              {/* Official Logo Header inside Mobile Menu */}
              <div className="pb-4 border-b border-slate-800/80 flex items-center justify-between">
                <BrandLogo size="md" showText showTagline />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Link to="/" className="px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-sm font-medium text-white">
                  Home
                </Link>
                <Link to="/about" className="px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-sm font-medium text-white">
                  About Us
                </Link>
                <Link to="/products" className="px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-sm font-medium text-white">
                  Products
                </Link>
                <Link to="/contact" className="px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-[#E52435] to-[#C8172A] text-sm font-semibold text-white text-center">
                  Contact Us
                </Link>
              </div>

              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 mb-2">
                  Major Business Divisions
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  {DIVISIONS_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-white/5 flex items-center justify-between"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-violet-400 mb-2">
                  Projects, Portfolio &amp; Corporate
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {COMPANY_WORK_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="px-3 py-2 rounded-lg text-sm text-slate-200 bg-slate-900/50 border border-slate-800/80"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
