import Link from "next/link";
import { Inter, Noto_Naskh_Arabic } from "next/font/google";
import { SiteNav } from "@/components/site-nav";
import { dir, getDictionary, locales, resolveLocale } from "@/lib/i18n";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const naskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  variable: "--font-naskh",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);

  return (
    <html lang={locale} dir={dir(locale)} className={`${inter.variable} ${naskh.variable}`}>
      <body className="min-h-dvh">
        <header className="border-b border-line">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
            <Link href={`/${locale}`} className="font-semibold">
              {t.siteName}
            </Link>
            <SiteNav locale={locale} nav={t.nav} language={t.language} />
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}

