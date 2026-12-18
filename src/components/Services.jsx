import { useState } from 'react';
import { motion } from 'framer-motion';
import { servicesList } from '../data/servicesData';
import { nameOfCompany } from '../data/homeData';
import SectionHeader from './ui/SectionHeader';
import SurfaceCard from './ui/SurfaceCard';
import Button from './ui/Button';

const FILTER_MAP = {
  All: () => true,
  'AI & Data': (s) => ['AI Workflow Automation', 'AI-Powered Products', 'Data & Analytics'].includes(s.title),
  Engineering: (s) => ['Core Web Systems', 'Native Mobile Apps', 'Scalable Backends'].includes(s.title),
  'Cloud & UX': (s) => ['DevOps & Cloud', 'Product Strategy & UX'].includes(s.title),
};

function ServiceCard({ service, index }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.06 }}
    >
      <SurfaceCard className="group p-6 sm:p-7 h-full flex flex-col sm:flex-row gap-5 sm:gap-6 hover:border-blue-500/35 hover:-translate-y-0.5">
        <div className="pointer-events-none absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-blue-500/0 group-hover:via-blue-500/50 to-transparent transition-all duration-500" />
        <div className="shrink-0">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} to-[#0B0B0F] flex items-center justify-center border border-white/10 shadow-lg group-hover:scale-105 transition-transform duration-300`}>
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d={service.icon} />
            </svg>
          </div>
        </div>

        <div className="flex-1 min-w-0 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-white group-hover:text-blue-400 transition-colors tracking-tight">
              {service.title}
            </h3>
            <span className="font-mono text-[10px] text-zinc-600">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <p className="text-sm text-zinc-400 leading-relaxed">{service.description}</p>

          <div className="flex flex-wrap gap-1.5">
            {service.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-white/[0.03] border border-white/[0.08] font-mono text-[10px] uppercase tracking-wider rounded-lg text-zinc-400 group-hover:text-blue-300 group-hover:border-blue-500/25 transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-white/[0.06]">
            {service.deliverables.map((item) => (
              <div key={item} className="flex items-start gap-2 text-xs text-zinc-400">
                <svg className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                <span className="leading-snug">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </SurfaceCard>
    </motion.div>
  );
}

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = Object.keys(FILTER_MAP);
  const visibleServices = servicesList.filter(FILTER_MAP[activeCategory]);

  return (
    <div className="w-full">
      <section className="pt-32 sm:pt-36 pb-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeader
            eyebrow="What We Build"
            title={`${nameOfCompany}`}
            accentWord="Services"
            subtitle="From AI automation pipelines to full-stack software products — we deliver end-to-end engineering with a focus on quality, speed, and lasting impact."
            as="h1"
          />

          <div className="flex flex-wrap justify-center gap-2 mt-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl font-mono text-xs uppercase tracking-wider transition-all border ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white border-blue-500 shadow-[0_4px_20px_rgba(37,99,235,0.35)]'
                    : 'bg-white/[0.03] text-zinc-400 border-white/[0.07] hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-px bg-white/[0.06]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
            {visibleServices.length} capabilities
          </span>
          <div className="flex-1 h-px bg-white/[0.06]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {visibleServices.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </section>

      <section className="py-8 sm:py-12 px-4 sm:px-6 max-w-7xl mx-auto">
        <SurfaceCard className="p-8 sm:p-12 text-center border-blue-500/20 bg-blue-950/15" hover={false}>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-400 mb-3">
            AI-First Approach
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4">
            Every product we ship is built with AI in mind.
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
            We integrate automation, intelligent agents, and machine learning wherever they make your product smarter — not as an afterthought, but as a core design principle.
          </p>
        </SurfaceCard>
      </section>

      <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <SurfaceCard className="p-10 sm:p-16 text-center" hover={false}>
          <div className="max-w-xl mx-auto space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Need a custom <span className="text-blue-400">engineering</span> partner?
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              Tell us about your timeline, technical goals, and product vision. We&apos;ll map out an architecture and execution plan within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <Button to="/contact" variant="primary" size="lg">
                Start a Project
              </Button>
              <Button to="/portfolio" variant="secondary" size="lg">
                View Portfolio
              </Button>
            </div>
          </div>
        </SurfaceCard>
      </section>
    </div>
  );
}
