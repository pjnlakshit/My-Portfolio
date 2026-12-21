import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Trophy, Zap } from 'lucide-react';
import { SectionHeading } from './SectionHeading.jsx';
import { ACTIVITIES } from '../data/portfolioData.js';

const ICON_MAP = {
  Trophy,
  Zap,
  Leaf,
};

export function Activities() {
  return (
    <section
      id="activities"
      className="blueprint-surface-light relative overflow-hidden bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Hackathons & Activities"
          title="Beyond the Classroom"
          subtitle="Participating in technical hackathons and sustainability initiatives that build practical teamwork, awareness, and problem-solving habits."
        />

        <div className="relative mx-auto max-w-5xl">
          {/* Center line on desktop, left line on mobile */}
          <div
            className="absolute bottom-4 left-6 top-4 w-px bg-gradient-to-b from-teal-accent via-navy-700/35 to-teal-accent/40 md:left-1/2 md:-translate-x-px"
            aria-hidden="true"
          />

          <div className="space-y-10 md:space-y-12">
            {ACTIVITIES.map((activity, idx) => {
              const Icon = ICON_MAP[activity.icon] || Trophy;
              const isLeft = idx % 2 === 0;

              return (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="relative grid md:grid-cols-2 md:gap-12"
                >
                  {/* Timeline Node */}
                  <div
                    className="absolute left-6 top-6 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-2xl border-2 border-white bg-navy-900 text-teal-accent shadow-navy-card md:left-1/2"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  {/* Card Placement */}
                  <div
                    className={`pl-16 md:pl-0 ${
                      isLeft ? 'md:col-start-1 md:pr-4' : 'md:col-start-2 md:pl-4'
                    }`}
                  >
                    <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-surface-light p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-accent/60 hover:bg-white hover:shadow-navy-card sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-tech inline-flex items-center rounded-full border border-teal-deep/25 bg-teal-accent/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-deep">
                          {activity.tag}
                        </span>
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-slate-400">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold text-navy-900 sm:text-2xl">
                        {activity.title}
                      </h3>
                      <div className="mt-1 text-sm font-semibold text-navy-700">
                        {activity.subtitle}
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">
                        {activity.description}
                      </p>

                      <div className="mt-5 flex items-center gap-2 border-t border-slate-200/80 pt-4 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-slate-500">
                        <span className="h-1.5 w-1.5 rounded-full bg-teal-accent" />
                        <span>{activity.theme}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
