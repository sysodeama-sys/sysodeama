import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import visualBannerImg from '../assets/LOGO_PNG.png';
import { fetchFeaturedBuilds, fetchProducts } from '../api/projectsApi';
import SectionHeader from './ui/SectionHeader';
import Button from './ui/Button';
import SurfaceCard from './ui/SurfaceCard';

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay },
  },
});

const STATS = [
  { value: '8+', label: 'Core Capabilities' },
  { value: '4+', label: 'Products Shipped' },
  { value: '100%', label: 'Client Satisfaction' },
  { value: '<24h', label: 'Response Time' },
];

const PILLARS = [
  {
    index: '01',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    title: 'AI Automation',
    body: 'We deploy intelligent automation pipelines and custom LLM agents that eliminate manual work and accelerate decision-making across your operations.',
  },
  {
    index: '02',
    icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    title: 'Software Products',
    body: 'From high-speed web platforms to native mobile apps, we engineer scalable software products built on solid foundations and designed to last.',
  },
  {
    index: '03',
    icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
    title: 'Product Innovation',
    body: 'We bring fresh thinking and emerging technologies together — turning ambitious ideas into reliable, production-grade digital experiences.',
  },
];

export default function Home() {
  const [featuredBuilds, setFeaturedBuilds] = useState([]);
  const [buildsLoading, setBuildsLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchFeaturedBuilds()
      .then((items) => {
        if (active) setFeaturedBuilds(items);
      })
      .catch(() => {
        if (active) setFeaturedBuilds([]);
      })
      .finally(() => {
        if (active) setBuildsLoading(false);
      });

    fetchProducts()
      .then((items) => {
        if (active) setProducts(items);
      })
      .catch(() => {
        if (active) setProducts([]);
      })
      .finally(() => {
        if (active) setProductsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="w-full">
      {/* ── HERO ── */}
      <section className="relative min-h-[100svh] flex items-center pt-28 sm:pt-32 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-16 items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            className="space-y-7 max-w-3xl"
          >
            <motion.div
              variants={fadeUp()}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08]"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-[11px] font-medium text-zinc-300 tracking-[0.16em] uppercase">
                AI Automation · Software · Innovation
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp()}
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-bold tracking-tight leading-[0.94] text-white"
            >
              We Build{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-blue-400 via-blue-500 to-indigo-400">
                AI-Powered
              </span>{' '}
              Software
            </motion.h1>

            <motion.p variants={fadeUp()} className="text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed">
              SYSODEAMA is a digital engineering studio specialising in{' '}
              <span className="text-white font-medium">AI automation</span>, scalable software products, and
              innovation-led systems — from early strategy to production launch.
            </motion.p>

            <motion.div variants={fadeUp()} className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center pt-1">
              <Button to="/services" variant="primary" size="lg">
                Explore Services
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Button>
              <Button to="/portfolio" variant="secondary" size="lg">
                View Our Work
              </Button>
            </motion.div>

            <motion.div
              variants={fadeUp()}
              className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-7 border-t border-white/[0.07]"
            >
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    {s.value}
                  </div>
                  <div className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Studio Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative w-[360px] h-[360px] xl:w-[410px] xl:h-[410px]">
              <div className="absolute inset-0 rounded-full border border-white/[0.05] animate-[spin_24s_linear_infinite]" />
              <div className="absolute inset-5 rounded-full border border-blue-500/15 animate-[spin_18s_linear_infinite_reverse]" />

              <SurfaceCard className="absolute inset-9 rounded-[2rem] flex items-center justify-center p-10 shadow-2xl" hover={false}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.16),transparent_68%)] pointer-events-none" />
                <div
                  className="absolute inset-0 opacity-45"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                />
                <img
                  src={visualBannerImg}
                  alt="SYSODEAMA — AI Automation & Software Innovation"
                  className="relative z-10 w-4/5 h-4/5 object-contain"
                />
              </SurfaceCard>

              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-2 right-0 px-3.5 py-1.5 bg-blue-600 rounded-xl font-mono text-[10px] font-semibold uppercase tracking-wider text-white shadow-lg border border-blue-400/30"
              >
                AI-Native Studio
              </motion.div>

              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-2 left-0 px-3.5 py-1.5 bg-[#0B0B0F] border border-white/12 rounded-xl font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-300 shadow-lg"
              >
                Production Ready
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── THREE PILLARS ── */}
      <section className="py-20 sm:py-28 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="What We Do"
            title="Built on Three"
            accentWord="Pillars"
            subtitle="Every engagement combines intelligent automation, resilient engineering, and thoughtful product design."
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PILLARS.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
              >
                <SurfaceCard className="p-7 h-full group hover:border-blue-500/30">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center">
                      <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d={pillar.icon} />
                      </svg>
                    </div>
                    <span className="font-mono text-xs text-zinc-600 group-hover:text-blue-400 transition-colors">
                      {pillar.index}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-2.5 tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{pillar.body}</p>
                </SurfaceCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RECENT BUILDS ── */}
      <section className="py-20 sm:py-28 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
            <SectionHeader
              eyebrow="Featured Work"
              title="Recent"
              accentWord="Builds"
              align="left"
            />
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 hover:text-white transition-colors shrink-0 group"
            >
              View all projects
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {buildsLoading ? (
              [0, 1].map((idx) => (
                <SurfaceCard key={idx} className="animate-pulse" hover={false}>
                  <div className="aspect-[16/10] bg-white/[0.04]" />
                  <div className="p-6 space-y-2.5">
                    <div className="h-3 w-32 bg-white/[0.06] rounded" />
                    <div className="h-6 w-48 bg-white/[0.08] rounded" />
                  </div>
                </SurfaceCard>
              ))
            ) : (
              featuredBuilds.map((proj, i) => {
                const cardInner = (
                  <SurfaceCard className="hover:border-white/20">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={proj.img}
                        alt={proj.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 brightness-75 group-hover:brightness-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F] via-transparent to-transparent" />
                      <div className="absolute top-4 right-4 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 font-mono text-[10px] uppercase tracking-wider text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        {proj.slug ? 'View Case Study →' : 'Open Live ↗'}
                      </div>
                    </div>
                    <div className="p-6 flex items-end justify-between gap-4">
                      <div>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-blue-400 mb-1.5">
                          {proj.tag}
                        </p>
                        <h3 className="font-display text-xl font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors">
                          {proj.title}
                        </h3>
                      </div>
                      <span className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-400 group-hover:text-white group-hover:border-blue-500/40 group-hover:bg-blue-600/15 transition-all shrink-0">
                        →
                      </span>
                    </div>
                  </SurfaceCard>
                );

                return (
                  <motion.div
                    key={proj.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    className={proj.pos === 'end' ? 'md:mt-14' : ''}
                  >
                    {proj.slug ? (
                      <Link to={`/portfolio/${proj.slug}`} className="block group">
                        {cardInner}
                      </Link>
                    ) : (
                      <a href={proj.demo} target="_blank" rel="noreferrer" className="block group">
                        {cardInner}
                      </a>
                    )}
                  </motion.div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* ── OUR PRODUCTS ── */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
            <SectionHeader
              eyebrow="Product Lab"
              title="Our"
              accentWord="Products"
              align="left"
            />
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 hover:text-white transition-colors shrink-0 group"
            >
              Explore all products
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {productsLoading ? (
              [0, 1].map((idx) => (
                <SurfaceCard key={idx} className="animate-pulse" hover={false}>
                  <div className="aspect-[16/10] bg-white/[0.04]" />
                  <div className="p-6 space-y-2.5">
                    <div className="h-3 w-28 bg-white/[0.06] rounded" />
                    <div className="h-6 w-44 bg-white/[0.08] rounded" />
                  </div>
                </SurfaceCard>
              ))
            ) : (
              products.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.55, delay: i * 0.08 }}
                >
                  <SurfaceCard className="group h-full flex flex-col hover:border-white/20 hover:-translate-y-0.5">
                    <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${product.gradient}`}>
                      <img
                        src={product.img}
                        alt={product.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-80 group-hover:brightness-95"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C12] via-transparent to-transparent" />
                      <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded-lg font-mono text-[10px] uppercase tracking-wider text-zinc-200">
                        {product.category}
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-1 gap-4">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-blue-400 mb-1">
                          {product.type}
                        </p>
                        <h3 className="font-display text-xl font-bold text-white group-hover:text-blue-400 transition-colors tracking-tight">
                          {product.title}
                        </h3>
                        <p className="text-sm text-zinc-400 leading-relaxed mt-1.5 line-clamp-2">
                          {product.description}
                        </p>
                      </div>

                      <div className="flex gap-2.5 pt-3 mt-auto border-t border-white/[0.06]">
                        <Link
                          to={`/products/${product.slug}`}
                          className="flex-1 py-2.5 text-center text-xs font-semibold uppercase tracking-widest text-zinc-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] rounded-xl transition-all"
                        >
                          Case Study
                        </Link>
                        {product.demo && (
                          <a
                            href={product.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="flex-1 py-2.5 text-center text-xs font-semibold uppercase tracking-widest text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-all flex items-center justify-center gap-1.5"
                          >
                            Live Demo ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </SurfaceCard>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 sm:py-28 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <SurfaceCard className="p-10 sm:p-16 lg:p-20 text-center" hover={false}>
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/12 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/8 rounded-full blur-[120px] pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.02]">
                Ready to Build{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                  Something Great?
                </span>
              </h2>
              <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-lg mx-auto">
                Whether it&apos;s an AI automation system, a web platform, or a full software product — we&apos;ll help you plan, build, and ship it right.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-2">
                <Button to="/contact" variant="primary" size="lg" className="w-full sm:w-auto">
                  Start a Project
                </Button>
                <Button to="/services" variant="secondary" size="lg" className="w-full sm:w-auto">
                  See What We Offer
                </Button>
              </div>
            </div>
          </SurfaceCard>
        </div>
      </section>
    </div>
  );
}
