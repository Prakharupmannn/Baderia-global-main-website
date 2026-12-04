"use client";

import { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import { AdminProvider, useAdmin } from "./AdminThemeContext";

function AdminShellInner({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme } = useAdmin();
  const isDark = theme === "dark";

  return (
    <div
      className={`min-h-screen flex transition-colors ${
        isDark ? "bg-[#060C1A] text-slate-100" : "bg-[#F4F7FB] text-slate-900"
      }`}
    >
      <AdminSidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((v) => !v)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex flex-1 flex-col min-w-0">
        <AdminHeader onOpenMobile={() => setMobileOpen(true)} />
        <main className="flex-1 w-full max-w-[1680px] mx-auto px-4 py-6 sm:px-6 lg:px-8 space-y-6 min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function AdminLayout({ children, user }) {
  return (
    <AdminProvider user={user}>
      <AdminShellInner>{children}</AdminShellInner>
    </AdminProvider>
  );
}

