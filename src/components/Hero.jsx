import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Compass,
  Download,
  ImagePlus,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { BlueprintBackground } from './BlueprintBackground.jsx';
import { PROFILE } from '../data/portfolioData.js';
import { triggerResumeDownload } from '../utils/resumeGenerator.js';

const PHOTO_STORAGE_KEY = 'lakshit_portfolio_profile_preview';

export function Hero() {
  const [photoSrc, setPhotoSrc] = useState(PROFILE.photoPath);
  const [usingFallback, setUsingFallback] = useState(false);
  const [resumeNote, setResumeNote] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.removeItem(PHOTO_STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handlePhotoError = () => {
    setUsingFallback(true);
  };

  const handleLocalPreview = (event) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result);
      setPhotoSrc(result);
      setUsingFallback(false);
      try {
        localStorage.setItem(PHOTO_STORAGE_KEY, result);
      } catch {
        // Ignore quota errors on very large photos
      }
    };
    reader.readAsDataURL(file);
  };

  const handleExploreClick = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleResumeClick = async () => {
    const res = await triggerResumeDownload();
    if (res.mode === 'pdf') {
      setResumeNote('Downloading your PDF resume.');
    } else if (res.mode === 'generated') {
      setResumeNote('Opened printable resume — click "Print / Save as PDF" or add public/resume.pdf.');
    } else {
      setResumeNote('Downloaded printable resume HTML — open and print to PDF.');
    }
    window.setTimeout(() => setResumeNote(''), 5000);
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-navy-900 pb-20 pt-28 md:pb-24 md:pt-32"
    >
      <BlueprintBackground />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Content Column */}
        <div className="min-w-0 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0.95, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-teal-accent/35 bg-teal-accent/10 px-3 py-1.5 backdrop-blur-md sm:gap-2.5 sm:px-4"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-accent" />
            </span>
            <span className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.12em] text-teal-bright sm:text-[11px] sm:tracking-[0.18em]">
              {PROFILE.academicYear} • {PROFILE.department} • {PROFILE.institutionShort}
            </span>
          </motion.div>

          <motion.h1
            initial={{ y: 12 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-6xl xl:text-[4.45rem]"
          >
            <span className="text-gradient-teal inline-block">{PROFILE.displayName}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0.95, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-base font-medium text-slate-200 sm:text-xl"
          >
            <Compass className="h-5 w-5 shrink-0 text-teal-accent" />
            <span>{PROFILE.role}</span>
            <span className="hidden text-teal-accent/60 sm:inline">|</span>
            <span className="text-sm font-normal text-slate-300 sm:text-base">
              Aspiring Engineer • Sustainability Enthusiast
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0.95, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mt-6 max-w-2xl border-l-2 border-teal-accent pl-4 font-display text-base font-medium text-white/95 sm:text-xl"
          >
            &ldquo;{PROFILE.tagline}&rdquo;
          </motion.p>

          <motion.p
            initial={{ opacity: 0.95, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-slate-300 sm:text-[1.05rem]"
          >
            {PROFILE.intro}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0.95, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4"
          >
            <button
              type="button"
              onClick={handleExploreClick}
              className="group inline-flex items-center gap-2.5 rounded-xl bg-teal-accent px-7 py-3.5 text-sm font-semibold text-navy-950 shadow-teal-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-bright"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={handleResumeClick}
              className="group inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-accent/60 hover:bg-white/10"
            >
              <Download className="h-4 w-4 text-teal-accent transition-transform duration-300 group-hover:translate-y-0.5" />
              <span>Download Resume</span>
            </button>
          </motion.div>

          {resumeNote && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-teal-accent/30 bg-teal-accent/10 px-3.5 py-2 text-xs text-teal-bright"
              role="status"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              <span>{resumeNote}</span>
            </motion.p>
          )}

          {/* Factual Quick Highlight Strip */}
          <motion.div
            initial={{ opacity: 0.95, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {[
              { label: 'Institution', value: 'KPRIET' },
              { label: 'Hackathon', value: 'SIH 2026' },
              { label: '24-Hr Event', value: 'Fusion 2026' },
              { label: 'Credential', value: 'AutoCAD' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 backdrop-blur-sm"
              >
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-slate-400">
                  {item.label}
                </div>
                <div className="mt-1 font-display text-sm font-semibold text-white">
                  {item.value}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Profile Portrait Frame */}
        <motion.div
          initial={{ opacity: 0.95, scale: 0.98, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex w-full min-w-0 max-w-[340px] flex-col justify-center sm:max-w-[390px] lg:col-span-5 lg:max-w-[410px]"
        >
          {/* Ambient glowing halo */}
          <div
            className="pointer-events-none absolute -inset-6 rounded-[2.25rem] opacity-60 blur-3xl"
            style={{
              background:
                'radial-gradient(circle at 35% 30%, rgba(0, 191, 166, 0.35), rgba(25, 55, 109, 0.35) 55%, transparent 75%)',
            }}
            aria-hidden="true"
          />

          {/* Outer CAD bracket corner marks wrapping ONLY the portrait frame */}
          <div className="relative w-full">
            <span className="pointer-events-none absolute -left-2.5 -top-2.5 h-6 w-6 border-l-2 border-t-2 border-teal-accent/85 sm:-left-3 sm:-top-3 sm:h-7 sm:w-7" />
            <span className="pointer-events-none absolute -right-2.5 -top-2.5 h-6 w-6 border-r-2 border-t-2 border-teal-accent/85 sm:-right-3 sm:-top-3 sm:h-7 sm:w-7" />
            <span className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-6 w-6 border-b-2 border-l-2 border-teal-accent/85 sm:-bottom-3 sm:-left-3 sm:h-7 sm:w-7" />
            <span className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-6 w-6 border-b-2 border-r-2 border-teal-accent/85 sm:-bottom-3 sm:-right-3 sm:h-7 sm:w-7" />

            {/* Rounded architectural frame with glowing border */}
            <div className="rounded-[2rem] bg-gradient-to-br from-teal-accent/70 via-navy-700/70 to-teal-accent/30 p-[2px] shadow-teal-glow">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[calc(2rem-2px)] bg-white">
                {!usingFallback ? (
                  <img
                    src={photoSrc}
                    alt={`${PROFILE.name} — Civil Engineering Student`}
                    onError={handlePhotoError}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="blueprint-surface-dark flex h-full w-full flex-col items-center justify-center bg-navy-900 p-8 text-center">
                    <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-teal-accent/50 bg-navy-800/90 shadow-teal-glow">
                      <span className="font-display text-3xl font-bold tracking-wider text-teal-bright">
                        {PROFILE.initials}
                      </span>
                      <span className="absolute -inset-2 rounded-full border border-dashed border-white/20" />
                    </div>
                    <h2 className="mt-6 font-display text-lg font-semibold text-white">
                      {PROFILE.name}
                    </h2>
                    <p className="mt-2 max-w-[240px] text-xs leading-relaxed text-slate-300">
                      Place your actual photograph at{' '}
                      <code className="font-mono-tech rounded bg-white/10 px-1.5 py-0.5 text-teal-bright">
                        public/profile-photo.jpg
                      </code>{' '}
                      to display it here permanently.
                    </p>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="mt-5 inline-flex items-center gap-2 rounded-lg border border-teal-accent/50 bg-teal-accent/15 px-4 py-2 text-xs font-semibold text-teal-bright transition-colors hover:bg-teal-accent hover:text-navy-950"
                    >
                      <ImagePlus className="h-3.5 w-3.5" />
                      <span>Preview Your Photo</span>
                    </button>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLocalPreview}
                  className="hidden"
                  aria-label="Preview profile photograph"
                />
              </div>
            </div>
          </div>

          {/* Clean identity card beneath portrait (keeps photo & CAD brackets tidy) */}
          {!usingFallback && (
            <div className="relative mt-5 flex items-center justify-between rounded-2xl border border-white/12 bg-navy-950/80 px-4 py-3 backdrop-blur-md">
              <div>
                <div className="font-display text-sm font-semibold text-white">
                  {PROFILE.name}
                </div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-teal-accent">
                  {PROFILE.institutionShort} • {PROFILE.department}
                </div>
              </div>
              <Sparkles className="h-4 w-4 shrink-0 text-teal-accent" />
            </div>
          )}

          {/* Tiny coordinate caption */}
          <div className="relative mt-3 flex items-center justify-between px-1 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-slate-400">
            <span>FIG 01. PORTRAIT</span>
            <span className="text-teal-accent/80">SUSTAINABLE CIVIL ENG.</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
