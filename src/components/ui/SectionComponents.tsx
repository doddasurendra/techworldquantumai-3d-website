import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  BrainCircuit,
  Radio,
  Network,
  ShieldCheck,
  Sparkles,
  Bot,
  Layers,
} from 'lucide-react';

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
}: {
  eyebrow: React.ReactNode;
  title: React.ReactNode;
  description?: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={align === 'center' ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'}>
      <div
        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 text-xs font-mono uppercase tracking-[0.16em] mb-4 ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-slate-300/90 leading-relaxed">{description}</p>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
  rightContent,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children?: React.ReactNode;
  rightContent?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-slate-800/80 py-16 sm:py-20 lg:py-24">
      <div className="absolute inset-0 quantum-radial-glow pointer-events-none" />
      <div className="absolute inset-0 quantum-grid-bg opacity-45 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className={rightContent ? 'grid lg:grid-cols-12 gap-10 items-center' : 'max-w-4xl'}>
          <div className={rightContent ? 'lg:col-span-7 min-w-0 max-w-full' : 'min-w-0 max-w-full'}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono uppercase tracking-[0.14em] mb-6 max-w-full">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse shrink-0" />
              <span className="break-words">{eyebrow}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-white leading-[1.1] break-words">
              {title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
            {children && <div className="mt-8 flex flex-wrap items-center gap-4">{children}</div>}
          </div>
          {rightContent && (
            <div className="lg:col-span-5 min-w-0 max-w-full h-[300px] sm:h-[380px] lg:h-[420px] rounded-2xl glass-panel border border-cyan-500/20 overflow-hidden relative">
              {rightContent}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function CapabilityIcon({ name, className = 'h-5 w-5' }: { name: string; className?: string }) {
  switch (name) {
    case 'Cpu':
      return <Cpu className={className} />;
    case 'BrainCircuit':
      return <BrainCircuit className={className} />;
    case 'Radio':
      return <Radio className={className} />;
    case 'Network':
      return <Network className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'Bot':
      return <Bot className={className} />;
    default:
      return <Layers className={className} />;
  }
}

export function CtaBanner({
  title = "Let's Build the Future Together.",
  description = 'Engage TechworldQuantumAI for enterprise R&D, quantum hardware simulation, QuantumGPT deployment, autonomous AI agents, or strategic research partnerships.',
  primaryLabel = 'Start a Conversation',
  primaryTo = '/contact',
  secondaryLabel = 'Explore Partnerships',
  secondaryTo = '/collaborations',
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}) {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative rounded-3xl overflow-hidden glass-panel hologram-border p-8 sm:p-12 lg:p-16">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl pointer-events-none" />
          <div className="absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-300 mb-3">
                Enterprise Engagement
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                {title}
              </h2>
              <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">{description}</p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <Link
                to={primaryTo}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 shadow-[0_0_30px_rgba(34,211,238,0.3)] transition-all"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={secondaryTo}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-200 border border-slate-700 bg-slate-900/70 hover:border-cyan-400/50 hover:text-white transition-all"
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
