import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  ClipboardList,
  FileEdit,
  Globe2,
  Layers,
  PenTool,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Workflow,
} from 'lucide-react';
import { NeuralNetwork3D } from '../components/three/NeuralNetwork3D';
import { BrandName } from '../components/ui/BrandLogo';
import { CtaBanner, PageHero, Reveal, SectionHeader } from '../components/ui/SectionComponents';

const AI_CONTENT_WRITING = [
  'AI-powered website content writing',
  'Business content generation',
  'Technical documentation',
  'SEO content generation',
  'Blog and article writing',
  'Product descriptions',
  'Marketing copywriting',
  'Social media content',
  'Multilingual content generation',
  'AI-assisted editing and proofreading',
];

const AI_DIGITAL_SOLUTIONS = [
  'AI-powered digital marketing',
  'SEO automation',
  'Social media management',
  'AI-powered website development',
  'Business automation',
  'AI chatbot development',
  'Digital customer engagement',
  'AI-powered business analytics',
  'Marketing workflow automation',
  'Intelligent lead generation',
  'Content management systems',
];

const WORKFLOW_STAGES = [
  {
    step: '01',
    title: 'Business Requirement Collection',
    agent: 'Intake & Strategy Agent',
    icon: ClipboardList,
    desc: 'Captures brand voice, audience segments, compliance rules, target keywords, and enterprise business objectives into a structured brief.',
  },
  {
    step: '02',
    title: 'Topic Research',
    agent: 'Market & Research Agent',
    icon: Search,
    desc: 'Analyzes industry trends, technical references, search intent, and competitive gaps to produce verified topic outlines.',
  },
  {
    step: '03',
    title: 'Content Generation',
    agent: 'Domain Writing Agent (RAG)',
    icon: PenTool,
    desc: 'Drafts structured website pages, technical documentation, blogs, or multilingual copy grounded in verified organizational knowledge.',
  },
  {
    step: '04',
    title: 'Fact Checking',
    agent: 'Verification & Quality Agent',
    icon: ShieldCheck,
    desc: 'Cross-references technical terminology, statistics, and source citations to flag unverified claims prior to publication.',
  },
  {
    step: '05',
    title: 'SEO Optimization',
    agent: 'Search & Metadata Agent',
    icon: Globe2,
    desc: 'Refines heading hierarchy, semantic structure, schema metadata, readability, and internal linking for organic discoverability.',
  },
  {
    step: '06',
    title: 'Human Approval',
    agent: 'Editorial Governance Gate',
    icon: UserCheck,
    desc: 'Presents versioned drafts with review diffs so enterprise stakeholders retain full editorial sign-off and brand control.',
  },
  {
    step: '07',
    title: 'Publishing',
    agent: 'CMS & Omnichannel Publisher',
    icon: Send,
    desc: 'Automates synchronized delivery across corporate websites, headless CMS platforms, email briefings, and social channels via n8n/APIs.',
  },
  {
    step: '08',
    title: 'Performance Analytics',
    agent: 'Feedback & Analytics Agent',
    icon: BarChart3,
    desc: 'Monitors engagement, search visibility, and lead conversion signals to continuously refine subsequent content cycles.',
  },
];

