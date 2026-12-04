import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { hashPassword, requireAdminApiSession } from "@/lib/admin/auth";
import { ADMIN_ROLES, canManageUsers } from "@/lib/admin/permissions";
import {
  appendActivityLog,
  readAdmins,
  readStore,
  writeAdmins,
  writeStore,
} from "@/lib/admin/store";

function sanitizeAdmin(a) {
  return {
    id: a.id,
    name: a.name,
    username: a.username,
    email: a.email,
    role: a.role,
    active: a.active !== false,
    createdAt: a.createdAt,
    lastLoginAt: a.lastLoginAt || null,
  };
}

export async function GET() {
  const { errorResponse, session } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const admins = readAdmins().map(sanitizeAdmin);
  return NextResponse.json({
    users: admins,
    canManage: canManageUsers(session.role),
    currentUserId: session.id,
  });
}

export async function POST(request) {
  const { errorResponse, session } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  if (!canManageUsers(session.role)) {
    return NextResponse.json(
      { error: "Only Super Administrators can create admin users." },
      { status: 403 }
    );
  }

  const body = await request.json().catch(() => ({}));
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const username = typeof body?.username === "string" ? body.username.trim().toLowerCase() : "";
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const role = ADMIN_ROLES.includes(body?.role) ? body.role : "Admin";
  const password = typeof body?.password === "string" ? body.password : "";

  if (name.length < 2) {
    return NextResponse.json({ error: "Name must be at least 2 characters." }, { status: 400 });
  }
  if (!/^[a-z0-9._-]{3,40}$/.test(username)) {
    return NextResponse.json(
      { error: "Username must be 3-40 characters (letters, numbers, ., _, -)." },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Valid email address is required." }, { status: 400 });
  }
  if (password.length < 8) {
    return NextResponse.json(
      { error: "Password must be at least 8 characters long." },
      { status: 400 }
    );
  }

  const admins = readAdmins();
  if (admins.some((a) => a.username === username || a.email === email)) {
    return NextResponse.json(
      { error: "An administrator with that username or email already exists." },
      { status: 409 }
    );
  }

  const newUser = {
    id: `adm-${crypto.randomBytes(6).toString("hex")}`,
    name,
    username,
    email,
    role,
    passwordHash: hashPassword(password),
    active: true,
    createdAt: new Date().toISOString(),
    lastLoginAt: null,
  };

  admins.push(newUser);
  writeAdmins(admins);

  const store = readStore();
  appendActivityLog(store, {
    action: "Create",
    module: "Admin Users",
    summary: `Added administrator ${newUser.name} (${newUser.role})`,
    actor: session.name,
  });
  writeStore(store);

  return NextResponse.json({ user: sanitizeAdmin(newUser) }, { status: 201 });
}

export async function PATCH(request) {
  const { errorResponse, session } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  if (!canManageUsers(session.role)) {
    return NextResponse.json(
      { error: "Only Super Administrators can update admin users." },
      { status: 403 }
    );
  }

  const body = await request.json().catch(() => ({}));
  const id = body?.id;
  if (!id) {
    return NextResponse.json({ error: "User id is required." }, { status: 400 });
  }

  const admins = readAdmins();
  const idx = admins.findIndex((a) => a.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: "Admin user not found." }, { status: 404 });
  }

  if (id === session.id && body.active === false) {
    return NextResponse.json(
      { error: "You cannot deactivate your own active session account." },
      { status: 400 }
    );
  }

  if (typeof body.name === "string" && body.name.trim().length >= 2) {
    admins[idx].name = body.name.trim();
  }
  if (ADMIN_ROLES.includes(body.role)) {
    admins[idx].role = body.role;
  }
  if (typeof body.active === "boolean") {
    admins[idx].active = body.active;
  }
  if (typeof body.password === "string" && body.password.length > 0) {
    if (body.password.length < 8) {
      return NextResponse.json(
        { error: "New password must be at least 8 characters." },
        { status: 400 }
      );
    }
    admins[idx].passwordHash = hashPassword(body.password);
  }

  writeAdmins(admins);

  const store = readStore();
  appendActivityLog(store, {
    action: "Update",
    module: "Admin Users",
    summary: `Updated administrator account ${admins[idx].name}`,
    actor: session.name,
  });
  writeStore(store);

  return NextResponse.json({ user: sanitizeAdmin(admins[idx]) });
}

export async function DELETE(request) {
  const { errorResponse, session } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  if (!canManageUsers(session.role)) {
    return NextResponse.json(
      { error: "Only Super Administrators can delete admin users." },
      { status: 403 }
    );
  }

  const url = new URL(request.url);
  const id = url.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "User id is required." }, { status: 400 });
  }
  if (id === session.id) {
    return NextResponse.json(
      { error: "You cannot delete your own active administrator account." },
      { status: 400 }
    );
  }

  const admins = readAdmins();
  const target = admins.find((a) => a.id === id);
  if (!target) {
    return NextResponse.json({ error: "Admin user not found." }, { status: 404 });
  }

  writeAdmins(admins.filter((a) => a.id !== id));

  const store = readStore();
  appendActivityLog(store, {
    action: "Delete",
    module: "Admin Users",
    summary: `Removed administrator account ${target.name}`,
    actor: session.name,
  });
  writeStore(store);

  return NextResponse.json({ success: true });
}

