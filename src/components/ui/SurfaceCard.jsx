export default function SurfaceCard({ children, className = '', hover = true, ...props }) {
  return (
    <div
      className={`relative rounded-2xl bg-[#0B0B0F]/90 border border-white/[0.07] backdrop-blur-xl overflow-hidden ${
        hover ? 'transition-all duration-300 hover:border-white/[0.15] hover:bg-[#0F0F15]' : ''
      } ${className}`}
      {...props}
    >
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      {children}
    </div>
  );
}
