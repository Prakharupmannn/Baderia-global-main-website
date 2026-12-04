"use client";

import { Compass, Navigation, Sparkles } from "lucide-react";

export default function QuickActions({
  quickActions = [],
  suggestedQuestions = [],
  showSuggestions = true,
  currentPath = "/",
  onNavigate,
  onSelectQuestion,
  onOpenDirectory,
}) {
  return (
    <div className="shrink-0 border-t border-cyan-400/15 bg-[#050C1D]/85 px-3 py-2 space-y-2 backdrop-blur-md">
      {/* Quick Route Bar + Explore All Button */}
      {quickActions.length > 0 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            type="button"
            onClick={onOpenDirectory}
            className="shrink-0 inline-flex items-center gap-1 rounded-full border border-cyan-400/45 bg-cyan-500/15 hover:bg-cyan-500/25 px-2.5 py-1 text-[10.5px] font-bold text-cyan-200 transition-all cursor-pointer"
          >
            <Compass className="h-3 w-3 text-cyan-300" />
            <span>Explore</span>
          </button>

          <span className="inline-flex items-center gap-0.5 text-[10px] font-bold uppercase tracking-wider text-white/45 shrink-0 px-0.5">
            <Navigation className="h-2.5 w-2.5" />
          </span>

          {quickActions.map((action) => {
            const active = currentPath === action.path;
            return (
              <button
                key={action.path}
                type="button"
                onClick={() =>
                  onNavigate?.({
                    title: action.label,
                    path: action.path,
                    category: action.category,
                  })
                }
                className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all duration-200 cursor-pointer border ${
                  active
                    ? "bg-gradient-to-r from-[#E7C987] to-[#C5A15B] text-[#1B0A10] border-[#E7C987] shadow-sm"
                    : "bg-white/[0.06] hover:bg-cyan-500/15 text-white/85 hover:text-cyan-100 border-white/12 hover:border-cyan-400/50"
                }`}
              >
                {action.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Suggested Questions */}
      {showSuggestions && suggestedQuestions.length > 0 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-cyan-300/80 shrink-0 pr-0.5">
            <Sparkles className="h-3 w-3 text-[#E7C987]" />
            Try:
          </span>
          {suggestedQuestions.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => onSelectQuestion?.(question)}
              className="shrink-0 rounded-xl bg-gradient-to-r from-[#A30D2D]/35 to-blue-900/35 hover:from-[#A30D2D]/60 hover:to-cyan-600/40 border border-cyan-400/25 hover:border-cyan-300/60 px-2.5 py-1 text-[11px] font-medium text-white/90 hover:text-white transition-all duration-200 cursor-pointer"
            >
              {question}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
