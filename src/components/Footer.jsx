import React from 'react';
import { Linkedin, Mail, Phone } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData.js';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-teal-accent/50 bg-gradient-to-br from-navy-800 to-navy-700">
                <span className="font-display text-xs font-bold tracking-wider text-teal-bright">
                  {PROFILE.initials}
                </span>
              </span>
              <div>
                <div className="font-display text-lg font-bold tracking-wider text-white">
                  {PROFILE.displayName}
                </div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-teal-accent">
                  {PROFILE.department} • {PROFILE.institutionShort}
                </div>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              &ldquo;{PROFILE.tagline}&rdquo;
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h3 className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              Quick Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-slate-400 transition-colors hover:text-teal-bright"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social / Direct */}
          <div className="md:col-span-3">
            <h3 className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              Get in Touch
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Lakshit P J N"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-teal-accent hover:bg-teal-accent hover:text-navy-950"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={`tel:${PROFILE.phoneHref}`}
                aria-label="Call Lakshit P J N"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-teal-accent hover:bg-teal-accent hover:text-navy-950"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-teal-accent hover:bg-teal-accent hover:text-navy-950"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-500">{PROFILE.email}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <div>
            &copy; {currentYear} {PROFILE.name}. All rights reserved.
          </div>
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-slate-400">
            Sustainable Civil Engineering Portfolio
          </div>
        </div>
      </div>
    </footer>
  );
}
