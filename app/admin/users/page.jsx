import { requireAdminSession } from "@/lib/admin/auth";
import { canManageUsers } from "@/lib/admin/permissions";
import { readAdmins } from "@/lib/admin/store";
import AdminUsersClient from "@/components/admin/AdminUsersClient";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const session = await requireAdminSession();
  const admins = readAdmins().map((a) => ({
    id: a.id,
    name: a.name,
    username: a.username,
    email: a.email,
    role: a.role,
    active: a.active !== false,
    createdAt: a.createdAt,
    lastLoginAt: a.lastLoginAt || null,
  }));

  return (
    <AdminUsersClient
      initialUsers={admins}
      canManage={canManageUsers(session.role)}
      currentUserId={session.id}
    />
  );
}

