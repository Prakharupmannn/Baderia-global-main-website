"use client";

import { AiMascotOrb } from "./ChatLauncher";

export default function TypingIndicator() {
  return (
    <div className="flex items-start gap-2.5" aria-live="polite" aria-label="AI Assistant is typing">
      <div className="shrink-0">
        <AiMascotOrb size={30} />
      </div>
      <div className="rounded-2xl rounded-tl-sm border border-cyan-400/25 bg-[#0C1936]/80 px-3.5 py-2.5 backdrop-blur-md shadow-[0_4px_20px_rgba(34,211,238,0.12)]">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_8px_#22D3EE] animate-bounce [animation-delay:-0.3s]" />
          <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38BDF8] animate-bounce [animation-delay:-0.15s]" />
          <span className="h-2 w-2 rounded-full bg-[#E7C987] shadow-[0_0_8px_#E7C987] animate-bounce" />
          <span className="ml-1 text-[10.5px] font-medium text-cyan-100/70">
            Thinking...
          </span>
        </div>
      </div>
    </div>
  );
}
