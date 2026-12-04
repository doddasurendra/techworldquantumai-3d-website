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
} from 'lucide-react';
import { BrandLogo } from '../ui/BrandLogo';

interface DropdownLink {
  label: string;
  desc: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TECHNOLOGIES_LINKS: DropdownLink[] = [
  {
    label: 'Quantum Computing',
    desc: 'Hybrid QPU architectures, circuits & quantum R&D',
    to: '/technologies/quantum-computing',
    icon: Cpu,
  },
  {
    label: 'Artificial Intelligence',
    desc: 'Agentic AI, multi-agent systems & Quantum-AI',
    to: '/technologies/artificial-intelligence',
    icon: BrainCircuit,
  },
  {
    label: 'Telecommunications',
    desc: '4G/5G/6G optimization, tower placement & AI/QAOA networks',
    to: '/telecommunications',
    icon: Signal,
  },
  {
    label: 'Hardware Simulation',
    desc: 'HFSS & electromagnetic superconducting chip modeling',
    to: '/technologies/hardware-simulation',
    icon: Radio,
  },
  {
    label: 'Quantum Algorithms',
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
    desc: '4G/5G/6G networks, tower optimization & autonomous AI',
    to: '/telecommunications',
    icon: Signal,
  },
  {
    label: 'Healthcare & Medical',
    desc: 'VQE drug discovery, molecular simulation & RNA modeling',
    to: '/solutions/healthcare',
    icon: HeartPulse,
  },
  {
    label: 'Logistics & Supply Chain',
    desc: 'QAOA routing, fleet dispatch & Max-Cut optimization',
    to: '/solutions/logistics',
    icon: Truck,
  },
  {
    label: 'Financial Services',
    desc: 'Quantitative finance & quantum portfolio modeling',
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
    desc: 'Deterministic validation & resilient communications',
    to: '/solutions/avionics-defense',
    icon: Plane,
  },
];

const ECOSYSTEM_LINKS: DropdownLink[] = [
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
    desc: 'KwantumG research collaboration & strategic partnerships',
    to: '/collaborations',
    icon: Handshake,
  },
  {
    label: 'Our Team',
    desc: 'Executive technical leadership & research divisions',
    to: '/team',
    icon: Users,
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
          ? 'bg-[#03060E]/92 backdrop-blur-xl border-b border-slate-800/80 shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
          : 'bg-gradient-to-b from-[#03060E]/95 via-[#03060E]/75 to-transparent border-b border-transparent'
      }`}
    >
      {/* Subtle Top Enterprise Utility Strip */}
      <div className="hidden lg:block border-b border-slate-800/60 bg-[#040915]/90">
        <div className="max-w-7xl mx-auto px-6 h-8 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="tracking-wide uppercase font-medium text-slate-300">
              Tomorrow&apos;s Technology · Quantum Computing · Artificial Intelligence · Telecommunications
            </span>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/amaravati-quantum-valley" className="hover:text-cyan-300 transition-colors">
              Amaravati Quantum Valley
            </Link>
            <Link to="/collaborations" className="hover:text-cyan-300 transition-colors">
              Collaborations
            </Link>
            <Link to="/team" className="hover:text-cyan-300 transition-colors">
              Our Team
            </Link>
            <Link to="/careers" className="hover:text-cyan-300 transition-colors">
              Careers
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 lg:h-[74px] flex items-center justify-between gap-3">
        {/* Official Company Brand Logo */}
        <Link to="/" className="group shrink-0" aria-label="TechworldQuantumAI Home">
          <BrandLogo size="md" showText showTagline />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-0.5" aria-label="Primary Navigation">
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
            About
          </Link>

          {/* Technologies & Solutions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('technologies')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'technologies' ? null : 'technologies')}
              aria-expanded={openMenu === 'technologies'}
              className={`flex items-center gap-1 px-2.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive('/technologies')
                  ? 'text-cyan-300 bg-cyan-500/10'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Technologies
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openMenu === 'technologies' ? 'rotate-180 text-cyan-400' : ''
                }`}
              />
            </button>
            <AnimatePresence>
              {openMenu === 'technologies' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full pt-2 w-[480px] z-[80]"
                >
                  <div className="rounded-2xl p-3 bg-[#060D20]/98 backdrop-blur-2xl border border-cyan-500/30 shadow-[0_24px_64px_rgba(0,0,0,0.92)]">
                    <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.18em] text-cyan-400">
                      Technologies &amp; Core Divisions
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 mt-1">
                      {TECHNOLOGIES_LINKS.map((item) => {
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

          {/* Dedicated Major Business Division Link: Telecommunications */}
          <Link
            to="/telecommunications"
            className={`px-2.5 py-2 rounded-lg text-sm font-semibold transition-colors inline-flex items-center gap-1.5 ${
              isActive('/telecommunications') || location.pathname === '/solutions/telecommunications'
                ? 'text-cyan-300 bg-cyan-500/15 border border-cyan-400/30'
                : 'text-cyan-200 hover:text-white hover:bg-cyan-500/10'
            }`}
          >
            <Signal className="h-3.5 w-3.5 text-cyan-400" />
            Telecommunications
          </Link>

          {/* Solutions Dropdown */}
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
                  className="absolute left-0 top-full pt-2 w-[480px] z-[80]"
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

          {/* Projects, Portfolio & Ecosystem Dropdown */}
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
                isActive('/amaravati-quantum-valley') ||
                isActive('/collaborations') ||
                isActive('/team')
                  ? 'text-cyan-300 bg-cyan-500/10'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Projects &amp; Ecosystem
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
                  className="absolute right-0 top-full pt-2 w-[360px] z-[80]"
                >
                  <div className="rounded-2xl p-3 bg-[#060D20]/98 backdrop-blur-2xl border border-violet-500/35 shadow-[0_24px_64px_rgba(0,0,0,0.92)]">
                    <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.18em] text-violet-300">
                      Engineering Work &amp; Ecosystem
                    </div>
                    <div className="space-y-1 mt-1">
                      {ECOSYSTEM_LINKS.map((item) => {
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

          <Link
            to="/news"
            className={`px-2.5 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive('/news') ? 'text-cyan-300 bg-cyan-500/10' : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            News
          </Link>
        </nav>

        {/* Desktop Right CTA */}
        <div className="hidden xl:flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 shadow-[0_0_25px_rgba(59,130,246,0.35)] transition-all"
          >
            Contact Us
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
            <div className="min-h-[calc(100vh-64px)] max-h-[calc(100vh-64px)] overflow-y-auto px-5 py-5 space-y-5">
              {/* Official Logo Header inside Mobile Menu */}
              <div className="pb-4 border-b border-slate-800/80 flex items-center justify-between">
                <BrandLogo size="md" showText showTagline />
                <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-[10px] font-mono text-cyan-300">
                  CORPORATE PORTAL
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Link to="/" className="px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-sm font-medium text-white">
                  Home
                </Link>
                <Link to="/about" className="px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-sm font-medium text-white">
                  About Us
                </Link>
                <Link
                  to="/telecommunications"
                  className="col-span-2 px-3.5 py-2.5 rounded-xl bg-cyan-500/15 border border-cyan-400/40 text-sm font-semibold text-cyan-200 flex items-center justify-between"
                >
                  <span className="inline-flex items-center gap-2">
                    <Signal className="h-4 w-4 text-cyan-400" />
                    Telecommunications Division
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-cyan-300" />
                </Link>
                <Link to="/products" className="px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-sm font-medium text-white">
                  Products
                </Link>
                <Link to="/news" className="px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-sm font-medium text-white">
                  News
                </Link>
                <Link to="/careers" className="px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-sm font-medium text-white">
                  Careers
                </Link>
                <Link to="/contact" className="px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-sm font-semibold text-white text-center">
                  Contact Us
                </Link>
              </div>

              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 mb-2">
                  Technologies &amp; Divisions
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  {TECHNOLOGIES_LINKS.map((item) => (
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
                <div className="text-[11px] font-mono uppercase tracking-wider text-blue-400 mb-2">
                  Industry Solutions
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {SOLUTIONS_LINKS.map((item) => (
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

              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-violet-400 mb-2">
                  Projects, Portfolio &amp; Ecosystem
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  {ECOSYSTEM_LINKS.map((item) => (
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
