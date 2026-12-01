import PageHeader from "@/components/common/PageHeader";
import Link from "next/link";
import {
  Flame,
  Sparkles,
  Trophy,
  Users,
  Calendar,
  ArrowRight,
  Award,
  ShieldCheck,
  Heart,
  Music,
  Crown,
} from "lucide-react";
import { eventsData } from "@/lib/data/eventsData";

export const metadata = {
  title: "Grand Global Garba Utsav | Central India's Largest Cultural Fest",
  description:
    "The official signature cultural event of Baderia Global Group in Jabalpur. Over 10,000 participants, celebrity guests, traditional Dandiya, and awards.",
};

const hexClip = "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)";

const contestIcons = [Crown, Award, Users, Heart];

const badgeHighlights = [
  { text: "10,000+ Footfall Record", Icon: Users },
  { text: "Live Celebrity Singers & Orchestra", Icon: Music },
  { text: "Over ₹2 Lakhs in Cash Prizes", Icon: Trophy },
  { text: "Strict Discipline & Family Security", Icon: ShieldCheck },
];

function Eyebrow({ children, icon: Icon }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-10 bg-[#C5A15B]" />
      <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#B08A3E]">
        {Icon && <Icon className="h-4 w-4" />}
        {children}
      </span>
      <span className="h-px w-10 bg-[#C5A15B]" />
    </div>
  );
}

function DotGrid({ className = "" }) {
  return (
    <div
      className={`pointer-events-none absolute ${className}`}
      style={{
        backgroundImage: "radial-gradient(circle, #C5A15B 1.5px, transparent 1.7px)",
        backgroundSize: "9px 9px",
        WebkitMaskImage: "linear-gradient(135deg, #000 0%, transparent 75%)",
        maskImage: "linear-gradient(135deg, #000 0%, transparent 75%)",
      }}
    />
  );
}

