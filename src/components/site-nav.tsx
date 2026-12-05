"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { locales, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/i18n/id";

// Client component so the layout (and public pages) can stay static.
// Trade-off: the auth links appear after the session loads in the browser.
export function SiteNav({
  locale,
  nav,
  language,
}: {
  locale: Locale;
  nav: Dictionary["nav"];
  language: Dictionary["language"];
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const rest = pathname.split("/").slice(2).join("/");

  async function logout() {
    await authClient.signOut();
    router.push(`/${locale}`);
    router.refresh();
  }

  return (
    <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
      {locales.map((l) => (
        <Link
          key={l}
          href={`/${l}${rest ? `/${rest}` : ""}`}
          hrefLang={l}
          aria-label={language.label}
          aria-current={l === locale ? "true" : undefined}
          className={l === locale ? "font-semibold" : "text-link underline"}
        >
          {language[l]}
        </Link>
      ))}
      {!isPending &&
        (session ? (
          <>
            <Link href={`/${locale}/dashboard`} className="text-link underline">
              {nav.dashboard}
            </Link>
            <button onClick={logout} className="text-link underline">
              {nav.logout}
            </button>
          </>
        ) : (
          <>
            <Link href={`/${locale}/login`} className="text-link underline">
              {nav.login}
            </Link>
            <Link
              href={`/${locale}/register`}
              className="rounded-md bg-accent px-3 py-1.5 font-medium text-on-accent"
            >
              {nav.register}
            </Link>
          </>
        ))}
    </nav>
  );
}
