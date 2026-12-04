export const ADMIN_ROLES = ["Super Admin", "Admin", "Editor"];

const ROLE_PERMISSIONS = {
  "Super Admin": new Set([
    "dashboard:view",
    "content:manage",
    "users:manage",
    "settings:manage",
    "enquiries:manage",
    "audit:view",
  ]),
  Admin: new Set([
    "dashboard:view",
    "content:manage",
    "enquiries:manage",
    "settings:view",
    "audit:view",
  ]),
  Editor: new Set([
    "dashboard:view",
    "content:manage",
    "enquiries:view",
  ]),
};

export function hasPermission(role, permission) {
  const perms = ROLE_PERMISSIONS[role];
  if (!perms) return false;
  return perms.has(permission);
}

export function canManageUsers(role) {
  return hasPermission(role, "users:manage");
}

