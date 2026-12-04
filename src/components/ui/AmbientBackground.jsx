export default function AmbientBackground({ accent = 'blue' }) {
  const accentColors = {
    blue: {
      top: 'bg-blue-600/12',
      bottom: 'bg-indigo-600/8',
    },
    indigo: {
      top: 'bg-indigo-600/12',
      bottom: 'bg-blue-600/8',
    },
    cyan: {
      top: 'bg-cyan-500/10',
      bottom: 'bg-emerald-500/8',
    },
    orange: {
      top: 'bg-orange-500/10',
      bottom: 'bg-blue-600/8',
    },
  };

  const palette = accentColors[accent] || accentColors.blue;

  return (
    <div className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
      <div className={`absolute top-[-15%] left-[-10%] w-[55vw] h-[55vw] max-w-[820px] max-h-[820px] ${palette.top} rounded-full blur-[160px]`} />
      <div className={`absolute bottom-[0%] right-[-10%] w-[45vw] h-[45vw] max-w-[700px] max-h-[700px] ${palette.bottom} rounded-full blur-[150px]`} />
      <div
        className="absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_35%,#000_45%,transparent_100%)]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
    </div>
  );
}
