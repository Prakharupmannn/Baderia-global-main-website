"use client";

import { Sun, Moon, ShieldCheck, Activity, Clock } from "lucide-react";
import AdminCard from "./AdminCard";
import { useAdmin } from "./AdminThemeContext";

export default function AdminSettingsClient({ activityLogs = [] }) {
  const { theme, toggleTheme, user } = useAdmin();
  const isDark = theme === "dark";

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AdminCard
          title="Dashboard Appearance"
          subtitle="Switch between Soft Off-White and Deep Navy Dark themes"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold">
                Current Theme: {isDark ? "Dark Navy" : "Soft Off-White"}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Your preference is saved automatically in this browser.
              </p>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2.5 text-xs font-bold text-white shadow-md cursor-pointer"
            >
              {isDark ? (
                <>
                  <Sun className="h-4 w-4" /> Switch to Light
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4" /> Switch to Dark
                </>
              )}
            </button>
          </div>
        </AdminCard>

        <AdminCard
          title="Session & Security Architecture"
          subtitle="Active protection enforced across proxy & server components"
          action={<ShieldCheck className="h-4 w-4 text-emerald-500" />}
        >
          <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
            <li>
              <strong>Cookie Policy:</strong> HTTP-Only, SameSite=Lax, HMAC-SHA256
              signed JWT token.
            </li>
            <li>
              <strong>Password Storage:</strong> Salted Node{" "}
              <code>scrypt</code> + constant-time verification.
            </li>
            <li>
              <strong>Signed-in Role:</strong>{" "}
              <span className="font-bold text-blue-500">{user?.role}</span>
            </li>
          </ul>
        </AdminCard>
      </div>

      <AdminCard
        title="Administrative Activity Audit Log"
        subtitle="Real chronological log of sign-ins, sign-outs, and data modifications"
        action={<Activity className="h-4 w-4 text-cyan-500" />}
      >
        {activityLogs.length === 0 ? (
          <p className="py-8 text-center text-xs text-slate-400">
            No audit events recorded yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead
                className={`border-b text-[11px] font-bold uppercase tracking-wider ${
                  isDark
                    ? "border-slate-800 text-slate-400"
                    : "border-slate-100 text-slate-500"
                }`}
              >
                <tr>
                  <th className="py-3 pr-4">Action</th>
                  <th className="py-3 px-4">Module</th>
                  <th className="py-3 px-4">Summary</th>
                  <th className="py-3 px-4">Actor</th>
                  <th className="py-3 pl-4">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {activityLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="py-3 pr-4">
                      <span className="rounded-full bg-blue-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase text-blue-500">
                        {log.action}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-semibold">{log.module}</td>
                    <td className="py-3 px-4">{log.summary}</td>
                    <td className="py-3 px-4 text-slate-400">{log.actor}</td>
                    <td className="py-3 pl-4 text-slate-400 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(log.createdAt).toLocaleString()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </AdminCard>
    </div>
  );
}