export function AIContentDigitalPage() {
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const currentStage = WORKFLOW_STAGES[activeStepIdx];

  return (
    <div>
      {/* 1. DIVISION HERO */}
      <PageHero
        eyebrow="Enterprise Division // AI Content & Digital Technologies"
        title="AI-Powered Content Engineering & Enterprise Digital Solutions"
        subtitle="Transforming corporate publishing, technical documentation, SEO automation, intelligent chatbots, and end-to-end digital business workflows through collaborative multi-agent AI systems."
        rightContent={<NeuralNetwork3D />}
      >
        <Link
          to="/contact?type=enterprise&topic=Request%20AI%20Content%20Services"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 transition-all"
        >
          Request AI Content Services <ArrowRight className="h-4 w-4" />
        </Link>
        <a
          href="#ai-digital-solutions"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-100 glass-panel hover:border-cyan-400/50 transition-all"
        >
          Explore Digital Solutions
        </a>
        <Link
          to="/contact?type=enterprise&topic=Automate%20My%20Business"
          className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
        >
          Automate My Business →
        </Link>
      </PageHero>

      {/* 2. INTERACTIVE 8-STAGE AI CONTENT AUTOMATION PLATFORM */}
      <section className="py-20 border-b border-slate-800/80 bg-[#050A18]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <Reveal>
            <SectionHeader
              eyebrow="AI Content Automation Platform Concept"
              title="Eight-Stage Collaborative Multi-Agent Content Workflow"
              description="Click any stage below to inspect how specialized AI agents and human governance work together from business requirements to live performance analytics."
            />
          </Reveal>

          {/* 8 Interactive Stage Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {WORKFLOW_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const active = activeStepIdx === idx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    active
                      ? 'glass-panel border-cyan-400/60 shadow-[0_0_24px_rgba(34,211,238,0.18)]'
                      : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-xs text-cyan-300">STAGE {stage.step}</span>
                    <Icon className={`h-4 w-4 ${active ? 'text-cyan-300' : 'text-slate-500'}`} />
                  </div>
                  <div className={`font-display font-bold text-sm leading-snug ${active ? 'text-white' : 'text-slate-300'}`}>
                    {stage.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Inspector + Multi-Agent Pipeline Bar */}
          <div className="glass-panel hologram-border rounded-3xl p-7 sm:p-9 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-400/30 text-violet-200 text-xs font-mono uppercase">
                <Bot className="h-3.5 w-3.5" />
                Stage {currentStage.step} · {currentStage.agent}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {currentStage.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{currentStage.desc}</p>

              {/* Progress Steps Visual */}
              <div className="pt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveStepIdx((prev) => (prev === 0 ? WORKFLOW_STAGES.length - 1 : prev - 1))}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-700 hover:border-cyan-400/50 cursor-pointer"
                >
                  ← Previous Stage
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStepIdx((prev) => (prev + 1) % WORKFLOW_STAGES.length)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 cursor-pointer"
                >
                  Next Stage →
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 glass-panel rounded-2xl p-6 space-y-3 border border-cyan-500/20">
              <div className="text-xs font-mono uppercase tracking-wider text-cyan-300 flex items-center gap-2">
                <Workflow className="h-4 w-4" /> Multi-Agent Collaboration Stack
              </div>
              <div className="space-y-2">
                {[
                  { name: 'Orchestrator & n8n Pipeline', status: 'Coordinates all 8 stages' },
                  { name: 'Domain RAG Knowledge Base', status: 'Grounds copy in factual data' },
                  { name: 'Fact-Check & SEO Validators', status: 'Automated quality assurance' },
                  { name: 'Human-in-the-Loop Approval', status: 'Enterprise brand governance' },
                ].map((layer) => (
                  <div
                    key={layer.name}
                    className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="font-semibold text-white">{layer.name}</span>
                    <span className="text-cyan-300 font-mono text-[11px]">{layer.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. AI CONTENT WRITING + AI DIGITAL SOLUTIONS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8">
          {/* AI Content Writing */}
          <Reveal id-marker="content" className="h-full">
            <div id="ai-content-writing" className="h-full glass-panel glass-panel-hover rounded-3xl p-8 space-y-6">
              <div className="flex items-center justify-between gap-3">
                <div className="h-12 w-12 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                  <FileEdit className="h-6 w-6" />
                </div>
                <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase bg-cyan-500/10 border border-cyan-400/25 text-cyan-300">
                  Enterprise Content Engineering
                </span>
              </div>
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">AI Content Writing</h2>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  Structured, brand-consistent, and multilingual enterprise content pipelines powered by domain-adapted
                  AI workflows and editorial governance.
                </p>
              </div>
              <ul className="grid sm:grid-cols-2 gap-2.5 pt-2">
                {AI_CONTENT_WRITING.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* AI Digital Solutions */}
          <Reveal delay={0.08} className="h-full">
            <div id="ai-digital-solutions" className="h-full glass-panel glass-panel-hover rounded-3xl p-8 space-y-6">
              <div className="flex items-center justify-between gap-3">
                <div className="h-12 w-12 rounded-2xl bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-300">
                  <Layers className="h-6 w-6" />
                </div>
                <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase bg-violet-500/10 border border-violet-400/25 text-violet-300">
                  Digital Transformation
                </span>
              </div>
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">AI Digital Solutions</h2>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  End-to-end digital engineering combining AI website development, intelligent chatbots, SEO &amp;
                  marketing automation, and data-driven business analytics.
                </p>
              </div>
              <ul className="grid sm:grid-cols-2 gap-2.5 pt-2">
                {AI_DIGITAL_SOLUTIONS.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. AVAILABLE PRODUCTS VS PROPOSED SERVICE OFFERINGS */}
      <section className="py-20 border-y border-slate-800/80 bg-[#050A18]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <Reveal>
            <SectionHeader
              eyebrow="Products & Services Clarity"
              title={
                <>
                  Available <BrandName /> Platforms vs. Enterprise Service Offerings
                </>
              }
              description="We clearly distinguish our proprietary AI platforms from tailored digital engineering and content automation service engagements."
            />
          </Reveal>

          <div className="grid lg:grid-cols-2 gap-6">
            <Reveal className="glass-panel rounded-3xl p-7 space-y-4 border-l-2 border-l-cyan-400">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase text-cyan-300">
                <Sparkles className="h-4 w-4" /> Available Company Platforms &amp; Tooling
              </div>
              <h3 className="font-display text-xl font-bold text-white">Proprietary &amp; Active AI Systems</h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">QuantumGPT (RAG Engine):</strong> Domain-adapted generative retrieval
                    platform for deep technical knowledge bases.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Autonomous AI Agent Suite:</strong> Multi-agent automation,
                    intelligent chatbots, HR &amp; QA automation, and n8n workflow orchestration.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Multi-Modal Content Automation Pipelines:</strong> Automated video,
                    image, text, and enterprise content generation workflows.
                  </span>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="glass-panel rounded-3xl p-7 space-y-4 border-l-2 border-l-violet-400">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase text-violet-300">
                <Layers className="h-4 w-4" /> Proposed Enterprise Service Offerings
              </div>
              <h3 className="font-display text-xl font-bold text-white">Custom Digital &amp; Content Engagements</h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
                  <span>
                    Managed AI website content writing, technical documentation, SEO automation, and multilingual
                    publishing pipelines.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
                  <span>
                    AI-powered corporate website development, CMS engineering, intelligent lead generation, and digital
                    marketing automation.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
                  <span>
                    Custom business automation and AI-powered business analytics dashboards tailored to enterprise KPIs.
                  </span>
                </li>
              </ul>
            </Reveal>
          </div>

          {/* All 4 Required Business Inquiry Action Buttons */}
          <Reveal>
            <div className="glass-panel hologram-border rounded-3xl p-7 sm:p-9 space-y-6">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-cyan-300">
                  Start Your Digital Transformation
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                  Engage Our AI Content &amp; Digital Solutions Team
                </h3>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/contact?type=enterprise&topic=Request%20AI%20Content%20Services"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 transition-all"
                >
                  Request AI Content Services <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact?type=enterprise&topic=Explore%20Digital%20Solutions"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-slate-900 border border-cyan-400/40 hover:border-cyan-300 transition-all"
                >
                  Explore Digital Solutions
                </Link>
                <Link
                  to="/contact?type=enterprise&topic=Automate%20My%20Business"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-200 bg-slate-900/80 border border-slate-700 hover:border-violet-400/50 transition-all"
                >
                  Automate My Business
                </Link>
                <Link
                  to="/contact?type=enterprise&topic=Discuss%20an%20AI%20Project"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 hover:bg-cyan-500/20 transition-all"
                >
                  Discuss an AI Project
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
