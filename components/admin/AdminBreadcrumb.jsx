"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import { findNavMeta } from "@/lib/admin/adminNavigation";

export default function AdminBreadcrumb() {
  const pathname = usePathname() || "/admin";
  const meta = findNavMeta(pathname);

  return (
    <nav
      aria-label="Admin Breadcrumb"
      className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400"
    >
      <Link
        href="/admin"
        className="inline-flex items-center gap-1 hover:text-blue-600 transition-colors"
      >
        <Home className="h-3.5 w-3.5" />
        <span>Admin</span>
      </Link>
      {meta && meta.href !== "/admin" && (
        <>
          <ChevronRight className="h-3.5 w-3.5 opacity-60" />
          <span className="hidden sm:inline text-slate-400">{meta.group}</span>
          <ChevronRight className="hidden sm:inline h-3.5 w-3.5 opacity-60" />
          <span className="font-semibold text-blue-600">{meta.title}</span>
        </>
      )}
    </nav>
  );
}

