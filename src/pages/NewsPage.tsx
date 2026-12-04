import { useState } from 'react';
import { Calendar, CheckCircle2, Globe2, Newspaper, Sparkles } from 'lucide-react';
import { NEWS_ARTICLES, type NewsArticle } from '../data/companyData';
import { DomainVisual3D } from '../components/three/DomainVisual3D';
import { CtaBanner, PageHero, Reveal, SectionHeader } from '../components/ui/SectionComponents';

const NEWS_FILTERS: ('All' | NewsArticle['category'])[] = [
  'All',
  'Quantum Computing',
  'Agentic AI',
  'Quantum Research',
  'Quantum Optimization',
  'Industry Technology',
];

export function NewsPage() {
  const [filter, setFilter] = useState<'All' | NewsArticle['category']>('All');

  const articles = filter === 'All' ? NEWS_ARTICLES : NEWS_ARTICLES.filter((a) => a.category === filter);

  return (
    <div>
      <PageHero
        eyebrow="Technology News & Insights"
        title="Quantum Computing, Agentic AI & Industry Breakthroughs"
        subtitle="Curated briefings covering TechworldQuantumAI research insights alongside verified global milestones in fault-tolerant quantum networking, optical quantum processors, and regional quantum ecosystems."
        rightContent={<DomainVisual3D mode="telecom" />}
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow="Editorial Feed"
              title="Latest Research Insights & Ecosystem Briefings"
              description="Every external industry story includes clear source attribution and publication context."
            />
          </Reveal>

          <div className="flex flex-wrap gap-2 mt-8">
            {NEWS_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  filter === cat
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                    : 'bg-slate-900/70 border border-slate-800 text-slate-300 hover:border-cyan-400/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-6 mt-10">
            {articles.map((article, idx) => (
              <Reveal key={article.id} delay={idx * 0.06}>
                <article className="glass-panel glass-panel-hover rounded-3xl p-7 sm:p-8 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-3 py-1 rounded-lg text-[11px] font-mono uppercase bg-cyan-500/10 border border-cyan-400/25 text-cyan-300">
                        {article.category}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-mono ${
                          article.isCompanyInsight
                            ? 'bg-violet-500/15 border border-violet-400/30 text-violet-200'
                            : 'bg-slate-900 border border-slate-700 text-slate-300'
                        }`}
                      >
                        {article.isCompanyInsight ? (
                          <Sparkles className="h-3 w-3" />
                        ) : (
                          <Globe2 className="h-3 w-3" />
                        )}
                        {article.source}
                      </span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                      <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                      {article.date}
                    </div>
                  </div>

                  <div>
                    <h2 className="font-display text-2xl font-bold text-white leading-snug">
                      {article.title}
                    </h2>
                    <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                      {article.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80 grid md:grid-cols-2 gap-3">
                    {article.keyPoints.map((pt) => (
                      <div key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Quick Reference Box */}
          <div className="mt-12 glass-panel rounded-2xl p-6 flex items-start gap-4">
            <Newspaper className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Interested in contributing joint quantum research commentary or featuring an enterprise case study?
              Subscribe via our footer briefing form or reach our editorial and technical team at{' '}
              <a href="mailto:Contact@techworldquantumai.com" className="text-cyan-300 hover:underline">
                Contact@techworldquantumai.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
