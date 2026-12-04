import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import logoImg from '../assets/LOGO.png';
import { navbarBrandName } from '../data/homeData';

const NAV_ITEMS = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Products', path: '/products' },
  // { name: 'Pricing', path: '/pricing' },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <header className="fixed inset-x-0 top-4 sm:top-5 z-[100] flex justify-center px-4 pointer-events-none">
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 28, stiffness: 140 }}
        aria-label="Primary Navigation"
        className={`pointer-events-auto flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-2xl border transition-all duration-500 w-full max-w-4xl lg:w-auto backdrop-blur-2xl ${
          scrolled
            ? 'bg-[#0B0B0F]/90 border-white/12 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.9)]'
            : 'bg-[#0B0B0F]/70 border-white/[0.07]'
        }`}
      >
        <NavLink to="/" className="flex items-center gap-2.5 pl-1.5 pr-2 shrink-0 group">
          <div className="w-8 h-8 flex items-center justify-center rounded-xl bg-white/[0.04] border border-white/10 overflow-hidden group-hover:border-blue-500/40 transition-colors">
            <img src={logoImg} alt="SYSODEAMA" className="w-full h-full object-contain p-1" />
          </div>
          <span className="font-display font-bold text-white tracking-tight text-sm uppercase">
            {navbarBrandName}
            <span className="text-blue-500">.</span>
          </span>
        </NavLink>

        <div className="hidden lg:flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.name} to={item.path} className="relative">
              {({ isActive }) => (
                <div className="relative px-3.5 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors duration-200">
                  <span className={`relative z-10 transition-colors ${isActive ? 'text-white' : 'text-zinc-400 hover:text-white'}`}>
                    {item.name}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-white/[0.07] border border-white/10 rounded-xl z-0"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    >
                      <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-blue-400/70 to-transparent" />
                    </motion.div>
                  )}
                </div>
              )}
            </NavLink>
          ))}

          <div className="w-px h-4 bg-white/10 mx-2" />

          <Link
            to="/contact"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-semibold tracking-[0.14em] uppercase rounded-xl shadow-[0_4px_20px_rgba(37,99,235,0.35)] transition-all duration-300 active:scale-95 mr-0.5"
          >
            Get in Touch
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden w-9 h-9 flex flex-col items-center justify-center text-white bg-white/[0.05] hover:bg-white/10 rounded-xl transition-all active:scale-90 mr-0.5"
          aria-label="Toggle Menu"
          aria-expanded={isMobileMenuOpen}
        >
          <div className="space-y-1.5 flex flex-col items-center">
            <motion.span
              animate={isMobileMenuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
              className="w-4 h-0.5 bg-current rounded-full origin-center block"
            />
            <motion.span
              animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-4 h-0.5 bg-current rounded-full block"
            />
            <motion.span
              animate={isMobileMenuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
              className="w-4 h-0.5 bg-current rounded-full origin-center block"
            />
          </div>
        </button>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 bg-black/70 backdrop-blur-md z-[-1] pointer-events-auto"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ y: -14, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -14, opacity: 0, scale: 0.98 }}
              transition={{ type: 'spring', duration: 0.35 }}
              className="absolute top-20 left-4 right-4 bg-[#0B0B0F] border border-white/10 rounded-2xl p-3 shadow-2xl space-y-1"
              onClick={(e) => e.stopPropagation()}
            >
              {[...NAV_ITEMS, { name: 'FAQ', path: '/faq' }, { name: 'Contact', path: '/contact' }].map((item, idx) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03 }}
                >
                  <NavLink
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-4 py-3 text-base font-display font-semibold uppercase tracking-tight rounded-xl transition-all ${
                        isActive ? 'text-white bg-blue-600' : 'text-zinc-300 hover:text-white hover:bg-white/[0.05]'
                      }`
                    }
                  >
                    <span>{item.name}</span>
                  </NavLink>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
