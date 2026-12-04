"use client";

import { useAdmin } from "./AdminThemeContext";

export default function AdminCard({
  title,
  subtitle,
  action,
  children,
  className = "",
  noPadding = false,
}) {
  const { theme } = useAdmin();
  const isDark = theme === "dark";

  return (
    <section
      className={`rounded-2xl border transition-colors ${
        isDark
          ? "border-slate-800 bg-[#0F172A] text-slate-100 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.6)]"
          : "border-slate-200/80 bg-white text-slate-900 shadow-[0_10px_30px_-15px_rgba(15,23,42,0.08)]"
      } ${className}`}
    >
      {(title || subtitle || action) && (
        <div
          className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4 ${
            isDark ? "border-slate-800" : "border-slate-100"
          }`}
        >
          <div className="min-w-0">
            {title && (
              <h2
                className={`text-sm sm:text-base font-bold tracking-tight ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p
                className={`mt-0.5 text-xs ${
                  isDark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                {subtitle}
              </p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      <div className={noPadding ? "" : "p-5"}>{children}</div>
    </section>
  );
}

