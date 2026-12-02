"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronRight, Home, Sparkles, Star } from "lucide-react";

/* Deterministic decorative data (no Math.random, so no hydration mismatch) */
const embers = [
  { l: "5%", s: 4, d: 0, t: 9 },
  { l: "12%", s: 3, d: 2.1, t: 12 },
  { l: "21%", s: 5, d: 4.3, t: 10 },
  { l: "30%", s: 3, d: 1.2, t: 13 },
  { l: "39%", s: 4, d: 5.6, t: 11 },
  { l: "48%", s: 3, d: 3.1, t: 14 },
  { l: "58%", s: 5, d: 0.8, t: 10 },
  { l: "67%", s: 3, d: 6.2, t: 12 },
  { l: "76%", s: 4, d: 2.7, t: 9 },
  { l: "85%", s: 5, d: 4.9, t: 13 },
  { l: "93%", s: 3, d: 1.6, t: 11 },
];

/* Rotating gold mandala */
function Mandala({ className = "" }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="ph-mg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F7E3A8" />
          <stop offset="100%" stopColor="#C5A15B" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="96" stroke="url(#ph-mg)" strokeWidth="0.6" strokeDasharray="2 4" />
      <circle cx="100" cy="100" r="78" stroke="url(#ph-mg)" strokeWidth="0.5" />
      <circle cx="100" cy="100" r="40" stroke="url(#ph-mg)" strokeWidth="0.5" />
      {Array.from({ length: 16 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 22.5} 100 100)`}>
          <path d="M100 8 C108 30 108 52 100 70 C92 52 92 30 100 8Z" stroke="url(#ph-mg)" strokeWidth="0.7" />
          <circle cx="100" cy="82" r="2" fill="url(#ph-mg)" />
          <path d="M100 120 C104 132 104 142 100 150 C96 142 96 132 100 120Z" stroke="url(#ph-mg)" strokeWidth="0.5" />
        </g>
      ))}
      <circle cx="100" cy="100" r="6" fill="url(#ph-mg)" />
    </svg>
  );
}

/* Hanging torana bells along the top edge */
function Torana() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-between px-3 sm:px-8">
      {Array.from({ length: 18 }).map((_, i) => (
        <div
          key={i}
          className={`ph-swing flex-col items-center ${i % 2 === 0 ? "flex" : "hidden sm:flex"}`}
          style={{ animationDelay: `${i * 0.18}s`, transformOrigin: "top center" }}
        >
          <span className="h-3 w-px bg-gradient-to-b from-[#E6C677] to-[#E6C677]/20 sm:h-5" />
          <span
            className="flex h-5 w-4 items-center justify-center bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#8C6A22] shadow-md"
            style={{ clipPath: "polygon(50% 0%, 100% 40%, 80% 100%, 20% 100%, 0% 40%)" }}
          >
            <span className="h-1 w-1 rounded-full bg-[#A30D2D]" />
          </span>
        </div>
      ))}
    </div>
  );
}

export default function PageHeader({
  badge = "Baderia Global",
  title,
  subtitle,
  breadcrumbs = [],
}) {
  const ref = useRef(null);

  /* Mouse-follow golden spotlight (updates CSS vars only, so no re-renders) */
  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  /* Last word of the title gets the animated gold treatment */
  const words = typeof title === "string" ? title.trim().split(" ") : null;
  const head = words && words.length > 1 ? words.slice(0, -1).join(" ") : "";
  const tail = words ? words[words.length - 1] : null;

  return (
    <section
      ref={ref}
      onMouseMove={handleMove}
      className="ph-root relative overflow-hidden bg-gradient-to-br from-[#2A050F] via-[#720D27] to-[#A30D2D] py-16 text-white sm:py-24"
      style={{ "--mx": "70%", "--my": "30%" }}
    >
      <style>{`
        @keyframes phRise { from { opacity: 0; transform: translateY(22px); filter: blur(6px); } to { opacity: 1; transform: translateY(0); filter: blur(0); } }
        @keyframes phSpin { to { transform: translate(-50%, -50%) rotate(360deg); } }
        @keyframes phSpinRev { to { transform: translate(-50%, -50%) rotate(-360deg); } }
        @keyframes phShimmer { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes phEmber { 0% { transform: translate(0,0) scale(1); opacity: 0; } 12% { opacity: 1; } 100% { transform: translate(-14px,-420px) scale(.3); opacity: 0; } }
        @keyframes phSwing { 0%, 100% { transform: rotate(-8deg); } 50% { transform: rotate(8deg); } }
        @keyframes phTwinkle { 0%, 100% { opacity: .35; transform: scale(1) rotate(0deg); } 50% { opacity: 1; transform: scale(1.3) rotate(15deg); } }
        @keyframes phPulse { 0% { transform: scale(1); opacity: .6; } 100% { transform: scale(2.2); opacity: 0; } }
        @keyframes phSweep { from { transform: translateX(-130%) skewX(-20deg); } to { transform: translateX(480%) skewX(-20deg); } }
        @keyframes phBar { 0% { background-position: 0% 50%; } 100% { background-position: 300% 50%; } }
        @keyframes phGrow { from { transform: scaleX(0); } to { transform: scaleX(1); } }

        .ph-rise { animation: phRise .9s cubic-bezier(.2,.8,.2,1) both; }
        .ph-mandala-a { animation: phSpin 90s linear infinite; }
        .ph-mandala-b { animation: phSpinRev 60s linear infinite; }
        .ph-gold { background: linear-gradient(90deg, #F7E3A8, #ffffff, #E6C677, #C5A15B, #F7E3A8); background-size: 200% auto; -webkit-background-clip: text; background-clip: text; color: transparent; animation: phShimmer 5s linear infinite; }
        .ph-ember { animation: phEmber linear infinite; }
        .ph-swing { animation: phSwing 3.4s ease-in-out infinite; }
        .ph-twinkle { animation: phTwinkle 4s ease-in-out infinite; }
        .ph-pulse { animation: phPulse 2.6s ease-out infinite; }
        .ph-badge:hover .ph-sweep, .ph-crumbs:hover .ph-sweep { animation: phSweep 1.1s ease; }
        .ph-bar { background: linear-gradient(90deg, #720D27, #F8D990, #A30D2D, #E6C677, #720D27); background-size: 300% 100%; animation: phBar 6s linear infinite; }
        .ph-line { transform-origin: left; animation: phGrow 1.2s .5s cubic-bezier(.2,.8,.2,1) both; }
        .ph-spot { background: radial-gradient(520px circle at var(--mx) var(--my), rgba(247,227,168,.20), transparent 60%); }

        @media (prefers-reduced-motion: reduce) {
          .ph-rise, .ph-mandala-a, .ph-mandala-b, .ph-gold, .ph-ember, .ph-swing, .ph-twinkle, .ph-pulse, .ph-bar, .ph-line { animation: none !important; }
        }
      `}</style>

      {/* ---------- Background layers ---------- */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#C5A15B_1px,transparent_1px)] [background-size:24px_24px] opacity-15" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="ph-spot pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#E6C677]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[#C5A15B]/25 blur-3xl" />
      <div className="pointer-events-none absolute left-1/3 top-0 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

      {/* Mandalas */}
      <div className="pointer-events-none absolute -right-20 top-1/2 hidden h-[520px] w-[520px] -translate-y-1/2 lg:block">
        <Mandala className="ph-mandala-a absolute left-1/2 top-1/2 h-full w-full opacity-30" />
        <Mandala className="ph-mandala-b absolute left-1/2 top-1/2 h-[70%] w-[70%] opacity-25" />
        <span className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E6C677]/25 blur-2xl" />
      </div>

      {/* Floating embers */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {embers.map((e, i) => (
          <span
            key={i}
            className="ph-ember absolute bottom-[-12px] rounded-full bg-[#F7E3A8]"
            style={{
              left: e.l,
              width: e.s,
              height: e.s,
              animationDelay: `${e.d}s`,
              animationDuration: `${e.t}s`,
              boxShadow: "0 0 12px 3px rgba(247,227,168,.7)",
            }}
          />
        ))}
      </div>

      <Torana />

      {/* Floating sparkles */}
      <Star className="ph-twinkle pointer-events-none absolute right-[14%] top-16 hidden h-5 w-5 fill-[#F7E3A8] text-[#F7E3A8] drop-shadow-[0_0_12px_rgba(247,227,168,.9)] md:block" />
      <Sparkles
        className="ph-twinkle pointer-events-none absolute bottom-16 right-[34%] hidden h-6 w-6 text-[#E6C677] drop-shadow-[0_0_12px_rgba(230,198,119,.9)] md:block"
        style={{ animationDelay: "1.5s" }}
      />

      {/* ---------- Content ---------- */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs: glass pill */}
        <nav
          className="ph-rise ph-crumbs relative mb-6 inline-flex max-w-full flex-wrap items-center gap-1.5 overflow-hidden rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-white/75 shadow-[0_10px_30px_-12px_rgba(0,0,0,.5)] backdrop-blur-md"
          aria-label="Breadcrumb"
        >
          <span className="ph-sweep pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-[130%] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          <Link href="/" className="relative flex items-center gap-1 transition-colors hover:text-white">
            <Home className="h-3.5 w-3.5 text-[#E6C677]" />
            <span>Home</span>
          </Link>

          {breadcrumbs.map((crumb, idx) => (
            <div key={idx} className="relative flex items-center gap-1.5">
              <ChevronRight className="h-3 w-3 shrink-0 text-[#E6C677]/60" />
              {crumb.href ? (
                <Link href={crumb.href} className="transition-colors hover:text-white">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-semibold text-[#F7E3A8]">{crumb.label}</span>
              )}
            </div>
          ))}
        </nav>

        {/* Category pill */}
        {badge && (
          <div className="ph-rise mb-5 block" style={{ animationDelay: "0.1s" }}>
            <div className="ph-badge relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#E6C677]/50 bg-gradient-to-r from-[#E6C677]/20 to-[#E6C677]/5 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#F7E3A8] shadow-[0_0_30px_-8px_rgba(230,198,119,.7)] backdrop-blur-sm">
              <span className="ph-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[130%] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
              <span className="relative flex h-4 w-4 items-center justify-center">
                <span className="ph-pulse absolute inset-0 rounded-full bg-[#E6C677]/50" />
                <Sparkles className="relative h-3 w-3 text-[#F7E3A8]" />
              </span>
              <span className="relative">{badge}</span>
            </div>
          </div>
        )}

        {/* Title & subtitle */}
        <div className="max-w-3xl">
          <h1
            className="ph-rise font-serif text-3xl min-[400px]:text-4xl font-black leading-[1.08] tracking-tight text-white drop-shadow-[0_6px_30px_rgba(0,0,0,.35)] sm:text-5xl lg:text-6xl break-words"
            style={{ animationDelay: "0.2s" }}
          >
            {words ? (
              <>
                {head && <>{head} </>}
                <span className="ph-gold italic drop-shadow-[0_0_28px_rgba(230,198,119,.45)]">{tail}</span>
              </>
            ) : (
              title
            )}
          </h1>

          {/* Ornament divider */}
          <div className="ph-rise mt-5 flex items-center gap-3" style={{ animationDelay: "0.3s" }}>
            <span className="ph-line h-px w-28 bg-gradient-to-r from-[#E6C677] to-transparent" />
            <span className="h-2 w-2 rotate-45 bg-[#E6C677] shadow-[0_0_12px_rgba(230,198,119,.9)]" />
            <span className="ph-line h-px w-12 bg-gradient-to-r from-[#E6C677]/60 to-transparent" />
          </div>

          {subtitle && (
            <p
              className="ph-rise mt-5 border-l-2 border-[#C5A15B]/80 bg-gradient-to-r from-white/[0.07] to-transparent py-2 pl-4 text-sm font-normal leading-relaxed text-white/90 sm:text-base"
              style={{ animationDelay: "0.4s" }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* ---------- Bottom gold bar + center diamond ---------- */}
      <div className="ph-bar absolute inset-x-0 bottom-0 h-[5px]" />
      <span className="absolute bottom-[-1px] left-1/2 z-20 h-4 w-4 -translate-x-1/2 rotate-45 border border-[#F7E3A8] bg-gradient-to-br from-[#A30D2D] to-[#2A050F] shadow-[0_0_18px_rgba(230,198,119,.8)]" />
    </section>
  );
}