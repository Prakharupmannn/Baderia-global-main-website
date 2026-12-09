import { NextResponse } from "next/server";
import {
  authenticateCredentials,
  needsInitialSetup,
  setSessionCookie,
} from "@/lib/admin/auth";
import { appendActivityLog, readStore, writeStore } from "@/lib/admin/store";

export async function POST(request) {
  try {
    if (needsInitialSetup()) {
      return NextResponse.json(
        {
          error:
            "Administrator account is not configured yet. Please complete initial setup first.",
        },
        { status: 400 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const username = typeof body?.username === "string" ? body.username.trim() : "";
    const password = typeof body?.password === "string" ? body.password : "";
    const rememberMe = Boolean(body?.rememberMe);

    if (!username || !password) {
      return NextResponse.json(
        { error: "Please enter both username/email and password." },
        { status: 400 }
      );
    }

    const user = authenticateCredentials(username, password);
    if (!user) {
      return NextResponse.json(
        { error: "Invalid administrator username or password." },
        { status: 401 }
      );
    }

    await setSessionCookie(user, rememberMe);

    try {
      const store = readStore();
      appendActivityLog(store, {
        action: "Login",
        module: "Authentication",
        summary: `${user.name} (${user.role}) signed in to the admin portal`,
        actor: user.name,
      });
      writeStore(store);
    } catch {
      // Activity log persistence failure should not block login
    }

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("[Auth Login Error]", error);
    return NextResponse.json(
      { error: "Unable to process login request right now." },
      { status: 500 }
    );
  }
}

