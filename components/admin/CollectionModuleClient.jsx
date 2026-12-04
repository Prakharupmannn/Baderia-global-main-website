"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import DataTable from "./DataTable";
import { useAdmin } from "./AdminThemeContext";

export default function CollectionModuleClient({
  collection,
  title,
  subtitle,
  initialItems = [],
  columns = [],
  searchKeys = [],
  filters = [],
  formFields = [],
  addButtonLabel = "Add Record",
  emptyMessage = "No records found.",
  noticeBanner = null,
}) {
  const [items, setItems] = useState(initialItems);
  const { theme } = useAdmin();
  const isDark = theme === "dark";

  async function handleCreate(payload) {
    const res = await fetch(`/api/admin/collections/${collection}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data?.error || "Failed to create record.");
    }
    setItems((prev) => [data.item, ...prev]);
  }

  async function handleUpdate(payload) {
    const res = await fetch(`/api/admin/collections/${collection}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data?.error || "Failed to update record.");
    }
    setItems((prev) =>
      prev.map((row) => (String(row.id) === String(data.item.id) ? data.item : row))
    );
  }

  async function handleDelete(row) {
    const res = await fetch(
      `/api/admin/collections/${collection}?id=${encodeURIComponent(row.id)}`,
      { method: "DELETE" }
    );
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data?.error || "Failed to delete record.");
    }
    setItems((prev) => prev.filter((r) => String(r.id) !== String(row.id)));
  }

  return (
    <div className="space-y-5">
      {noticeBanner && (
        <div
          className={`flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-xs ${
            isDark
              ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-200"
              : "border-blue-200 bg-blue-50/80 text-blue-900"
          }`}
        >
          <Info className="h-4 w-4 shrink-0 text-blue-500 mt-0.5" />
          <div className="leading-relaxed">{noticeBanner}</div>
        </div>
      )}

      <DataTable
        title={title}
        subtitle={subtitle}
        data={items}
        columns={columns}
        searchKeys={searchKeys}
        filters={filters}
        formFields={formFields}
        addButtonLabel={addButtonLabel}
        emptyMessage={emptyMessage}
        onCreate={handleCreate}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
      />
    </div>
  );
}

