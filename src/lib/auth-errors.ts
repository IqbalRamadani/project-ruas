export type AuthErrorKey =
  | "invalid"
  | "exists"
  | "passwordLength"
  | "tooMany"
  | "banned"
  | "generic";

/** Maps a Better Auth client error to a key of the dictionary's auth.errors. */
export function authErrorKey(error: { status?: number; code?: string }): AuthErrorKey {
  const code = error.code ?? "";
  if (error.status === 429) return "tooMany";
  if (code === "BANNED_USER") return "banned";
  if (code.includes("ALREADY_EXISTS")) return "exists";
  if (code === "INVALID_EMAIL_OR_PASSWORD") return "invalid";
  if (code.includes("PASSWORD_TOO")) return "passwordLength";
  return "generic";
}