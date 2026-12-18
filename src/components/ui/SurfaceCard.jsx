export default function SurfaceCard({ children, className = '', hover = true, ...props }) {
  return (
    <div
      className={`relative rounded-2xl bg-[#0C0C12]/90 border border-white/[0.08] backdrop-blur-xl overflow-hidden ${
        hover
          ? 'transition-all duration-300 hover:border-white/[0.18] hover:bg-[#12121B] hover:shadow-[0_16px_40px_-16px_rgba(37,99,235,0.22)]'
          : ''
      } ${className}`}
      {...props}
    >
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      {children}
    </div>
  );
}