export default function GlobalGarbaPage() {
  const garba = eventsData.find((e) => e.id === "global-garba");

  const contests = [
    {
      title: "Mr. Global & Ms. Global",
      desc: "The supreme cultural honors of the festival, awarded to the most charismatic and graceful dancers of the event.",
    },
    {
      title: "Best Traditional Ethnic Costume",
      desc: "Recognizing outstanding authenticity, traditional mirror-work chaniya cholis, kediyus, and traditional pagdis.",
    },
    {
      title: "Best Synchronized Garba Circle",
      desc: "Awarded to student and faculty group circles performing flawless rhythmic circular formations.",
    },
    {
      title: "Best Child & Senior Performer",
      desc: "Special guest category honors celebrating community members and families who grace the festival.",
    },
  ];

  return (
    <>
      <style>{`
        @keyframes riseIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulseRing { 0% { transform: scale(1); opacity: .6; } 100% { transform: scale(1.6); opacity: 0; } }
        @keyframes shine { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(450%) skewX(-20deg); } }
        @keyframes holo { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        .rise { animation: riseIn .8s ease both; }
        .pulse-ring { animation: pulseRing 2.8s ease-out infinite; }
        .holo { background: linear-gradient(115deg, transparent 20%, rgba(255,255,255,.35) 38%, rgba(230,198,119,.3) 50%, rgba(255,255,255,.35) 62%, transparent 80%); background-size: 200% 100%; animation: holo 3.5s linear infinite; mix-blend-mode: overlay; }
        .shine-card:hover .shine-bar { animation: shine 1.3s ease; }
        @media (prefers-reduced-motion: reduce) {
          .rise, .pulse-ring, .holo, .shine-card:hover .shine-bar { animation: none !important; }
        }
      `}</style>

      <PageHeader
        badge="Cultural Trademark"
        title="Grand Global Garba Utsav"
        subtitle="Central India's most celebrated Navratri spectacle, uniting over 10,000 students, faculty, and citizens in an electrifying symphony of tradition."
        breadcrumbs={[
          { label: "Campus Life", href: "/campus" },
          { label: "Events", href: "/events" },
          { label: "Grand Global Garba" },
        ]}
      />

      <section className="relative overflow-hidden border-b border-[#C5A15B]/20 bg-[#FFFCF7] py-20">
        {/* Ambient section backgrounds */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: "radial-gradient(circle, #C5A15B33 1px, transparent 1.2px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#C5A15B]/10 blur-3xl" />
        <div className="pointer-events-none absolute left-[-8rem] top-1/3 h-[420px] w-[420px] rounded-full bg-[#A30D2D]/5 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-[-8rem] h-[420px] w-[420px] rounded-full bg-[#12395B]/5 blur-3xl" />
        <Flame
          className="pointer-events-none absolute right-10 top-24 hidden h-64 w-64 -rotate-12 text-[#A30D2D]/[0.04] lg:block"
          strokeWidth={1}
        />
        <Sparkles
          className="pointer-events-none absolute bottom-24 left-6 hidden h-56 w-56 rotate-12 text-[#C5A15B]/[0.07] lg:block"
          strokeWidth={1}
        />

        <div className="relative mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          {/* Hero Banner */}
          <div className="shine-card group relative rounded-[2rem] bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/50 to-[#E6C677] p-[2px] shadow-[0_30px_70px_-20px_rgba(94,10,31,0.55)]">
            <div className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-gradient-to-br from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] p-8 text-white sm:p-12">
              {/* Grid, orbs, watermark & holo sheen */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                  backgroundSize: "48px 48px",
                }}
              />
              <div className="pointer-events-none absolute -top-36 right-[-5rem] h-[420px] w-[420px] rounded-full bg-[#C5A15B]/25 blur-[110px]" />
              <div className="pointer-events-none absolute -bottom-40 -left-20 h-[360px] w-[360px] rounded-full bg-[#E6C677]/15 blur-[100px]" />
              <Flame
                className="pointer-events-none absolute -bottom-10 right-8 hidden h-72 w-72 -rotate-12 text-[#E6C677]/[0.07] md:block"
                strokeWidth={1}
              />
              <span className="holo pointer-events-none absolute inset-0" />
              <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/35 to-transparent" />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />

              <div className="relative z-10 max-w-3xl space-y-5">
                <span className="rise inline-flex items-center gap-2 rounded-full border border-[#E6C677]/40 bg-[#E6C677]/15 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#F7E3A8] backdrop-blur">
                  <Sparkles className="h-3.5 w-3.5 text-[#E6C677]" />
                  Mahakoshal's Cultural Landmark
                </span>

                <h2
                  className="rise font-serif text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl"
                  style={{ animationDelay: "0.1s" }}
                >
                  A Decade of Festive Euphoria,{" "}
                  <span className="bg-gradient-to-r from-[#F7E3A8] via-[#E6C677] to-[#C5A15B] bg-clip-text italic text-transparent">
                    Color & Devotion
                  </span>
                </h2>

                <p
                  className="rise border-l-2 border-[#C5A15B]/80 pl-4 text-sm font-normal leading-relaxed text-white/90 sm:text-base"
                  style={{ animationDelay: "0.2s" }}
                >
                  What began as a modest campus gathering has evolved over the years into one of Madhya Pradesh's most anticipated cultural galas. Every autumn during the sacred festival of Navratri, the vast campus grounds of Baderia Global are transformed into an illuminated open-air arena welcoming over 10,000 enthusiastic participants.
                </p>

                <div
                  className="rise grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2"
                  style={{ animationDelay: "0.3s" }}
                >
                  {badgeHighlights.map(({ text, Icon }) => (
                    <div
                      key={text}
                      className="flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs font-bold text-[#F7E3A8] backdrop-blur-md"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F7E3A8] to-[#B8892F] text-[#2A050F] shadow">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#720D27] via-[#F8D990] to-[#720D27]" />
            </div>
          </div>

          {/* Highlights & Tradition Narrative */}
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <Eyebrow icon={Calendar}>The Garba Tradition</Eyebrow>

              <h3 className="font-serif text-2xl font-semibold leading-tight text-[#12395B] sm:text-4xl">
                Preserving Heritage while{" "}
                <span className="italic text-[#B08A3E]">Energizing Youth Spirit</span>
              </h3>

              <div className="flex items-center gap-3">
                <span className="h-px w-20 bg-gradient-to-r from-[#C5A15B] to-transparent" />
                <Sparkles className="h-4 w-4 text-[#C5A15B]" />
              </div>

              <p className="text-sm leading-[1.9] text-[#6B665F] first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-6xl first-letter:font-black first-letter:leading-[0.85] first-letter:text-[#A30D2D] sm:text-[15px]">
                Students and faculty prepare for weeks leading up to the grand festival, rehearsing authentic Gujarati steps, Dodhiya, and Dandiya Raas. The arena is outfitted with concert-grade sound arrays, intelligent beam lighting, and dedicated security checkposts ensuring complete safety for female participants and visiting families.
              </p>

              <p className="text-sm leading-[1.9] text-[#6B665F] sm:text-[15px]">
                Renowned Bollywood playback artists, regional folk singers, and Gujarati garba troupes take to the stage, accompanied by traditional live dhol ensembles that keep the arena dancing late into the night.
              </p>

              {/* Highlights */}
              <div className="shine-card relative rounded-3xl bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/35 to-[#E6C677] p-[1.5px] shadow-[0_18px_45px_-22px_rgba(18,57,91,0.3)]">
                <div className="relative overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-gradient-to-b from-white via-[#FFFCF7] to-[#F7F0E0] p-6 sm:p-7">
                  <DotGrid className="right-4 top-4 h-14 w-20 opacity-60" />
                  <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />

                  <div className="relative mb-4 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#A30D2D] to-[#2A050F] text-[#F7E3A8] shadow-md ring-2 ring-[#E6C677]/60">
                      <Flame className="h-4 w-4" />
                    </span>
                    <h4 className="font-serif text-lg font-bold text-[#12395B]">
                      Festival Highlights
                    </h4>
                  </div>

                  <div className="relative space-y-2.5">
                    {garba?.highlights.map((hl, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 rounded-2xl border border-[#C5A15B]/25 bg-white/85 px-3.5 py-2.5 text-xs text-[#242126] shadow-2xs"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F9EDEF] text-[#A30D2D]">
                          <Sparkles className="h-3 w-3" />
                        </span>
                        <span className="leading-relaxed">{hl}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#C5A15B] via-[#F7E3A8] to-[#C5A15B]" />
                </div>
              </div>
            </div>

            {/* Right Card: Awards & Categories */}
            <div className="group relative lg:col-span-4">
              <div className="absolute -inset-2 rounded-[2.2rem] bg-gradient-to-br from-[#C5A15B]/40 via-transparent to-[#A30D2D]/30 opacity-70 blur-md transition-opacity duration-500 group-hover:opacity-100" />
              <div className="shine-card relative rounded-[2rem] bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B]/40 to-[#E6C677] p-[2px] shadow-[0_30px_70px_-25px_rgba(94,10,31,0.5)]">
                <div className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-gradient-to-b from-white to-[#F7F0E0]">
                  {/* Header banner */}
                  <div className="relative overflow-hidden bg-gradient-to-r from-[#2A050F] via-[#5E0A1F] to-[#A30D2D] px-6 py-5">
                    <div
                      className="pointer-events-none absolute inset-0 opacity-[0.08]"
                      style={{
                        backgroundImage:
                          "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                        backgroundSize: "26px 26px",
                      }}
                    />
                    <Trophy
                      className="pointer-events-none absolute -bottom-5 -right-3 h-24 w-24 text-[#E6C677]/20"
                      strokeWidth={1.2}
                    />
                    <span className="relative flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#E6C677]">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10">
                        <Trophy className="h-4 w-4" />
                      </span>
                      Competition Categories
                    </span>
                    <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E6C677] to-transparent" />
                  </div>

                  <div className="relative space-y-4 p-6">
                    <DotGrid className="right-4 top-4 h-14 w-20 opacity-60" />
                    <div className="shine-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/70 to-transparent" />

                    <h4 className="relative font-serif text-lg font-bold text-[#0F2C4C]">
                      Prizes & Contest Titles
                    </h4>

                    <div className="relative space-y-3">
                      {contests.map((c, cIdx) => {
                        const ContestIcon = contestIcons[cIdx] || Trophy;
                        return (
                          <div
                            key={cIdx}
                            className="group/item rounded-2xl border border-[#C5A15B]/35 bg-white/90 p-3.5 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C5A15B] hover:shadow-md"
                          >
                            <div className="flex items-center gap-3">
                              <div className="relative shrink-0">
                                <span className="pulse-ring pointer-events-none absolute inset-0 rounded-full bg-[#C5A15B]/30 opacity-0 group-hover/item:opacity-100" />
                                <div
                                  className="flex h-10 w-10 items-center justify-center bg-gradient-to-br from-[#F7E3A8] via-[#C5A15B] to-[#8C6A22] shadow-sm transition-transform duration-500 group-hover/item:rotate-[360deg]"
                                  style={{ clipPath: hexClip }}
                                >
                                  <div
                                    className="flex h-9 w-8 items-center justify-center bg-gradient-to-br from-[#A30D2D] to-[#2A050F] text-[#F7E3A8]"
                                    style={{ clipPath: hexClip }}
                                  >
                                    <ContestIcon className="h-3.5 w-3.5" />
                                  </div>
                                </div>
                              </div>
                              <span className="font-serif text-xs font-bold text-[#A30D2D] sm:text-sm">
                                {c.title}
                              </span>
                            </div>
                            <p className="mt-2 pl-[52px] text-[11px] leading-snug text-[#77727A]">
                              {c.desc}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <Link
                      href="/gallery"
                      className="group/btn relative mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#A30D2D] via-[#5E0A1F] to-[#2A050F] px-5 py-3.5 text-xs font-extrabold text-[#F7E3A8] shadow-lg ring-1 ring-[#E6C677]/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                    >
                      <span>View Garba Photos in Gallery</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </Link>
                  </div>

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#C5A15B] via-[#F7E3A8] to-[#C5A15B]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}