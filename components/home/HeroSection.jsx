"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Compass,
  FlaskConical,
  GraduationCap,
  Image as ImageIcon,
  MapPin,
  Pause,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
} from "lucide-react";

import { collegeData } from "@/lib/data/collegeData";

// Primary hero photography as required: college-image.png
const HERO_PHOTO = "/images/college-image.png";

// Campus video candidates (local file prioritized, external URL fallback)
const VIDEO_SOURCES = [
  { src: "/videos/campus-video.mp4", type: "video/mp4" },
  { src: "/videos/campus.mp4", type: "video/mp4" },
  { src: "/video.mp4", type: "video/mp4" },
  {
    src: "https://www.globalengineeringcollege.com/uploads/images/video.mp4",
    type: "video/mp4",
  },
];

// Display duration for photograph before video transitions in: exactly 5 seconds
const PHOTO_DISPLAY_DURATION = 9000;

// Campus interactive exploration tabs
const TABS = [
  {
    key: "view",
    label: "Campus View",
    icon: ImageIcon,
    badge: "45+ Acre Lush Green Infrastructure",
    description:
      "Architectural grandeur and sprawling eco-friendly university grounds in Jabalpur.",
  },
  {
    key: "life",
    label: "Campus Life",
    icon: Users,
    badge: "Vibrant Student Community",
    description:
      "1 MP Armored Squadron NCC training, clubs, sports facilities and student council.",
  },
  {
    key: "labs",
    label: "Labs & Innovation",
    icon: FlaskConical,
    badge: "High Performance GPU Labs",
    description:
      "AI/ML research clusters, advanced robotics, civil structures and core engineering wings.",
  },
  {
    key: "events",
    label: "Events & Activities",
    icon: CalendarDays,
    badge: "National Fests & Global Garba",
    description:
      "Annual cultural extravaganzas, corporate hackathons, and techno-management summits.",
  },
];

// Key Performance Statistics
const PERFORMANCE_STATS = [
  {
    value: "₹46.71",
    unit: "LPA",
    label: "Highest CTC",
    note: "Geipal International Offer",
    highlight: true,
  },
  {
    value: "1,200+",
    unit: "",
    label: "Placement Offers",
    note: "250+ Visiting MNCs",
    highlight: false,
  },
  {
    value: "22+",
    unit: "",
    label: "Years Excellence",
    note: "Founded in 2002",
    highlight: false,
  },
  {
    value: "45+",
    unit: "Acres",
    label: "Acre Campus",
    note: "Lush Green Infrastructure",
    highlight: false,
  },
];

