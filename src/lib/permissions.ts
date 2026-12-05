import { STAFF_DENIED, type PermissionKey } from "@/lib/constants";

type WithRole = {
  role: { name: string; permissions: { permission: { key: string } }[] };
};

export function hasPermission(user: WithRole, key: string) {
  return user.role.permissions.some((row) => row.permission.key === key);
}

export function canDeleteUsers(user: WithRole) {
  return user.role.name === "ADMIN" && hasPermission(user, "users.delete");
}

export function canEditRoles(user: WithRole) {
  return user.role.name === "ADMIN" && hasPermission(user, "roles.manage");
}

export function staffDenied(key: string) {
  return STAFF_DENIED.has(key as PermissionKey);
}

export function canManageFalls(user: WithRole) {
  return user.role.name !== "USER" && hasPermission(user, "falls.manage");
}

export function canEditFall(user: WithRole & { id: string }, authorId: string) {
  return user.id === authorId || canManageFalls(user);
}
