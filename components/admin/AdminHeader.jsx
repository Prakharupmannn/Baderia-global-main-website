"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  Search,
  Sun,
  Moon,
  ExternalLink,
  LogOut,
  UserCog,
  ChevronDown,
  Settings,
} from "lucide-react";
import { flatAdminNavItems, findNavMeta } from "@/lib/admin/adminNavigation";
import { useAdmin } from "./AdminThemeContext";
import AdminBreadcrumb from "./AdminBreadcrumb";

export default function AdminHeader({ onOpenMobile }) {
  const pathname = usePathname() || "/admin";
  const router = useRouter();
  const { theme, toggleTheme, user, showToast } = useAdmin();
  const isDark = theme === "dark";

  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const searchRef = useRef(null);
  const menuRef = useRef(null);

  const meta = findNavMeta(pathname);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const searchResults = searchQuery.trim()
    ? flatAdminNavItems.filter(
        (item) =>
          (!item.requiresSuperAdmin || user?.role === "Super Admin") &&
          (item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.group.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  async function handleLogout() {
    setMenuOpen(false);
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    showToast("Signed out successfully.", "info");
    router.replace("/login");
    router.refresh();
  }

  return (
    <header
      className={`sticky top-0 z-30 border-b backdrop-blur-xl transition-colors ${
        isDark
          ? "border-slate-800 bg-[#0B1221]/90 text-slate-100"
          : "border-slate-200/80 bg-white/90 text-slate-900"
      }`}
    >
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile Trigger + Title */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobile}
            aria-label="Open admin sidebar"
            className={`lg:hidden flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
              isDark
                ? "border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
            }`}
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="min-w-0">
            <AdminBreadcrumb />
            <h1 className="truncate text-sm sm:text-base font-extrabold tracking-tight">
              {meta?.title || "Dashboard"}
            </h1>
          </div>
        </div>

        {/* Center: Module Quick Jump Search */}
        <div ref={searchRef} className="relative hidden md:block w-full max-w-xs lg:max-w-sm">
          <div
            className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs transition-all ${
              isDark
                ? "border-slate-700/80 bg-slate-900/80 text-slate-200 focus-within:border-cyan-400"
                : "border-slate-200 bg-slate-50 text-slate-800 focus-within:border-blue-500 focus-within:bg-white"
            }`}
          >
            <Search className="h-4 w-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchFocused(true);
              }}
              placeholder="Jump to module (e.g. Faculty, Fees, Gallery)..."
              className="w-full bg-transparent outline-none placeholder-slate-400"
            />
          </div>

          {searchFocused && searchQuery.trim() && (
            <div
              className={`absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl border shadow-2xl z-50 ${
                isDark
                  ? "border-slate-700 bg-[#0F172A] text-slate-100"
                  : "border-slate-200 bg-white text-slate-900"
              }`}
            >
              {searchResults.length === 0 ? (
                <p className="px-4 py-3 text-xs text-slate-400">
                  No matching admin module found.
                </p>
              ) : (
                <ul className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                  {searchResults.slice(0, 6).map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => {
                          setSearchFocused(false);
                          setSearchQuery("");
                        }}
                        className={`block px-4 py-2.5 transition-colors ${
                          isDark ? "hover:bg-slate-800" : "hover:bg-blue-50/70"
                        }`}
                      >
                        <p className="text-xs font-bold">{item.title}</p>
                        <p className="text-[11px] text-slate-400 truncate">
                          {item.group} • {item.description}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Right: Theme Toggle, Public Site Link, Profile Menu */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Theme Switcher Pill */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              isDark
                ? "border-slate-700 bg-slate-800/90 text-cyan-300 hover:border-cyan-400/50"
                : "border-slate-200 bg-slate-100 text-slate-700 hover:border-blue-400 hover:bg-blue-50"
            }`}
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-blue-600" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          {/* Public Site Link */}
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
              isDark
                ? "border-slate-700 bg-slate-800/70 text-slate-200 hover:border-cyan-400/50"
                : "border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-600"
            }`}
          >
            <span>Public Site</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>

          {/* User Dropdown */}
          <div ref={menuRef} className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className={`flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-left transition-colors cursor-pointer ${
                isDark
                  ? "border-slate-700 bg-slate-800/80 hover:border-cyan-400/50"
                  : "border-slate-200 bg-white hover:border-blue-400"
              }`}
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 text-xs font-extrabold text-white">
                {user?.name?.charAt(0)?.toUpperCase() || "A"}
              </div>
              <div className="hidden xl:block">
                <p className="text-xs font-bold leading-tight">{user?.name || "Admin"}</p>
                <p className="text-[10px] font-semibold text-blue-500">
                  {user?.role || "Administrator"}
                </p>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </button>

            {menuOpen && (
              <div
                className={`absolute right-0 top-full mt-2 w-56 overflow-hidden rounded-2xl border shadow-2xl z-50 ${
                  isDark
                    ? "border-slate-700 bg-[#0F172A] text-slate-100"
                    : "border-slate-200 bg-white text-slate-900"
                }`}
              >
                <div
                  className={`border-b px-4 py-3 ${
                    isDark ? "border-slate-800" : "border-slate-100"
                  }`}
                >
                  <p className="text-xs font-bold truncate">{user?.name}</p>
                  <p className="text-[11px] text-slate-400 truncate">
                    {user?.email || user?.username}
                  </p>
                </div>
                <div className="p-1.5 space-y-0.5 text-xs">
                  <Link
                    href="/admin/profile"
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium transition-colors ${
                      isDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
                    }`}
                  >
                    <UserCog className="h-4 w-4 text-blue-500" />
                    My Profile &amp; Password
                  </Link>
                  <Link
                    href="/admin/settings"
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium transition-colors ${
                      isDark ? "hover:bg-slate-800" : "hover:bg-slate-100"
                    }`}
                  >
                    <Settings className="h-4 w-4 text-cyan-500" />
                    Portal Settings
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 font-semibold text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

