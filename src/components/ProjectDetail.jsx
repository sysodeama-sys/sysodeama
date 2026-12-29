import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projectsData } from '../data/projectsData';
import SurfaceCard from './ui/SurfaceCard';
import Button from './ui/Button';

const accentMap = {
  blue: { text: 'text-blue-400', bg: 'bg-blue-600' },
  indigo: { text: 'text-indigo-400', bg: 'bg-indigo-600' },
  cyan: { text: 'text-cyan-400', bg: 'bg-cyan-600' },
  orange: { text: 'text-orange-400', bg: 'bg-orange-600' },
};

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projectsData.find((p) => p.slug === slug);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!project) return <Navigate to="/portfolio" replace />;

  const accent = accentMap[project.accentColor] || accentMap.blue;
  const currentIndex = projectsData.findIndex((p) => p.slug === slug);
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];
  const prevProject = projectsData[(currentIndex - 1 + projectsData.length) % projectsData.length];

  const galleryImages = project.gallery?.length ? project.gallery : [project.img];
  const safeIndex = activeImageIndex < galleryImages.length ? activeImageIndex : 0;
  const activeImage = galleryImages[safeIndex] || project.img;
  const paragraphs = project.longDescription.split('\n\n');

  return (
    <div className="w-full pt-28 sm:pt-32 pb-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-10"
      >
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm font-medium"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          Back to Portfolio
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-start">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className={`uppercase tracking-widest font-semibold ${accent.text}`}>{project.type}</span>
            <span className="text-zinc-600">·</span>
            <span className="text-zinc-400">{project.year}</span>
            <span className="text-zinc-600">·</span>
            <span className="text-zinc-400">{project.category}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.04] break-words">
            {project.title}
          </h1>

          {project.tagline && (
            <p className="text-lg font-medium text-blue-300/90 leading-snug">{project.tagline}</p>
          )}

          <div className="space-y-4">
            {paragraphs.map((para, idx) => (
              <p key={idx} className="text-base text-zinc-400 leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          {project.mobileStatus && (
            <SurfaceCard className="p-4 border-blue-500/25 bg-blue-950/15" hover={false}>
              <div className="flex items-start gap-3">
                <span className="mt-1 w-2 h-2 rounded-full bg-blue-400 shrink-0 animate-pulse" />
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{project.mobileStatus}</p>
              </div>
            </SurfaceCard>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            {project.demo && (
              <Button href={project.demo} target="_blank" rel="noreferrer" variant="primary" size="lg">
                View Live Project ↗
              </Button>
            )}
            <Button to="/contact" variant="secondary" size="lg">
              Build Similar System
            </Button>
          </div>
        </div>

        <div className="space-y-4 lg:sticky lg:top-28">
          <SurfaceCard className="overflow-hidden" hover={false}>
            <div className="relative aspect-[16/10] overflow-hidden bg-black/50 group">
              <img
                src={activeImage}
                alt={`${project.title} preview ${safeIndex + 1}`}
                className="w-full h-full object-cover"
              />
              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIndex((safeIndex - 1 + galleryImages.length) % galleryImages.length)
                    }
                    aria-label="Previous screenshot"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl bg-black/65 hover:bg-black/85 border border-white/15 text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveImageIndex((safeIndex + 1) % galleryImages.length)}
                    aria-label="Next screenshot"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl bg-black/65 hover:bg-black/85 border border-white/15 text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                  >
                    ›
                  </button>
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/65 backdrop-blur-md border border-white/10 font-mono text-[10px] text-zinc-200">
                    {safeIndex + 1} / {galleryImages.length}
                  </div>
                </>
              )}
            </div>

            {galleryImages.length > 1 && (
              <div className="p-4 border-t border-white/[0.06] grid grid-cols-4 sm:grid-cols-7 gap-2">
                {galleryImages.map((imgSrc, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    aria-label={`View screenshot ${idx + 1}`}
                    className={`relative aspect-[16/10] rounded-lg overflow-hidden border transition-all ${
                      safeIndex === idx
                        ? 'border-blue-500 ring-2 ring-blue-500/30'
                        : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={imgSrc} alt={`${project.title} thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <div className="p-6 border-t border-white/[0.06]">
              <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-3">
                Technology Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] font-mono text-xs text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </SurfaceCard>
        </div>
      </div>

      {galleryImages.length > 1 && (
        <section className="mt-16 sm:mt-20">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-6">
            Platform Screenshots
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map((imgSrc, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setActiveImageIndex(idx);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-left group"
              >
                <SurfaceCard className="overflow-hidden hover:border-blue-500/40">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={imgSrc}
                      alt={`${project.title} screen ${idx + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-4 py-2.5 border-t border-white/[0.06] flex items-center justify-between font-mono text-[10px] text-zinc-400">
                    <span>Screen {String(idx + 1).padStart(2, '0')}</span>
                    <span className="group-hover:text-blue-400 transition-colors">Focus ↑</span>
                  </div>
                </SurfaceCard>
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="mt-16 sm:mt-20">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-6">
          Key Capabilities & Deliverables
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {project.features.map((feat, idx) => (
            <SurfaceCard key={feat} className="p-5 flex items-start gap-3">
              <span className="font-mono text-xs text-blue-400 mt-0.5">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="text-sm text-zinc-300 leading-relaxed">{feat}</span>
            </SurfaceCard>
          ))}
        </div>
      </section>

      <div className="mt-16 pt-8 border-t border-white/[0.07] flex flex-col sm:flex-row justify-between gap-4">
        <Link
          to={`/portfolio/${prevProject.slug}`}
          onClick={() => setActiveImageIndex(0)}
          className="group flex items-center gap-3 text-sm text-zinc-400 hover:text-white transition-colors"
        >
          <span>←</span>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">Previous</div>
            <div className="font-display font-semibold text-white group-hover:text-blue-400 transition-colors">
              {prevProject.title}
            </div>
          </div>
        </Link>

        <Link
          to={`/portfolio/${nextProject.slug}`}
          onClick={() => setActiveImageIndex(0)}
          className="group flex items-center gap-3 text-sm text-zinc-400 hover:text-white transition-colors sm:text-right sm:flex-row-reverse"
        >
          <span>→</span>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">Next</div>
            <div className="font-display font-semibold text-white group-hover:text-blue-400 transition-colors">
              {nextProject.title}
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
