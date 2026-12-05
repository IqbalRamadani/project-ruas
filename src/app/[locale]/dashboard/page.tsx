import type { Metadata } from "next";
import { getDictionary, resolveLocale } from "@/lib/i18n";
import { pageUser } from "@/lib/session";

export const metadata: Metadata = { robots: { index: false } };
// Depends on who is signed in, so there is no static shell to prerender.
export const instant = false;

// Placeholder: proves the guard works. Real dashboard comes with Phase 4.
export default async function DashboardPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const user = await pageUser(locale);
  const t = getDictionary(locale).dashboard;

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold">{t.title}</h1>
      <p className="mt-3 text-muted">
        {t.signedInAs} {user.name} (<span dir="ltr">{user.email}</span>)
      </p>
    </main>
  );
}
