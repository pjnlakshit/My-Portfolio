import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, MapPin, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from './SectionHeading.jsx';
import { EDUCATION } from '../data/portfolioData.js';

export function Education() {
  return (
    <section
      id="education"
      className="relative overflow-hidden border-y border-slate-200/80 bg-surface-light py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Education"
          title="Academic Foundation"
          subtitle="Structured civil engineering education paired with active hands-on design and sustainability exploration."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Vertical architectural timeline stem */}
          <div
            className="absolute bottom-2 left-5 top-2 hidden w-px bg-gradient-to-b from-teal-accent via-navy-700/40 to-transparent sm:block"
            aria-hidden="true"
          />

          {EDUCATION.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative sm:pl-16"
            >
              {/* Timeline node */}
              <div
                className="absolute left-0 top-8 hidden h-10 w-10 items-center justify-center rounded-xl border-2 border-teal-accent bg-navy-900 text-teal-accent shadow-teal-glow sm:flex"
                aria-hidden="true"
              >
                <GraduationCap className="h-5 w-5" />
              </div>

              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-navy-card">
                {/* Dark Navy architectural top band */}
                <div className="relative flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-navy-900 via-navy-800 to-navy-700 px-6 py-6 sm:px-8">
                  <div>
                    <div className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-teal-accent/40 bg-teal-accent/15 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-teal-bright">
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-accent" />
                      {item.status}
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                      {item.institution}
                    </h3>
                  </div>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 font-display text-sm font-bold tracking-wider text-teal-bright backdrop-blur-sm">
                    {item.shortName}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-slate-200/80 bg-surface-light p-4">
                      <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-slate-500">
                        <BookOpen className="h-3.5 w-3.5 text-teal-deep" />
                        Department
                      </div>
                      <div className="mt-1.5 font-display text-base font-semibold text-navy-900">
                        {item.department}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200/80 bg-surface-light p-4">
                      <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-slate-500">
                        <GraduationCap className="h-3.5 w-3.5 text-teal-deep" />
                        Academic Level
                      </div>
                      <div className="mt-1.5 font-display text-base font-semibold text-navy-900">
                        {item.level}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200/80 bg-surface-light p-4">
                      <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-slate-500">
                        <MapPin className="h-3.5 w-3.5 text-teal-deep" />
                        Institution
                      </div>
                      <div className="mt-1.5 font-display text-base font-semibold text-navy-900">
                        {item.shortName}
                      </div>
                    </div>
                  </div>

                  <p className="mt-6 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {item.summary}
                  </p>

                  <div className="mt-6 border-t border-slate-200/80 pt-5">
                    <div className="font-mono-tech mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
                      Current Focus Areas
                    </div>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {item.highlights.map((highlight) => (
                        <div
                          key={highlight}
                          className="flex items-center gap-2.5 rounded-xl bg-surface-light px-3.5 py-2.5 text-sm font-medium text-navy-900"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-deep" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
