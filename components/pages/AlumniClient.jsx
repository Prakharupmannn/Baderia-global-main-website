"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Users,
  Sparkles,
  ExternalLink,
  Search,
  Building2,
  GraduationCap,
  Award,
  HeartHandshake,
  X,
} from "lucide-react";
import { alumniData } from "@/lib/data/extraPagesData";

/* ---------- Scroll reveal wrapper ---------- */
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- Section heading ---------- */
function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.25em] text-[#A30D2D]">
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C5A15B]" />
        {eyebrow}
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C5A15B]" />
      </p>
      <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-black tracking-tight bg-gradient-to-r from-[#12395B] via-[#1c527f] to-[#A30D2D] bg-clip-text text-transparent">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base text-[#77727A] leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-gradient-to-r from-[#A30D2D] via-[#E6C677] to-[#12395B]" />
    </div>
  );
}

export default function AlumniClient() {
  const [branchFilter, setBranchFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [lightboxImg, setLightboxImg] = useState(null);

  const featuredWithPhotos = alumniData.prideAlumni.filter((a) => a.photo);

  const q = searchQuery.trim().toLowerCase();
  const filteredDirectory = alumniData.prideAlumni.filter((a) => {
    if (branchFilter !== "All" && a.branch !== branchFilter) return false;
    if (!q) return true;
    return (
      a.name.toLowerCase().includes(q) ||
      a.company.toLowerCase().includes(q) ||
      a.role.toLowerCase().includes(q) ||
      a.batch.toLowerCase().includes(q)
    );
  });

  // Close lightbox with Escape key
  useEffect(() => {
    if (!lightboxImg) return;
    const onKey = (e) => e.key === "Escape" && setLightboxImg(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxImg]);

  const initials = (name) =>
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  return (
    <div className="bg-[#FFFCF7] text-[#242126] overflow-x-hidden">
      {/* Local keyframes */}
      <style>{`
        @keyframes floaty { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
        @keyframes pulseGlow { 0%,100%{opacity:.35; transform:scale(1)} 50%{opacity:.6; transform:scale(1.12)} }
        @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
        @keyframes fadeUp { from{opacity:0; transform:translateY(24px)} to{opacity:1; transform:translateY(0)} }
        @keyframes zoomIn { from{opacity:0; transform:scale(.94)} to{opacity:1; transform:scale(1)} }
        .anim-floaty{animation:floaty 6s ease-in-out infinite}
        .anim-glow{animation:pulseGlow 7s ease-in-out infinite}
        .anim-fadeup{animation:fadeUp .9s ease-out both}
        .anim-zoom{animation:zoomIn .3s ease-out both}
        .shimmer-text{
          background-image:linear-gradient(90deg,#F7E3A8,#fff,#E6C677,#fff,#F7E3A8);
          background-size:200% auto;
          -webkit-background-clip:text; background-clip:text; color:transparent;
          animation:shimmer 6s linear infinite;
        }
      `}</style>

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a030a] via-[#720D27] to-[#A30D2D] text-white">
        {/* grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* glowing orbs */}
        <div className="anim-glow pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-[#E6C677]/30 blur-3xl" />
        <div
          className="anim-glow pointer-events-none absolute -bottom-40 right-0 h-[28rem] w-[28rem] rounded-full bg-[#ff4d6d]/25 blur-3xl"
          style={{ animationDelay: "2s" }}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FFFCF7]/10 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 anim-fadeup">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E6C677]/50 bg-[#E6C677]/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#F7E3A8] backdrop-blur-md shadow-[0_0_30px_-5px_rgba(230,198,119,0.5)]">
                <Sparkles className="h-3.5 w-3.5" />
                {alumniData.shortName}
              </div>

              <h1 className="font-serif text-4xl sm:text-6xl font-black leading-[1.05] tracking-tight shimmer-text drop-shadow-lg">
                {alumniData.associationName}
              </h1>

              <div className="h-1 w-28 rounded-full bg-gradient-to-r from-[#F7E3A8] to-transparent" />

              <p className="text-sm sm:text-lg text-white/90 leading-relaxed max-w-2xl">
                {alumniData.overview}
              </p>

              <div className="flex flex-wrap gap-4 pt-3">
                <a
                  href={alumniData.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] px-6 py-3.5 text-xs sm:text-sm font-extrabold text-[#2A050F] shadow-[0_10px_40px_-10px_rgba(230,198,119,0.8)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_-10px_rgba(230,198,119,0.95)]"
                >
                  Official Alumni Network Portal
                  <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
                <a
                  href="#pride-alumni"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 text-xs sm:text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 hover:border-[#E6C677]/60"
                >
                  Explore Pride Alumni
                </a>
              </div>

              {/* derived stats (from your data, no new data) */}
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md">
                  <Users className="h-5 w-5 text-[#F7E3A8]" />
                  <div>
                    <p className="text-xl font-black leading-none">
                      {alumniData.prideAlumni.length}
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-white/70">
                      Pride Alumni
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md">
                  <HeartHandshake className="h-5 w-5 text-[#F7E3A8]" />
                  <div>
                    <p className="text-xl font-black leading-none">
                      {alumniData.objectives.length}
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-white/70">
                      Core Objectives
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md">
                  <Award className="h-5 w-5 text-[#F7E3A8]" />
                  <div>
                    <p className="text-xl font-black leading-none">
                      {alumniData.meetGallery.length}
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-white/70">
                      Meet Moments
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 anim-fadeup" style={{ animationDelay: "0.2s" }}>
              <div className="anim-floaty relative">
                {/* gold glow frame */}
                <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#A30D2D] opacity-70 blur-xl" />
                <div className="relative overflow-hidden rounded-3xl border-2 border-[#E6C677]/60 shadow-2xl ring-4 ring-white/10">
                  <Image
                    src="/images/alumni/meet-1.jpg"
                    alt="GEMAA Annual Alumni Meet"
                    width={680}
                    height={440}
                    className="h-72 sm:h-96 w-full object-cover transition-transform duration-700 hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2A050F]/90 via-transparent to-transparent" />
                  <p className="absolute bottom-4 left-4 right-4 text-xs sm:text-sm font-bold text-[#F7E3A8]">
                    Annual Alumni Meet • December / June Homecoming &amp; Global
                    Jewels Felicitation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= AIM & OBJECTIVES ================= */}
      <section className="relative py-16 lg:py-24 border-b border-[#C5A15B]/20 overflow-hidden">
        <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#E6C677]/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-[#A30D2D]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-5 space-y-5">
              <span className="inline-block rounded-full bg-[#F9EDEF] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#A30D2D]">
                About GEMAA / BGEMAA
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-black text-[#12395B] leading-tight">
                Connecting Globalians Worldwide
              </h2>
              <div className="h-1 w-20 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#E6C677]" />
              <p className="text-sm leading-relaxed text-[#77727A]">
                {alumniData.meetInfo}
              </p>

              <div className="relative overflow-hidden rounded-3xl border border-[#C5A15B]/50 bg-gradient-to-br from-[#F9EDEF] via-white to-[#FFF6DD] p-6 space-y-3 shadow-lg">
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#E6C677]/30 blur-2xl" />
                <p className="relative text-xs font-extrabold uppercase tracking-wider text-[#A30D2D] flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#A30D2D] text-white shadow-md">
                    <HeartHandshake className="h-4 w-4" />
                  </span>
                  Association Aim
                </p>
                <p className="relative text-sm leading-relaxed text-[#242126]">
                  {alumniData.aim}
                </p>
              </div>
            </Reveal>

            <Reveal delay={150} className="lg:col-span-7">
              <div className="rounded-3xl border border-[#C5A15B]/35 bg-white/80 p-6 sm:p-9 shadow-xl backdrop-blur-sm">
                <h3 className="font-serif text-2xl font-black text-[#12395B] mb-6 flex items-center gap-3">
                  <span className="h-8 w-1.5 rounded-full bg-gradient-to-b from-[#A30D2D] to-[#E6C677]" />
                  Core Objectives of GEMAA
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {alumniData.objectives.map((obj, idx) => (
                    <div
                      key={idx}
                      className="group flex items-start gap-3.5 rounded-2xl border border-transparent bg-[#FAF8F8] p-4 text-xs sm:text-[13px] leading-relaxed transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A15B]/60 hover:bg-white hover:shadow-lg"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#A30D2D] to-[#720D27] text-xs font-bold text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                        {idx + 1}
                      </span>
                      <span className="text-[#242126]">{obj}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= PRIDE ALUMNI ================= */}
      <section
        id="pride-alumni"
        className="relative py-16 lg:py-24 bg-gradient-to-b from-[#FAF8F8] via-[#F6F1F2] to-[#FAF8F8] border-b border-[#C5A15B]/20 scroll-mt-4"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <Reveal>
            <SectionHeading
              eyebrow="Global Jewels"
              title="Featured Pride Alumni"
              subtitle="Graduates excelling across global technology corporations, consulting leaders, and creative industries."
            />
          </Reveal>

          {/* Featured cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {featuredWithPhotos.map((alum, i) => (
              <Reveal key={alum.name} delay={(i % 4) * 100}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-[#C5A15B]/35 bg-white shadow-md transition-all duration-500 hover:-translate-y-2 hover:border-[#C5A15B] hover:shadow-[0_25px_60px_-15px_rgba(163,13,45,0.35)] flex flex-col">
                  <div className="relative h-72 w-full overflow-hidden bg-slate-100">
                    <Image
                      src={alum.photo}
                      alt={`${alum.name} — ${alum.company}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2A050F]/80 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
                    <span className="absolute top-3 left-3 rounded-full border border-[#E6C677]/40 bg-[#2A050F]/85 px-3 py-1 text-[10px] font-bold text-[#F7E3A8] backdrop-blur-md">
                      {alum.branch} • {alum.batch}
                    </span>
                    <div className="absolute bottom-3 left-4 right-4 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <p className="text-xs font-bold text-[#F7E3A8] flex items-center gap-1.5">
                        <Building2 className="h-3.5 w-3.5" />
                        {alum.company}
                      </p>
                    </div>
                  </div>

                  <div className="relative p-5 space-y-2 flex-1 flex flex-col justify-between">
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#A30D2D] via-[#E6C677] to-[#12395B] scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />
                    <div>
                      <h3 className="font-serif text-xl font-black text-[#242126] group-hover:text-[#A30D2D] transition-colors">
                        {alum.name}
                      </h3>
                      <p className="text-xs font-bold text-[#A30D2D]">
                        {alum.company}
                      </p>
                      <p className="mt-1 text-xs text-[#77727A] leading-relaxed">
                        {alum.role}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-gray-100 flex items-center gap-1.5 text-[11px] font-bold text-[#8C6A22]">
                      <Award className="h-4 w-4 text-[#C5A15B]" />
                      BGIEM Pride Alumni
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Searchable directory */}
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-[#C5A15B]/40 bg-white p-6 sm:p-10 shadow-xl space-y-8">
              <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#E6C677]/20 blur-3xl" />

              <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-black text-[#12395B]">
                    Pride Alumni of CSE &amp; IT Directory
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#77727A]">
                    All {alumniData.prideAlumni.length} verified alumni profiles
                    featured on Global Engineering College&apos;s GEMAA portal.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2 rounded-2xl border-2 border-gray-200 bg-[#FAF8F8] px-4 py-2.5 text-xs transition-all focus-within:border-[#A30D2D] focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(163,13,45,0.1)]">
                    <Search className="h-4 w-4 text-[#A30D2D]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search alumni, company..."
                      className="bg-transparent outline-none w-40 sm:w-56 placeholder:text-gray-400"
                    />
                  </div>
                  <div className="flex gap-2 rounded-2xl bg-[#FAF8F8] p-1.5 border border-gray-200">
                    {["All", "CSE", "IT"].map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBranchFilter(b)}
                        className={`rounded-xl px-4 py-2 text-xs font-bold cursor-pointer transition-all duration-300 ${
                          branchFilter === b
                            ? "bg-gradient-to-r from-[#A30D2D] to-[#720D27] text-white shadow-lg scale-105"
                            : "text-gray-700 hover:bg-white hover:shadow"
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredDirectory.map((alum) => (
                  <div
                    key={`${alum.name}-${alum.batch}`}
                    className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-gradient-to-br from-[#FAF8F8] to-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A15B] hover:shadow-lg"
                  >
                    <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#A30D2D] to-[#E6C677] scale-y-0 origin-top transition-transform duration-300 group-hover:scale-y-100" />
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#12395B] to-[#1c527f] text-sm font-black text-[#F7E3A8] shadow-md">
                        {initials(alum.name)}
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-sm font-bold text-[#242126] truncate">
                            {alum.name}
                          </h4>
                          <span className="rounded-full bg-[#F9EDEF] px-2.5 py-0.5 text-[10px] font-bold text-[#A30D2D]">
                            {alum.branch}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-[#12395B] flex items-center gap-1.5">
                          <Building2 className="h-3.5 w-3.5 text-[#C5A15B] shrink-0" />
                          <span className="truncate">{alum.company}</span>
                        </p>
                        <p className="text-xs text-[#77727A]">{alum.role}</p>
                        <p className="text-[11px] text-gray-500 flex items-center gap-1">
                          <GraduationCap className="h-3 w-3" />
                          Batch {alum.batch}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredDirectory.length === 0 && (
                <p className="relative text-center text-sm text-[#77727A] py-8">
                  No alumni found.
                </p>
              )}
            </div>
          </Reveal>

          {/* Mechanical showcase */}
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-[#C5A15B]/40 bg-gradient-to-br from-white via-[#FFF9EC] to-white p-6 sm:p-10 shadow-xl space-y-7">
              <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#A30D2D]/10 blur-3xl" />
              <h3 className="relative font-serif text-2xl sm:text-3xl font-black text-center bg-gradient-to-r from-[#12395B] to-[#A30D2D] bg-clip-text text-transparent">
                Mechanical Engineering Pride Alumni
              </h3>
              <div className="relative mx-auto max-w-2xl">
                <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#A30D2D] opacity-40 blur-lg" />
                <div className="relative overflow-hidden rounded-2xl border-2 border-[#C5A15B]/50 bg-white shadow-2xl">
                  <Image
                    src={alumniData.mechanicalShowcase}
                    alt="Mechanical Engineering Pride Alumni"
                    width={900}
                    height={600}
                    className="w-full h-auto object-contain transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= GALLERY ================= */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div className="pointer-events-none absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-[#E6C677]/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <SectionHeading
              eyebrow="Alumni Meet Memories"
              title="GEMAA Reunion &amp; Events Gallery"
            />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {alumniData.meetGallery.map((item, idx) => (
              <Reveal key={idx} delay={(idx % 4) * 90}>
                <button
                  type="button"
                  onClick={() => setLightboxImg(item)}
                  className="group relative block h-64 w-full overflow-hidden rounded-3xl border-2 border-[#C5A15B]/30 text-left cursor-pointer shadow-md transition-all duration-500 hover:-translate-y-2 hover:rotate-[0.6deg] hover:border-[#C5A15B] hover:shadow-[0_25px_50px_-12px_rgba(163,13,45,0.4)]"
                >
                  <Image
                    src={item.src}
                    alt={item.caption}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2A050F]/90 via-black/10 to-transparent transition-opacity duration-500" />
                  <div className="absolute inset-0 bg-[#A30D2D]/0 transition-colors duration-500 group-hover:bg-[#A30D2D]/10" />
                  <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100 group-hover:scale-110">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <p className="absolute bottom-4 left-4 right-4 text-xs sm:text-sm font-bold text-white drop-shadow">
                    {item.caption}
                  </p>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LIGHTBOX ================= */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#12020a]/90 p-4 backdrop-blur-md"
          onClick={() => setLightboxImg(null)}
        >
          <div
            className="anim-zoom relative max-w-3xl w-full overflow-hidden rounded-3xl border-2 border-[#E6C677]/60 bg-white shadow-[0_30px_100px_-20px_rgba(230,198,119,0.5)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              aria-label="Close lightbox"
              className="absolute right-3 top-3 z-10 rounded-full border border-white/30 bg-black/60 p-2.5 text-white transition-all duration-300 hover:rotate-90 hover:bg-[#A30D2D] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative h-[420px] sm:h-[540px] w-full bg-black">
              <Image
                src={lightboxImg.src}
                alt={lightboxImg.caption}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="bg-gradient-to-r from-[#2A050F] via-[#720D27] to-[#2A050F] p-4">
              <p className="text-sm font-bold text-[#F7E3A8]">
                {lightboxImg.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}