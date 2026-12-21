import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, BadgeCheck, Cpu, Eye, HeartPulse, ImagePlus, Trash2, X } from 'lucide-react';
import { SectionHeading } from './SectionHeading.jsx';
import { CERTIFICATIONS } from '../data/portfolioData.js';

const ICON_MAP = {
  BadgeCheck,
  Award,
  Cpu,
  HeartPulse,
};

const CERT_STORAGE_PREFIX = 'lakshit_cert_image_';

export function Certifications() {
  const [certImages, setCertImages] = useState({});
  const [activeUploadId, setActiveUploadId] = useState(null);
  const [previewCert, setPreviewCert] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const map = {};
    CERTIFICATIONS.forEach((cert) => {
      try {
        const stored = localStorage.getItem(`${CERT_STORAGE_PREFIX}${cert.id}`);
        if (stored) map[cert.id] = stored;
      } catch {
        // Ignore storage errors
      }
    });
    setCertImages(map);
  }, []);

  useEffect(() => {
    if (!previewCert) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewCert]);

  const openFilePicker = (certId) => {
    setActiveUploadId(certId);
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file || !activeUploadId || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result);
      setCertImages((prev) => ({ ...prev, [activeUploadId]: dataUrl }));
      try {
        localStorage.setItem(`${CERT_STORAGE_PREFIX}${activeUploadId}`, dataUrl);
      } catch {
        // Ignore quota errors
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleRemoveImage = (certId) => {
    setCertImages((prev) => {
      const next = { ...prev };
      delete next[certId];
      return next;
    });
    try {
      localStorage.removeItem(`${CERT_STORAGE_PREFIX}${certId}`);
    } catch {
      // Ignore errors
    }
    if (previewCert?.id === certId) setPreviewCert(null);
  };

  return (
    <section
      id="certifications"
      className="blueprint-surface-dark relative overflow-hidden bg-gradient-to-b from-navy-900 via-navy-900 to-navy-950 py-20 md:py-28"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[44rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(25,55,109,0.9), transparent 70%)' }}
        aria-hidden="true"
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Upload certificate or badge image"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Credentials"
          title="Certifications and Professional Learning"
          subtitle="Verified coursework, technical drafting credentials, and life-safety training — each card supports uploading certificate or badge images anytime."
          dark
        />

        <div className="grid gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, idx) => {
            const Icon = ICON_MAP[cert.icon] || Award;
            const uploadedImg = certImages[cert.id];

            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className={`glass-dark group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 shadow-glass-dark transition-all duration-300 sm:p-7 ${
                  cert.highlight
                    ? 'border-teal-accent/45 hover:border-teal-accent'
                    : 'hover:border-teal-accent/45'
                }`}
              >
                {cert.highlight && (
                  <div
                    className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-teal-accent/15 blur-2xl"
                    aria-hidden="true"
                  />
                )}

                <div>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-teal-accent/40 bg-teal-accent/15 text-teal-bright shadow-teal-glow">
                      <Icon className="h-7 w-7" />
                    </div>
                    <span className="font-mono-tech rounded-full border border-teal-accent/35 bg-white/5 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-teal-bright">
                      {cert.badgeLabel}
                    </span>
                  </div>

                  <div className="mt-5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-slate-400">
                    {cert.category}
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
                    {cert.title}
                  </h3>
                  <div className="mt-1 text-sm font-medium text-teal-accent/90">{cert.issuer}</div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{cert.description}</p>
                </div>

                {/* Certificate / Badge Image Upload & Preview Area */}
                <div className="mt-6 border-t border-white/10 pt-5">
                  {uploadedImg ? (
                    <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-navy-950/60 p-3">
                      <img
                        src={uploadedImg}
                        alt={`${cert.title} preview`}
                        className="h-16 w-24 shrink-0 rounded-xl border border-white/10 object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-semibold text-white">Badge / Certificate Added</div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => setPreviewCert(cert)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-accent/20 px-2.5 py-1 text-[11px] font-semibold text-teal-bright hover:bg-teal-accent hover:text-navy-950"
                          >
                            <Eye className="h-3 w-3" />
                            View
                          </button>
                          <button
                            type="button"
                            onClick={() => openFilePicker(cert.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-2.5 py-1 text-[11px] text-slate-200 hover:bg-white/10"
                          >
                            Replace
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(cert.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-400/25 px-2 py-1 text-[11px] text-red-300 hover:bg-red-500/20"
                            aria-label={`Remove image for ${cert.title}`}
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-white/20 bg-white/[0.02] px-4 py-3">
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-slate-300">
                          Certificate / badge image slot ready
                        </div>
                        <div className="truncate font-mono-tech text-[10px] text-slate-500">
                          {cert.imageHint}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => openFilePicker(cert.id)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-teal-accent/40 bg-teal-accent/10 px-3 py-1.5 text-xs font-semibold text-teal-bright transition-colors hover:bg-teal-accent hover:text-navy-950"
                      >
                        <ImagePlus className="h-3.5 w-3.5" />
                        <span>Upload Preview</span>
                      </button>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Certificate Preview Modal */}
      <AnimatePresence>
        {previewCert && certImages[previewCert.id] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`${previewCert.title} image preview`}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-3xl border border-white/20 bg-navy-900 p-4 shadow-2xl"
            >
              <div className="mb-3 flex items-center justify-between gap-4 px-2">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{previewCert.title}</h3>
                  <p className="text-xs text-teal-accent">{previewCert.issuer}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:border-teal-accent hover:text-teal-bright"
                  aria-label="Close preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <img
                src={certImages[previewCert.id]}
                alt={previewCert.title}
                className="max-h-[75vh] w-auto rounded-2xl object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
