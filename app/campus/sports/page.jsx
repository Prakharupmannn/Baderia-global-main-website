import Link from "next/link";
import {
  Trophy,
  ArrowRight,
  Activity,
  Medal,
  Flame,
  Sparkles,
  Home,
  ChevronRight,
} from "lucide-react";

export const metadata = {
  title: "Sports Complex & Gymnasium | Athletics & Fitness",
  description:
    "Sports infrastructure at Baderia Global Engineering College. Full-size cricket turf, football ground, basketball court, indoor games, and modern gym.",
};

export default function SportsPage() {
  const sportsFacilities = [
    {
      title: "Full-Size Cricket Ground & Turf Nets",
      desc: "Standard cricket arena hosting inter-departmental tournaments, complete with grass wicket, practice net enclosures, and spectator pavilion.",
      Icon: Trophy,
      tag: "Outdoor Arena",
    },
    {
      title: "Football & Athletics Track",
      desc: "Regulation football pitch surrounded by a 400m athletics running track host to annual track and field competitions.",
      Icon: Activity,
      tag: "400m Track",
    },
    {
      title: "Synthetic Basketball & Volleyball Arena",
      desc: "Floodlit concrete basketball court and international-dimension volleyball grounds for evening student leagues.",
      Icon: Flame,
      tag: "Floodlit Courts",
    },
    {
      title: "Indoor Sports Complex & Gym",
      desc: "Equipped with professional wooden badminton courts, table tennis tables, chess boards, carrom, and a modern cardiovascular fitness gym.",
      Icon: Medal,
      tag: "Indoor & Fitness",
    },
  ];

  const heroMetrics = [
    { value: "1,500+", label: "Student Athletes", Icon: Flame },
    { value: "400m", label: "Athletics Track", Icon: Activity },
    { value: "RGPV", label: "Nodal Tournaments", Icon: Medal },
  ];

  return (
    <>
      <style>{`
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(300%) skewX(-20deg); } }
        @keyframes riseIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes beamSweep { 0%, 100% { opacity: 0.14; transform: skewX(-22deg) translateX(0); } 50% { opacity: 0.28; transform: skewX(-22deg) translateX(18px); } }
        @keyframes floatSlow { 0%, 100% { transform: translateY(0px) rotate(var(--r, 0deg)); } 50% { transform: translateY(-7px) rotate(var(--r, 0deg)); } }
        .shine-card:hover .shine-bar { animation: shine 1.2s ease; }
        .rise { animation: riseIn .75s ease both; }
        .beam-sweep { animation: beamSweep 7s ease-in-out infinite; }
        .float-slow { animation: floatSlow 5.5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .shine-card:hover .shine-bar, .rise, .beam-sweep, .float-slow { animation: none !important; }
        }
      `}</style>

      {/* ═════════════ STADIUM SPOTLIGHT HERO (COMPACT) ═════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1A040A] via-[#5E0A1F] to-[#2A050F] text-white">
        {/* Diagonal Stadium Floodlight Beams */}
        <div className="beam-sweep pointer-events-none absolute -top-24 left-[18%] h-[420px] w-44 bg-gradient-to-b from-[#E6C677]/25 via-[#E6C677]/5 to-transparent blur-2xl" />
        <div
          className="beam-sweep pointer-events-none absolute -top-24 right-[22%] h-[420px] w-52 bg-gradient-to-b from-[#F43F5E]/20 via-[#C5A15B]/10 to-transparent blur-2xl"
          style={{ animationDelay: "2.5s" }}
        />

        {/* Subtle Architectural Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Top Gold Hairline */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-7 sm:px-6 lg:px-8 lg:pb-20 lg:pt-9">
          {/* Breadcrumbs */}
          <nav className="rise mb-5 flex items-center gap-2 text-xs text-white/70">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Home className="h-3.5 w-3.5" /> Home
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <Link href="/campus" className="transition hover:text-white">
              Campus Life
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <span className="font-semibold text-[#E6C677]">
              Sports & Fitness
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* LEFT: Content */}
            <div className="space-y-4 lg:col-span-7">
              <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F7E3A8] backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[#E6C677]" />
                Physical Valor
              </span>

              <h1
                className="rise font-serif text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl"
                style={{ animationDelay: "0.1s" }}
              >
                Sports Complex &{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Modern Gymnasium
                </span>
              </h1>

              <p
                className="rise max-w-xl text-sm leading-relaxed text-white/80 sm:text-base"
                style={{ animationDelay: "0.2s" }}
              >
                Cultivating athleticism, competitive sportsmanship, and physical
                fitness across tournament-grade outdoor grounds and indoor
                arenas.
              </p>

              <div
                className="rise flex flex-wrap items-center gap-3.5 pt-1"
                style={{ animationDelay: "0.3s" }}
              >
                <a
                  href="#sports-arenas"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl sm:text-sm"
                >
                  Explore Arenas
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md transition-all hover:bg-white/20 sm:text-sm"
                >
                  View Sports Gallery
                </Link>
              </div>
            </div>

            {/* RIGHT: Layered Spotlight Trophy Deck */}
            <div className="relative hidden lg:col-span-5 lg:block">
              <div className="relative mx-auto max-w-md rounded-3xl border border-[#E6C677]/30 bg-white/10 p-5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F7E3A8] to-[#C5A15B] text-[#2A050F] shadow-lg">
                      <Trophy className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#E6C677]">
                        Championship Arena
                      </span>
                      <span className="font-serif text-base font-bold text-white">
                        Global Champions Trophy
                      </span>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#E6C677]/20 px-2.5 py-1 text-[10px] font-bold text-[#F7E3A8]">
                    4 Arenas
                  </span>
                </div>

                {/* 3-Column Metric Strip */}
                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  {heroMetrics.map(({ value, label, Icon }) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-white/10 bg-black/20 p-3 text-center transition-colors hover:border-[#E6C677]/40"
                    >
                      <Icon className="mx-auto mb-1 h-4 w-4 text-[#E6C677]" />
                      <div className="font-serif text-base font-black text-white">
                        {value}
                      </div>
                      <div className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/65">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Curved Arch Bottom Transition */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 48"
            preserveAspectRatio="none"
            className="h-7 w-full sm:h-10"
          >
            <path
              d="M0,48 L0,20 Q720,-12 1440,20 L1440,48 Z"
              fill="#FFFCF7"
            />
            <path
              d="M0,20 Q720,-12 1440,20"
              fill="none"
              stroke="#E6C677"
              strokeWidth="2"
            />
          </svg>
        </div>
      </section>

      {/* ═════════════ SPORTS COMPLEX CONTENT ═════════════ */}
      <section className="relative overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] py-20">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#C5A15B]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-[-8rem] h-[380px] w-[380px] rounded-full bg-[#A30D2D]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {/* Athletic Culture Heading */}
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#C5A15B]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
                Athletic Culture
              </span>
              <span className="h-px w-10 bg-[#C5A15B]" />
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-5xl">
              A Sound Mind in a{" "}
              <span className="italic text-[#B08A3E]">Sound Body</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#6B665F] sm:text-base">
              At Baderia Global, physical fitness and outdoor sports are
              essential complements to intensive academic learning. Supervised
              by qualified Physical Education Directors, students actively
              participate in university-level RGPV nodal tournaments, state
              athletics meets, and the college's annual flagship sports
              championship.
            </p>
          </div>

          {/* Sports Facilities Grid */}
          <div
            id="sports-arenas"
            className="grid scroll-mt-6 grid-cols-1 gap-6 md:grid-cols-2"
          >
            {sportsFacilities.map(({ title, desc, Icon, tag }, idx) => (
              <div
                key={idx}
                className="shine-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#C5A15B]/30 bg-white p-7 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.22)] transition-all duration-500 hover:-translate-y-2 hover:border-[#A30D2D]/40 hover:shadow-[0_30px_60px_-25px_rgba(163,13,45,0.4)]"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#C5A15B]/10 transition-transform duration-500 group-hover:scale-150" />
                <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/60 to-transparent" />

                <div className="relative space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#F9EDEF] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#A30D2D]">
                      {tag}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#FBF3E2] to-[#F2E3BE] text-[#8C6A22] ring-1 ring-[#C5A15B]/40 transition-all duration-300 group-hover:from-[#A30D2D] group-hover:to-[#5E0A1F] group-hover:text-white group-hover:ring-transparent">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#12395B] transition-colors group-hover:text-[#A30D2D]">
                    {title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#6B665F] sm:text-sm">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Annual Sports League CTA Panel */}
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] p-8 shadow-[0_40px_80px_-30px_rgba(163,13,45,0.6)] sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#C5A15B]/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-[#E6C677]/15 blur-3xl" />
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />
            <div className="relative flex flex-col items-center justify-between gap-8 md:flex-row">
              <div className="flex items-start gap-5">
                <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#E6C677] backdrop-blur sm:flex">
                  <Trophy className="h-7 w-7" />
                </div>
                <div className="space-y-2 text-center md:text-left">
                  <span className="inline-block rounded-full bg-[#E6C677]/15 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E6C677]">
                    Annual Sports League
                  </span>
                  <h4 className="font-serif text-xl font-bold text-white sm:text-2xl">
                    Global Champions Trophy & Sports Meet
                  </h4>
                  <p className="max-w-xl text-sm leading-relaxed text-white/75">
                    Week-long inter-branch sports spectacle drawing over 1,500
                    student athletes competing for the coveted Championship
                    Rolling Shield.
                  </p>
                </div>
              </div>
              <Link
                href="/gallery"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-8 py-4 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
              >
                View Sports Gallery
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}