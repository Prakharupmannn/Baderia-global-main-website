import { NextResponse } from "next/server";
import { requireAdminApiSession } from "@/lib/admin/auth";
import { getDashboardSnapshot } from "@/lib/admin/store";

export async function GET() {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const snapshot = getDashboardSnapshot();
  return NextResponse.json(snapshot);
}

