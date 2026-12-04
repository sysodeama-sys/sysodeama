import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './ui/SectionHeader';
import SurfaceCard from './ui/SurfaceCard';
import Button from './ui/Button';

export default function OurProducts() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const api = import.meta.env.VITE_API_URL || 'https://sysodeama-backend.onrender.com';

  const handleNotify = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('sending');
    try {
      const response = await fetch(`${api}/send-transmission`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Product Waitlist Subscriber',
          email: email.trim(),
          service: 'Product Waitlist',
          budget: 'None',
          message: 'Subscribed to SYSODEAMA Product Lab early access notifications.',
        }),
      });
      if (response.ok) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4 sm:px-6 pt-32 pb-24">
      <div className="max-w-3xl w-full mx-auto text-center space-y-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-16 h-16 mx-auto rounded-2xl bg-blue-600/10 border border-blue-500/25 flex items-center justify-center"
        >
          <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        </motion.div>

        <SectionHeader
          eyebrow="SYSODEAMA Product Lab"
          title="Coming"
          accentWord="Soon."
          subtitle="We are engineering a suite of AI-native software products designed to automate complex operational workflows. Join the early access list below."
          as="h1"
        />

        <SurfaceCard className="p-6 sm:p-8 max-w-xl mx-auto" hover={false}>
          <form onSubmit={handleNotify} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your work email..."
              aria-label="Email address for product updates"
              className="flex-1 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none transition-colors"
            />
            <Button type="submit" variant="primary" size="md" disabled={status === 'sending'}>
              {status === 'sending' ? 'Joining...' : 'Notify Me'}
            </Button>
          </form>

          {status === 'success' && (
            <p className="mt-3 text-xs text-emerald-400 font-medium">
              You&apos;re on the list. We&apos;ll notify you as soon as our first product launches.
            </p>
          )}
          {status === 'error' && (
            <p className="mt-3 text-xs text-rose-400 font-medium">
              Could not submit right now. Please try again or reach out via Contact.
            </p>
          )}
        </SurfaceCard>

        <div className="flex justify-center gap-3">
          <Button to="/" variant="secondary" size="md">
            Back to Home
          </Button>
          <Button to="/services" variant="ghost" size="md">
            Explore Services →
          </Button>
        </div>
      </div>
    </div>
  );
}
