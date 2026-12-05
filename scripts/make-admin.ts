// Promote an existing account to admin. Run by hand, with database access:
//   npx tsx --env-file=.env.local scripts/make-admin.ts someone@example.com
// Safe to re-run. It is not part of the deployed app and has no HTTP entry point.
import { eq } from "drizzle-orm";
import { db } from "../src/db";
import { user } from "../src/db/auth-schema";
import { auditLogs } from "../src/db/schema";

async function main() {
  const email = process.argv[2]?.trim().toLowerCase();
  if (!email) {
    console.error("Usage: tsx scripts/make-admin.ts <email>");
    process.exit(1);
  }

  const result = await db.transaction(async (tx) => {
    const [target] = await tx.select().from(user).where(eq(user.email, email));
    if (!target) return "missing" as const;
    if (target.role?.split(",").includes("admin")) return "already" as const;

    await tx.update(user).set({ role: "admin" }).where(eq(user.id, target.id));
    await tx.insert(auditLogs).values({
      actorId: null, // bootstrap runs outside any signed-in session
      action: "bootstrap.promote_admin",
      entity: "user",
      entityId: target.id,
      before: { role: target.role },
      after: { role: "admin" },
    });
    return "promoted" as const;
  });

  const messages = {
    missing: `No account with email ${email}. Register it on the site first.`,
    already: `${email} is already an admin. Nothing changed.`,
    promoted: `${email} is now an admin. Sign out and in again to refresh the session.`,
  };
  console.log(messages[result]);
  process.exit(result === "missing" ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
