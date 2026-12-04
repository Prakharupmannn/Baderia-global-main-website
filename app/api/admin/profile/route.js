import { NextResponse } from "next/server";
import {
  hashPassword,
  requireAdminApiSession,
  setSessionCookie,
  verifyPassword,
} from "@/lib/admin/auth";
import {
  appendActivityLog,
  readAdmins,
  readStore,
  writeAdmins,
  writeStore,
} from "@/lib/admin/store";

export async function GET() {
  const { errorResponse, session } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  return NextResponse.json({ profile: session });
}

export async function PATCH(request) {
  const { errorResponse, session } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  if (session.id === "env-admin") {
    return NextResponse.json(
      {
        error:
          "Environment-configured administrator accounts must be updated via server environment variables.",
      },
      { status: 400 }
    );
  }

  const body = await request.json().catch(() => ({}));
  const admins = readAdmins();
  const idx = admins.findIndex((a) => a.id === session.id);
  if (idx === -1) {
    return NextResponse.json({ error: "Account not found." }, { status: 404 });
  }

  if (typeof body.name === "string" && body.name.trim().length >= 2) {
    admins[idx].name = body.name.trim();
  }
  if (typeof body.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())) {
    admins[idx].email = body.email.trim().toLowerCase();
  }

  if (body.newPassword) {
    if (!body.currentPassword || !verifyPassword(body.currentPassword, admins[idx].passwordHash)) {
      return NextResponse.json(
        { error: "Current password is incorrect." },
        { status: 400 }
      );
    }
    if (String(body.newPassword).length < 8) {
      return NextResponse.json(
        { error: "New password must be at least 8 characters long." },
        { status: 400 }
      );
    }
    admins[idx].passwordHash = hashPassword(body.newPassword);
  }

  writeAdmins(admins);
  await setSessionCookie(admins[idx], true);

  const store = readStore();
  appendActivityLog(store, {
    action: "Update",
    module: "Profile",
    summary: `${admins[idx].name} updated their administrator profile`,
    actor: admins[idx].name,
  });
  writeStore(store);

  return NextResponse.json({
    profile: {
      id: admins[idx].id,
      name: admins[idx].name,
      username: admins[idx].username,
      email: admins[idx].email,
      role: admins[idx].role,
    },
  });
}

