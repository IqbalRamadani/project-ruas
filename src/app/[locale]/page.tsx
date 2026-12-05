import { getDictionary, resolveLocale } from "@/lib/i18n";

// Placeholder landing page. The real one comes with Phase 3.
export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-semibold">{t.siteName}</h1>
      <p className="mt-3 max-w-prose text-muted">{t.tagline}</p>
    </main>
  );
}
