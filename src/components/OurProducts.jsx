import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fetchProducts } from '../api/projectsApi';
import SectionHeader from './ui/SectionHeader';
import SurfaceCard from './ui/SurfaceCard';
import Button from './ui/Button';

function ProductCard({ product, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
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
          <div className="absolute top-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded-lg font-mono text-[10px] text-zinc-300">
            {product.year}
          </div>
        </div>

        <div className="p-6 flex flex-col flex-1 gap-4">
          <div>
            {product.type && (
              <p className="font-mono text-[10px] uppercase tracking-widest text-blue-400 mb-1">
                {product.type}
              </p>
            )}
            <h2 className="font-display text-2xl font-bold text-white group-hover:text-blue-400 transition-colors tracking-tight">
              {product.title}
            </h2>
            {product.tagline && (
              <p className="text-xs font-medium text-zinc-300 mt-1">{product.tagline}</p>
            )}
            <p className="text-sm text-zinc-400 leading-relaxed mt-2 line-clamp-3">
              {product.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 mt-auto">
            {product.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 bg-white/[0.03] border border-white/[0.07] font-mono text-[10px] uppercase tracking-wider rounded-lg text-zinc-400"
              >
                {t}
              </span>
            ))}
            {product.tech.length > 4 && (
              <span className="px-2.5 py-1 bg-white/[0.03] border border-white/[0.07] font-mono text-[10px] rounded-lg text-zinc-500">
                +{product.tech.length - 4}
              </span>
            )}
          </div>

          <div className="flex gap-2.5 pt-3 border-t border-white/[0.06]">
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
  );
}

export default function OurProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const api = import.meta.env.VITE_API_URL || 'https://sysodeama-backend.onrender.com';

  useEffect(() => {
    let active = true;
    fetchProducts()
      .then((items) => {
        if (active) setProducts(items);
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
    <div className="w-full">
      <section className="pt-32 sm:pt-36 pb-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeader
            eyebrow="SYSODEAMA Product Lab"
            title="Products Built"
            accentWord="In-House"
            subtitle="Explore our internal software products—crafted for real-time collaboration, workspace execution, and modern communication."
            as="h1"
          />
        </div>
      </section>

      <section className="pb-20 px-4 sm:px-6 max-w-7xl mx-auto">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[0, 1].map((idx) => (
              <SurfaceCard key={idx} className="animate-pulse h-[420px]" hover={false}>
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
              Unable to load products from the backend right now. Please try again shortly.
            </p>
          </SurfaceCard>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
      </section>

      <section className="pb-24 px-4 sm:px-6 max-w-3xl mx-auto text-center">
        <SurfaceCard className="p-8 sm:p-10 space-y-5" hover={false}>
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-blue-400">
              Early Access
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Get notified on new product launches
            </h2>
            <p className="text-sm text-zinc-400 max-w-md mx-auto">
              Join our release list for updates on Kaarya, PravahChat, and upcoming tools from SYSODEAMA Product Lab.
            </p>
          </div>

          <form onSubmit={handleNotify} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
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
            <p className="text-xs text-emerald-400 font-medium">
              You&apos;re on the list. We&apos;ll notify you as soon as our next release ships.
            </p>
          )}
          {status === 'error' && (
            <p className="text-xs text-rose-400 font-medium">
              Could not submit right now. Please try again or reach out via Contact.
            </p>
          )}
        </SurfaceCard>
      </section>
    </div>
  );
}
