/** Better Auth stores roles as a comma-separated string, e.g. "user,admin". */
export function isAdmin(user: { role?: string | null } | null | undefined): boolean {
  if (!user?.role) return false;
  return user.role.split(",").some((r) => r.trim() === "admin");
}
