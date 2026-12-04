import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { pricingTiers, pricingFaqs } from '../data/pricingData';
import SectionHeader from './ui/SectionHeader';
import SurfaceCard from './ui/SurfaceCard';
import Button from './ui/Button';

function PricingCard({ tier, onSelect, index }) {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 260, damping: 24 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 260, damping: 24 });

  const handleMouseMove = (e) => {
    if (!cardRef.current || window.matchMedia('(hover: none)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      className="h-full"
    >
      <SurfaceCard
        className={`p-6 sm:p-7 h-full flex flex-col justify-between ${
          tier.isPopular ? 'border-blue-500/40 bg-blue-950/15 shadow-[0_20px_50px_-12px_rgba(37,99,235,0.2)]' : ''
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-display text-2xl font-bold text-white tracking-tight">{tier.name}</h3>
            {tier.isPopular && (
              <span className="px-2.5 py-1 rounded-lg bg-blue-500/15 border border-blue-500/30 font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-400">
                Popular
              </span>
            )}
          </div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-blue-400 mb-5">{tier.target}</p>

          <div className="flex items-baseline gap-1.5 mb-3">
            <span className="font-display text-4xl font-bold text-white tracking-tight">{tier.range}</span>
            <span className="font-mono text-[11px] text-zinc-500 uppercase">/ base</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.07] font-mono text-[10px] text-zinc-300 uppercase tracking-wider mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            Sprint: {tier.time}
          </div>

          <p className="text-sm text-zinc-400 leading-relaxed mb-6">{tier.description}</p>
        </div>

        <div className="space-y-6 pt-5 border-t border-white/[0.06]">
          <ul className="space-y-2.5">
            {tier.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-xs text-zinc-300">
                <svg className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <Button
            type="button"
            onClick={() => onSelect(tier.contactValue)}
            variant={tier.isPopular ? 'primary' : 'secondary'}
            size="md"
            className="w-full"
          >
            Select {tier.name}
          </Button>
        </div>
      </SurfaceCard>
    </motion.div>
  );
}

export default function Pricing({ setSelectedPlan }) {
  const navigate = useNavigate();

  const handleSelectPlan = (contactValue) => {
    if (setSelectedPlan) setSelectedPlan(contactValue);
    navigate(`/contact?ref=personal&plan=${encodeURIComponent(contactValue)}`);
  };

  return (
    <div className="w-full">
      <section className="pt-32 sm:pt-36 pb-14 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeader
            eyebrow="Transparent Engagement"
            title="Simple, Scalable"
            accentWord="Pricing."
            subtitle="Clear starting scopes for MVPs, growing SaaS platforms, and enterprise AI automation retainers."
            as="h1"
          />
        </div>
      </section>

      <section className="pb-20 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {pricingTiers.map((tier, index) => (
            <PricingCard key={tier.name} tier={tier} index={index} onSelect={handleSelectPlan} />
          ))}
        </div>
      </section>

      <section className="pb-24 px-4 sm:px-6 max-w-4xl mx-auto">
        <SectionHeader eyebrow="Billing & Ownership" title="Common" accentWord="Questions." className="mb-10" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pricingFaqs.map((item) => (
            <SurfaceCard key={item.q} className="p-6">
              <h3 className="font-display text-base font-bold text-white mb-2">{item.q}</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{item.a}</p>
            </SurfaceCard>
          ))}
        </div>
      </section>
    </div>
  );
}
