"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  BookOpen,
  Users,
  GraduationCap,
  MessageSquarePlus,
  UserCheck,
  IndianRupee,
  Landmark,
  Briefcase,
  CalendarDays,
  Images,
  BellRing,
  Globe,
  ShieldCheck,
  Settings,
  UserCog,
  LogOut,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { adminNavigationGroups } from "@/lib/admin/adminNavigation";
import { useAdmin } from "./AdminThemeContext";

const ICON_COMPONENTS = {
  LayoutDashboard,
  Building2,
  BookOpen,
  Users,
  GraduationCap,
  MessageSquarePlus,
  UserCheck,
  IndianRupee,
  Landmark,
  Briefcase,
  CalendarDays,
  Images,
  BellRing,
  Globe,
  ShieldCheck,
  Settings,
  UserCog,
};

export default function AdminSidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) {
  const pathname = usePathname() || "/admin";
  const router = useRouter();
  const { user, showToast } = useAdmin();

  const isRouteActive = (item) => {
    if (item.href === "/admin") {
      return pathname === "/admin" || pathname === "/admin/dashboard";
    }
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  };

  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      showToast("Signed out safely.", "info");
      router.replace("/login");
      router.refresh();
    } catch {
      router.replace("/login");
    }
  }

  const sidebarContent = (isMobile = false) => {
    const compact = collapsed && !isMobile;

    return (
      <div className="flex h-full flex-col bg-[#0B1221] text-slate-200 border-r border-slate-800/80 select-none">
        {/* Brand Header */}
        <div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-slate-800/80 px-4">
          <Link
            href="/admin"
            onClick={isMobile ? onCloseMobile : undefined}
            className="flex items-center gap-3 min-w-0"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-lg shadow-cyan-500/15 ring-1 ring-cyan-400/40">
              <Image
                src="/images/logo1.png"
                alt="BGIEM"
                width={36}
                height={36}
                className="h-full w-full object-contain"
              />
            </div>
            {!compact && (
              <div className="min-w-0">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-cyan-400 truncate">
                  BGIEM Admin
                </p>
                <p className="text-[11px] font-medium text-slate-400 truncate">
                  University Control
                </p>
              </div>
            )}
          </Link>

          {isMobile ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={compact ? "Expand sidebar" : "Collapse sidebar"}
              className="hidden lg:flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-800/60 text-slate-400 hover:border-cyan-400/50 hover:text-white transition-colors cursor-pointer"
            >
              {compact ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </button>
          )}
        </div>

        {/* Navigation Groups */}
        <nav
          aria-label="Admin sidebar navigation"
          className="flex-1 overflow-y-auto px-3 py-4 space-y-5"
        >
          {adminNavigationGroups.map((group) => {
            const visibleItems = group.items.filter(
              (item) =>
                !item.requiresSuperAdmin || user?.role === "Super Admin"
            );
            if (visibleItems.length === 0) return null;

            return (
              <div key={group.group}>
                {!compact ? (
                  <p className="mb-2 px-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                    {group.group}
                  </p>
                ) : (
                  <div className="my-2 h-px bg-slate-800/80" />
                )}

                <ul className="space-y-1">
                  {visibleItems.map((item) => {
                    const Icon = ICON_COMPONENTS[item.icon] || LayoutDashboard;
                    const active = isRouteActive(item);

                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={isMobile ? onCloseMobile : undefined}
                          title={compact ? item.title : undefined}
                          className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold transition-all ${
                            active
                              ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.65)]"
                              : "text-slate-300/90 hover:bg-slate-800/70 hover:text-white"
                          } ${compact ? "justify-center px-2" : ""}`}
                        >
                          <Icon
                            className={`h-4 w-4 shrink-0 transition-colors ${
                              active
                                ? "text-white"
                                : "text-slate-400 group-hover:text-cyan-400"
                            }`}
                          />
                          {!compact && (
                            <>
                              <span className="flex-1 truncate">{item.title}</span>
                              {item.status === "unconfigured" && (
                                <span
                                  className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                                    active
                                      ? "bg-white/20 text-white"
                                      : "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                                  }`}
                                >
                                  Setup
                                </span>
                              )}
                            </>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </nav>

        {/* Bottom Profile & Logout */}
        <div className="shrink-0 border-t border-slate-800/80 p-3 space-y-2">
          {!compact && user && (
            <div className="flex items-center gap-2.5 rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 text-xs font-extrabold text-white">
                {user.name?.charAt(0)?.toUpperCase() || "A"}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-white">
                  {user.name}
                </p>
                <p className="truncate text-[10px] font-semibold text-cyan-400">
                  {user.role}
                </p>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={handleLogout}
            title={compact ? "Logout" : undefined}
            className={`flex w-full items-center gap-2.5 rounded-xl border border-rose-500/25 bg-rose-500/10 px-3 py-2.5 text-xs font-bold text-rose-300 transition-colors hover:bg-rose-500/20 hover:text-rose-200 cursor-pointer ${
              compact ? "justify-center px-2" : ""
            }`}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!compact && <span>Sign Out</span>}
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 transition-all duration-300 sticky top-0 h-screen ${
          collapsed ? "w-[80px]" : "w-[272px]"
        }`}
      >
        {sidebarContent(false)}
      </aside>

      {/* Mobile Slide-Out Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 left-0 z-10 w-[280px] max-w-[85vw] shadow-2xl">
            {sidebarContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}

