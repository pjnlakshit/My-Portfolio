import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Linkedin,
  Mail,
  Phone,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { SectionHeading } from './SectionHeading.jsx';
import { PROFILE } from '../data/portfolioData.js';

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() || '';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.state !== 'idle') setStatus({ state: 'idle', message: '' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(formData.subject || `Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({
        state: 'error',
        message: 'Please fill in your name, email address, and message before sending.',
      });
      return;
    }

    // Never fake form submission when no email endpoint is configured.
    if (!FORMSPREE_ENDPOINT) {
      setStatus({
        state: 'unconfigured',
        message:
          'Direct email service (VITE_FORMSPREE_ENDPOINT) is not configured yet. Click below to open your email app with this message pre-filled, or see README.md to enable direct form submission.',
      });
      return;
    }

    setStatus({ state: 'submitting', message: '' });
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim() || 'Portfolio Contact Form',
          message: formData.message.trim(),
        }),
      });

      if (response.ok) {
        setStatus({
          state: 'success',
          message: 'Thank you! Your message has been sent successfully.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({
          state: 'error',
          message:
            'The email service could not accept your message right now. You can also reach out directly using the email button below.',
        });
      }
    } catch {
      setStatus({
        state: 'error',
        message: 'Network error while sending your message. Please try again or email directly.',
      });
    }
  };

  return (
    <section
      id="contact"
      className="blueprint-surface-light relative overflow-hidden bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="07"
          eyebrow="Contact Me"
          title="Let’s Connect & Collaborate"
          subtitle="Open to engineering conversations, hackathon collaborations, learning opportunities, and discussions about sustainable infrastructure."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Direct Contact Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="group rounded-2xl border border-slate-200 bg-surface-light p-5 transition-all hover:border-teal-accent/60 hover:bg-white hover:shadow-navy-card">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-teal-accent">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-slate-500">
                      Personal Email
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-1 block break-all font-display text-base font-bold text-navy-900 transition-colors hover:text-teal-deep sm:text-lg"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-teal-accent hover:text-teal-deep"
                >
                  {copied ? <Check className="h-4 w-4 text-teal-deep" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
              {copied && (
                <div className="mt-2 pl-16 text-xs font-medium text-teal-deep" role="status">
                  Email copied to clipboard
                </div>
              )}
            </div>

            {/* Phone Card */}
            <a
              href={`tel:${PROFILE.phoneHref}`}
              className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-surface-light p-5 transition-all hover:border-teal-accent/60 hover:bg-white hover:shadow-navy-card"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-teal-accent">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-slate-500">
                  Phone
                </div>
                <div className="mt-1 font-display text-base font-bold text-navy-900 transition-colors group-hover:text-teal-deep sm:text-lg">
                  {PROFILE.phone}
                </div>
                <div className="mt-0.5 text-xs text-slate-500">Tap to call directly</div>
              </div>
            </a>

            {/* LinkedIn CTA Card */}
            <div className="rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 p-6 text-white shadow-navy-card">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-teal-accent/70 bg-white shadow-teal-glow">
                  <img
                    src={PROFILE.photoPath}
                    alt={`${PROFILE.name}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-teal-bright">
                    <Linkedin className="h-3.5 w-3.5" />
                    <span>Professional Network</span>
                  </div>
                  <h3 className="mt-0.5 font-display text-lg font-bold">Connect on LinkedIn</h3>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Follow my civil engineering journey, projects, hackathons, and certifications on
                LinkedIn.
              </p>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-accent px-5 py-3 text-sm font-semibold text-navy-950 transition-all hover:bg-teal-bright"
              >
                <span>Open LinkedIn Profile</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-slate-200 bg-surface-light p-6 shadow-navy-card sm:p-8 md:p-9"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-2xl font-bold text-navy-900">Send a Message</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Fill out the form below to start a conversation.
                  </p>
                </div>
                <span
                  className={`rounded-full border px-3 py-1 font-mono-tech text-[10px] font-medium uppercase tracking-[0.14em] ${
                    FORMSPREE_ENDPOINT
                      ? 'border-teal-accent/40 bg-teal-accent/10 text-teal-deep'
                      : 'border-slate-300 bg-white text-slate-600'
                  }`}
                >
                  {FORMSPREE_ENDPOINT ? 'Formspree Live' : 'Email App / Setup Ready'}
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-navy-900"
                  >
                    Name <span className="text-teal-deep">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-accent focus:outline-none focus:ring-2 focus:ring-teal-accent/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-navy-900"
                  >
                    Email <span className="text-teal-deep">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-accent focus:outline-none focus:ring-2 focus:ring-teal-accent/20"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-navy-900"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project collaboration, hackathon, or general inquiry"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-accent focus:outline-none focus:ring-2 focus:ring-teal-accent/20"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-navy-900"
                >
                  Message <span className="text-teal-deep">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-accent focus:outline-none focus:ring-2 focus:ring-teal-accent/20"
                />
              </div>

              {/* Transparent Feedback Banner */}
              {status.state === 'success' && (
                <div
                  className="mt-5 flex items-start gap-3 rounded-xl border border-teal-accent/50 bg-teal-accent/10 p-4 text-sm text-navy-900"
                  role="status"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-deep" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.state === 'error' && (
                <div
                  className="mt-5 flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900"
                  role="alert"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  <div>
                    <p>{status.message}</p>
                    <a
                      href={buildMailtoHref()}
                      className="mt-2 inline-flex items-center gap-1.5 font-semibold text-red-700 underline hover:text-red-900"
                    >
                      Open in Email App instead
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              )}

              {status.state === 'unconfigured' && (
                <div
                  className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950"
                  role="status"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                    <div>
                      <p className="font-semibold">Direct form endpoint not connected yet</p>
                      <p className="mt-1 text-xs leading-relaxed text-amber-900">
                        {status.message}
                      </p>
                      <a
                        href={buildMailtoHref()}
                        className="mt-3 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-700"
                      >
                        <Mail className="h-3.5 w-3.5 text-teal-accent" />
                        <span>Send via Email App</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status.state === 'submitting'}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-navy-900 px-7 py-3.5 text-sm font-semibold text-white shadow-navy-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-accent hover:text-navy-950 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{status.state === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </button>

                <span className="text-xs text-slate-500">
                  Or email directly at{' '}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-semibold text-navy-700 underline decoration-teal-accent/60 underline-offset-2 hover:text-teal-deep"
                  >
                    {PROFILE.email}
                  </a>
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
