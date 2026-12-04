"use client";

import Link from "next/link";
import {
  Sparkles,
  Plus,
  BellRing,
  CalendarDays,
  BookOpen,
  Images,
  MessageSquarePlus,
  Activity,
  ArrowRight,
  Pin,
  Clock,
  ShieldCheck,
} from "lucide-react";
import DashboardStats from "./DashboardStats";
import DashboardCharts from "./DashboardCharts";
import AdminCard from "./AdminCard";
import { useAdmin } from "./AdminThemeContext";

export default function DashboardHomeClient({ snapshot }) {
  const { user, theme } = useAdmin();
  const isDark = theme === "dark";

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
      href: "/admin/courses",
      icon: BookOpen,
      color: "from-blue-600 to-cyan-500",
    },
    {
      label: "Post Notice",
      href: "/admin/notices",
      icon: BellRing,
      color: "from-emerald-600 to-teal-500",
    },
    {
      label: "Manage Events",
      href: "/admin/events",
      icon: CalendarDays,
      color: "from-violet-600 to-indigo-500",
    },
    {
      label: "Upload Gallery",
      href: "/admin/gallery",
      icon: Images,
      color: "from-rose-600 to-pink-500",
    },
    {
      label: "View Enquiries",
      href: "/admin/enquiries",
      icon: MessageSquarePlus,
      color: "from-amber-600 to-orange-500",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Executive Welcome Banner & Quick Actions */}
      <div
        className={`relative overflow-hidden rounded-3xl border p-6 sm:p-8 ${
          isDark
            ? "border-slate-800 bg-gradient-to-br from-[#0D1A36] via-[#0B142B] to-[#081022] text-white"
            : "border-blue-100 bg-gradient-to-br from-[#0A1936] via-[#0E244D] to-[#123066] text-white shadow-xl shadow-blue-950/15"
        }`}
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="relative flex flex-col xl:flex-row xl:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              BGIEM Executive Overview
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, {user?.name || "Administrator"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Live institutional overview powered by BGIEM&apos;s verified
              academic, placement, campus, media, and communication records.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {quickActions.map((qa) => {
              const Icon = qa.icon;
              return (
                <Link
                  key={qa.label}
                  href={qa.href}
                  className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r ${qa.color} px-3.5 py-2.5 text-xs font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{qa.label}</span>
                  <Plus className="h-3 w-3 opacity-80" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top Gradient Metric Cards */}
      <DashboardStats stats={stats} placementHighlights={placementHighlights} />

      {/* Charts & Visual Analytics */}
      <DashboardCharts
        departmentMetrics={departmentMetrics}
        intakeByLevel={intakeByLevel}
        galleryBreakdown={galleryBreakdown}
        packageBands={packageBands}
      />

      {/* Bottom Operational Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Notices */}
        <AdminCard
          title="Official Notice Board"
          subtitle="Published academic and admission circulars"
          className="lg:col-span-4"
          action={
            <Link
              href="/admin/notices"
              className="inline-flex items-center gap-1 text-xs font-bold text-blue-500 hover:text-blue-400"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        >
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {recentNotices.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-400">
                No notices published yet.
              </p>
            ) : (
              recentNotices.map((n) => (
                <div key={n.id} className="py-3 first:pt-0 last:pb-0 flex gap-2.5">
                  <Pin className="h-3.5 w-3.5 text-blue-500 shrink-0 mt-1" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold leading-snug line-clamp-2">
                      {n.title}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-400">{n.date}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </AdminCard>

        {/* Campus Events */}
        <AdminCard
          title="Campus Events & Landmarks"
          subtitle="Cultural, technical & sports calendar"
          className="lg:col-span-4"
          action={
            <Link
              href="/admin/events"
              className="inline-flex items-center gap-1 text-xs font-bold text-blue-500 hover:text-blue-400"
            >
              Manage <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        >
          <div className="space-y-3">
            {recentEvents.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-400">
                No events configured.
              </p>
            ) : (
              recentEvents.map((ev) => (
                <div
                  key={ev.id}
                  className={`rounded-xl border p-3 transition-colors ${
                    isDark
                      ? "border-slate-800 bg-slate-900/60"
                      : "border-slate-100 bg-slate-50/80"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-blue-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase text-blue-500">
                      {ev.category}
                    </span>
                    <span className="text-[11px] text-slate-400 truncate">
                      {ev.date}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-bold truncate">{ev.title}</p>
                  {ev.footfall && (
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      {ev.footfall}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </AdminCard>

        {/* Enquiries & Recent Administrative Activity */}
        <div className="lg:col-span-4 space-y-6">
          <AdminCard
            title="Recent Enquiries"
            subtitle="Persisted admission & contact enquiries"
            action={
              <Link
                href="/admin/enquiries"
                className="inline-flex items-center gap-1 text-xs font-bold text-blue-500 hover:text-blue-400"
              >
                Open <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            }
          >
            {recentEnquiries.length === 0 ? (
              <div
                className={`rounded-xl border border-dashed p-4 text-center text-xs ${
                  isDark
                    ? "border-slate-700 text-slate-400"
                    : "border-slate-200 text-slate-500"
                }`}
              >
                <p className="font-semibold">No live enquiries recorded yet.</p>
                <p className="mt-1 text-[11px] opacity-80">
                  Real admission and contact enquiries logged via the portal
                  will appear here.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {recentEnquiries.map((enq) => (
                  <li key={enq.id} className="py-2.5 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold truncate">{enq.name}</span>
                      <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] font-bold text-cyan-500">
                        {enq.kind}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 truncate">
                      {enq.course || enq.subject || enq.phone || enq.email}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </AdminCard>

          <AdminCard
            title="Administrative Activity"
            subtitle="Verified portal audit trail"
            action={<ShieldCheck className="h-4 w-4 text-cyan-500" />}
          >
            {recentActivity.length === 0 ? (
              <p className="py-4 text-center text-xs text-slate-400">
                No administrative actions recorded yet.
              </p>
            ) : (
              <ul className="space-y-3 text-xs">
                {recentActivity.slice(0, 5).map((act) => (
                  <li key={act.id} className="flex items-start gap-2.5">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500">
                      <Activity className="h-3.5 w-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium leading-snug">{act.summary}</p>
                      <p className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-400">
                        <Clock className="h-3 w-3" />
                        <span>
                          {act.actor} •{" "}
                          {new Date(act.createdAt).toLocaleString()}
                        </span>
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </AdminCard>
        </div>
      </div>
    </div>
  );
}

