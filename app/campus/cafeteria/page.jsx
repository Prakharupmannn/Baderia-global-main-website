import Link from "next/link";
import {
  Coffee,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Heart,
  Sparkles,
  Home,
  ChevronRight,
  ArrowRight,
  Utensils,
} from "lucide-react";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/campus/cafeteria");

export default function CafeteriaPage() {
  const highlights = [
    {
      title: "Hygienic Kitchen & Food Audits",
      desc: "Strict cleanliness, daily quality audits, and fresh ingredient sourcing supervised by the campus Food Welfare Committee.",
      Icon: ShieldCheck,
      tag: "Quality Assured",
    },
    {
      title: "Nutritious & Affordable Meals",
      desc: "Fresh north and south Indian thalis, breakfast poori-sabzi, poha, dosas, sandwiches, and fresh seasonal fruit juices at subsidized student prices.",
      Icon: Heart,
      tag: "Subsidized Dining",
    },
    {
      title: "Nescafe Coffee & Bakery Kiosk",
      desc: "Dedicated quick-service counter serving hot cappuccinos, teas, fresh patties, baked goods, and confectioneries during lecture breaks.",
      Icon: Coffee,
      tag: "Quick Service",
    },
    {
      title: "Spacious Open Seating",
      desc: "Airy indoor seating capacity accommodating 300+ students and faculty, with outdoor patio benches under verdant trees.",
      Icon: Sparkles,
      tag: "300+ Capacity",
    },
  ];

  const heroMetrics = [
    { value: "300+", label: "Seating Capacity", Icon: Utensils },
    { value: "8 AM–6 PM", label: "Mon – Sat", Icon: Clock },
    { value: "UPI", label: "Cashless Ready", Icon: CheckCircle2 },
  ];

  return (
    <>
      <style>{`
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(300%) skewX(-20deg); } }
        @keyframes riseIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulseGlow { 0%, 100% { opacity: 0.35; transform: scale(1); } 50% { opacity: 0.6; transform: scale(1.06); } }
        .shine-card:hover .shine-bar { animation: shine 1.2s ease; }
        .rise { animation: riseIn .75s ease both; }
        .pulse-glow { animation: pulseGlow 6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .shine-card:hover .shine-bar, .rise, .pulse-glow { animation: none !important; }
        }
      `}</style>

      {/* ═════════════ UNIQUE COMPACT CULINARY HERO ═════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] text-white">
        {/* Diagonal Pinstripe Texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #E6C677 0, #E6C677 1px, transparent 0, transparent 22px)",
          }}
        />
        {/* Ambient Glows */}
        <div className="pulse-glow pointer-events-none absolute -top-28 right-12 h-72 w-72 rounded-full bg-[#C5A15B]/30 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#E6C677]/15 blur-[90px]" />
        {/* Top Gold Hairline */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-14 pt-7 sm:px-6 lg:px-8 lg:pb-16 lg:pt-9">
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
            <span className="font-semibold text-[#E6C677]">Cafeteria</span>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* LEFT: Title & Narrative */}
            <div className="space-y-4 lg:col-span-7">
              <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6C677] backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Campus Amenities
              </span>

              <h1
                className="rise font-serif text-3xl font-extrabold leading-[1.12] text-white sm:text-4xl lg:text-5xl"
                style={{ animationDelay: "0.1s" }}
              >
                Cafeteria &{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Student Food Court
                </span>
              </h1>

              <p
                className="rise max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base"
                style={{ animationDelay: "0.2s" }}
              >
                A vibrant culinary social hub serving nutritious, hygienic,
                freshly prepared meals, snacks, and beverages at subsidized
                student prices.
              </p>

              <div
                className="rise flex flex-wrap items-center gap-3 pt-1"
                style={{ animationDelay: "0.3s" }}
              >
                <a
                  href="#dining-highlights"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-6 py-2.5 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  Explore Dining
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#cafeteria-timings"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  Operating Hours
                </a>
              </div>
            </div>

            {/* RIGHT: Compact Photo + Glassmorphic Dining Status Card */}
            <div className="relative hidden lg:col-span-5 lg:block">
              <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-[#E6C677]/40 bg-white/10 p-3 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.55)] backdrop-blur-xl">
                <div className="relative h-44 w-full overflow-hidden rounded-2xl">
                  <img
                    src="/images/cafe.avif"
                    alt="Baderia Global Campus Cafeteria & Food Court"
                    width={600}
                    height={360}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2A050F]/90 via-[#2A050F]/25 to-transparent" />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#F7E3A8] to-[#C5A15B] text-[#2A050F] shadow">
                        <Coffee className="h-4 w-4" />
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#E6C677]">
                          Nescafe & Food Court
                        </span>
                        <span className="font-serif text-sm font-bold text-white">
                          Fresh & Hygienic Dining
                        </span>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#E6C677]/25 px-2.5 py-0.5 text-[10px] font-bold text-[#F7E3A8] backdrop-blur">
                      Open
                    </span>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  {heroMetrics.map(({ value, label, Icon }) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-white/10 bg-black/25 p-2.5 text-center transition-colors hover:border-[#E6C677]/40"
                    >
                      <Icon className="mx-auto mb-1 h-3.5 w-3.5 text-[#E6C677]" />
                      <div className="font-serif text-sm font-black text-white">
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

        {/* Angled Gold Bottom Transition */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 36"
            preserveAspectRatio="none"
            className="h-5 w-full sm:h-8"
          >
            <polygon points="0,36 1440,0 1440,36" fill="#FFFCF7" />
            <line
              x1="0"
              y1="36"
              x2="1440"
              y2="0"
              stroke="#E6C677"
              strokeWidth="2.5"
            />
          </svg>
        </div>
      </section>

      {/* ═════════════ CAFETERIA CONTENT ═════════════ */}
      <section className="relative overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] py-20">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#C5A15B]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-[-8rem] h-[380px] w-[380px] rounded-full bg-[#A30D2D]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {/* Student Dining Heading */}
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#C5A15B]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
                Student Dining
              </span>
              <span className="h-px w-10 bg-[#C5A15B]" />
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-5xl">
              Fueling Intellect with Quality Nutrition &{" "}
              <span className="italic text-[#B08A3E]">
                Warm Social Camaraderie
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#6B665F] sm:text-base">
              The campus cafeteria is a bustling, lively space where students
              unwind, debate project ideas, celebrate assignment submissions,
              and bond over fresh food. Operates with strict adherence to food
              safety norms, stainless steel cookware, and digital payment
              conveniences.
            </p>
          </div>

          {/* Mobile / Tablet Featured Photo Card */}
          <div className="overflow-hidden rounded-3xl border border-[#C5A15B]/40 shadow-[0_20px_50px_-20px_rgba(18,57,91,0.25)] lg:hidden">
            <div className="relative aspect-[16/9] w-full">
              <img
                src="/images/cafe.avif"
                alt="Baderia Global Campus Cafeteria & Food Court"
                width={800}
                height={450}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="font-serif text-base font-bold text-white">
                  Campus Cafeteria & Nescafe Corner
                </span>
                <span className="rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#2A050F]">
                  300+ Seats
                </span>
              </div>
            </div>
          </div>

          {/* Highlights Grid */}
          <div
            id="dining-highlights"
            className="grid scroll-mt-6 grid-cols-1 gap-6 md:grid-cols-2"
          >
            {highlights.map(({ title, desc, Icon, tag }, idx) => (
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

          {/* Operating Timings Banner */}
          <div
            id="cafeteria-timings"
            className="relative scroll-mt-6 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] p-8 shadow-[0_40px_80px_-30px_rgba(163,13,45,0.6)] sm:p-10"
          >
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
            <div className="relative flex flex-col items-center justify-between gap-6 md:flex-row">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#E6C677] backdrop-blur">
                  <Clock className="h-7 w-7" />
                </div>
                <div className="space-y-1">
                  <span className="block font-serif text-lg font-bold text-white sm:text-xl">
                    Cafeteria Operating Timings
                  </span>
                  <span className="block text-xs text-white/80 sm:text-sm">
                    Monday to Saturday: 8:00 AM to 6:00 PM
                  </span>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#2A050F] shadow-xl shadow-black/30">
                <CheckCircle2 className="h-4 w-4" />
                Cashless Digital UPI Accepted
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}