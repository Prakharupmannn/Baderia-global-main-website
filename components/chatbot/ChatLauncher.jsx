"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

/**
 * Custom vector AI mascot orb inspired by the attached glowing cyan/blue 3D robot emblem,
 * sharp at every DPI from mobile screens to 4K TVs.
 */
export function AiMascotOrb({ size = 44, className = "" }) {
  const uid = useId().replace(/:/g, "");
  const bgId = `orb-bg-${uid}`;
  const ringId = `orb-ring-${uid}`;
  const bodyId = `orb-body-${uid}`;
  const glowId = `orb-glow-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id={bgId} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#0E2954" />
          <stop offset="65%" stopColor="#061229" />
          <stop offset="100%" stopColor="#030816" />
        </radialGradient>
        <linearGradient id={ringId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="45%" stopColor="#00F0FF" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id={bodyId} x1="25%" y1="15%" x2="75%" y2="90%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#E2ECFA" />
          <stop offset="100%" stopColor="#B8CBE6" />
        </linearGradient>
        <filter id={glowId} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="2.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Deep midnight backdrop */}
      <circle cx="50" cy="50" r="46" fill={`url(#${bgId})`} />

      {/* Neon blue/cyan glowing circular halo */}
      <circle
        cx="50"
        cy="50"
        r="44.5"
        stroke={`url(#${ringId})`}
        strokeWidth="2.8"
        filter={`url(#${glowId})`}
      />

      {/* Subtle shoulders */}
      <path
        d="M31 85 C33 74, 41 70, 50 70 C59 70, 67 74, 69 85"
        fill={`url(#${bodyId})`}
      />
      <ellipse cx="50" cy="79" rx="5" ry="2.2" fill="#38BDF8" opacity="0.65" />

      {/* Antenna */}
      <rect x="48.5" y="15.5" width="3" height="9" rx="1.5" fill={`url(#${bodyId})`} />
      <circle cx="50" cy="13.5" r="3.8" fill="#FFFFFF" filter={`url(#${glowId})`} />

      {/* Ear pods */}
      <rect x="19" y="40" width="7" height="16" rx="3.5" fill={`url(#${bodyId})`} />
      <rect x="74" y="40" width="7" height="16" rx="3.5" fill={`url(#${bodyId})`} />

      {/* Glossy white rounded head */}
      <rect x="23" y="23" width="54" height="44" rx="20" fill={`url(#${bodyId})`} />

      {/* Dark curved face visor */}
      <rect
        x="29"
        y="30"
        width="42"
        height="30"
        rx="13"
        fill="#050C1B"
        stroke="#1E3A5F"
        strokeWidth="1.2"
      />

      {/* Glowing cyan eyes */}
      <circle cx="41.5" cy="45" r="5.2" fill="#00F0FF" filter={`url(#${glowId})`} />
      <circle cx="58.5" cy="45" r="5.2" fill="#00F0FF" filter={`url(#${glowId})`} />
      <circle cx="40.2" cy="43.5" r="1.4" fill="#E0FFFF" opacity="0.85" />
      <circle cx="57.2" cy="43.5" r="1.4" fill="#E0FFFF" opacity="0.85" />
    </svg>
  );
}

export default function ChatLauncher({ config, onOpen }) {
  return (
    <motion.div
      key="chat-launcher"
      initial={{ opacity: 0, scale: 0.84, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.84, y: 18 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50"
    >
      <div className="group relative flex items-center">
        {/* Hover Tooltip (desktop) */}
        <div
          role="tooltip"
          className="pointer-events-none absolute bottom-full right-0 mb-2.5 hidden sm:flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-cyan-400/40 bg-[#071124]/95 px-3 py-1.5 text-[11px] font-semibold text-cyan-100 opacity-0 translate-y-1 shadow-[0_8px_25px_rgba(0,229,255,0.22)] backdrop-blur-xl transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0"
        >
          <Sparkles className="h-3 w-3 text-cyan-300" />
          <span>{config.launcherTooltip}</span>
        </div>

        {/* Animated Gradient Border Shell */}
        <button
          type="button"
          onClick={onOpen}
          aria-label="Open Global AI Assistant"
          className="relative flex items-center gap-2.5 rounded-full p-[1.5px] bg-gradient-to-r from-cyan-400 via-[#3B82F6] to-[#E7C987] shadow-[0_14px_40px_rgba(6,182,212,0.35),0_8px_24px_rgba(163,13,45,0.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(34,211,238,0.48)] cursor-pointer"
        >
          {/* Subtle outer cyan pulse */}
          <span
            className="pointer-events-none absolute -inset-1 rounded-full bg-cyan-400/20 blur-md animate-pulse"
            aria-hidden="true"
          />

          <span className="relative flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#071126]/95 via-[#0E1B38]/95 to-[#1F0916]/95 p-1 sm:pr-4 backdrop-blur-xl">
            <span className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <AiMascotOrb size={46} />
              <span className="absolute right-0.5 bottom-0.5 h-3 w-3 rounded-full border-2 border-[#071126] bg-emerald-400 shadow-[0_0_8px_#34D399]" />
            </span>

            <span className="hidden sm:flex flex-col items-start text-left pr-0.5">
              {/* <span className="inline-flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-[0.18em] text-cyan-300">
                <Sparkles className="h-2.5 w-2.5 text-[#E7C987]" />
                BGIEM AI Guide
              </span> */}
              <span className="font-serif text-xs font-extrabold tracking-tight text-white">
                {config.launcherLabel}
              </span>
            </span>
          </span>
        </button>
      </div>
    </motion.div>
  );
}
