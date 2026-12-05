import Image from "next/image";
import Link from "next/link";
import CompactPageHero from "@/components/common/CompactPageHero";
import {
  Trophy,
  Medal,
  Award,
  ShieldCheck,
  FileText,
  Download,
  Sparkles,
  ArrowRight,
  Star,
} from "lucide-react";
import { studentAchievementsData } from "@/lib/data/extraPagesData";

export const metadata = {
  title: "Student Achievements & Laurels | BGIEM Jabalpur",
  description:
    "Celebrating BGIEM student achievements across NCC Republic Day & Thal Sainik Camps, placements, sports championships, and innovation policies.",
};

export default function StudentAchievementsPage() {
  return (
    <div className="bg-[#FFFCF7] text-[#242126]">
      <CompactPageHero
        breadcrumbs={[
          { label: "Admissions", href: "/admissions" },
          { label: "Student Achievements" },
        ]}
        badge="Hall of Excellence"
        title="Student Achievements"
        subtitle="Recognizing our scholars, NCC cadets, innovators, and athletes who bring national laurels to Baderia Global Engineering College."
        watermark="LAURELS"
        pillText="Verified Honor Roll"
        cardEyebrow="Hall of Excellence"
        cardTitle="Campus Laureates"
        iconName="Trophy"
        highlights={[
          {
            value: String(studentAchievementsData.highlights.length),
            label: "Milestones",
          },
          {
            value: String(studentAchievementsData.nccCadets.length),
            label: "NCC Cadets",
          },
          { value: "RDC • TSC", label: "National Honors" },
        ]}
        bottomEdgeColor="text-[#FFFCF7]"
      />

      {/* 4 Milestone Highlights */}
      <section className="py-14 lg:py-16 border-b border-[#C5A15B]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F9EDEF] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#A30D2D]">
              <Sparkles className="h-3.5 w-3.5 text-[#C5A15B]" />
              Institutional Pride
            </span>
            <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-bold text-[#12395B]">
              Landmark Student Milestones
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {studentAchievementsData.highlights.map((h) => (
              <div
                key={h.title}
                className="rounded-3xl border border-[#C5A15B]/35 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#A30D2D]/40 hover:shadow-xl flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <span className="inline-block rounded-full bg-[#F9EDEF] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#A30D2D]">
                    {h.category}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#242126]">
                    {h.title}
                  </h3>
                  <p className="text-xs font-bold text-[#8C6A22]">{h.subtitle}</p>
                  <p className="text-xs leading-relaxed text-[#77727A]">
                    {h.detail}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-1.5 text-[11px] font-bold text-[#A30D2D]">
                  <Trophy className="h-3.5 w-3.5 text-[#C5A15B]" />
                  Verified Record
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified NCC Cadet Achievers */}
      <section className="py-14 lg:py-20 bg-[#FAF8F8] border-b border-[#C5A15B]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#A30D2D]">
                1 MP Armored Squadron, Jabalpur
              </p>
              <h2 className="mt-1 font-serif text-2xl sm:text-4xl font-bold text-[#12395B]">
                Distinguished NCC Cadet Achievers
              </h2>
              <p className="mt-2 text-sm text-[#77727A]">
                National Republic Day Camp (RDC), All India Thal Sainik Camp
                (TSC), and Jabalpur Group Best Cadet awardees.
              </p>
            </div>
            <Link
              href="/campus/ncc"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A30D2D] hover:underline"
            >
              Explore NCC Unit <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {studentAchievementsData.nccCadets.map((c) => (
              <article
                key={c.srNo}
                className="group overflow-hidden rounded-3xl border border-[#C5A15B]/35 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col"
              >
                <div className="relative h-60 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={c.photo}
                    alt={`${c.name} — ${c.rank}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#2A050F]/85 px-3 py-1 text-[10px] font-extrabold text-[#F7E3A8] backdrop-blur">
                    {c.year}
                  </span>
                  <span className="absolute top-3 right-3 rounded-full bg-[#A30D2D]/90 px-2.5 py-1 text-[10px] font-bold text-white">
                    {c.rank}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-serif text-base font-bold text-[#242126]">
                      {c.name}
                    </h3>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#8C6A22]">
                      Branch: {c.branch}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#77727A]">
                      {c.achievement}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-gray-100 flex items-center gap-1.5 text-[11px] font-bold text-[#A30D2D]">
                    <Medal className="h-3.5 w-3.5 text-[#C5A15B]" />
                    NCC Roll of Honor #{c.srNo}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* ANO Recognition Card */}
          <div className="rounded-3xl border border-[#C5A15B]/45 bg-gradient-to-r from-[#2A050F] via-[#720D27] to-[#8A0A22] p-6 sm:p-8 text-white shadow-xl">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-[#E6C677]">
                <Image
                  src={studentAchievementsData.anoAward.photo}
                  alt={studentAchievementsData.anoAward.name}
                  fill
                  sizes="96px"
                  className="object-cover object-top"
                />
              </div>
              <div className="space-y-1.5 text-center sm:text-left">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#F7E3A8]">
                  <Star className="h-3.5 w-3.5" />
                  Officer Recognition
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold">
                  {studentAchievementsData.anoAward.name}
                </h3>
                <p className="text-xs text-[#F7E3A8]">
                  {studentAchievementsData.anoAward.rank} •{" "}
                  {studentAchievementsData.anoAward.qualifications}
                </p>
                <p className="text-xs sm:text-sm text-white/90 pt-1">
                  {studentAchievementsData.anoAward.achievement}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sports & NCC Achievement Gallery */}
      <section className="py-14 lg:py-20 border-b border-[#C5A15B]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#A30D2D]">
              Moments of Glory
            </p>
            <h2 className="mt-1 font-serif text-2xl sm:text-4xl font-bold text-[#12395B]">
              Sports, Chess &amp; NCC Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {studentAchievementsData.gallery.map((item, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-3xl border border-[#C5A15B]/35 bg-white shadow-sm"
              >
                <div className="relative h-60 w-full overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full bg-[#A30D2D] px-3 py-1 text-[10px] font-bold text-white">
                    {item.category}
                  </span>
                  <p className="absolute bottom-3 left-4 right-4 text-xs sm:text-sm font-bold text-white">
                    {item.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Innovation & Student Welfare Policy PDFs (from reference /student-achievements) */}
      <section className="py-14 lg:py-20 bg-[#FAF8F8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#A30D2D]">
              Student Innovation &amp; Welfare Policies
            </p>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#12395B]">
              Official Policy &amp; Insurance Documents
            </h2>
            <p className="mt-2 text-sm text-[#77727A]">
              Download official National, State, Global IIC start-up policies,
              and RGPV Student Insurance circulars.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {studentAchievementsData.policyDocuments.map((doc) => (
              <a
                key={doc.title}
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-[#C5A15B]/35 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#A30D2D]/50 hover:shadow-lg"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F9EDEF] text-[#A30D2D]">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#242126] group-hover:text-[#A30D2D] transition-colors">
                      {doc.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#77727A] line-clamp-2">
                      {doc.desc}
                    </p>
                  </div>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#12395B] text-white group-hover:bg-[#A30D2D] transition-colors">
                  <Download className="h-4 w-4" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

