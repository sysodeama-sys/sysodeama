import { motion } from 'framer-motion';
import Button from './ui/Button';

export default function NotFound() {
  return (
    <section className="min-h-[85vh] flex items-center justify-center px-4 sm:px-6 pt-28 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-lg mx-auto text-center space-y-6"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 font-mono text-xs text-blue-400">
          ERROR 404
        </div>
        <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-white">
          Page not found.
        </h1>
        <p className="text-zinc-400 text-base leading-relaxed">
          The route you requested does not exist or has been moved during our studio redesign.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button to="/" variant="primary" size="lg">
            Back to Home
          </Button>
          <Button to="/contact" variant="secondary" size="lg">
            Contact Studio
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
