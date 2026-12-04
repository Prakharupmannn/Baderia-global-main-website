"use client";

import { Compass, MessageSquare, Minus, RotateCcw, Sparkles, X } from "lucide-react";
import { AiMascotOrb } from "./ChatLauncher";

export default function ChatHeader({
  title,
  subtitle,
  currentRouteTitle,
  activeTab,
  totalRoutes,
  onTabChange,
  onMinimize,
  onClose,
  onReset,
}) {
  return (
    <div className="relative shrink-0 overflow-hidden border-b border-cyan-400/25 bg-gradient-to-r from-[#071127] via-[#131F44] to-[#2B0816] px-3.5 pt-3 pb-2.5 text-white">
      {/* Soft Neon Cyan & Crimson Glows */}
      <div
        className="pointer-events-none absolute -left-10 -top-10 h-28 w-28 rounded-full bg-cyan-400/20 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-8 -bottom-8 h-28 w-28 rounded-full bg-[#A30D2D]/35 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between gap-2">
        {/* Mascot + Title */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative shrink-0">
            <AiMascotOrb size={40} />
            <span
              className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#071127] bg-emerald-400 shadow-[0_0_8px_#34D399]"
              title="Online"
            />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h2 className="truncate font-serif text-sm font-extrabold tracking-tight text-white">
                {title}
              </h2>
              <span className="inline-flex items-center gap-0.5 rounded-full border border-cyan-300/45 bg-cyan-400/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-cyan-200">
                <Sparkles className="h-2.5 w-2.5 text-[#E7C987]" />
                AI
              </span>
            </div>
            <p className="truncate text-[10.5px] text-cyan-100/75">
              {currentRouteTitle ? `Viewing: ${currentRouteTitle}` : subtitle}
            </p>
          </div>
        </div>

        {/* Header Action Buttons */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onReset}
            aria-label="Reset conversation"
            title="Start new conversation"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/12 bg-white/[0.06] text-white/75 transition-colors hover:border-cyan-400/50 hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onMinimize}
            aria-label="Minimize chat"
            title="Minimize"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/12 bg-white/[0.06] text-white/75 transition-colors hover:border-cyan-400/50 hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <Minus className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat"
            title="Close"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/12 bg-white/[0.06] text-white/75 transition-colors hover:border-rose-400/55 hover:bg-[#A30D2D] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Mode Switcher Tabs: AI Chat vs Explore Website */}
      <div className="relative mt-2.5 grid grid-cols-2 gap-1.5 rounded-2xl border border-white/10 bg-black/30 p-1">
        <button
          type="button"
          onClick={() => onTabChange("chat")}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-1.5 text-[11px] font-bold transition-all cursor-pointer ${
            activeTab === "chat"
              ? "bg-gradient-to-r from-cyan-500/30 via-blue-600/30 to-[#A30D2D]/45 text-white border border-cyan-300/40 shadow-[0_0_15px_rgba(34,211,238,0.18)]"
              : "text-white/65 hover:text-white"
          }`}
        >
          <MessageSquare className="h-3.5 w-3.5 text-cyan-300" />
          <span>AI Assistant</span>
        </button>

        <button
          type="button"
          onClick={() => onTabChange("directory")}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-1.5 text-[11px] font-bold transition-all cursor-pointer ${
            activeTab === "directory"
              ? "bg-gradient-to-r from-[#A30D2D]/55 via-blue-600/30 to-cyan-500/30 text-white border border-[#E7C987]/45 shadow-[0_0_15px_rgba(231,201,135,0.16)]"
              : "text-white/65 hover:text-white"
          }`}
        >
          <Compass className="h-3.5 w-3.5 text-[#E7C987]" />
          <span>Explore Website ({totalRoutes})</span>
        </button>
      </div>
    </div>
  );
}
