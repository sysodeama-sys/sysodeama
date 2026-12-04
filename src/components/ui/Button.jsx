import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_8px_28px_-6px_rgba(37,99,235,0.45)] hover:shadow-[0_12px_32px_-4px_rgba(59,130,246,0.55)] border border-blue-500/40',
  secondary:
    'bg-white/[0.04] hover:bg-white/[0.08] text-zinc-200 hover:text-white border border-white/10 hover:border-white/20',
  ghost:
    'bg-transparent hover:bg-white/[0.05] text-zinc-400 hover:text-white border border-transparent',
};

const SIZES = {
  sm: 'px-4 py-2 text-[11px] rounded-xl',
  md: 'px-6 py-3 text-xs rounded-xl',
  lg: 'px-7 py-3.5 text-xs sm:text-sm rounded-xl',
};

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 font-semibold uppercase tracking-[0.14em] transition-all duration-300 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
