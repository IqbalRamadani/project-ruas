import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth-form";
import { getDictionary, resolveLocale } from "@/lib/i18n";
import { getViewer } from "@/lib/session";

export const metadata: Metadata = { robots: { index: false } };
// Depends on who is signed in, so there is no static shell to prerender.
export const instant = false;

export default async function LoginPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  if (await getViewer()) redirect(`/${locale}/dashboard`);
  const t = getDictionary(locale).auth;

  return (
    <main className="mx-auto max-w-sm px-4 py-10">
      <h1 className="text-2xl font-semibold">{t.loginTitle}</h1>
      <AuthForm mode="login" locale={locale} t={t} />
      <p className="mt-4 text-sm text-muted">{t.noReset}</p>
      <p className="mt-2 text-sm">
        {t.toRegister}{" "}
        <Link href={`/${locale}/register`} className="text-link underline">
          {t.registerTitle}
        </Link>
      </p>
    </main>
  );
}
