import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { requireAdminApiSession } from "@/lib/admin/auth";
import { hasPermission } from "@/lib/admin/permissions";
import { appendActivityLog, readStore, writeStore } from "@/lib/admin/store";

const COLLECTION_META = {
  departments: { label: "Departments", required: ["name", "shortName"] },
  courses: { label: "Courses & Programs", required: ["name", "shortName", "level"] },
  faculty: { label: "Faculty", required: ["name", "role"] },
  events: { label: "Events", required: ["title", "category"] },
  facilities: { label: "Campus Facilities", required: ["title"] },
  gallery: { label: "Photo Gallery", required: ["title", "category", "image"] },
  news: { label: "News & Bulletins", required: ["title", "category"] },
  notices: { label: "Notices", required: ["title", "date"] },
  recruiters: { label: "Recruiters", required: ["name"] },
  packageBands: { label: "Package Bands", required: ["range", "count"] },
  crtModules: { label: "Training Modules", required: ["title", "duration"] },
  feeSchedule: { label: "Fee Schedule", required: ["course", "duration"] },
  scholarships: { label: "Scholarships", required: ["name", "authority"] },
  admissions: { label: "Admissions", required: ["applicantName", "course"] },
  admissionEnquiries: { label: "Admission Enquiries", required: ["name", "phone"] },
  contactMessages: { label: "Contact Messages", required: ["name", "subject"] },
};

function sanitizePayload(obj) {
  const clean = {};
  for (const [key, val] of Object.entries(obj || {})) {
    if (key === "__proto__" || key === "constructor" || key === "prototype") continue;
    clean[key] = val;
  }
  return clean;
}

export async function GET(request, { params }) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const { collection } = await params;
  if (!COLLECTION_META[collection]) {
    return NextResponse.json({ error: "Unknown collection." }, { status: 404 });
  }

  const store = readStore();
  const items = Array.isArray(store[collection]) ? store[collection] : [];
  return NextResponse.json({ collection, items });
}

export async function POST(request, { params }) {
  const { errorResponse, session } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const { collection } = await params;
  const meta = COLLECTION_META[collection];
  if (!meta) {
    return NextResponse.json({ error: "Unknown collection." }, { status: 404 });
  }

  const isEnquiryCollection =
    collection === "admissionEnquiries" || collection === "contactMessages";
  const perm = isEnquiryCollection ? "enquiries:manage" : "content:manage";
  if (!hasPermission(session.role, perm)) {
    return NextResponse.json({ error: "Insufficient permissions." }, { status: 403 });
  }

  const rawBody = await request.json().catch(() => null);
  if (!rawBody || typeof rawBody !== "object") {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const body = sanitizePayload(rawBody);
  for (const field of meta.required) {
    if (!String(body[field] ?? "").trim()) {
      return NextResponse.json(
        { error: `Field "${field}" is required.` },
        { status: 400 }
      );
    }
  }

  const store = readStore();
  if (!Array.isArray(store[collection])) {
    store[collection] = [];
  }

  const newItem = {
    ...body,
    id:
      body.id && String(body.id).trim()
        ? String(body.id).trim()
        : `${collection.slice(0, 4)}-${crypto.randomBytes(4).toString("hex")}`,
    createdAt: new Date().toISOString(),
  };

  store[collection].unshift(newItem);
  appendActivityLog(store, {
    action: "Create",
    module: meta.label,
    summary: `Added "${newItem.title || newItem.name || newItem.course || newItem.applicantName || newItem.range || newItem.id}"`,
    actor: session.name,
  });
  writeStore(store);

  return NextResponse.json({ item: newItem }, { status: 201 });
}

export async function PATCH(request, { params }) {
  const { errorResponse, session } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const { collection } = await params;
  const meta = COLLECTION_META[collection];
  if (!meta) {
    return NextResponse.json({ error: "Unknown collection." }, { status: 404 });
  }

  const isEnquiryCollection =
    collection === "admissionEnquiries" || collection === "contactMessages";
  const perm = isEnquiryCollection ? "enquiries:manage" : "content:manage";
  if (!hasPermission(session.role, perm)) {
    return NextResponse.json({ error: "Insufficient permissions." }, { status: 403 });
  }

  const rawBody = await request.json().catch(() => null);
  if (!rawBody || typeof rawBody !== "object" || rawBody.id === undefined) {
    return NextResponse.json({ error: "Record id is required." }, { status: 400 });
  }

  const body = sanitizePayload(rawBody);
  const store = readStore();
  const list = Array.isArray(store[collection]) ? store[collection] : [];
  const idx = list.findIndex((item) => String(item.id) === String(body.id));

  if (idx === -1) {
    return NextResponse.json({ error: "Record not found." }, { status: 404 });
  }

  const updated = {
    ...list[idx],
    ...body,
    id: list[idx].id,
    updatedAt: new Date().toISOString(),
  };

  for (const field of meta.required) {
    if (!String(updated[field] ?? "").trim()) {
      return NextResponse.json(
        { error: `Field "${field}" cannot be empty.` },
        { status: 400 }
      );
    }
  }

  list[idx] = updated;
  store[collection] = list;
  appendActivityLog(store, {
    action: "Update",
    module: meta.label,
    summary: `Updated "${updated.title || updated.name || updated.course || updated.applicantName || updated.range || updated.id}"`,
    actor: session.name,
  });
  writeStore(store);

  return NextResponse.json({ item: updated });
}

export async function DELETE(request, { params }) {
  const { errorResponse, session } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const { collection } = await params;
  const meta = COLLECTION_META[collection];
  if (!meta) {
    return NextResponse.json({ error: "Unknown collection." }, { status: 404 });
  }

  const isEnquiryCollection =
    collection === "admissionEnquiries" || collection === "contactMessages";
  const perm = isEnquiryCollection ? "enquiries:manage" : "content:manage";
  if (!hasPermission(session.role, perm)) {
    return NextResponse.json({ error: "Insufficient permissions." }, { status: 403 });
  }

  const url = new URL(request.url);
  let targetId = url.searchParams.get("id");
  if (!targetId) {
    const body = await request.json().catch(() => ({}));
    targetId = body?.id;
  }

  if (targetId === undefined || targetId === null || String(targetId) === "") {
    return NextResponse.json({ error: "Record id is required." }, { status: 400 });
  }

  const store = readStore();
  const list = Array.isArray(store[collection]) ? store[collection] : [];
  const target = list.find((item) => String(item.id) === String(targetId));

  if (!target) {
    return NextResponse.json({ error: "Record not found." }, { status: 404 });
  }

  store[collection] = list.filter((item) => String(item.id) !== String(targetId));
  appendActivityLog(store, {
    action: "Delete",
    module: meta.label,
    summary: `Deleted "${target.title || target.name || target.course || target.applicantName || target.range || target.id}"`,
    actor: session.name,
  });
  writeStore(store);

  return NextResponse.json({ success: true, deletedId: targetId });
}

