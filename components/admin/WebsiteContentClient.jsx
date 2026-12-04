"use client";

import { useState } from "react";
import { Save, Loader2, Globe, Award, Phone, Search } from "lucide-react";
import AdminCard from "./AdminCard";
import { useAdmin } from "./AdminThemeContext";

export default function WebsiteContentClient({ initialContent }) {
  const { theme, showToast } = useAdmin();
  const isDark = theme === "dark";

  const [form, setForm] = useState({
    name: initialContent?.name || "",
    shortName: initialContent?.shortName || "",
    tagline: initialContent?.tagline || "",
    campusSize: initialContent?.campusSize || "",
    vision: initialContent?.vision || "",
    chairmanName: initialContent?.leadership?.chairman?.name || "",
    chairmanTitle: initialContent?.leadership?.chairman?.title || "",
    chairmanMessage: initialContent?.leadership?.chairman?.message || "",
    directorName: initialContent?.leadership?.director?.name || "",
    directorTitle: initialContent?.leadership?.director?.title || "",
    directorMessage: initialContent?.leadership?.director?.message || "",
    counselingHelpline: initialContent?.contact?.counselingHelpline || "",
    workingHours: initialContent?.contact?.workingHours || "",
    generalEmail: initialContent?.contact?.emails?.general || "",
    admissionsEmail: initialContent?.contact?.emails?.admissions || "",
  });
  const [saving, setSaving] = useState(false);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/website", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          shortName: form.shortName,
          tagline: form.tagline,
          campusSize: form.campusSize,
          vision: form.vision,
          leadership: {
            chairman: {
              name: form.chairmanName,
              title: form.chairmanTitle,
              message: form.chairmanMessage,
            },
            director: {
              name: form.directorName,
              title: form.directorTitle,
              message: form.directorMessage,
            },
          },
          contact: {
            counselingHelpline: form.counselingHelpline,
            workingHours: form.workingHours,
            emails: {
              general: form.generalEmail,
              admissions: form.admissionsEmail,
            },
          },
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showToast(data?.error || "Failed to save website content.", "error");
      } else {
        showToast("Website content & leadership metadata updated.");
      }
    } catch {
      showToast("Network error while saving website content.", "error");
    } finally {
      setSaving(false);
    }
  }

  const inputClass = `w-full rounded-xl border px-3.5 py-2.5 text-xs outline-none transition-colors ${
    isDark
      ? "border-slate-700 bg-slate-900 text-white focus:border-cyan-400"
      : "border-slate-200 bg-slate-50 text-slate-900 focus:border-blue-500 focus:bg-white"
  }`;

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Institutional Profile */}
      <AdminCard
        title="Institutional Identity & About Us"
        subtitle="Core college metadata from Baderia Global Institute of Engineering & Management"
        action={
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-xs font-bold text-white shadow-md disabled:opacity-60 cursor-pointer"
          >
            {saving ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Save className="h-3.5 w-3.5" />
            )}
            Save Changes
          </button>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold">
              Institution Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold">Short Name</label>
            <input
              type="text"
              value={form.shortName}
              onChange={(e) => setForm({ ...form, shortName: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold">Tagline</label>
            <input
              type="text"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold">
              Campus Area
            </label>
            <input
              type="text"
              value={form.campusSize}
              onChange={(e) => setForm({ ...form, campusSize: e.target.value })}
              className={inputClass}
            />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1.5 block text-xs font-bold">
              Institutional Vision Statement
            </label>
            <textarea
              rows={3}
              value={form.vision}
              onChange={(e) => setForm({ ...form, vision: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>
      </AdminCard>

      {/* Leadership Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AdminCard
          title="Chairman's Profile & Message"
          subtitle="Baderia Group of Institutions Leadership"
        >
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-bold">Name</label>
              <input
                type="text"
                value={form.chairmanName}
                onChange={(e) =>
                  setForm({ ...form, chairmanName: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold">Title</label>
              <input
                type="text"
                value={form.chairmanTitle}
                onChange={(e) =>
                  setForm({ ...form, chairmanTitle: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold">Message</label>
              <textarea
                rows={4}
                value={form.chairmanMessage}
                onChange={(e) =>
                  setForm({ ...form, chairmanMessage: e.target.value })
                }
                className={inputClass}
              />
            </div>
          </div>
        </AdminCard>

        <AdminCard
          title="Director & Principal's Message"
          subtitle="Institutional Academic Head"
        >
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-bold">Name</label>
              <input
                type="text"
                value={form.directorName}
                onChange={(e) =>
                  setForm({ ...form, directorName: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold">Title</label>
              <input
                type="text"
                value={form.directorTitle}
                onChange={(e) =>
                  setForm({ ...form, directorTitle: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold">Message</label>
              <textarea
                rows={4}
                value={form.directorMessage}
                onChange={(e) =>
                  setForm({ ...form, directorMessage: e.target.value })
                }
                className={inputClass}
              />
            </div>
          </div>
        </AdminCard>
      </div>

      {/* Contact & SEO Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <AdminCard
          title="Official Contact Desks"
          subtitle="Helplines & institutional email addresses"
          className="lg:col-span-7"
          action={<Phone className="h-4 w-4 text-blue-500" />}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-bold">
                Counseling Helpline
              </label>
              <input
                type="text"
                value={form.counselingHelpline}
                onChange={(e) =>
                  setForm({ ...form, counselingHelpline: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold">
                Working Hours
              </label>
              <input
                type="text"
                value={form.workingHours}
                onChange={(e) =>
                  setForm({ ...form, workingHours: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold">
                General Email
              </label>
              <input
                type="email"
                value={form.generalEmail}
                onChange={(e) =>
                  setForm({ ...form, generalEmail: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold">
                Admissions Email
              </label>
              <input
                type="email"
                value={form.admissionsEmail}
                onChange={(e) =>
                  setForm({ ...form, admissionsEmail: e.target.value })
                }
                className={inputClass}
              />
            </div>
          </div>
        </AdminCard>

        <AdminCard
          title="Approvals & SEO Infrastructure"
          subtitle="Statutory recognitions & metadata configuration"
          className="lg:col-span-5"
          action={<Globe className="h-4 w-4 text-cyan-500" />}
        >
          <div className="space-y-3 text-xs">
            <div className="flex flex-wrap gap-2">
              {(initialContent?.approvals || []).map((ap) => (
                <span
                  key={ap.body}
                  className="inline-flex items-center gap-1 rounded-full border border-blue-500/25 bg-blue-500/10 px-3 py-1 font-bold text-blue-500"
                >
                  <Award className="h-3 w-3" /> {ap.body}
                </span>
              ))}
            </div>
            <div
              className={`rounded-xl border p-3.5 ${
                isDark
                  ? "border-slate-800 bg-slate-900/70 text-slate-300"
                  : "border-slate-200 bg-slate-50 text-slate-600"
              }`}
            >
              <p className="font-bold flex items-center gap-1.5">
                <Search className="h-3.5 w-3.5 text-cyan-500" />
                SEO Settings Status
              </p>
              <p className="mt-1 leading-relaxed">
                Public SEO metadata is statically defined in{" "}
                <code>app/layout.js</code>, <code>app/sitemap.js</code>, and{" "}
                <code>app/robots.js</code>. Dynamic per-page SEO database
                overrides are not configured in this project.
              </p>
            </div>
          </div>
        </AdminCard>
      </div>
    </form>
  );
}

