import React from 'react';
import { motion } from 'framer-motion';

/**
 * Animated architectural blueprint and structural truss backdrop for the Hero section.
 * Subtle vector drafting geometry that never competes with readable foreground typography.
 */
export function BlueprintBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Deep navy-to-royal radial atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 78% 28%, rgba(25, 55, 109, 0.55) 0%, rgba(11, 25, 44, 0) 68%), radial-gradient(ellipse 55% 45% at 15% 80%, rgba(0, 191, 166, 0.14) 0%, rgba(11, 25, 44, 0) 70%), linear-gradient(160deg, #071221 0%, #0B192C 52%, #0E2342 100%)',
        }}
      />

      {/* Fine CAD drafting grid */}
      <div className="blueprint-surface-dark absolute inset-0 opacity-90" />

      {/* Subtle architectural elevation / structural truss SVG */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.22]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {/* Horizontal datum reference lines */}
        <motion.line
          x1="0"
          y1="720"
          x2="1440"
          y2="720"
          stroke="#00BFA6"
          strokeWidth="0.8"
          strokeDasharray="6 8"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 2.2, ease: 'easeOut' }}
        />
        <motion.line
          x1="0"
          y1="170"
          x2="1440"
          y2="170"
          stroke="#FFFFFF"
          strokeWidth="0.5"
          strokeDasharray="4 10"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.28 }}
          transition={{ duration: 2.4, delay: 0.2, ease: 'easeOut' }}
        />

        {/* Bridge / truss silhouette along lower-right background */}
        <motion.g
          stroke="#00BFA6"
          strokeWidth="0.9"
          opacity="0.55"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.55 }}
          transition={{ duration: 2.8, delay: 0.35, ease: 'easeInOut' }}
        >
          <path d="M520 720 L640 580 L760 720 L880 580 L1000 720 L1120 580 L1240 720 L1360 580 L1440 675" />
          <path d="M640 580 L1360 580" />
          <path d="M640 580 L640 720 M760 580 L760 720 M880 580 L880 720 M1000 580 L1000 720 M1120 580 L1120 720 M1240 580 L1240 720 M1360 580 L1360 720" />
        </motion.g>

        {/* Architectural drafting wireframe tower on far right */}
        <motion.g
          stroke="#93C5FD"
          strokeWidth="0.65"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 0.32, y: 0 }}
          transition={{ duration: 1.8, delay: 0.5 }}
        >
          <rect x="1180" y="95" width="150" height="485" />
          <rect x="1205" y="130" width="100" height="450" />
          <line x1="1180" y1="210" x2="1330" y2="210" />
          <line x1="1180" y1="300" x2="1330" y2="300" />
          <line x1="1180" y1="390" x2="1330" y2="390" />
          <line x1="1180" y1="480" x2="1330" y2="480" />
          <line x1="1255" y1="55" x2="1255" y2="580" strokeDasharray="5 5" />
        </motion.g>

        {/* Compass drafting arcs around portrait region */}
        <motion.circle
          cx="1080"
          cy="405"
          r="250"
          stroke="#00BFA6"
          strokeWidth="0.7"
          strokeDasharray="3 10"
          animate={{ rotate: 360 }}
          transition={{ duration: 85, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '1080px', originY: '405px' }}
        />
        <motion.circle
          cx="1080"
          cy="405"
          r="315"
          stroke="#FFFFFF"
          strokeWidth="0.5"
          strokeDasharray="12 18"
          opacity="0.35"
          animate={{ rotate: -360 }}
          transition={{ duration: 110, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '1080px', originY: '405px' }}
        />

        {/* Subtle structural node ticks */}
        <g fill="#00BFA6" opacity="0.65">
          <circle cx="640" cy="580" r="2.5" />
          <circle cx="880" cy="580" r="2.5" />
          <circle cx="1120" cy="580" r="2.5" />
          <circle cx="1360" cy="580" r="2.5" />
          <circle cx="760" cy="720" r="2.5" />
          <circle cx="1000" cy="720" r="2.5" />
          <circle cx="1240" cy="720" r="2.5" />
        </g>

        {/* Drafting crosshairs top-left */}
        <g stroke="#00BFA6" strokeWidth="0.8" opacity="0.45">
          <line x1="64" y1="115" x2="114" y2="115" />
          <line x1="89" y1="90" x2="89" y2="140" />
          <circle cx="89" cy="115" r="14" strokeDasharray="3 3" />
        </g>
      </svg>

      {/* Corner technical drawing labels */}
      <div className="hidden lg:block">
        <div className="font-mono-tech absolute left-8 top-28 text-[10px] tracking-[0.24em] text-teal-accent/45">
          DWG NO. CE-01 // REV A
        </div>
        <div className="font-mono-tech absolute bottom-8 left-8 text-[10px] tracking-[0.24em] text-slate-400/50">
          SCALE 1:100 • ELEVATION VIEW
        </div>
        <div className="font-mono-tech absolute bottom-8 right-8 text-[10px] tracking-[0.24em] text-slate-400/50">
          KPRIET // CIVIL ENGINEERING
        </div>
      </div>

      {/* Bottom edge subtle fade into white About section */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-900/90 to-transparent" />
    </div>
  );
}
