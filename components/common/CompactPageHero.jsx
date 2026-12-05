import Link from "next/link";
import {
  Home,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Users,
  Briefcase,
  Award,
  ShieldCheck,
  ClipboardList,
  CreditCard,
  Trophy,
} from "lucide-react";

const gridPattern = {
  backgroundImage:
    "linear-gradient(rgba(197,161,91,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(197,161,91,0.14) 1px, transparent 1px)",
  backgroundSize: "44px 44px",
  maskImage: "radial-gradient(ellipse at 70% 40%, black 25%, transparent 75%)",
  WebkitMaskImage:
    "radial-gradient(ellipse at 70% 40%, black 25%, transparent 75%)",
};

const outlineText = {
  WebkitTextStroke: "1.5px rgba(231,201,135,0.30)",
  color: "transparent",
};

const HERO_ICONS = {
  Users,
  Briefcase,
  Award,
  ShieldCheck,
  ClipboardList,
  CreditCard,
  Trophy,
};

export default function CompactPageHero({
  breadcrumbs = [],
  badge,
  title,
  subtitle,
  watermark = "BGIEM",
  pillText,
  cardEyebrow,
  cardTitle,
  iconName = "Award",
  highlights = [],
  bottomEdgeColor = "text-white",
}) {
  const CardIcon = HERO_ICONS[iconName] || Award;

  return (
    <>
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes heroFloatReverse {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(6px); }
        }
        @keyframes heroSpin { to { transform: rotate(360deg); } }
        @keyframes heroSpinReverse { to { transform: rotate(-360deg); } }
        @keyframes heroSweep {
          0% { transform: translateX(-120%) skewX(-20deg); }
          60%, 100% { transform: translateX(320%) skewX(-20deg); }
        }
        @keyframes heroPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(231,201,135,0.5); }
          50% { box-shadow: 0 0 0 12px rgba(231,201,135,0); }
        }
        .hero-float { animation: heroFloat 5s ease-in-out infinite; }
        .hero-float-rev { animation: heroFloatReverse 6s ease-in-out infinite; }
        .hero-spin { animation: heroSpin 65s linear infinite; }
        .hero-spin-rev { animation: heroSpinReverse 45s linear infinite; }
        .hero-sweep { animation: heroSweep 4.5s ease-in-out infinite; }
        .hero-pulse { animation: heroPulse 2.8s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hero-float, .hero-float-rev, .hero-spin, .hero-spin-rev, .hero-sweep, .hero-pulse { animation: none; }
        }
      `}</style>

      {/* ================= SHOWSTOPPER COMPACT HERO ================= */}
      <header className="relative isolate overflow-hidden bg-[#1B0A10] text-white min-h-[355px] sm:min-h-[385px] lg:h-[385px] flex items-center py-8 lg:py-0">
        {/* Multi-layered luxury background */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-[#2A0610] via-[#8C0B26] to-[#1B0A10]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(231,201,135,0.45),transparent_48%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_12%_95%,rgba(0,0,0,0.75),transparent_55%)]" />
          <div className="absolute inset-0" style={gridPattern} />

          {/* Diagonal champagne-gold light beams */}
          <div className="absolute -top-20 left-[36%] h-[155%] w-24 rotate-[20deg] bg-gradient-to-b from-[#E7C987]/28 via-[#E7C987]/5 to-transparent blur-xl" />
          <div className="absolute -top-20 left-[45%] h-[155%] w-7 rotate-[20deg] bg-gradient-to-b from-white/25 via-white/5 to-transparent blur-md" />
          <div className="absolute -top-20 right-[16%] h-[155%] w-16 rotate-[20deg] bg-gradient-to-b from-[#C5A15B]/20 via-transparent to-transparent blur-xl" />

          {/* Aurora glow blobs */}
          <div className="absolute -top-24 right-8 w-[380px] h-[380px] rounded-full bg-[#C5A15B]/25 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 w-[340px] h-[340px] rounded-full bg-[#A30D2D]/55 blur-3xl" />

          {/* Dual counter-rotating gold celestial rings */}
          <svg
            className="hero-spin absolute -right-36 top-1/2 -translate-y-1/2 w-[540px] h-[540px] opacity-40 hidden md:block"
            viewBox="0 0 400 400"
            fill="none"
          >
            <circle cx="200" cy="200" r="195" stroke="#E7C987" strokeWidth="1" strokeDasharray="2 9" />
            <circle cx="200" cy="200" r="165" stroke="#C5A15B" strokeWidth="0.7" strokeDasharray="6 6" />
            <circle cx="395" cy="200" r="4" fill="#E7C987" />
            <circle cx="200" cy="5" r="3" fill="#fff" fillOpacity="0.85" />
          </svg>
          <svg
            className="hero-spin-rev absolute -right-20 top-1/2 -translate-y-1/2 w-[410px] h-[410px] opacity-30 hidden md:block"
            viewBox="0 0 400 400"
            fill="none"
          >
            <circle cx="200" cy="200" r="180" stroke="#E7C987" strokeWidth="0.9" strokeDasharray="1 8" />
            <circle cx="20" cy="200" r="3.5" fill="#C5A15B" />
          </svg>

          {/* Outlined architectural watermark */}
          <span
            className="absolute -bottom-6 left-4 sm:left-10 font-serif font-black leading-none select-none text-[82px] sm:text-[135px] lg:text-[175px] whitespace-nowrap"
            style={outlineText}
          >
            {watermark}
          </span>
        </div>

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4">
              {/* Top Row: Breadcrumbs + Gold Sweep Badge */}
              <div className="flex flex-wrap items-center gap-2.5">
                <nav
                  aria-label="Breadcrumb"
                  className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-white/80 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-3.5 py-1.5"
                >
                  <Link
                    href="/"
                    className="flex items-center gap-1 hover:text-[#E7C987] transition-colors"
                  >
                    <Home className="w-3 h-3" />
                    Home
                  </Link>
                  {breadcrumbs.map((crumb, idx) => (
                    <span key={idx} className="inline-flex items-center gap-1.5">
                      <ChevronRight className="w-3 h-3 text-white/40" />
                      {crumb.href ? (
                        <Link
                          href={crumb.href}
                          className="hover:text-[#E7C987] transition-colors"
                        >
                          {crumb.label}
                        </Link>
                      ) : (
                        <span className="text-[#E7C987] font-semibold">
                          {crumb.label}
                        </span>
                      )}
                    </span>
                  ))}
                </nav>

                {badge && (
                  <span className="relative overflow-hidden inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#1B0A10] bg-gradient-to-r from-[#E7C987] via-[#C5A15B] to-[#E7C987] px-4 py-1.5 rounded-full shadow-lg shadow-[#C5A15B]/35">
                    <span
                      className="hero-sweep absolute inset-y-0 left-0 w-10 bg-white/60 blur-sm"
                      aria-hidden="true"
                    />
                    <Sparkles className="relative w-3 h-3" />
                    <span className="relative">{badge}</span>
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 className="font-serif font-extrabold leading-[1.06] tracking-tight text-2xl sm:text-4xl lg:text-[2.85rem]">
                <span className="bg-gradient-to-b from-white via-white to-[#F3DDE2] bg-clip-text text-transparent">
                  {title}
                </span>
              </h1>

              {/* Gold divider */}
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-[3px] w-24 rounded-full bg-gradient-to-r from-[#E7C987] to-[#C5A15B]" />
                <span className="h-[3px] w-5 rounded-full bg-[#C5A15B]/70" />
                <span className="h-[3px] w-1.5 rounded-full bg-[#C5A15B]/40" />
              </div>

              {/* Subtitle */}
              {subtitle && (
                <p className="max-w-xl text-xs sm:text-sm leading-relaxed text-white/85 border-l-2 border-[#E7C987]/75 pl-4 line-clamp-2">
                  {subtitle}
                </p>
              )}
            </div>

            {/* Right: Floating Glassmorphic Knowledge Hub Card */}
            <div className="lg:col-span-5 hidden lg:block" aria-hidden="true">
              <div className="relative ml-auto w-[340px]">
                {pillText && (
                  <div className="hero-float-rev absolute -top-4 -right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E7C987] to-[#C5A15B] text-[#1B0A10] px-3 py-1 text-[10px] font-extrabold shadow-lg shadow-black/40">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{pillText}</span>
                  </div>
                )}

                <div className="hero-float rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-4 shadow-2xl shadow-black/45 space-y-3.5">
                  <div className="flex items-center gap-3 border-b border-white/15 pb-3">
                    <span className="hero-pulse w-10 h-10 rounded-xl bg-gradient-to-br from-[#E7C987] to-[#B8903F] text-[#2A0610] flex items-center justify-center shadow-md shrink-0">
                      <CardIcon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-wider text-[#E7C987] font-bold truncate">
                        {cardEyebrow}
                      </p>
                      <p className="text-xs font-serif font-bold text-white truncate">
                        {cardTitle}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {highlights.map((item, i) => (
                      <div
                        key={i}
                        className="rounded-xl bg-black/30 border border-white/10 px-2.5 py-2 text-center"
                      >
                        <p className="text-[11px] font-extrabold font-serif text-[#E7C987] leading-tight truncate">
                          {item.value}
                        </p>
                        <p className="text-[9px] text-white/75 mt-0.5 font-medium truncate">
                          {item.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slanted bottom edge + glowing gold hairline */}
        <div className="absolute bottom-0 inset-x-0" aria-hidden="true">
          <div className="h-[2.5px] bg-gradient-to-r from-transparent via-[#E7C987] to-transparent" />
          <svg
            viewBox="0 0 1440 50"
            preserveAspectRatio="none"
            className={`block w-full h-8 sm:h-11 ${bottomEdgeColor}`}
          >
            <path fill="currentColor" d="M0,50 L0,30 L1440,0 L1440,50 Z" />
          </svg>
        </div>
      </header>
    </>
  );
}

