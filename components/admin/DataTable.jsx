"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  X,
  Loader2,
  AlertTriangle,
  Filter,
} from "lucide-react";
import { useAdmin } from "./AdminThemeContext";

export default function DataTable({
  title,
  subtitle,
  data = [],
  columns = [],
  searchKeys = [],
  filters = [],
  formFields = [],
  onCreate,
  onUpdate,
  onDelete,
  addButtonLabel = "Add Record",
  emptyMessage = "No records found.",
  readOnly = false,
  pageSizeDefault = 8,
}) {
  const { theme, showToast } = useAdmin();
  const isDark = theme === "dark";

  const [query, setQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState({});
  const [sortConfig, setSortConfig] = useState({ key: null, dir: "asc" });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(pageSizeDefault);

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRow, setEditingRow] = useState(null);
  const [formValues, setFormValues] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Delete Confirmation State
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const filteredData = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.filter((row) => {
      for (const f of filters) {
        const val = activeFilters[f.key];
        if (val && val !== "ALL" && String(row[f.key] ?? "") !== val) {
          return false;
        }
      }
      if (!q) return true;
      const keysToSearch =
        searchKeys.length > 0 ? searchKeys : columns.map((c) => c.key);
      return keysToSearch.some((k) =>
        String(row[k] ?? "")
          .toLowerCase()
          .includes(q)
      );
    });
  }, [data, query, activeFilters, filters, searchKeys, columns]);

  const sortedData = useMemo(() => {
    if (!sortConfig.key) return filteredData;
    const copy = [...filteredData];
    copy.sort((a, b) => {
      const av = String(a[sortConfig.key] ?? "").toLowerCase();
      const bv = String(b[sortConfig.key] ?? "").toLowerCase();
      if (av < bv) return sortConfig.dir === "asc" ? -1 : 1;
      if (av > bv) return sortConfig.dir === "asc" ? 1 : -1;
      return 0;
    });
    return copy;
  }, [filteredData, sortConfig]);

  const totalPages = Math.max(1, Math.ceil(sortedData.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginated = sortedData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  function toggleSort(key) {
    setSortConfig((prev) => {
      if (prev.key !== key) return { key, dir: "asc" };
      if (prev.dir === "asc") return { key, dir: "desc" };
      return { key: null, dir: "asc" };
    });
  }

  function openAddModal() {
    const defaults = {};
    formFields.forEach((f) => {
      defaults[f.name] = f.defaultValue ?? (f.type === "checkbox" ? false : "");
    });
    setEditingRow(null);
    setFormValues(defaults);
    setFormError("");
    setModalOpen(true);
  }

  function openEditModal(row) {
    const initial = {};
    formFields.forEach((f) => {
      const val = row[f.name];
      if (f.type === "tags" && Array.isArray(val)) {
        initial[f.name] = val.join("\n");
      } else {
        initial[f.name] = val ?? (f.type === "checkbox" ? false : "");
      }
    });
    setEditingRow(row);
    setFormValues(initial);
    setFormError("");
    setModalOpen(true);
  }

  async function handleFormSubmit(e) {
    e.preventDefault();
    setFormError("");

    for (const f of formFields) {
      if (f.required && !String(formValues[f.name] ?? "").trim()) {
        setFormError(`${f.label} is required.`);
        return;
      }
    }

    const payload = { ...formValues };
    formFields.forEach((f) => {
      if (f.type === "tags") {
        payload[f.name] = String(payload[f.name] || "")
          .split(/\r?\n/)
          .map((s) => s.trim())
          .filter(Boolean);
      }
    });

    setSubmitting(true);
    try {
      if (editingRow) {
        await onUpdate({ ...editingRow, ...payload });
        showToast("Record updated successfully.");
      } else {
        await onCreate(payload);
        showToast("New record added successfully.");
      }
      setModalOpen(false);
    } catch (err) {
      setFormError(err?.message || "Operation failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget || !onDelete) return;
    setDeleting(true);
    try {
      await onDelete(deleteTarget);
      showToast("Record removed successfully.", "info");
      setDeleteTarget(null);
    } catch (err) {
      showToast(err?.message || "Failed to delete record.", "error");
    } finally {
      setDeleting(false);
    }
  }

  const renderCell = (col, row) => {
    if (col.render) return col.render(row);
    const val = row[col.key];

    if (col.type === "image") {
      return (
        <div className="flex items-center gap-3">
          <div className="h-10 w-14 shrink-0 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
            {val ? (
              <img
                src={val}
                alt={row[col.altKey || "title"] || "Preview"}
                className="h-full w-full object-cover"
              />
            ) : null}
          </div>
          {col.subKey && (
            <span className="font-semibold truncate max-w-[180px]">
              {row[col.subKey] || "—"}
            </span>
          )}
        </div>
      );
    }

    if (col.type === "badge") {
      const tone =
        col.tone === "cyan"
          ? "bg-cyan-500/15 text-cyan-500 border-cyan-500/25"
          : col.tone === "emerald"
          ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/25"
          : col.tone === "amber"
          ? "bg-amber-500/15 text-amber-500 border-amber-500/25"
          : "bg-blue-500/15 text-blue-500 border-blue-500/25";
      return (
        <span
          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap ${tone}`}
        >
          {val ?? "—"}
        </span>
      );
    }

    if (col.type === "boolean") {
      return (
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
            val
              ? "bg-emerald-500/15 text-emerald-500"
              : "bg-slate-500/15 text-slate-400"
          }`}
        >
          {val ? col.trueLabel || "Yes" : col.falseLabel || "No"}
        </span>
      );
    }

    if (col.subKey) {
      return (
        <div className="min-w-0">
          <p className="font-bold leading-snug">{val ?? "—"}</p>
          {row[col.subKey] && (
            <p className="mt-0.5 text-[11px] text-slate-400 line-clamp-1">
              {row[col.subKey]}
            </p>
          )}
        </div>
      );
    }

    return <span className="line-clamp-2">{val ?? "—"}</span>;
  };

  return (
    <div
      className={`rounded-2xl border overflow-hidden ${
        isDark
          ? "border-slate-800 bg-[#0F172A] text-slate-100"
          : "border-slate-200/80 bg-white text-slate-900 shadow-sm"
      }`}
    >
      {/* Top Toolbar */}
      <div
        className={`flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b px-5 py-4 ${
          isDark ? "border-slate-800" : "border-slate-100"
        }`}
      >
        <div>
          <h2 className="text-base font-extrabold tracking-tight">{title}</h2>
          {subtitle && (
            <p className="mt-0.5 text-xs text-slate-400">{subtitle}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search Input */}
          <div
            className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs min-w-[200px] flex-1 sm:flex-initial ${
              isDark
                ? "border-slate-700 bg-slate-900 text-slate-100 focus-within:border-cyan-400"
                : "border-slate-200 bg-slate-50 text-slate-800 focus-within:border-blue-500 focus-within:bg-white"
            }`}
          >
            <Search className="h-3.5 w-3.5 text-slate-400 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search records..."
              className="w-full bg-transparent outline-none placeholder-slate-400"
            />
          </div>

          {/* Filter Dropdowns */}
          {filters.map((f) => (
            <div key={f.key} className="relative flex items-center">
              <Filter className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-400" />
              <select
                aria-label={f.label}
                value={activeFilters[f.key] || "ALL"}
                onChange={(e) => {
                  setActiveFilters((prev) => ({
                    ...prev,
                    [f.key]: e.target.value,
                  }));
                  setPage(1);
                }}
                className={`rounded-xl border pl-8 pr-3 py-2 text-xs font-semibold outline-none cursor-pointer ${
                  isDark
                    ? "border-slate-700 bg-slate-900 text-slate-200"
                    : "border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                <option value="ALL">All {f.label}</option>
                {f.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          ))}

          {!readOnly && onCreate && formFields.length > 0 && (
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-600/20 hover:opacity-95 transition-opacity cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              {addButtonLabel}
            </button>
          )}
        </div>
      </div>

      {/* Desktop / Tablet Responsive Table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead
            className={`border-b text-[11px] font-bold uppercase tracking-wider ${
              isDark
                ? "border-slate-800 bg-slate-900/70 text-slate-400"
                : "border-slate-100 bg-slate-50/90 text-slate-500"
            }`}
          >
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="px-5 py-3.5 whitespace-nowrap">
                  {col.sortable !== false ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(col.key)}
                      className="inline-flex items-center gap-1.5 hover:text-blue-500 transition-colors cursor-pointer"
                    >
                      {col.label}
                      <ArrowUpDown className="h-3 w-3 opacity-60" />
                    </button>
                  ) : (
                    col.label
                  )}
                </th>
              ))}
              {!readOnly && (onUpdate || onDelete) && (
                <th className="px-5 py-3.5 text-right whitespace-nowrap">
                  Actions
                </th>
              )}
            </tr>
          </thead>

          <tbody
            className={`divide-y ${
              isDark ? "divide-slate-800/80" : "divide-slate-100"
            }`}
          >
            {paginated.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (readOnly ? 0 : 1)}
                  className="px-5 py-12 text-center text-xs text-slate-400"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              paginated.map((row, idx) => (
                <tr
                  key={row.id ?? idx}
                  className={`transition-colors ${
                    isDark ? "hover:bg-slate-800/50" : "hover:bg-blue-50/40"
                  }`}
                >
                  {columns.map((col) => (
                    <td key={col.key} className="px-5 py-3.5 align-middle">
                      {renderCell(col, row)}
                    </td>
                  ))}
                  {!readOnly && (onUpdate || onDelete) && (
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        {onUpdate && (
                          <button
                            type="button"
                            onClick={() => openEditModal(row)}
                            aria-label="Edit record"
                            className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
                              isDark
                                ? "text-cyan-400 hover:bg-cyan-500/15"
                                : "text-blue-600 hover:bg-blue-50"
                            }`}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                        )}
                        {onDelete && (
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(row)}
                            aria-label="Delete record"
                            className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List View (< sm) */}
      <div className="sm:hidden divide-y divide-slate-100 dark:divide-slate-800">
        {paginated.length === 0 ? (
          <p className="px-4 py-10 text-center text-xs text-slate-400">
            {emptyMessage}
          </p>
        ) : (
          paginated.map((row, idx) => (
            <div key={row.id ?? idx} className="p-4 space-y-2.5 text-xs">
              {columns.map((col) => (
                <div key={col.key} className="flex justify-between gap-3">
                  <span className="font-semibold text-slate-400 shrink-0">
                    {col.label}:
                  </span>
                  <div className="text-right font-medium break-words min-w-0">
                    {renderCell(col, row)}
                  </div>
                </div>
              ))}
              {!readOnly && (onUpdate || onDelete) && (
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  {onUpdate && (
                    <button
                      type="button"
                      onClick={() => openEditModal(row)}
                      className="inline-flex items-center gap-1 rounded-lg bg-blue-500/10 px-3 py-1.5 font-bold text-blue-500"
                    >
                      <Pencil className="h-3 w-3" /> Edit
                    </button>
                  )}
                  {onDelete && (
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(row)}
                      className="inline-flex items-center gap-1 rounded-lg bg-rose-500/10 px-3 py-1.5 font-bold text-rose-500"
                    >
                      <Trash2 className="h-3 w-3" /> Delete
                    </button>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Pagination Footer */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3.5 text-xs ${
          isDark
            ? "border-slate-800 text-slate-400"
            : "border-slate-100 text-slate-500"
        }`}
      >
        <div className="flex items-center gap-2">
          <span>
            Showing{" "}
            <strong className={isDark ? "text-white" : "text-slate-800"}>
              {sortedData.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}–
              {Math.min(currentPage * pageSize, sortedData.length)}
            </strong>{" "}
            of{" "}
            <strong className={isDark ? "text-white" : "text-slate-800"}>
              {sortedData.length}
            </strong>
          </span>

          <select
            aria-label="Rows per page"
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
            className={`rounded-lg border px-2 py-1 text-xs outline-none ${
              isDark
                ? "border-slate-700 bg-slate-900 text-slate-200"
                : "border-slate-200 bg-white text-slate-700"
            }`}
          >
            {[5, 8, 12, 25].map((n) => (
              <option key={n} value={n}>
                {n} / page
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed ${
              isDark
                ? "border-slate-700 hover:bg-slate-800"
                : "border-slate-200 hover:bg-slate-50"
            }`}
          >
            <ChevronLeft className="h-3.5 w-3.5" /> Prev
          </button>
          <span className="px-2 font-semibold">
            {currentPage} / {totalPages}
          </span>
          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed ${
              isDark
                ? "border-slate-700 hover:bg-slate-800"
                : "border-slate-200 hover:bg-slate-50"
            }`}
          >
            Next <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div
            className={`w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border p-6 shadow-2xl ${
              isDark
                ? "border-slate-700 bg-[#0F172A] text-slate-100"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200/70 dark:border-slate-800">
              <h3 className="text-base font-extrabold">
                {editingRow ? `Edit ${title}` : `Add to ${title}`}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-500/10 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {formError && (
              <div className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-500">
                {formError}
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="mt-4 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {formFields.map((field) => {
                  const fullWidth =
                    field.fullWidth ||
                    field.type === "textarea" ||
                    field.type === "tags";
                  const renderCell = (col, row) => {
    if (col.render) return col.render(row);
    const val = row[col.key];

    if (col.type === "image") {
      return (
        <div className="flex items-center gap-3">
          <div className="h-10 w-14 shrink-0 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
            {val ? (
              <img
                src={val}
                alt={row[col.altKey || "title"] || "Preview"}
                className="h-full w-full object-cover"
              />
            ) : null}
          </div>
          {col.subKey && (
            <span className="font-semibold truncate max-w-[180px]">
              {row[col.subKey] || "—"}
            </span>
          )}
        </div>
      );
    }

    if (col.type === "badge") {
      const tone =
        col.tone === "cyan"
          ? "bg-cyan-500/15 text-cyan-500 border-cyan-500/25"
          : col.tone === "emerald"
          ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/25"
          : col.tone === "amber"
          ? "bg-amber-500/15 text-amber-500 border-amber-500/25"
          : "bg-blue-500/15 text-blue-500 border-blue-500/25";
      return (
        <span
          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap ${tone}`}
        >
          {val ?? "—"}
        </span>
      );
    }

    if (col.type === "boolean") {
      return (
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
            val
              ? "bg-emerald-500/15 text-emerald-500"
              : "bg-slate-500/15 text-slate-400"
          }`}
        >
          {val ? col.trueLabel || "Yes" : col.falseLabel || "No"}
        </span>
      );
    }

    if (col.subKey) {
      return (
        <div className="min-w-0">
          <p className="font-bold leading-snug">{val ?? "—"}</p>
          {row[col.subKey] && (
            <p className="mt-0.5 text-[11px] text-slate-400 line-clamp-1">
              {row[col.subKey]}
            </p>
          )}
        </div>
      );
    }

    return <span className="line-clamp-2">{val ?? "—"}</span>;
  };

  return (
                    <div
                      key={field.name}
                      className={fullWidth ? "sm:col-span-2" : ""}
                    >
                      <label className="mb-1.5 block text-xs font-bold">
                        {field.label}
                        {field.required && (
                          <span className="text-rose-500 ml-0.5">*</span>
                        )}
                      </label>

                      {field.type === "textarea" || field.type === "tags" ? (
                        <textarea
                          rows={field.rows || 3}
                          value={formValues[field.name] ?? ""}
                          onChange={(e) =>
                            setFormValues((v) => ({
                              ...v,
                              [field.name]: e.target.value,
                            }))
                          }
                          placeholder={field.placeholder || ""}
                          className={`w-full rounded-xl border px-3 py-2 text-xs outline-none transition-colors ${
                            isDark
                              ? "border-slate-700 bg-slate-900 text-white focus:border-cyan-400"
                              : "border-slate-200 bg-slate-50 text-slate-900 focus:border-blue-500 focus:bg-white"
                          }`}
                        />
                      ) : field.type === "select" ? (
                        <select
                          value={formValues[field.name] ?? ""}
                          onChange={(e) =>
                            setFormValues((v) => ({
                              ...v,
                              [field.name]: e.target.value,
                            }))
                          }
                          className={`w-full rounded-xl border px-3 py-2.5 text-xs outline-none ${
                            isDark
                              ? "border-slate-700 bg-slate-900 text-white focus:border-cyan-400"
                              : "border-slate-200 bg-slate-50 text-slate-900 focus:border-blue-500 focus:bg-white"
                          }`}
                        >
                          <option value="">Select {field.label}</option>
                          {(field.options || []).map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      ) : field.type === "checkbox" ? (
                        <label className="inline-flex items-center gap-2 text-xs cursor-pointer">
                          <input
                            type="checkbox"
                            checked={Boolean(formValues[field.name])}
                            onChange={(e) =>
                              setFormValues((v) => ({
                                ...v,
                                [field.name]: e.target.checked,
                              }))
                            }
                            className="h-4 w-4 accent-blue-600"
                          />
                          <span>{field.checkboxLabel || "Enabled"}</span>
                        </label>
                      ) : (
                        <input
                          type={field.type || "text"}
                          value={formValues[field.name] ?? ""}
                          onChange={(e) =>
                            setFormValues((v) => ({
                              ...v,
                              [field.name]: e.target.value,
                            }))
                          }
                          placeholder={field.placeholder || ""}
                          className={`w-full rounded-xl border px-3 py-2.5 text-xs outline-none transition-colors ${
                            isDark
                              ? "border-slate-700 bg-slate-900 text-white focus:border-cyan-400"
                              : "border-slate-200 bg-slate-50 text-slate-900 focus:border-blue-500 focus:bg-white"
                          }`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-200/70 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className={`rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer ${
                    isDark
                      ? "border-slate-700 text-slate-300 hover:bg-slate-800"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2 text-xs font-bold text-white shadow-md disabled:opacity-60 cursor-pointer"
                >
                  {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  {editingRow ? "Save Changes" : "Create Record"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div
            className={`w-full max-w-md rounded-2xl border p-6 shadow-2xl ${
              isDark
                ? "border-slate-700 bg-[#0F172A] text-slate-100"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-500">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold">Confirm Deletion</h3>
                <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                  Are you sure you want to permanently remove{" "}
                  <strong className={isDark ? "text-white" : "text-slate-900"}>
                    {deleteTarget.title ||
                      deleteTarget.name ||
                      deleteTarget.course ||
                      deleteTarget.applicantName ||
                      "this record"}
                  </strong>
                  ? This action updates the admin store immediately.
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className={`rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer ${
                  isDark
                    ? "border-slate-700 text-slate-300 hover:bg-slate-800"
                    : "border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700 disabled:opacity-60 cursor-pointer"
              >
                {deleting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Delete Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
