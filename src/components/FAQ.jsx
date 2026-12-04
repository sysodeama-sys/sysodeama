import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { faqs } from '../data/faqData';
import SectionHeader from './ui/SectionHeader';
import SurfaceCard from './ui/SurfaceCard';
import Button from './ui/Button';

function FAQItem({ faq, index }) {
  const [isOpen, setIsOpen] = useState(index === 0);

  return (
    <SurfaceCard className="overflow-hidden" hover={false}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between text-left px-6 py-5 gap-4 group"
      >
        <span className="font-display text-base sm:text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
          {faq.question}
        </span>
        <span className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0 text-zinc-400 group-hover:text-white group-hover:border-blue-500/40 transition-colors">
          <svg
            className={`w-3.5 h-3.5 transition-transform duration-300 ${isOpen ? 'rotate-45 text-blue-400' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-zinc-400 leading-relaxed border-t border-white/[0.05]">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SurfaceCard>
  );
}

export default function FAQ() {
  return (
    <div className="w-full pt-32 sm:pt-36 pb-24 px-4 sm:px-6 max-w-4xl mx-auto">
      <SectionHeader
        eyebrow="Knowledge Base"
        title="Frequently Asked"
        accentWord="Questions."
        subtitle="Everything you need to know about our engineering process, timelines, and collaboration."
        as="h1"
        className="mb-14"
      />

      <div className="space-y-3">
        {faqs.map((faq, index) => (
          <FAQItem key={faq.question} faq={faq} index={index} />
        ))}
      </div>

      <SurfaceCard className="mt-14 p-8 sm:p-10 text-center" hover={false}>
        <h2 className="font-display text-2xl font-bold text-white mb-2">Still have questions?</h2>
        <p className="text-sm text-zinc-400 mb-6">
          Reach out directly and we&apos;ll get back to you within 24 hours.
        </p>
        <Button to="/contact" variant="primary" size="md">
          Contact Us
        </Button>
      </SurfaceCard>
    </div>
  );
}
