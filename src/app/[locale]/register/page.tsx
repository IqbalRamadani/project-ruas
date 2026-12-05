import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth-form";
import { getDictionary, resolveLocale } from "@/lib/i18n";
import { getViewer } from "@/lib/session";

export const metadata: Metadata = { robots: { index: false } };
// Depends on who is signed in, so there is no static shell to prerender.
export const instant = false;

export default async function RegisterPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  if (await getViewer()) redirect(`/${locale}/dashboard`);
  const t = getDictionary(locale).auth;

  return (
    <main className="mx-auto max-w-sm px-4 py-10">
      <h1 className="text-2xl font-semibold">{t.registerTitle}</h1>
      <AuthForm mode="register" locale={locale} t={t} />
      <p className="mt-2 text-sm">
        {t.toLogin}{" "}
        <Link href={`/${locale}/login`} className="text-link underline">
          {t.loginTitle}
        </Link>
      </p>
    </main>
  );
}
