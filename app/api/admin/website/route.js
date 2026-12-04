import { NextResponse } from "next/server";
import { requireAdminApiSession } from "@/lib/admin/auth";
import { hasPermission } from "@/lib/admin/permissions";
import { appendActivityLog, readStore, writeStore } from "@/lib/admin/store";

export async function GET() {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const store = readStore();
  return NextResponse.json({ websiteContent: store.websiteContent || {} });
}

export async function PATCH(request) {
  const { errorResponse, session } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  if (!hasPermission(session.role, "content:manage")) {
    return NextResponse.json({ error: "Insufficient permissions." }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const store = readStore();
  const current = store.websiteContent || {};

  const updated = {
    ...current,
    ...(typeof body.name === "string" ? { name: body.name.trim() } : {}),
    ...(typeof body.shortName === "string" ? { shortName: body.shortName.trim() } : {}),
    ...(typeof body.tagline === "string" ? { tagline: body.tagline.trim() } : {}),
    ...(typeof body.campusSize === "string" ? { campusSize: body.campusSize.trim() } : {}),
    ...(typeof body.vision === "string" ? { vision: body.vision.trim() } : {}),
    leadership: body.leadership
      ? {
          ...current.leadership,
          ...(body.leadership.chairman
            ? {
                chairman: {
                  ...current.leadership?.chairman,
                  ...body.leadership.chairman,
                },
              }
            : {}),
          ...(body.leadership.director
            ? {
                director: {
                  ...current.leadership?.director,
                  ...body.leadership.director,
                },
              }
            : {}),
        }
      : current.leadership,
    contact: body.contact
      ? {
          ...current.contact,
          ...(typeof body.contact.counselingHelpline === "string"
            ? { counselingHelpline: body.contact.counselingHelpline.trim() }
            : {}),
          ...(typeof body.contact.workingHours === "string"
            ? { workingHours: body.contact.workingHours.trim() }
            : {}),
          emails: body.contact.emails
            ? { ...current.contact?.emails, ...body.contact.emails }
            : current.contact?.emails,
        }
      : current.contact,
  };

  store.websiteContent = updated;
  appendActivityLog(store, {
    action: "Update",
    module: "Website Management",
    summary: "Updated institutional profile, leadership & contact metadata",
    actor: session.name,
  });
  writeStore(store);

  return NextResponse.json({ websiteContent: updated });
}

