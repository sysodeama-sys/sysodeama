export default function AmbientBackground({ accent = 'blue' }) {
  const accentColors = {
    blue: {
      top: 'bg-blue-600/14',
      bottom: 'bg-indigo-600/10',
    },
    indigo: {
      top: 'bg-indigo-600/14',
      bottom: 'bg-blue-600/10',
    },
    cyan: {
      top: 'bg-cyan-500/12',
      bottom: 'bg-emerald-500/10',
    },
    orange: {
      top: 'bg-orange-500/12',
      bottom: 'bg-blue-600/10',
    },
  };

  const palette = accentColors[accent] || accentColors.blue;

  return (
    <div className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
      <div className={`absolute top-[-18%] left-[-12%] w-[58vw] h-[58vw] max-w-[860px] max-h-[860px] ${palette.top} rounded-full blur-[170px]`} />
      <div className={`absolute bottom-[-5%] right-[-10%] w-[48vw] h-[48vw] max-w-[740px] max-h-[740px] ${palette.bottom} rounded-full blur-[160px]`} />
      <div
        className="absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_30%,#000_45%,transparent_100%)]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
    </div>
  );
}
