import { Flame } from "lucide-react";

export default function LoaderScreen() {
  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#FFFCF7]"
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <style>{`
        @keyframes ldSpin { to { transform: rotate(360deg); } }
        @keyframes ldSpinRev { to { transform: rotate(-360deg); } }
        @keyframes ldBreath { 0%,100% { transform: scale(1); } 50% { transform: scale(1.08); } }
        @keyframes ldGlow { 0%,100% { opacity: .5; transform: scale(1); } 50% { opacity: .9; transform: scale(1.15); } }
        @keyframes ldFade { 0%,100% { opacity: .45; } 50% { opacity: 1; } }
        @keyframes ldBar { 0% { transform: translateX(-100%); } 100% { transform: translateX(300%); } }
        @keyframes ldIn { from { opacity: 0; } to { opacity: 1; } }

        .ld-root { animation: ldIn .2s ease both; }
        .ld-ring { animation: ldSpin 1.4s linear infinite; }
        .ld-ring-rev { animation: ldSpinRev 2.4s linear infinite; }
        .ld-breath { animation: ldBreath 2s ease-in-out infinite; }
        .ld-glow { animation: ldGlow 2s ease-in-out infinite; }
        .ld-fade { animation: ldFade 1.6s ease-in-out infinite; }
        .ld-bar { animation: ldBar 1.4s cubic-bezier(.6,0,.4,1) infinite; }

        @media (prefers-reduced-motion: reduce) {
          .ld-root, .ld-ring, .ld-ring-rev, .ld-breath, .ld-glow, .ld-fade, .ld-bar { animation: none !important; }
        }
      `}</style>

      <div className="ld-root absolute inset-0 flex flex-col items-center justify-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#C5A15B33_1px,transparent_1.2px)] [background-size:28px_28px]" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C5A15B]/15 blur-3xl" />

        <div className="relative flex h-32 w-32 items-center justify-center">
          <span className="ld-glow absolute inset-2 rounded-full bg-[#E6C677]/30 blur-xl" />
          <span className="ld-ring absolute inset-0 rounded-full border-[3px] border-[#C5A15B]/20 border-t-[#C5A15B]" />
          <span className="ld-ring-rev absolute inset-3 rounded-full border-[3px] border-[#A30D2D]/10 border-b-[#A30D2D]" />
          <div className="ld-breath relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#A30D2D] to-[#5E0A1F] shadow-[0_10px_30px_-8px_rgba(163,13,45,0.6)] ring-2 ring-[#E6C677]/60">
            <Flame className="h-6 w-6 fill-[#F7E3A8]/30 text-[#F7E3A8]" />
          </div>
        </div>

        <div className="relative mt-8 text-center">
          <h2 className="font-serif text-2xl font-black tracking-tight text-[#A30D2D] sm:text-3xl">
            Baderia Global
          </h2>
          <p className="ld-fade mt-1.5 text-[11px] font-bold uppercase tracking-[0.35em] text-[#B08A3E]">
            Loading
          </p>
          <div className="mx-auto mt-5 h-[3px] w-40 overflow-hidden rounded-full bg-[#C5A15B]/20">
            <div className="ld-bar h-full w-1/3 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#C5A15B]" />
          </div>
        </div>
      </div>
    </div>
  );
}