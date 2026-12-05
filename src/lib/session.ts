import { cache } from "react";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { auth } from "./auth";
import { isAdmin } from "./roles";

export class AuthzError extends Error {
  constructor(public status: 401 | 403) {
    super(status === 401 ? "Unauthenticated" : "Forbidden");
  }
}

/** Current user or null. */
export const getViewer = cache(async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  return session?.user ?? null;
});

/** Server actions and route handlers: any signed-in, non-banned user. */
export async function requireUser() {
  const user = await getViewer();
  if (!user || user.banned) throw new AuthzError(401);
  return user;
}

/** Server actions and route handlers: admin only. */
export async function requireAdmin() {
  const user = await requireUser();
  if (!isAdmin(user)) throw new AuthzError(403);
  return user;
}

/** Pages: redirect guests to login. */
export async function pageUser(locale: string) {
  const user = await getViewer();
  if (!user || user.banned) redirect(`/${locale}/login`);
  return user;
}

/** Pages: 404 for non-admins so the admin area is not advertised. */
export async function pageAdmin(locale: string) {
  const user = await pageUser(locale);
  if (!isAdmin(user)) notFound();
  return user;
}
