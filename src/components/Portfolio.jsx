import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { fetchProjects } from '../api/projectsApi';
import SectionHeader from './ui/SectionHeader';
import SurfaceCard from './ui/SurfaceCard';
import Button from './ui/Button';

function PortfolioCard({ project, index }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
    >
      <SurfaceCard className="group h-full flex flex-col hover:border-white/20 hover:-translate-y-0.5">
        <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${project.gradient}`}>
          <img
            src={project.img}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-75 group-hover:brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F] via-transparent to-transparent" />

          <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded-lg font-mono text-[10px] uppercase tracking-wider text-zinc-200">
            {project.category}
          </div>
          <div className="absolute top-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded-lg font-mono text-[10px] text-zinc-300">
            {project.year}
          </div>
        </div>

        <div className="p-6 flex flex-col flex-1 gap-4">
          <div>
            {project.type && (
              <p className="font-mono text-[10px] uppercase tracking-widest text-blue-400 mb-1">
                {project.type}
              </p>
            )}
            <h3 className="font-display text-lg font-bold text-white group-hover:text-blue-400 transition-colors tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed mt-1.5 line-clamp-2">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 mt-auto">
            {project.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 bg-white/[0.03] border border-white/[0.07] font-mono text-[10px] uppercase tracking-wider rounded-lg text-zinc-400"
              >
                {t}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span className="px-2.5 py-1 bg-white/[0.03] border border-white/[0.07] font-mono text-[10px] rounded-lg text-zinc-500">
                +{project.tech.length - 4}
              </span>
            )}
          </div>

          <div className="flex gap-2.5 pt-3 border-t border-white/[0.06]">
            <Link
              to={`/portfolio/${project.slug}`}
              className="flex-1 py-2.5 text-center text-xs font-semibold uppercase tracking-widest text-zinc-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] rounded-xl transition-all"
            >
              Case Study
            </Link>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2.5 text-center text-xs font-semibold uppercase tracking-widest text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-all flex items-center justify-center gap-1.5"
              >
                Live ↗
              </a>
            )}
          </div>
        </div>
      </SurfaceCard>
    </motion.div>
  );
}

export default function Portfolio() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    let active = true;
    fetchProjects()
      .then((items) => {
        if (active) setProjects(items);
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const categories = ['All', 'AI & RAG Systems', 'Web Ecosystems', 'Backend Architecture'];
  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="w-full">
      <section className="pt-32 sm:pt-36 pb-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeader
            eyebrow="Our Work"
            title="Built with"
            accentWord="Precision"
            subtitle="A curated collection of AI-powered and software products we have designed, engineered, and shipped."
            as="h1"
          />

          <div className="flex flex-wrap justify-center gap-2 mt-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl font-mono text-xs uppercase tracking-wider transition-all border ${
                  filter === cat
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

      <section className="pb-20 sm:pb-28 px-4 sm:px-6 max-w-7xl mx-auto">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[0, 1, 2].map((idx) => (
              <SurfaceCard key={idx} className="animate-pulse h-96" hover={false}>
                <div className="aspect-[16/10] bg-white/[0.04]" />
                <div className="p-6 space-y-3">
                  <div className="h-5 w-40 bg-white/[0.08] rounded" />
                  <div className="h-4 w-full bg-white/[0.05] rounded" />
                  <div className="h-4 w-2/3 bg-white/[0.05] rounded" />
                </div>
              </SurfaceCard>
            ))}
          </div>
        ) : error ? (
          <SurfaceCard className="p-10 text-center" hover={false}>
            <p className="text-sm text-zinc-400">
              Unable to load portfolio projects from the backend right now. Please try again shortly.
            </p>
          </SurfaceCard>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <PortfolioCard key={project.id} project={project} index={index} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>

      <section className="pb-20 sm:pb-28 px-4 sm:px-6 max-w-7xl mx-auto">
        <SurfaceCard className="p-10 sm:p-16 text-center" hover={false}>
          <div className="max-w-xl mx-auto space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Have a product in mind?
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base">
              Let&apos;s turn your idea into a fast, reliable, production-ready system.
            </p>
            <Button to="/contact" variant="primary" size="lg">
              Start a Project
            </Button>
          </div>
        </SurfaceCard>
      </section>
    </div>
  );
}
