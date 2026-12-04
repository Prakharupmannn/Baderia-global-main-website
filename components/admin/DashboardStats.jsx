"use client";

import Link from "next/link";
import {
  Building2,
  BookOpen,
  Users,
  Briefcase,
  CalendarDays,
  Images,
  BellRing,
  MessageSquarePlus,
  ArrowUpRight,
} from "lucide-react";

export default function DashboardStats({ stats, placementHighlights = [] }) {
  const highestCtc = placementHighlights[0]?.value || "₹46.71 LPA";

  const cards = [
    {
      label: "Academic Departments",
      value: stats.totalDepartments,
      detail: `${stats.totalLabs} Specialized Laboratories`,
      href: "/admin/departments",
      icon: Building2,
      gradient: "from-[#4F46E5] via-[#3B82F6] to-[#2563EB]",
      shadow: "shadow-blue-600/25",
    },
    {
      label: "Courses & Intake",
      value: stats.totalCourses,
      detail: `${stats.totalIntakeSeats} Approved Seats`,
      href: "/admin/courses",
      icon: BookOpen,
      gradient: "from-[#059669] via-[#10B981] to-[#14B8A6]",
      shadow: "shadow-emerald-600/25",
    },
    {
      label: "Faculty & Mentors",
      value: stats.totalFaculty,
      detail: "Academic & Placement Team",
      href: "/admin/faculty",
      icon: Users,
      gradient: "from-[#0284C7] via-[#0EA5E9] to-[#06B6D4]",
      shadow: "shadow-cyan-600/25",
    },
    {
      label: "Corporate Recruiters",
      value: stats.totalRecruiters,
      detail: `Highest Package: ${highestCtc}`,
      href: "/admin/placements",
      icon: Briefcase,
      gradient: "from-[#D97706] via-[#F59E0B] to-[#FBBF24]",
      shadow: "shadow-amber-500/25",
    },
    {
      label: "Campus Events",
      value: stats.totalEvents,
      detail: "Cultural, Technical & Sports",
      href: "/admin/events",
      icon: CalendarDays,
      gradient: "from-[#7C3AED] via-[#8B5CF6] to-[#6366F1]",
      shadow: "shadow-violet-600/25",
    },
    {
      label: "Photo Gallery",
      value: stats.totalGallery,
      detail: "Published Visual Archives",
      href: "/admin/gallery",
      icon: Images,
      gradient: "from-[#E11D48] via-[#F43F5E] to-[#FB7185]",
      shadow: "shadow-rose-600/25",
    },
    {
      label: "Notices & Bulletins",
      value: stats.totalNotices,
      detail: "Official Circulars & News",
      href: "/admin/notices",
      icon: BellRing,
      gradient: "from-[#0F766E] via-[#0D9488] to-[#06B6D4]",
      shadow: "shadow-teal-600/25",
    },
    {
      label: "Live Enquiries & Apps",
      value: stats.totalEnquiries + stats.totalAdmissions,
      detail: `${stats.totalAdmissions} Admissions • ${stats.totalEnquiries} Enquiries`,
      href: "/admin/enquiries",
      icon: MessageSquarePlus,
      gradient: "from-[#1E293B] via-[#0F172A] to-[#1D4ED8]",
      shadow: "shadow-slate-900/25",
    },
  ];

  return (
    <div className="grid grid-cols-1 min-[480px]:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Link
            key={card.label}
            href={card.href}
            className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${card.gradient} p-5 text-white shadow-lg ${card.shadow} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
          >
            <div className="pointer-events-none absolute -right-5 -top-5 h-24 w-24 rounded-full bg-white/15 blur-xl transition-transform duration-500 group-hover:scale-125" />

            <div className="relative flex items-start justify-between gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md ring-1 ring-white/25">
                <Icon className="h-5 w-5 text-white" />
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                Manage
                <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>

            <div className="relative mt-4">
              <p className="text-3xl font-black tracking-tight leading-none">
                {card.value}
              </p>
              <p className="mt-1.5 text-xs font-bold uppercase tracking-wider text-white/95">
                {card.label}
              </p>
              <p className="mt-1 text-[11px] font-medium text-white/80 truncate">
                {card.detail}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