export default function HeroSection() {
  // State machine for Photo -> Video -> Photo loop
  // 'photo' = photograph visible (5s timer)
  // 'video' = video playing (ends on natural video 'ended' event)
  const [mediaMode, setMediaMode] = useState("photo");
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  const videoRef = useRef(null);
  const photoTimerRef = useRef(null);

  // Detect user's reduced-motion system preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);

    const updateMotion = (e) => setReduceMotion(e.matches);
    mq.addEventListener("change", updateMotion);
    return () => mq.removeEventListener("change", updateMotion);
  }, []);

  // Clear pending photo timer on unmount or state shift
  const clearPhotoTimer = useCallback(() => {
    if (photoTimerRef.current) {
      clearTimeout(photoTimerRef.current);
      photoTimerRef.current = null;
    }
  }, []);

  /**
   * PHOTO -> VIDEO SEQUENCE ORCHESTRATION:
   * 1. When in 'photo' mode: display college-image.png for exactly 5,000 ms.
   * 2. After 5s, smoothly start and crossfade to campus video.
   * 3. Video plays naturally until its 'ended' event.
   * 4. When video ends, smoothly return to 'photo' mode and repeat!
   */
  useEffect(() => {
    clearPhotoTimer();

    // If reduced motion is preferred or video has permanently failed, stay on photograph
    if (reduceMotion || videoFailed) {
      setMediaMode("photo");
      return;
    }

    if (mediaMode === "photo" && !isPaused) {
      photoTimerRef.current = setTimeout(async () => {
        const video = videoRef.current;
        if (!video) return;

        try {
          video.currentTime = 0;
          const playPromise = video.play();
          if (playPromise !== undefined) {
            await playPromise;
          }
          setMediaMode("video");
          setIsVideoPlaying(true);
        } catch (error) {
          // Autoplay was blocked or video failed to load
          console.warn(
            "Campus video playback error, remaining on photograph:",
            error,
          );
          setVideoFailed(true);
          setMediaMode("photo");
          setIsVideoPlaying(false);
        }
      }, PHOTO_DISPLAY_DURATION);
    }

    return () => clearPhotoTimer();
  }, [mediaMode, isPaused, videoFailed, reduceMotion, clearPhotoTimer]);

  // Handle Pause / Resume toggle
  const togglePlayPause = useCallback(() => {
    setIsPaused((prev) => {
      const nextPaused = !prev;
      const video = videoRef.current;

      if (nextPaused) {
        // Pausing: stop video if playing, cancel photo timer
        clearPhotoTimer();
        if (video && !video.paused) {
          video.pause();
        }
      } else {
        // Resuming: if in video mode resume video; if in photo mode restart photo timer
        if (mediaMode === "video" && video) {
          video.play().catch(() => {
            setMediaMode("photo");
          });
        }
      }
      return nextPaused;
    });
  }, [mediaMode, clearPhotoTimer]);

  /**
   * Video natural completion handler.
   * Strictly uses the HTML5 'ended' event, NOT an arbitrary timer.
   */
  const handleVideoEnded = useCallback(() => {
    setIsVideoPlaying(false);
    setMediaMode("photo");
    if (videoRef.current) {
      try {
        videoRef.current.currentTime = 0;
      } catch {}
    }
  }, []);

  // Handle video element error gracefully
  const handleVideoError = useCallback(() => {
    console.warn(
      "Hero video loading encountered an error. Gracefully displaying campus photo.",
    );
    setVideoFailed(true);
    setMediaMode("photo");
    setIsVideoPlaying(false);
  }, []);

  // Manual trigger: smoothly switch directly to video
  const playVideoNow = useCallback(() => {
    clearPhotoTimer();
    const video = videoRef.current;
    if (video && !videoFailed) {
      video.currentTime = 0;
      video
        .play()
        .then(() => {
          setMediaMode("video");
          setIsVideoPlaying(true);
          setIsPaused(false);
        })
        .catch(() => {
          setVideoFailed(true);
        });
    }
  }, [clearPhotoTimer, videoFailed]);

  // Bottom tabs navigation
  const selectTab = useCallback((index) => {
    setActiveTab(index);
  }, []);

  const navigateTab = useCallback((direction) => {
    setActiveTab((curr) => (curr + direction + TABS.length) % TABS.length);
  }, []);

  return (
    <section
      aria-label="Institutional Hero Banner"
      className="relative isolate h-auto min-h-[680px] overflow-hidden bg-neutral-900 text-white lg:h-[calc(100svh-53px)] lg:min-h-0"
    >
      {/* ==============================================================
          1. CINEMATIC BACKGROUND: PHOTO & VIDEO CONTINUOUS CROSSFADE
      ============================================================== */}
      <div className="absolute inset-0 -z-20 overflow-hidden select-none">
        {/* PRIMARY PHOTOGRAPH: college-image.png (Always present as primary foundation) */}
        <img
          src={HERO_PHOTO}
          alt="Baderia Global Engineering College Campus Entrance and Academic Blocks"
          loading="eager"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
          onError={(e) => {
            console.error("Hero image failed:", e.currentTarget.src);
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/college-image.png";
          }}
        />

        {/* CAMPUS VIDEO: Transitions in after 5s, muted, playsInline, loops back to photo on 'ended' */}
        {!reduceMotion && !videoFailed && (
          <video
            ref={videoRef}
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            onEnded={handleVideoEnded}
            onError={handleVideoError}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-2000 ease-in-out ${
              mediaMode === "video" && isVideoPlaying
                ? "opacity-100"
                : "opacity-0 pointer-events-none"
            }`}
          >
            {VIDEO_SOURCES.map((source, idx) => (
              <source key={idx} src={source.src} type={source.type} />
            ))}
          </video>
        )}

        {/* ==============================================================
            SOPHISTICATED MULTI-LAYER READABILITY & BRAND OVERLAYS
        ============================================================== */}
        {/* Layer 1: Left-to-right institutional darkening gradient for crisp text legibility */}
        {/* Light neutral overlay: keeps the photo clear, text stays readable */}
        {/* Layer 1: Left-to-right institutional darkening gradient for crisp text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1b0207]/35 via-[#2b040e]/20 via-45% to-transparent lg:from-[#1b0207]/30 lg:via-[#2b040e]/15 lg:to-black/10"
        />

        {/* Layer 2: Bottom vignette to ensure tabs, indicators, and controls stand out distinctly */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#140105]/65 via-[#1b0207]/40 to-transparent"
        />

        {/* Layer 3: Subtle top header integration vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/35 to-transparent"
        />

        {/* Layer 4: Deep maroon brand illumination glow in top-left */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-20 h-96 w-96 rounded-full bg-[#8A0A22]/30 blur-3xl"
        />
      </div>
      {/* ==============================================================
          2. MAIN HERO CONTENT: BALANCED TWO-COLUMN COMPOSITION
      ============================================================== */}
      <div className="relative mx-auto flex min-h-[680px] max-w-[1600px] flex-col justify-center px-4 pb-32 pt-8 sm:px-6 sm:pb-36 sm:pt-10 lg:h-full lg:min-h-0 lg:px-12 lg:pb-28 lg:pt-8">
        {/* TOP ACCREDITATION & ESTABLISHMENT BADGES */}
        <div className="mb-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
          {/* Established Badge */}
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD21F]/70 bg-[#640619]/80 px-3.5 py-1.5 text-[11px] font-bold text-[#FFD21F] shadow-[0_4px_14px_rgba(0,0,0,0.3)] backdrop-blur-md sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#FFD21F]" />
            <span>ESTABLISHED 2002 • GNCSGI</span>
          </span>

          {/* AICTE & University Affiliation Badge */}
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/40 px-3.5 py-1.5 text-[11px] font-medium text-white/95 shadow-[0_4px_14px_rgba(0,0,0,0.3)] backdrop-blur-md sm:text-xs">
            <ShieldCheck className="h-3.5 w-3.5 text-[#FFD21F]" />
            <span>
              AICTE Approved • Affiliated to RGPV Bhopal & RDVV Jabalpur
            </span>
          </span>

          {/* DTE Counseling Code Badge */}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD21F]/30 bg-gradient-to-r from-[#8A0A22] to-[#640619] px-3.5 py-1.5 text-[11px] font-bold tracking-wide text-white shadow-md sm:text-xs">
            <span>DTE MP Code:</span>
            <span className="font-extrabold text-[#FFD21F]">0188</span>
          </span>

          {/* Media Sequence Live Pill Indicator */}
          <div className="ml-auto hidden items-center gap-2 rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[11px] font-medium text-white/80 backdrop-blur-md md:inline-flex">
            <span
              className={`h-2 w-2 rounded-full ${
                mediaMode === "video" && isVideoPlaying
                  ? "animate-pulse bg-[#FFD21F]"
                  : "bg-emerald-400"
              }`}
            />
            <span>
              {mediaMode === "video" && isVideoPlaying
                ? "Campus Video Playing"
                : isPaused
                  ? "Playback Paused"
                  : "Campus Photo View"}
            </span>
          </div>
        </div>

        {/* TWO-COLUMN GRID: INSTITUTIONAL CONTENT & STATISTICS CARD */}
        <div className="grid items-center gap-5 lg:grid-cols-12 lg:gap-7 xl:gap-10">
          {/* ==========================================================
              LEFT SECTION: HEADLINE, DESCRIPTION & ADMISSION ACTIONS
          ========================================================== */}

          <div className="lg:col-span-7 xl:col-span-7">
            {/* College Eyebrow */}

            {/* Premium 3D College Brand Signature
            <div className="hero-brand-motion mb-5">
              <div className="hero-brand-signature">
                <Sparkles className="hero-brand-icon h-4 w-4 shrink-0" />

                <p className="hero-brand-text">
                  Baderia Global Institute Of Engineering And Management
                </p>

                <span className="hero-brand-dot" />
              </div>
            </div> */}

            {/* Main Headline */}
            <h1 className="font-serif text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.55)] sm:text-5xl md:text-[58px] xl:text-[62px]">
              {/* Empowering Minds, */}
              <br />
              {/* Engineering the */}
              <br className="hidden sm:block" />
              <span className="text-[#FFD21F]">{/* Future. */}</span>
            </h1>

            {/* Gold Divider */}
            {/* <div className="mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-[#FFD21F] to-[#FFE77E] shadow-[0_0_12px_rgba(255,210,31,0.4)]" /> */}

            {/* Short Description */}
            <p className="mt-5 max-w-[490px] text-sm font-medium leading-relaxed text-white/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] sm:text-base lg:text-[17px]">
              {/* 22+ years of academic excellence, industry-focused education and
              career opportunities in Jabalpur. */}
            </p>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {/* Primary CTA */}
              {/* <Link
                href="/admissions/apply"
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#FFD21F] via-[#F6C617] to-[#E5B50F] px-6 py-3.5 text-sm font-extrabold text-[#242126] shadow-[0_8px_25px_rgba(255,210,31,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(255,210,31,0.4)]"
              >
                Apply for Admissions 2026
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link> */}

              {/* Secondary CTA */}
              {/* <Link
                href="/academics/courses"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#FFD21F]/60 bg-[#640619]/75 px-6 py-3.5 text-sm font-bold text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFD21F] hover:bg-[#8A0A22]"
              >
                <GraduationCap className="h-4 w-4 text-[#FFD21F]" />
                Explore Programs
              </Link> */}
            </div>
          </div>

          {/* ==========================================================
              RIGHT SECTION: PREMIUM GLASS-EFFECT INSTITUTIONAL CARD
          ========================================================== */}
          <aside className="lg:col-span-5 xl:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/25 bg-black/45 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.4)] backdrop-blur-md sm:p-5">
              {/* Subtle gold ambient glow in top-right corner */}

              
              <div className="relative mb-3.5 w-full max-w-[590px] overflow-hidden rounded-xl border border-[#D6B36A]/40 bg-gradient-to-r from-[#4B101C]/85 via-[#291017]/80 to-[#4B101C]/70 px-3 py-2.5 shadow-[0_5px_18px_rgba(0,0,0,0.25)]">
                {/* Soft gold glow */}
                <div className="pointer-events-none absolute -right-8 -top-10 h-24 w-24 rounded-full bg-[#E5BD73]/15 blur-2xl" />

                <div className="relative flex items-center gap-2.5">
                  {/* Compact 3D Emblem */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F3D58F]/70 bg-gradient-to-br from-[#FFE7A6] via-[#C99A42] to-[#795019] shadow-[0_3px_0_#68451D,0_5px_12px_rgba(0,0,0,0.4)]">
                    <GraduationCap className="h-5 w-5 text-[#45101B]" />
                  </div>

                  {/* College Identity */}
                  <div className="min-w-0 flex-1">
                    <div className="mb-0.5 flex items-center gap-1.5">
                      <Sparkles className="h-3 w-3 shrink-0 text-[#E9C477]" />

                      <span className="text-[8px] font-black uppercase tracking-[0.19em] text-[#E9C477]">
                        Baderia Global Institute
                      </span>
                    </div>

                    <h3 className="text-[11px] font-black uppercase leading-tight tracking-[0.045em] text-[#FFF0C5] sm:text-xs">
                      Engineering & Management
                    </h3>
                  </div>

                  {/* Small Establishment Badge */}
                  <div className="shrink-0 rounded-md border border-[#D6AD61]/35 bg-black/25 px-2 py-1 text-center">
                    <span className="block text-[7px] font-bold tracking-wider text-white/60">
                      EST.
                    </span>
                    <span className="text-[10px] font-black text-[#E9C477]">
                      2002
                    </span>
                  </div>
                </div>

                {/* Fine golden accent */}
                <div className="relative mt-2 h-px w-full bg-gradient-to-r from-[#E9C477]/70 via-[#D6AD61]/25 to-transparent" />
              </div>

              {/* Card Header */}
              <div className="relative flex items-center justify-between border-b border-white/15 pb-2">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FFD21F]">
                    Institutional Record
                  </span>
                  <h2 className="mt-1 text-lg font-extrabold text-white sm:text-xl tracking-tight">
                    Key Performance Highlights
                  </h2>
                </div>

                {/* Institutional Award Badge */}
                <div
                  aria-label="Excellence Recognition Badge"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#FFD21F]/50 bg-gradient-to-br from-[#8A0A22] to-[#50071A] text-[#FFD21F] shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
                >
                  <Award className="h-6 w-6" />
                </div>
              </div>

              {/* 2x2 Performance Metrics Grid */}
              <div className="relative mt-4 grid grid-cols-2 gap-3 sm:gap-3.5">
                {PERFORMANCE_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="group rounded-xl border border-white/10 bg-black/40 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFD21F]/50 hover:bg-black/55 sm:p-4"
                  >
                    <div className="flex items-baseline">
                      <span
                        className={`font-serif text-2xl font-extrabold tracking-tight sm:text-3xl ${
                          stat.highlight ? "text-[#FFD21F]" : "text-white"
                        }`}
                      >
                        {stat.value}
                      </span>
                      {stat.unit && (
                        <span className="ml-1 font-sans text-xs font-bold text-[#FFD21F]">
                          {stat.unit}
                        </span>
                      )}
                    </div>

                    <div className="mt-1 text-[11px] font-bold uppercase tracking-wider text-white/95 sm:text-xs">
                      {stat.label}
                    </div>

                    <div className="mt-1 text-[10px] font-normal text-white/70 sm:text-[11px]">
                      {stat.note}
                    </div>
                  </div>
                ))}
              </div>

              {/* DTE MP Counselling Helpline Section */}
              <div className="relative mt-4 flex items-center justify-between gap-3 rounded-xl border border-[#FFD21F]/35 bg-gradient-to-r from-[#8A0A22] to-[#50071A] p-3.5 shadow-lg sm:p-4">
                <div className="min-w-0">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#FFD21F] sm:text-xs">
                    DTE MP Counselling Helpline
                  </div>
                  <div className="mt-0.5 truncate text-sm font-extrabold text-white sm:text-base">
                    {collegeData.contact.counselingHelpline}
                  </div>
                </div>

                <a
                  href={`tel:${collegeData.contact.phones[0]}`}
                  aria-label="Direct dial counselling helpline"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-[#FFD21F] to-[#E5B50F] text-[#242126] shadow-md transition-transform duration-200 hover:scale-105 active:scale-95"
                >
                  <Phone className="h-5 w-5 fill-current" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* ==============================================================
          3. ARROW SLIDER NAVIGATION (DESKTOP)
      ============================================================== */}
      <button
        type="button"
        onClick={() => navigateTab(-1)}
        aria-label="Previous campus highlight"
        className="absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white shadow-xl backdrop-blur-md transition-all duration-200 hover:scale-110 hover:border-[#FFD21F] hover:bg-[#640619] lg:flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={() => navigateTab(1)}
        aria-label="Next campus highlight"
        className="absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white shadow-xl backdrop-blur-md transition-all duration-200 hover:scale-110 hover:border-[#FFD21F] hover:bg-[#640619] lg:flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* ==============================================================
          4. PAGINATION INDICATORS & ACCESSIBLE PLAY/PAUSE CONTROLS
      ============================================================== */}
      {/* CENTER: WATCH CAMPUS VIDEO BUTTON */}
      <div className="absolute bottom-[90px] left-0 right-0 z-20 flex justify-center sm:bottom-[98px]">
        <button
          type="button"
          onClick={playVideoNow}
          title="Play campus tour video now"
          className="inline-flex shrink-0 items-center gap-2.5 rounded-xl border border-[#FFD21F] bg-gradient-to-r from-[#640619]/90 to-[#38040f]/90 px-5 py-2.5 text-xs font-extrabold text-[#FFD21F] shadow-[0_4px_16px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8A0A22] hover:shadow-[0_6px_20px_rgba(255,210,31,0.2)] sm:text-sm"
        >
          <Play className="h-4 w-4 fill-current text-[#FFD21F]" />
          <span>Watch Campus Video</span>
        </button>
      </div>

      {/* ==============================================================
          5. BOTTOM CAMPUS NAVIGATION TABS
      ============================================================== */}
      <nav
        aria-label="Campus Sections Navigation"
        className="absolute bottom-3 left-0 right-0 z-20 px-3 sm:bottom-4 sm:px-6 lg:px-12"
      >
        <div className="mx-auto flex max-w-[1500px] items-center gap-3">
          {/* Scrollable Campus Tabs */}
          {/* <div className="flex flex-1 items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:gap-3 [&::-webkit-scrollbar]:hidden">
            {TABS.map(({ label, icon: Icon }, idx) => {
              const isSelected = activeTab === idx;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => selectTab(idx)}
                  aria-pressed={isSelected}
                  className={`flex shrink-0 items-center gap-2.5 rounded-xl border px-3.5 py-2 text-xs font-bold shadow-lg backdrop-blur-md transition-all duration-300 sm:px-4 sm:py-2.5 sm:text-sm ${
                    isSelected
                      ? "border-[#FFD21F] bg-black/60 text-[#FFD21F] shadow-[0_4px_20px_rgba(255,210,31,0.15)] ring-1 ring-[#FFD21F]/40"
                      : "border-white/20 bg-black/40 text-white/90 hover:border-white/40 hover:bg-black/55"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-lg shadow-sm transition-colors sm:h-8 sm:w-8 ${
                      isSelected
                        ? "bg-[#FFD21F] text-[#242126]"
                        : "bg-[#640619] text-white"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="whitespace-nowrap">{label}</span>
                </button>
              );
            })}
          </div> */}

          {/* Visual Divider between tabs and video CTA */}
          <span
            aria-hidden="true"
            className="hidden h-9 w-px bg-white/20 lg:block"
          />

          {/* Watch Campus Video CTA */}
          {/* <button
            type="button"
            onClick={playVideoNow}
            title="Play campus tour video now"
            className="hidden shrink-0 items-center gap-2.5 rounded-xl border border-[#FFD21F] bg-gradient-to-r from-[#640619]/90 to-[#38040f]/90 px-5 py-2.5 text-xs font-extrabold text-[#FFD21F] shadow-[0_4px_16px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8A0A22] hover:shadow-[0_6px_20px_rgba(255,210,31,0.2)] lg:inline-flex sm:text-sm"
          >
            <Play className="h-4 w-4 fill-current text-[#FFD21F]" />
            <span>Watch Campus Video</span>
          </button> */}

          {/* Mobile Video Fallback Route link */}
          <Link
            href="/campus-life/video"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#FFD21F] bg-[#640619] text-[#FFD21F] shadow-md lg:hidden"
            aria-label="Watch Campus Video"
          >
            <Video className="h-4 w-4" />
          </Link>
        </div>
      </nav>

      <style jsx>{`
        /* Gentle floating movement */
        .hero-brand-motion {
          display: block;
          width: fit-content;
          max-width: 100%;
          animation: brand-infinity 5s ease-in-out infinite;
          transform-origin: center;
          perspective: 800px;
          will-change: transform;
        }

        /* Premium glass and gold frame */
        .hero-brand-signature {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 11px;
          max-width: 100%;
          padding: 11px 17px;

          border: 1px solid rgba(229, 190, 111, 0.65);
          border-radius: 9px;

          background: linear-gradient(
            110deg,
            rgba(48, 13, 22, 0.88),
            rgba(105, 53, 25, 0.62),
            rgba(35, 12, 18, 0.88)
          );

          box-shadow:
            0 4px 0 rgba(91, 49, 18, 0.7),
            0 7px 18px rgba(0, 0, 0, 0.35),
            inset 0 1px 0 rgba(255, 237, 190, 0.25);

          backdrop-filter: blur(10px);
          overflow: hidden;
        }

        /* Metallic champagne-gold lettering */
        .hero-brand-text {
          position: relative;
          margin: 0;

          font-size: clamp(10px, 0.85vw, 13px);
          font-weight: 900;
          line-height: 1.5;
          letter-spacing: 0.16em;
          text-transform: uppercase;

          background: linear-gradient(
            105deg,
            #a87932 0%,
            #f6dea1 22%,
            #fff5d5 38%,
            #d4a64e 55%,
            #ffe9b0 75%,
            #b17a2e 100%
          );

          background-size: 200% auto;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;

          filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.65));

          animation: brand-gold-shimmer 5s ease-in-out infinite;
        }

        .hero-brand-icon {
          color: #f6dea1;
          filter: drop-shadow(0 0 5px rgba(235, 190, 100, 0.65));
          animation: brand-icon-glow 2.5s ease-in-out infinite;
        }

        .hero-brand-dot {
          width: 6px;
          height: 6px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #f4d58d;
          box-shadow: 0 0 9px rgba(255, 213, 120, 0.9);
        }

        /* Smooth right-left floating movement */
        @keyframes brand-infinity {
          0%,
          100% {
            transform: translateX(0) rotateY(-3deg);
          }

          50% {
            transform: translateX(10px) rotateY(3deg);
          }
        }

        /* Moving metallic shine */
        @keyframes brand-gold-shimmer {
          0%,
          100% {
            background-position: 0% center;
          }

          50% {
            background-position: 100% center;
          }
        }

        @keyframes brand-icon-glow {
          0%,
          100% {
            opacity: 0.75;
            transform: scale(0.95);
          }

          50% {
            opacity: 1;
            transform: scale(1.12);
          }
        }

        @media (max-width: 640px) {
          .hero-brand-signature {
            gap: 7px;
            padding: 9px 11px;
          }

          .hero-brand-text {
            font-size: 9px;
            letter-spacing: 0.09em;
          }

          .hero-brand-icon {
            width: 13px;
            height: 13px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-brand-motion,
          .hero-brand-text,
          .hero-brand-icon {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
