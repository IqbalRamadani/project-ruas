import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary, resolveLocale } from "@/lib/i18n";
import { pageAdmin } from "@/lib/session";

export const metadata: Metadata = { robots: { index: false } };
// Depends on who is signed in, so there is no static shell to prerender.
export const instant = false;

// Placeholder: the real admin UI comes with Phase 5.
export default async function AdminPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  await pageAdmin(locale);
  const t = getDictionary(locale).admin;

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold">{t.title}</h1>
      <p className="mt-4">
        <Link href={`/${locale}/admin/exams/new`} className="text-link underline">
          {t.newExam}
        </Link>
      </p>
    </main>
  );
}
