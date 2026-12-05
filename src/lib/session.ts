import { cache } from "react";
import { headers } from "next/headers";
import { auth } from "./auth";

export class AuthzError extends Error {
  constructor(public status: 401 | 403) {
    super(status === 401 ? "Unauthenticated" : "Forbidden");
  }
}

/** Current user or null. Use in pages that redirect instead of throwing. */
export const getViewer = cache(async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  return session?.user ?? null;
});

/** Any registered, non-banned user. Call at the top of every protected action. */
export async function requireUser() {
  const user = await getViewer();
  if (!user || user.banned) throw new AuthzError(401);
  return user;
}

/** Admin only. Roles can be a comma-separated list. */
export async function requireAdmin() {
  const user = await requireUser();
  if (!user.role?.split(",").includes("admin")) throw new AuthzError(403);
  return user;
}
