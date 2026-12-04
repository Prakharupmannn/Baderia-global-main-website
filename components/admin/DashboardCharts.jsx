"use client";

import { useState } from "react";
import AdminCard from "./AdminCard";
import { useAdmin } from "./AdminThemeContext";

const RING_COLORS = [
  "#3B82F6",
  "#06B6D4",
  "#10B981",
  "#8B5CF6",
  "#F59E0B",
  "#EC4899",
];

export default function DashboardCharts({
  departmentMetrics = [],
  intakeByLevel = [],
  galleryBreakdown = [],
  packageBands = [],
}) {
  const { theme } = useAdmin();
  const isDark = theme === "dark";
  const [hoveredDept, setHoveredDept] = useState(null);

  const maxDeptMetric = Math.max(
    1,
    ...departmentMetrics.flatMap((d) => [d.faculty, d.labs])
  );

  const totalSeats = intakeByLevel.reduce((s, i) => s + i.seats, 0) || 1;
  const totalGallery = galleryBreakdown.reduce((s, g) => s + g.count, 0) || 1;

  // Build SVG Donut segments
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const gallerySegments = galleryBreakdown.reduce(
    (acc, item, idx) => {
      const fraction = item.count / totalGallery;
      const dash = fraction * circumference;
      acc.items.push({
        ...item,
        color: RING_COLORS[idx % RING_COLORS.length],
        dashArray: `${dash} ${circumference - dash}`,
        dashOffset: -acc.offset,
        pct: Math.round(fraction * 100),
      });
      acc.offset += dash;
      return acc;
    },
    { items: [], offset: 0 }
  ).items;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Departmental Resources Grouped Bar Chart */}
      <AdminCard
        title="Departmental Academic Resources"
        subtitle="Real faculty strength & specialized laboratory count per department"
        className="lg:col-span-7"
        action={
          <div className="flex items-center gap-3 text-[11px] font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-blue-500" />
              Faculty
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-cyan-400" />
              Labs
            </span>
          </div>
        }
      >
        {departmentMetrics.length === 0 ? (
          <p className="text-xs text-slate-400 py-8 text-center">
            No department data available.
          </p>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 items-end pt-4 pb-2 min-h-[210px]">
              {departmentMetrics.map((dept) => {
                const facultyHeight = Math.max(
                  14,
                  Math.round((dept.faculty / maxDeptMetric) * 140)
                );
                const labsHeight = Math.max(
                  14,
                  Math.round((dept.labs / maxDeptMetric) * 140)
                );
                const isHovered = hoveredDept === dept.name;

                return (
                  <div
                    key={dept.name}
                    onMouseEnter={() => setHoveredDept(dept.name)}
                    onMouseLeave={() => setHoveredDept(null)}
                    className={`relative flex flex-col items-center rounded-xl p-2 transition-colors ${
                      isHovered
                        ? isDark
                          ? "bg-slate-800/80"
                          : "bg-slate-100/80"
                        : ""
                    }`}
                  >
                    {isHovered && (
                      <div className="absolute -top-9 z-10 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1 text-[10px] font-semibold text-white shadow-lg">
                        {dept.name}: {dept.faculty} Faculty • {dept.labs} Labs
                      </div>
                    )}

                    <div className="flex h-[150px] items-end gap-2">
                      <div className="flex flex-col items-center gap-1">
                        <span className="text-[10px] font-bold text-blue-500">
                          {dept.faculty}
                        </span>
                        <div
                          className="w-5 sm:w-6 rounded-t-lg bg-gradient-to-t from-blue-600 to-blue-400 transition-all duration-500"
                          style={{ height: `${facultyHeight}px` }}
                        />
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <span className="text-[10px] font-bold text-cyan-500">
                          {dept.labs}
                        </span>
                        <div
                          className="w-5 sm:w-6 rounded-t-lg bg-gradient-to-t from-cyan-600 to-cyan-300 transition-all duration-500"
                          style={{ height: `${labsHeight}px` }}
                        />
                      </div>
                    </div>

                    <p
                      className={`mt-2 text-xs font-bold tracking-tight text-center ${
                        isDark ? "text-slate-200" : "text-slate-700"
                      }`}
                    >
                      {dept.name}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </AdminCard>

      {/* Seat Intake Capacity Breakdown */}
      <AdminCard
        title="Approved Seat Intake by Program Level"
        subtitle={`Total sanctioned capacity: ${totalSeats} seats across ${intakeByLevel.reduce(
          (s, i) => s + i.courses,
          0
        )} programs`}
        className="lg:col-span-5"
      >
        <div className="space-y-4">
          {intakeByLevel.map((item, idx) => {
            const pct = Math.round((item.seats / totalSeats) * 100);
            const barColor =
              idx === 0
                ? "from-blue-600 to-cyan-400"
                : idx === 1
                ? "from-emerald-500 to-teal-400"
                : idx === 2
                ? "from-violet-600 to-indigo-400"
                : "from-amber-500 to-orange-400";

            return (
              <div key={item.label} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold truncate">{item.label}</span>
                  <span className="shrink-0 font-semibold text-slate-400">
                    {item.seats} seats ({item.courses}{" "}
                    {item.courses === 1 ? "course" : "courses"})
                  </span>
                </div>
                <div
                  className={`h-3 w-full overflow-hidden rounded-full ${
                    isDark ? "bg-slate-800" : "bg-slate-100"
                  }`}
                >
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${barColor} transition-all duration-700`}
                    style={{ width: `${Math.max(6, pct)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </AdminCard>

      {/* Gallery Media Coverage Donut */}
      <AdminCard
        title="Media Archive Distribution"
        subtitle="Published gallery photographs grouped by campus category"
        className="lg:col-span-5"
      >
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative flex h-40 w-40 shrink-0 items-center justify-center">
            <svg viewBox="0 0 150 150" className="h-full w-full -rotate-90">
              <circle
                cx="75"
                cy="75"
                r={radius}
                fill="transparent"
                stroke={isDark ? "#1E293B" : "#E2E8F0"}
                strokeWidth="16"
              />
              {gallerySegments.map((seg) => (
                <circle
                  key={seg.category}
                  cx="75"
                  cy="75"
                  r={radius}
                  fill="transparent"
                  stroke={seg.color}
                  strokeWidth="16"
                  strokeDasharray={seg.dashArray}
                  strokeDashoffset={seg.dashOffset}
                  strokeLinecap="butt"
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-black">{totalGallery}</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Photos
              </span>
            </div>
          </div>

          <div className="flex-1 w-full space-y-2">
            {gallerySegments.map((seg) => (
              <div
                key={seg.category}
                className="flex items-center justify-between text-xs"
              >
                <span className="inline-flex items-center gap-2 font-semibold">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: seg.color }}
                  />
                  {seg.category}
                </span>
                <span className="font-mono text-slate-400">
                  {seg.count} ({seg.pct}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      </AdminCard>

      {/* Placement Package Bands */}
      <AdminCard
        title="Placement Offer Package Bands"
        subtitle="Institutional placement breakdown from Corporate Resource Centre data"
        className="lg:col-span-7"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {packageBands.map((band, idx) => {
            const accents = [
              "border-blue-500/30 bg-blue-500/10 text-blue-500",
              "border-cyan-500/30 bg-cyan-500/10 text-cyan-500",
              "border-emerald-500/30 bg-emerald-500/10 text-emerald-500",
              "border-amber-500/30 bg-amber-500/10 text-amber-500",
            ];
            return (
              <div
                key={band.id || band.range}
                className={`rounded-2xl border p-4 transition-colors ${
                  isDark
                    ? "border-slate-800 bg-slate-900/70"
                    : "border-slate-200/80 bg-slate-50/70"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      accents[idx % accents.length]
                    }`}
                  >
                    {band.badge}
                  </span>
                  <span className="text-xs font-extrabold text-blue-500">
                    {band.count}
                  </span>
                </div>
                <p className="mt-2.5 text-base font-extrabold tracking-tight">
                  {band.range}
                </p>
              </div>
            );
          })}
        </div>
      </AdminCard>
    </div>
  );
}

