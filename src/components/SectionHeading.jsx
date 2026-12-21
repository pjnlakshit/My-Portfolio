import React from 'react';
import { motion } from 'framer-motion';

export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
  dark = false,
  align = 'left',
}) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 md:mb-16 ${isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-3 font-mono-tech text-xs font-medium uppercase tracking-[0.2em] ${
          dark ? 'text-teal-accent' : 'text-teal-deep'
        }`}
      >
        <span
          className={`inline-flex h-6 items-center rounded border px-2 text-[11px] ${
            dark
              ? 'border-teal-accent/40 bg-teal-accent/10 text-teal-bright'
              : 'border-teal-deep/30 bg-teal-accent/10 text-teal-deep'
          }`}
        >
          {index}
        </span>
        <span className={`h-px w-8 ${dark ? 'bg-teal-accent/50' : 'bg-teal-deep/40'}`} />
        <span>{eyebrow}</span>
      </div>

      <h2
        className={`font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] ${
          dark ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            dark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
