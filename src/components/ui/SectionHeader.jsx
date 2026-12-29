import { motion } from 'framer-motion';

export default function SectionHeader({
  eyebrow,
  title,
  accentWord,
  subtitle,
  align = 'center',
  as = 'h2',
  className = '',
}) {
  const Heading = as;
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={`${isCenter ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <div className={`inline-flex items-center gap-2 mb-4 ${isCenter ? 'justify-center' : ''}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-400">
            {eyebrow}
          </span>
        </div>
      )}

      <Heading
        className={`font-display font-bold tracking-tight text-white leading-[1.04] break-words ${
          as === 'h1'
            ? 'text-3xl sm:text-5xl lg:text-6xl'
            : 'text-2xl sm:text-4xl lg:text-5xl'
        }`}
      >
        {title}{' '}
        {accentWord && (
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-400">
            {accentWord}
          </span>
        )}
      </Heading>

      {subtitle && (
        <p className={`mt-4 text-base sm:text-lg text-zinc-400 leading-relaxed ${isCenter ? 'mx-auto max-w-xl' : ''}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
