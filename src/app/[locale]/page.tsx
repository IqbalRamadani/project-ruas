import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, locales } from "@/lib/i18n";

// Placeholder page: proves locale routing, RTL, fonts and tokens work.
export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <nav aria-label={t.language.label} className="flex gap-3 text-sm">
        {locales.map((l) => (
          <Link
            key={l}
            href={`/${l}`}
            hrefLang={l}
            aria-current={l === locale ? "true" : undefined}
            className={l === locale ? "font-semibold text-fg" : "text-link underline"}
          >
            {t.language[l]}
          </Link>
        ))}
      </nav>
      <h1 className="mt-8 text-3xl font-semibold">{t.siteName}</h1>
      <p className="mt-3 max-w-prose text-muted">{t.tagline}</p>
      <button className="mt-6 rounded-md bg-accent px-4 py-2 font-medium text-on-accent">
        {t.nav.login}
      </button>
    </main>
  );
}
