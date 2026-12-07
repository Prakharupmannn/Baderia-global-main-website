"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Sparkles,
  BellRing,
  CalendarDays,
  BookOpen,
  Images,
  MessageSquarePlus,
  Activity,
  ArrowUpRight,
  Pin,
  Clock,
  ShieldCheck,
  Inbox,
} from "lucide-react";
import DashboardStats from "./DashboardStats";
import DashboardCharts from "./DashboardCharts";
import { useAdmin } from "./AdminThemeContext";

/* ---------- small helpers ---------- */

const getGreeting = (d) => {
  const h = d.getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
};

const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("") || "?";

function SectionHeading({ index, title, subtitle, href, linkLabel, isDark }) {
  return (
    <div className="mb-5 flex items-start justify-between gap-3">
      <div className="flex items-start gap-3">
        <span
          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[11px] font-black tracking-wider ${
            isDark
              ? "bg-white/5 text-cyan-300 ring-1 ring-white/10"
              : "bg-slate-900 text-white"
          }`}
        >
          {index}
        </span>
        <div>
          <h3
            className={`text-sm font-extrabold tracking-tight ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            {title}
          </h3>
          <p className="text-[11px] text-slate-400">{subtitle}</p>
        </div>
      </div>
      {href && (
        <Link
          href={href}
          className={`group inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-bold transition-all ${
            isDark
              ? "bg-white/5 text-cyan-300 ring-1 ring-white/10 hover:bg-cyan-400/10"
              : "bg-slate-100 text-slate-700 hover:bg-slate-900 hover:text-white"
          }`}
        >
          {linkLabel}
          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

function Panel({ children, className = "", isDark }) {
  return (
    <section
      className={`relative overflow-hidden rounded-[28px] p-5 sm:p-6 backdrop-blur-xl transition-shadow ${
        isDark
          ? "bg-gradient-to-b from-white/[0.06] to-white/[0.02] ring-1 ring-white/10 shadow-[0_20px_60px_-25px_rgba(0,0,0,0.8)]"
          : "bg-white/80 ring-1 ring-slate-200/70 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.25)]"
      } ${className}`}
    >
      <div
        className={`pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent ${
          isDark ? "via-cyan-300/50" : "via-blue-500/40"
        } to-transparent`}
      />
      {children}
    </section>
  );
}

/* ---------- main component ---------- */

export default function DashboardHomeClient({ snapshot }) {
  const { user, theme } = useAdmin();
  const isDark = theme === "dark";

  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);

  const {
    stats,
    placementHighlights,
    packageBands,
    intakeByLevel,
    departmentMetrics,
    galleryBreakdown,
    recentEvents,
    recentNotices,
    recentEnquiries,
    recentActivity,
  } = snapshot;

  const quickActions = [
    {
      label: "Manage Courses",
      hint: "Programs & syllabus",
      href: "/admin/courses",
      icon: BookOpen,
      color: "from-blue-500 to-cyan-400",
      glow: "group-hover:shadow-cyan-500/30",
    },
    {
      label: "Post Notice",
      hint: "Circulars & alerts",
      href: "/admin/notices",
      icon: BellRing,
      color: "from-emerald-500 to-teal-400",
      glow: "group-hover:shadow-emerald-500/30",
    },
    {
      label: "Manage Events",
      hint: "Campus calendar",
      href: "/admin/events",
      icon: CalendarDays,
      color: "from-violet-500 to-fuchsia-400",
      glow: "group-hover:shadow-violet-500/30",
    },
    {
      label: "Upload Gallery",
      hint: "Photos & media",
      href: "/admin/gallery",
      icon: Images,
      color: "from-rose-500 to-pink-400",
      glow: "group-hover:shadow-rose-500/30",
    },
    {
      label: "View Enquiries",
      hint: "Leads & contacts",
      href: "/admin/enquiries",
      icon: MessageSquarePlus,
      color: "from-amber-500 to-orange-400",
      glow: "group-hover:shadow-amber-500/30",
    },
  ];

  const text = isDark ? "text-white" : "text-slate-900";
  const subText = isDark ? "text-slate-400" : "text-slate-500";

  return (
    <div className="relative space-y-8">
      {/* Ambient background aurora */}
      <div className="pointer-events-none absolute inset-x-0 -top-10 -z-10 h-[520px] overflow-hidden">
        <div className="absolute left-[10%] top-0 h-72 w-72 rounded-full bg-cyan-500/20 blur-[110px]" />
        <div className="absolute right-[8%] top-10 h-80 w-80 rounded-full bg-violet-500/20 blur-[120px]" />
        <div className="absolute left-[45%] top-40 h-64 w-64 rounded-full bg-blue-600/20 blur-[110px]" />
      </div>

      {/* ============ HERO ============ */}
      <header className="relative overflow-hidden rounded-[36px] bg-[#070D1F] p-6 sm:p-10 text-white ring-1 ring-white/10 shadow-[0_40px_90px_-40px_rgba(30,64,175,0.7)]">
        {/* grid texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage:
              "radial-gradient(ellipse at 30% 20%, black 20%, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 30% 20%, black 20%, transparent 70%)",
          }}
        />
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gradient-to-br from-cyan-400/40 via-blue-500/30 to-transparent blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-gradient-to-tr from-violet-500/30 to-transparent blur-3xl" />

        <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-300 ring-1 ring-white/15 backdrop-blur">
                <Sparkles className="h-3 w-3" />
                BGIEM Executive Overview
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-emerald-300 ring-1 ring-emerald-400/30">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                Live
              </span>
            </div>

            <div>
              <p className="text-sm font-medium text-slate-400">
                {now ? getGreeting(now) : "Welcome"},
              </p>
              <h2 className="mt-1 bg-gradient-to-r from-white via-cyan-100 to-blue-300 bg-clip-text text-3xl font-black tracking-tight text-transparent sm:text-5xl">
                {user?.name || "Administrator"}
              </h2>
            </div>

            <p className="max-w-xl text-xs leading-relaxed text-slate-400 sm:text-sm">
              Live institutional overview powered by BGIEM&apos;s verified
              academic, placement, campus, media, and communication records.
            </p>
          </div>

          {/* Glass time card */}
          <div className="relative">
            <div className="absolute -inset-px rounded-[28px] bg-gradient-to-br from-cyan-400/50 via-transparent to-violet-500/50 opacity-70 blur-[1px]" />
            <div className="relative rounded-[28px] bg-white/[0.05] p-6 ring-1 ring-white/15 backdrop-blur-2xl">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400">
                  Today
                </span>
                <CalendarDays className="h-4 w-4 text-cyan-300" />
              </div>
              <p className="mt-3 text-4xl font-black tabular-nums tracking-tight sm:text-5xl">
                {now
                  ? now.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "--:--"}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {now
                  ? now.toLocaleDateString(undefined, {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })
                  : "\u00A0"}
              </p>
              <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                {[
                  { k: "Notices", v: recentNotices.length },
                  { k: "Events", v: recentEvents.length },
                  { k: "Enquiries", v: recentEnquiries.length },
                ].map((i) => (
                  <div
                    key={i.k}
                    className="rounded-2xl bg-white/5 py-2.5 ring-1 ring-white/10"
                  >
                    <p className="text-lg font-black text-white">{i.v}</p>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                      {i.k}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ============ QUICK ACTION DOCK ============ */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
        {quickActions.map((qa) => {
          const Icon = qa.icon;
          return (
            <Link
              key={qa.label}
              href={qa.href}
              className={`group relative overflow-hidden rounded-3xl p-4 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${qa.glow} ${
                isDark
                  ? "bg-white/[0.04] ring-1 ring-white/10 hover:bg-white/[0.08]"
                  : "bg-white ring-1 ring-slate-200 hover:ring-slate-300"
              }`}
            >
              <div
                className={`absolute -right-6 -top-6 h-20 w-20 rounded-full bg-gradient-to-br ${qa.color} opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-40`}
              />
              <div className="relative flex items-start justify-between">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${qa.color} text-white shadow-lg`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <ArrowUpRight
                  className={`h-4 w-4 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${subText}`}
                />
              </div>
              <p className={`relative mt-4 text-sm font-extrabold ${text}`}>
                {qa.label}
              </p>
              <p className="relative text-[11px] text-slate-400">{qa.hint}</p>
            </Link>
          );
        })}
      </div>

      {/* ============ STATS ============ */}
      <DashboardStats stats={stats} placementHighlights={placementHighlights} />

      {/* ============ CHARTS ============ */}
      <DashboardCharts
        departmentMetrics={departmentMetrics}
        intakeByLevel={intakeByLevel}
        galleryBreakdown={galleryBreakdown}
        packageBands={packageBands}
      />

      {/* ============ OPERATIONS BENTO ============ */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Notices — timeline */}
        <Panel isDark={isDark} className="lg:col-span-4">
          <SectionHeading
            index="01"
            title="Official Notice Board"
            subtitle="Published academic and admission circulars"
            href="/admin/notices"
            linkLabel="View All"
            isDark={isDark}
          />
          {recentNotices.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-10 text-center">
              <BellRing className="h-6 w-6 text-slate-400" />
              <p className="text-xs text-slate-400">No notices published yet.</p>
            </div>
          ) : (
            <ol className="relative ml-3 space-y-5 border-l border-dashed border-slate-300/40 pl-6">
              {recentNotices.map((n) => (
                <li key={n.id} className="relative">
                  <span
                    className={`absolute -left-[37px] top-0.5 flex h-6 w-6 items-center justify-center rounded-full ring-4 ${
                      isDark
                        ? "bg-blue-500/20 text-cyan-300 ring-[#0b1224]"
                        : "bg-blue-50 text-blue-600 ring-white"
                    }`}
                  >
                    <Pin className="h-3 w-3" />
                  </span>
                  <p
                    className={`line-clamp-2 text-xs font-bold leading-snug ${text}`}
                  >
                    {n.title}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-400">
                    <Clock className="h-3 w-3" />
                    {n.date}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </Panel>

        {/* Events — ticket cards */}
        <Panel isDark={isDark} className="lg:col-span-4">
          <SectionHeading
            index="02"
            title="Campus Events & Landmarks"
            subtitle="Cultural, technical & sports calendar"
            href="/admin/events"
            linkLabel="Manage"
            isDark={isDark}
          />
          <div className="space-y-3">
            {recentEvents.length === 0 ? (
              <div className="flex flex-col items-center gap-2 py-10 text-center">
                <CalendarDays className="h-6 w-6 text-slate-400" />
                <p className="text-xs text-slate-400">No events configured.</p>
              </div>
            ) : (
              recentEvents.map((ev) => (
                <div
                  key={ev.id}
                  className={`group flex overflow-hidden rounded-2xl transition-all hover:-translate-y-0.5 ${
                    isDark
                      ? "bg-white/[0.04] ring-1 ring-white/10 hover:bg-white/[0.07]"
                      : "bg-slate-50 ring-1 ring-slate-200 hover:bg-white hover:shadow-lg"
                  }`}
                >
                  {/* ticket stub */}
                  <div className="relative flex w-14 shrink-0 items-center justify-center bg-gradient-to-b from-violet-600 via-indigo-600 to-blue-600 text-lg font-black text-white">
                    {initials(ev.category)}
                    <span
                      className={`absolute -right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full ${
                        isDark ? "bg-[#0b1224]" : "bg-white"
                      }`}
                    />
                  </div>
                  <div className="min-w-0 flex-1 p-3 pl-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-violet-400">
                        {ev.category}
                      </span>
                      <span className="truncate text-[11px] text-slate-400">
                        {ev.date}
                      </span>
                    </div>
                    <p className={`mt-1 truncate text-xs font-bold ${text}`}>
                      {ev.title}
                    </p>
                    {ev.footfall && (
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        {ev.footfall}
                      </p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </Panel>

        {/* Enquiries + Activity */}
        <div className="space-y-6 lg:col-span-4">
          <Panel isDark={isDark}>
            <SectionHeading
              index="03"
              title="Recent Enquiries"
              subtitle="Persisted admission & contact enquiries"
              href="/admin/enquiries"
              linkLabel="Open"
              isDark={isDark}
            />
            {recentEnquiries.length === 0 ? (
              <div
                className={`flex flex-col items-center gap-1 rounded-2xl border border-dashed p-5 text-center ${
                  isDark ? "border-white/15" : "border-slate-300"
                }`}
              >
                <Inbox className="h-5 w-5 text-slate-400" />
                <p className={`text-xs font-semibold ${text}`}>
                  No live enquiries recorded yet.
                </p>
                <p className="text-[11px] text-slate-400">
                  Real admission and contact enquiries logged via the portal
                  will appear here.
                </p>
              </div>
            ) : (
              <ul className="space-y-2.5">
                {recentEnquiries.map((enq) => (
                  <li
                    key={enq.id}
                    className={`flex items-center gap-3 rounded-2xl p-2.5 transition-colors ${
                      isDark ? "hover:bg-white/5" : "hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 text-xs font-black text-white shadow-md shadow-cyan-500/20">
                      {initials(enq.name)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`truncate text-xs font-bold ${text}`}>
                          {enq.name}
                        </span>
                        <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] font-bold text-cyan-400">
                          {enq.kind}
                        </span>
                      </div>
                      <p className="truncate text-[11px] text-slate-400">
                        {enq.course || enq.subject || enq.phone || enq.email}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          <Panel isDark={isDark}>
            <div className="mb-5 flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <div>
                  <h3 className={`text-sm font-extrabold tracking-tight ${text}`}>
                    Administrative Activity
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Verified portal audit trail
                  </p>
                </div>
              </div>
            </div>

            {recentActivity.length === 0 ? (
              <p className="py-4 text-center text-xs text-slate-400">
                No administrative actions recorded yet.
              </p>
            ) : (
              <ol className="relative ml-3 space-y-4 border-l border-slate-300/30 pl-6">
                {recentActivity.slice(0, 5).map((act) => (
                  <li key={act.id} className="relative">
                    <span
                      className={`absolute -left-[37px] top-0 flex h-6 w-6 items-center justify-center rounded-full ring-4 ${
                        isDark
                          ? "bg-blue-500/20 text-cyan-300 ring-[#0b1224]"
                          : "bg-blue-50 text-blue-600 ring-white"
                      }`}
                    >
                      <Activity className="h-3 w-3" />
                    </span>
                    <p className={`text-xs font-semibold leading-snug ${text}`}>
                      {act.summary}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-[10px] text-slate-400">
                      <Clock className="h-3 w-3" />
                      <span>
                        {act.actor} •{" "}
                        {new Date(act.createdAt).toLocaleString()}
                      </span>
                    </p>
                  </li>
                ))}
              </ol>
            )}
          </Panel>
        </div>
      </div>
    </div>
  );
}