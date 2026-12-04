import { requireAdminSession } from "@/lib/admin/auth";
import AdminProfileClient from "@/components/admin/AdminProfileClient";

export const dynamic = "force-dynamic";

export default async function AdminProfilePage() {
  const session = await requireAdminSession();
  return <AdminProfileClient initialProfile={session} />;
}

