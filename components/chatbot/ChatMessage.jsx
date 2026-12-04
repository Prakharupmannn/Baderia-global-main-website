"use client";

import { CheckCircle2, Compass, User } from "lucide-react";
import { AiMascotOrb } from "./ChatLauncher";
import NavigationCard from "./NavigationCard";

function renderInlineFormatting(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-bold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-cyan-400/15 px-1.5 py-0.5 font-mono text-[11px] text-cyan-200"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function FormattedContent({ content }) {
  const lines = String(content || "").split("\n");
  return (
    <div className="space-y-1.5 text-[12.5px] leading-relaxed text-slate-100/95">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1" />;
        if (trimmed.startsWith("- ") || trimmed.startsWith("• ")) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-0.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300 shadow-[0_0_6px_#22D3EE]" />
              <span>{renderInlineFormatting(trimmed.slice(2))}</span>
            </div>
          );
        }
        return <p key={idx}>{renderInlineFormatting(trimmed)}</p>;
      })}
    </div>
  );
}

export default function ChatMessage({ message, currentPath, onNavigate }) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex items-end justify-end gap-2">
        <div className="max-w-[82%] rounded-2xl rounded-br-sm border border-[#E7C987]/40 bg-gradient-to-br from-[#A30D2D] via-[#8A0A22] to-[#57071A] px-3.5 py-2.5 text-[12.5px] leading-relaxed text-white shadow-[0_6px_20px_rgba(163,13,45,0.28)]">
          <p className="whitespace-pre-wrap break-words">{message.content}</p>
        </div>
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-[#E7C987]/45 bg-[#2A0610] text-[#E7C987]">
          <User className="h-3.5 w-3.5" />
        </div>
      </div>
    );
  }

  const routes = Array.isArray(message.suggestedRoutes)
    ? message.suggestedRoutes
    : [];

  return (
    <div className="flex items-start gap-2.5">
      <div className="mt-0.5 shrink-0">
        <AiMascotOrb size={30} />
      </div>

      <div className="max-w-[86%] rounded-2xl rounded-tl-sm border border-cyan-400/20 bg-gradient-to-br from-[#0D1A36]/85 via-[#0B152C]/90 to-[#1A0B17]/85 px-3.5 py-2.5 backdrop-blur-md shadow-[0_6px_22px_rgba(2,132,199,0.12)]">
        {message.navigatedTo && (
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-200">
            <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-400" />
            <span>Opened {message.navigatedTo.title}</span>
          </div>
        )}

        <FormattedContent content={message.content} />

        {routes.length > 0 && (
          <div className="mt-2.5 pt-2 border-t border-cyan-400/15 space-y-1.5">
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-cyan-300/85">
              <Compass className="w-3 h-3" />
              <span>Suggested Navigation</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {routes.map((route) => (
                <NavigationCard
                  key={route.path}
                  route={route}
                  currentPath={currentPath}
                  compact
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
