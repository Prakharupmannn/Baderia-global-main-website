import { NextResponse } from "next/server";
import { clearSessionCookie, getAdminSession } from "@/lib/admin/auth";
import { appendActivityLog, readStore, writeStore } from "@/lib/admin/store";

export async function POST() {
  try {
    const session = await getAdminSession();
    if (session) {
      const store = readStore();
      appendActivityLog(store, {
        action: "Logout",
        module: "Authentication",
        summary: `${session.name} signed out of the admin portal`,
        actor: session.name,
      });
      writeStore(store);
    }

    await clearSessionCookie();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Auth Logout Error]", error);
    await clearSessionCookie();
    return NextResponse.json({ success: true });
  }
}

