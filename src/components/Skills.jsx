import React from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  DraftingCompass,
  Leaf,
  Lightbulb,
  MessageSquare,
  PenTool,
  Ruler,
  Terminal,
  Users,
  Workflow,
} from 'lucide-react';
import { SectionHeading } from './SectionHeading.jsx';
import { SKILL_CATEGORIES } from '../data/portfolioData.js';

const ICON_MAP = {
  Building2,
  Ruler,
  DraftingCompass,
  Leaf,
  PenTool,
  Terminal,
  Workflow,
  Lightbulb,
  Users,
  MessageSquare,
};

const INDICATOR_STYLE = {
  'Certified User': 'bg-teal-accent/15 text-teal-deep border-teal-accent/40',
  Completed: 'bg-teal-accent/15 text-teal-deep border-teal-accent/40',
  'Academic Core': 'bg-navy-900/5 text-navy-700 border-navy-700/20',
  'Core Practice': 'bg-navy-900/5 text-navy-700 border-navy-700/20',
  'Focus Area': 'bg-emerald-500/10 text-emerald-700 border-emerald-500/25',
  'Learning Track': 'bg-sky-500/10 text-sky-700 border-sky-500/25',
  'Hackathon Applied': 'bg-navy-900/5 text-navy-700 border-navy-700/20',
  Collaborative: 'bg-navy-900/5 text-navy-700 border-navy-700/20',
  'Core Strength': 'bg-teal-accent/15 text-teal-deep border-teal-accent/35',
};

export function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden border-y border-slate-200/80 bg-surface-light py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="Technical Skills"
          title="Tools, Foundations & Engineering Mindset"
          subtitle="A transparent snapshot of the technical disciplines, software tools, and collaborative skills I am actively developing — without arbitrary proficiency percentages."
        />

        <div className="space-y-12">
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <div key={category.code}>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45 }}
                className="mb-5 flex flex-wrap items-end justify-between gap-2 border-b border-slate-200 pb-3"
              >
                <div>
                  <div className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-teal-deep">
                    {category.code}
                  </div>
                  <h3 className="font-display text-xl font-bold text-navy-900 sm:text-2xl">
                    {category.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-500">{category.subtitle}</p>
              </motion.div>

              <div
                className={`grid gap-4 sm:grid-cols-2 ${
                  category.skills.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
                }`}
              >
                {category.skills.map((skill, idx) => {
                  const Icon = ICON_MAP[skill.icon] || Building2;
                  const badgeClass =
                    INDICATOR_STYLE[skill.indicator] ||
                    'bg-slate-100 text-slate-700 border-slate-200';

                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45, delay: catIdx * 0.04 + idx * 0.05 }}
                      whileHover={{ y: -4 }}
                      className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-teal-accent/60 hover:shadow-navy-card"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-teal-accent transition-transform duration-300 group-hover:scale-105">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span
                            className={`rounded-full border px-2.5 py-1 font-mono-tech text-[10px] font-medium uppercase tracking-[0.08em] ${badgeClass}`}
                          >
                            {skill.indicator}
                          </span>
                        </div>

                        <h4 className="mt-4 font-display text-base font-bold text-navy-900">
                          {skill.name}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                          {skill.note}
                        </p>
                      </div>

                      {/* Clean qualitative drafting accent rule (no invented % bar) */}
                      <div className="mt-5 flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-1 flex-1 rounded-full bg-navy-900/10 transition-colors duration-300 group-hover:bg-teal-accent" />
                        <span className="h-1 w-4 rounded-full bg-teal-accent/70" />
                        <span className="h-1 w-1.5 rounded-full bg-navy-700/40" />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
