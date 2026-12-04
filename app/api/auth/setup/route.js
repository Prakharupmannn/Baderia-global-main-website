import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  hashPassword,
  needsInitialSetup,
  setSessionCookie,
} from "@/lib/admin/auth";
import {
  appendActivityLog,
  readAdmins,
  readStore,
  writeAdmins,
  writeStore,
} from "@/lib/admin/store";

export async function POST(request) {
  try {
    if (!needsInitialSetup()) {
      return NextResponse.json(
        { error: "Initial setup is already completed." },
        { status: 403 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const username = typeof body?.username === "string" ? body.username.trim().toLowerCase() : "";
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Full name must be at least 2 characters." },
        { status: 400 }
      );
    }
    if (!/^[a-z0-9._-]{3,40}$/.test(username)) {
      return NextResponse.json(
        { error: "Username must be 3-40 characters (letters, numbers, ., _, -)." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid institutional email address." },
        { status: 400 }
      );
    }
    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters long." },
        { status: 400 }
      );
    }

    const existing = readAdmins();
    if (existing.length > 0) {
      return NextResponse.json(
        { error: "Initial setup is already completed." },
        { status: 403 }
      );
    }

    const newAdmin = {
      id: `adm-${crypto.randomBytes(6).toString("hex")}`,
      name,
      username,
      email,
      role: "Super Admin",
      passwordHash: hashPassword(password),
      active: true,
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
    };

    writeAdmins([newAdmin]);
    await setSessionCookie(newAdmin, true);

    const store = readStore();
    appendActivityLog(store, {
      action: "Setup",
      module: "Authentication",
      summary: `Initial Super Admin account created for ${newAdmin.name}`,
      actor: newAdmin.name,
    });
    writeStore(store);

    return NextResponse.json(
      {
        success: true,
        user: {
          id: newAdmin.id,
          username: newAdmin.username,
          email: newAdmin.email,
          name: newAdmin.name,
          role: newAdmin.role,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[Auth Setup Error]", error);
    return NextResponse.json(
      { error: "Failed to initialize administrator account." },
      { status: 500 }
    );
  }
}

