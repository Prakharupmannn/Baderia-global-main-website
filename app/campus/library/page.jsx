import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Globe,
  ArrowRight,
  ShieldCheck,
  Laptop,
  Sparkles,
  Home,
  ChevronRight,
  Library,
} from "lucide-react";

export const metadata = {
  title: "Central Automated Library & Information Center | 50,000+ Books",
  description:
    "Explore the air-conditioned Central Library at Baderia Global Engineering College. 50,000+ volumes, IEEE, DELNET, book bank, and reading halls.",
};

export default function LibraryPage() {
  const libStats = [
    { value: "50,000+", label: "Text & Reference Books", Icon: BookOpen },
    { value: "120+", label: "Print & International Journals", Icon: Globe },
    { value: "300+", label: "Reading Hall Capacity", Icon: Library },
    { value: "12,000+", label: "Sq. Ft. Air-Conditioned Floor", Icon: Laptop },
  ];

  const features = [
    "Integrated Library Management System (ILMS) with barcode-automated issue and return kiosks",
    "Digital e-Library section with 40+ networked terminals connected to high-speed fiber internet",
    "Subscriptions to prestigious online repositories including IEEE Xplore, DELNET, and ScienceDirect",
    "Comprehensive Book Bank facility providing complete course book sets to every student each semester",
    "Designated quiet research cubicles for faculty research publications and postgraduate thesis scholars",
    "Extensive multimedia video lecture archives including NPTEL, Swayam, and MIT OpenCourseWare",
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

      {/* ═════════════ UNIQUE COMPACT HERO ═════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D]">
        {/* Architectural dot-grid texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.09]"
          style={{
            backgroundImage:
              "radial-gradient(#E6C677 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        {/* Ambient glows */}
        <div className="pulse-glow pointer-events-none absolute -top-28 right-10 h-72 w-72 rounded-full bg-[#C5A15B]/30 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-28 -left-16 h-64 w-64 rounded-full bg-[#E6C677]/15 blur-[90px]" />
        {/* Top gold hairline */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-7 sm:px-6 lg:px-8 lg:pt-9">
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
              Central Library
            </span>
          </nav>

          {/* Compact Split Banner */}
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* LEFT: Title & Narrative */}
            <div className="space-y-4 lg:col-span-7">
              <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6C677] backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Knowledge Hub
              </span>

              <h1
                className="rise font-serif text-3xl font-extrabold leading-[1.12] text-white sm:text-4xl lg:text-5xl"
                style={{ animationDelay: "0.1s" }}
              >
                Central Automated Library &{" "}
                <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                  Information Center
                </span>
              </h1>

              <p
                className="rise max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base"
                style={{ animationDelay: "0.2s" }}
              >
                A tranquil, air-conditioned intellectual sanctuary spanning
                12,000+ sq. ft. equipped with over 50,000 volumes and digital
                research portals.
              </p>

              <div
                className="rise flex flex-wrap items-center gap-3 pt-1"
                style={{ animationDelay: "0.3s" }}
              >
                <a
                  href="#library-amenities"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7E3A8] to-[#C5A15B] px-6 py-2.5 text-sm font-extrabold text-[#2A050F] shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  Explore Amenities
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#library-timings"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  Operating Hours
                </a>
              </div>
            </div>

            {/* RIGHT: Compact 2x2 Glassmorphic Metric Matrix */}
            <div
              className="rise grid grid-cols-2 gap-3 lg:col-span-5"
              style={{ animationDelay: "0.25s" }}
            >
              {libStats.map(({ value, label, Icon }) => (
                <div
                  key={label}
                  className="group relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#E6C677]/50 hover:bg-white/15"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-4 w-4 text-[#E6C677]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E6C677]/70" />
                  </div>
                  <div className="mt-2 font-serif text-xl font-black text-white sm:text-2xl">
                    {value}
                  </div>
                  <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/70">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom gold edge */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />
      </section>

      {/* ═════════════ LIBRARY CONTENT ═════════════ */}
      <section className="relative overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] py-20">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#C5A15B]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-[-8rem] h-[380px] w-[380px] rounded-full bg-[#A30D2D]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left Column: Narrative & Amenities */}
            <div className="space-y-8 lg:col-span-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="h-px w-10 bg-[#C5A15B]" />
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
                    Intellectual Sanctuary
                  </span>
                </div>
                <h2 className="font-serif text-3xl font-semibold leading-tight text-[#12395B] sm:text-4xl">
                  Empowering Deep Inquiry Across{" "}
                  <span className="italic text-[#B08A3E]">
                    Engineering, Management & Applied Sciences
                  </span>
                </h2>
                <p className="text-sm leading-relaxed text-[#6B665F] sm:text-base">
                  The Central Library of Baderia Global is an automated
                  knowledge haven serving the instructional and investigative
                  requirements of undergraduate, postgraduate, and polytechnic
                  scholars. Meticulously organized according to Dewey Decimal
                  Classification, our stacks house classic foundational
                  treatises alongside the latest contemporary engineering
                  editions.
                </p>
                <p className="rounded-2xl border border-[#C5A15B]/30 bg-white p-5 text-sm leading-relaxed text-[#6B665F] shadow-sm">
                  The{" "}
                  <strong className="text-[#12395B]">
                    Digital E-Learning Wing
                  </strong>{" "}
                  grants students unhindered access to thousands of
                  peer-reviewed conference proceedings, digital dissertations,
                  patent databases, and specialized computing literature.
                </p>
              </div>

              {/* Features List */}
              <div id="library-amenities" className="scroll-mt-6 space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#12395B]">
                  Key Library Amenities
                </h3>
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {features.map((feat, fIdx) => (
                    <div
                      key={fIdx}
                      className="shine-card group relative flex items-start gap-3.5 overflow-hidden rounded-2xl border border-[#C5A15B]/30 bg-white p-4 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#A30D2D]/40"
                    >
                      <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FBF3E2] to-[#F2E3BE] text-[#A30D2D] ring-1 ring-[#C5A15B]/40">
                        <CheckCircle2 className="h-4 w-4" />
                      </div>
                      <span className="text-xs leading-relaxed text-[#6B665F]">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Card: Timings & Book Bank */}
            <div
              id="library-timings"
              className="shine-card group relative scroll-mt-6 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#E6C677] via-[#C5A15B]/30 to-[#E6C677] p-[1.5px] shadow-[0_20px_50px_-20px_rgba(18,57,91,0.25)] lg:col-span-4"
            >
              <div className="relative space-y-6 overflow-hidden rounded-[calc(2rem-1.5px)] bg-gradient-to-br from-white via-[#FFFCF7] to-[#F7F0E0] p-7">
                <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />

                <div className="relative flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#A30D2D] to-[#5E0A1F] text-white shadow-md">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#B08A3E]">
                      Schedule
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#12395B]">
                      Operating Timings
                    </h3>
                  </div>
                </div>

                <div className="relative divide-y divide-dashed divide-[#C5A15B]/40 text-xs text-[#6B665F]">
                  <div className="pb-3">
                    <span className="block text-[#77727A]">
                      Monday to Saturday
                    </span>
                    <strong className="mt-0.5 block font-serif text-sm text-[#12395B]">
                      8:30 AM – 7:00 PM
                    </strong>
                  </div>
                  <div className="py-3">
                    <span className="block text-[#77727A]">
                      During Semester Exams
                    </span>
                    <strong className="mt-0.5 block font-serif text-sm text-[#A30D2D]">
                      Extended till 9:00 PM
                    </strong>
                  </div>
                  <div className="pt-3">
                    <span className="block text-[#77727A]">
                      Sundays & Holidays
                    </span>
                    <span className="mt-0.5 block font-medium text-[#12395B]">
                      Closed (Digital Library 24x7 online access)
                    </span>
                  </div>
                </div>

                <div className="relative space-y-1.5 rounded-2xl border border-[#C5A15B]/30 bg-white p-4 text-xs text-[#6B665F] shadow-sm">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#A30D2D]" />
                    <strong className="font-serif text-sm text-[#12395B]">
                      Book Bank Facility
                    </strong>
                  </div>
                  <p className="leading-relaxed">
                    Every enrolled student receives a full bundle of prescribed
                    textbook titles for the semester at zero cost upon returning
                    the previous bundle.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}