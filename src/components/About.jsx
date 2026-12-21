import React from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Columns3,
  Compass,
  Cpu,
  Droplets,
  Layers,
  PenTool,
  Sun,
  Target,
  Sprout,
  Wrench,
} from 'lucide-react';
import { SectionHeading } from './SectionHeading.jsx';
import { INTERESTS, PROFILE } from '../data/portfolioData.js';

const ICON_MAP = {
  Compass,
  Layers,
  Building2,
  Columns3,
  PenTool,
  Sun,
  Droplets,
  Cpu,
};

const PILLARS = [
  {
    icon: Sprout,
    title: 'Sustainability First',
    text: 'Approaching infrastructure, water, and energy with long-term environmental responsibility.',
  },
  {
    icon: Wrench,
    title: 'Real-World Problem Solving',
    text: 'Learning through hackathons and practical engineering concepts aimed at community impact.',
  },
  {
    icon: Target,
    title: 'Continuous Growth',
    text: 'Strengthening CAD, simulation, and core civil engineering foundations step by step.',
  },
];

export function About() {
  return (
    <section
      id="about"
      className="blueprint-surface-light relative overflow-hidden bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Designing Tomorrow’s Infrastructure with Purpose"
          subtitle="Combining core civil engineering fundamentals with sustainability, modern design tools, and an eagerness to solve practical challenges."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-surface-light p-7 shadow-navy-card sm:p-9">
              <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-bl-full bg-teal-accent/10" />

              <div className="mb-5 flex items-center gap-4">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-teal-accent/70 bg-white shadow-md">
                  <img
                    src={PROFILE.photoPath}
                    alt={`${PROFILE.name} portrait`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <div className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-teal-deep">
                    Engineering Profile
                  </div>
                  <div className="mt-0.5 font-display text-lg font-bold text-navy-900">
                    {PROFILE.name}
                  </div>
                </div>
              </div>

              <p className="text-base leading-relaxed text-slate-700">{PROFILE.intro}</p>

              <div className="mt-6 rounded-2xl border-l-4 border-teal-accent bg-white p-5 shadow-sm">
                <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em] text-navy-700">
                  Career Goal
                </div>
                <p className="mt-2 text-sm font-medium leading-relaxed text-navy-900">
                  {PROFILE.goal}
                </p>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-slate-500">
                    Department
                  </div>
                  <div className="mt-1 font-display text-sm font-semibold text-navy-900">
                    {PROFILE.department}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-slate-500">
                    Academic Level
                  </div>
                  <div className="mt-1 font-display text-sm font-semibold text-navy-900">
                    {PROFILE.academicYear} • {PROFILE.institutionShort}
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Engineering Pillars */}
            <div className="mt-6 grid gap-3">
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="flex items-start gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 transition-all hover:border-teal-accent/60 hover:shadow-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-teal-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-semibold text-navy-900">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{pillar.text}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Grid of 8 Highlighted Interests */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-navy-900">
                Areas of Interest & Exploration
              </h3>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-slate-500">
                {INTERESTS.length} Focus Areas
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {INTERESTS.map((item, idx) => {
                const Icon = ICON_MAP[item.icon] || Compass;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.05 }}
                    whileHover={{ y: -4 }}
                    className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-teal-accent/60 hover:shadow-navy-card"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface-light text-navy-700 transition-colors duration-300 group-hover:bg-teal-accent group-hover:text-navy-950">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-display text-base font-semibold text-navy-900">
                          {item.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-navy-700 to-teal-accent transition-transform duration-300 group-hover:scale-x-100" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
