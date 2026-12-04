"use client";

import { ArrowUpRight, CheckCircle2, Compass } from "lucide-react";

export default function NavigationCard({
  route,
  currentPath = "/",
  compact = false,
  onNavigate,
}) {
  if (!route?.path) return null;
  const isActive = currentPath === route.path;

  if (compact) {
    return (
      <button
        type="button"
        onClick={() => onNavigate?.(route)}
        title={`Navigate to ${route.title} (${route.path})`}
        className={`group inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-left text-[11px] font-semibold transition-all duration-200 cursor-pointer border ${
          isActive
            ? "bg-cyan-500/20 border-cyan-300/65 text-cyan-100 shadow-[0_0_14px_rgba(34,211,238,0.2)]"
            : "bg-white/[0.06] hover:bg-gradient-to-r hover:from-cyan-500/20 hover:via-blue-600/25 hover:to-[#A30D2D]/35 border-white/15 hover:border-cyan-300/60 text-white/90 hover:text-white"
        }`}
      >
        <Compass className="h-3 w-3 shrink-0 text-cyan-300" />
        <span className="truncate max-w-[190px] sm:max-w-[215px]">
          {route.title}
        </span>
        {isActive ? (
          <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-400" />
        ) : (
          <ArrowUpRight className="h-3 w-3 shrink-0 text-[#E7C987] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onNavigate?.(route)}
      className={`group w-full text-left rounded-2xl border p-3 transition-all duration-200 cursor-pointer ${
        isActive
          ? "border-cyan-300/60 bg-gradient-to-r from-cyan-500/15 via-blue-600/15 to-[#A30D2D]/20 shadow-[0_0_20px_rgba(34,211,238,0.16)]"
          : "border-white/12 bg-white/[0.04] hover:border-cyan-400/55 hover:bg-gradient-to-r hover:from-cyan-500/12 hover:via-blue-600/15 hover:to-[#A30D2D]/25"
      }`}
    >
      <div className="flex items-start justify-between gap-2.5">
        <div className="min-w-0 space-y-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-bold text-white group-hover:text-cyan-100 transition-colors">
              {route.title}
            </span>
            {route.category && (
              <span className="rounded-full border border-[#E7C987]/35 bg-[#E7C987]/10 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-[#E7C987]">
                {route.category}
              </span>
            )}
            {isActive && (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2 py-0.5 text-[9.5px] font-bold text-emerald-300">
                <CheckCircle2 className="h-2.5 w-2.5" />
                Current
              </span>
            )}
          </div>

          {route.description && (
            <p className="line-clamp-2 text-[11px] leading-relaxed text-white/65">
              {route.description}
            </p>
          )}

          <p className="font-mono text-[10px] text-cyan-300/80">{route.path}</p>
        </div>

        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-cyan-300 transition-all duration-200 group-hover:border-cyan-300/60 group-hover:bg-cyan-400/20 group-hover:text-white">
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </button>
  );
}
