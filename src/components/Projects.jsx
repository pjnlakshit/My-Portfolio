import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Droplets,
  ImagePlus,
  Recycle,
  Trash2,
  X,
  Zap,
  FileText,
  CheckCircle2,
} from 'lucide-react';
import { SectionHeading } from './SectionHeading.jsx';
import { PROJECTS } from '../data/portfolioData.js';

const ICON_MAP = {
  Droplets,
  Zap,
  Recycle,
};

const MEDIA_STORAGE_PREFIX = 'lakshit_project_media_';
const NOTES_STORAGE_PREFIX = 'lakshit_project_notes_';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [customMedia, setCustomMedia] = useState({});
  const [customNotes, setCustomNotes] = useState({});
  const [draftNote, setDraftNote] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const mediaMap = {};
    const notesMap = {};
    PROJECTS.forEach((p) => {
      try {
        const storedMedia = localStorage.getItem(`${MEDIA_STORAGE_PREFIX}${p.id}`);
        if (storedMedia) mediaMap[p.id] = JSON.parse(storedMedia);
        const storedNotes = localStorage.getItem(`${NOTES_STORAGE_PREFIX}${p.id}`);
        if (storedNotes) notesMap[p.id] = storedNotes;
      } catch {
        // Ignore storage errors
      }
    });
    setCustomMedia(mediaMap);
    setCustomNotes(notesMap);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    setDraftNote(customNotes[selectedProject.id] || '');
    setSavedNotice(false);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, customNotes]);

  const handleAddMedia = (event) => {
    if (!selectedProject) return;
    const files = Array.from(event.target.files || []).filter((f) => f.type.startsWith('image/'));
    if (!files.length) return;

    files.slice(0, 4).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const entry = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name: file.name,
          src: String(reader.result),
        };
        setCustomMedia((prev) => {
          const updatedList = [...(prev[selectedProject.id] || []), entry];
          try {
            localStorage.setItem(
              `${MEDIA_STORAGE_PREFIX}${selectedProject.id}`,
              JSON.stringify(updatedList)
            );
          } catch {
            // Storage quota guard
          }
          return { ...prev, [selectedProject.id]: updatedList };
        });
      };
      reader.readAsDataURL(file);
    });
    event.target.value = '';
  };

  const handleRemoveMedia = (projectId, mediaId) => {
    setCustomMedia((prev) => {
      const updatedList = (prev[projectId] || []).filter((item) => item.id !== mediaId);
      try {
        localStorage.setItem(`${MEDIA_STORAGE_PREFIX}${projectId}`, JSON.stringify(updatedList));
      } catch {
        // Ignore storage errors
      }
      return { ...prev, [projectId]: updatedList };
    });
  };

  const handleSaveNotes = () => {
    if (!selectedProject) return;
    setCustomNotes((prev) => ({ ...prev, [selectedProject.id]: draftNote }));
    try {
      localStorage.setItem(`${NOTES_STORAGE_PREFIX}${selectedProject.id}`, draftNote);
    } catch {
      // Ignore storage errors
    }
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <section
      id="projects"
      className="blueprint-surface-dark relative overflow-hidden bg-navy-900 py-20 md:py-28"
    >
      {/* Ambient background glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full opacity-35 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(0,191,166,0.35), transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(25,55,109,0.75), transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="Portfolio"
          title="My Projects & Innovations"
          subtitle="Exploring sustainable water systems, renewable energy, and practical civil engineering ideas through hackathons and independent concept work."
          dark
        />

        <div className="grid gap-7 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => {
            const Icon = ICON_MAP[project.icon] || Droplets;
            const extraCount = (customMedia[project.id] || []).length;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="group glass-dark flex flex-col overflow-hidden rounded-3xl shadow-glass-dark transition-all duration-300 hover:border-teal-accent/50"
              >
                {/* Project Visual */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-950">
                  <img
                    src={project.image}
                    alt={`${project.title} engineering visual`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/20 to-transparent" />

                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="font-mono-tech rounded-full border border-teal-accent/40 bg-navy-950/80 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-teal-bright backdrop-blur-md">
                      {project.code}
                    </span>
                  </div>

                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-navy-950/75 text-teal-accent backdrop-blur-md">
                    <Icon className="h-4 w-4" />
                  </div>

                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="truncate rounded-lg bg-navy-950/80 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
                      {project.event}
                    </span>
                    {extraCount > 0 && (
                      <span className="shrink-0 rounded-lg border border-teal-accent/40 bg-teal-accent/20 px-2 py-0.5 font-mono-tech text-[10px] text-teal-bright">
                        +{extraCount} media
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-teal-accent/90">
                    {project.category}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold leading-snug text-white">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  {/* Focus Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Card Footer Action */}
                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="flex w-full items-center justify-between rounded-xl border border-teal-accent/35 bg-teal-accent/10 px-4 py-3 text-sm font-semibold text-teal-bright transition-all duration-300 hover:bg-teal-accent hover:text-navy-950"
                    >
                      <span>Details &amp; Add Diagrams</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Helpful note on project media extensibility */}
        <p className="mt-8 text-center font-mono-tech text-xs text-slate-400">
          Each project supports adding photographs, technical diagrams, and notes locally via the
          details panel — or permanently in{' '}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-teal-bright">
            public/projects/
          </code>{' '}
          and{' '}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-teal-bright">
            src/data/portfolioData.js
          </code>
          .
        </p>
      </div>

      {/* Project Detail & Media Upload Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/85 p-4 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-navy-900 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Image Header */}
              <div className="relative aspect-[16/8] w-full overflow-hidden bg-navy-950">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/35 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-navy-950/80 text-white backdrop-blur-md transition-colors hover:border-teal-accent hover:text-teal-bright"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="absolute bottom-4 left-6 right-6">
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-teal-bright">
                    {selectedProject.code} • {selectedProject.event}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              <div className="space-y-7 p-6 sm:p-8">
                <div>
                  <h4 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-teal-accent">
                    Overview
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {selectedProject.description}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {selectedProject.extendedNotes}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-teal-accent">
                    Key Focus Areas
                  </h4>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {selectedProject.focus.map((point) => (
                      <div
                        key={point}
                        className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-slate-200"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-accent" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Project Media Slot */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h4 className="font-display text-base font-semibold text-white">
                        Project Photographs &amp; Technical Diagrams
                      </h4>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Attach local photos or CAD/block diagrams to preview them inside this
                        project card (saved in your browser).
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-2 rounded-xl bg-teal-accent px-4 py-2 text-xs font-semibold text-navy-950 transition-colors hover:bg-teal-bright"
                    >
                      <ImagePlus className="h-4 w-4" />
                      <span>Add Image / Diagram</span>
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleAddMedia}
                      className="hidden"
                    />
                  </div>

                  {(customMedia[selectedProject.id] || []).length > 0 ? (
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {customMedia[selectedProject.id].map((item) => (
                        <div
                          key={item.id}
                          className="group relative overflow-hidden rounded-xl border border-white/15 bg-navy-950"
                        >
                          <img
                            src={item.src}
                            alt={item.name}
                            className="h-36 w-full object-cover"
                          />
                          <div className="flex items-center justify-between gap-2 px-3 py-2">
                            <span className="truncate text-xs text-slate-300">{item.name}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveMedia(selectedProject.id, item.id)}
                              className="rounded p-1 text-slate-400 hover:bg-red-500/20 hover:text-red-300"
                              aria-label={`Remove ${item.name}`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-4 rounded-xl border border-dashed border-white/20 px-4 py-6 text-center text-xs text-slate-400">
                      No additional photos or technical diagrams attached yet.
                    </div>
                  )}
                </div>

                {/* Additional Notes Slot */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <div className="mb-2 flex items-center gap-2">
                    <FileText className="h-4 w-4 text-teal-accent" />
                    <h4 className="font-display text-base font-semibold text-white">
                      Additional Technical Information
                    </h4>
                  </div>
                  <textarea
                    rows={3}
                    value={draftNote}
                    onChange={(e) => setDraftNote(e.target.value)}
                    placeholder="Record prototype specifications, materials, observations, or CAD links here..."
                    className="w-full rounded-xl border border-white/15 bg-navy-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-teal-accent focus:outline-none"
                  />
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-slate-400">
                      Saved locally in your browser for quick portfolio updates.
                    </span>
                    <div className="flex items-center gap-3">
                      {savedNotice && (
                        <span className="text-xs font-medium text-teal-bright">Notes saved</span>
                      )}
                      <button
                        type="button"
                        onClick={handleSaveNotes}
                        className="rounded-lg border border-teal-accent/50 bg-teal-accent/15 px-4 py-2 text-xs font-semibold text-teal-bright transition-colors hover:bg-teal-accent hover:text-navy-950"
                      >
                        Save Notes
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
