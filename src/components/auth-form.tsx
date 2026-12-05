"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";
import { authErrorKey } from "@/lib/auth-errors";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/i18n/id";

const input = "mt-1 block w-full rounded-md border border-line bg-surface px-3 py-2";

// Sign-in and sign-up run from the client on purpose: Better Auth's rate
// limiter does not apply to server-side auth.api calls.
export function AuthForm({
  mode,
  locale,
  t,
}: {
  mode: "login" | "register";
  locale: Locale;
  t: Dictionary["auth"];
}) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    const name = String(form.get("name") ?? "").trim();

    setError(null);
    setPending(true);
    const { error } =
      mode === "login"
        ? await authClient.signIn.email({ email, password })
        : await authClient.signUp.email({ email, password, name });

    if (error) {
      setError(t.errors[authErrorKey(error)]);
      setPending(false);
      return;
    }
    router.push(`/${locale}/dashboard`);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4">
      {mode === "register" && (
        <label className="block">
          {t.name}
          <input name="name" required autoComplete="name" className={input} />
        </label>
      )}
      <label className="block">
        {t.email}
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          dir="ltr"
          className={input}
        />
      </label>
      <label className="block">
        {t.password}
        <input
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          dir="ltr"
          className={input}
        />
        {mode === "register" && <span className="text-sm text-muted">{t.passwordHint}</span>}
      </label>
      {error && (
        <p role="alert" className="font-medium text-danger">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-accent px-4 py-2 font-medium text-on-accent disabled:opacity-60"
      >
        {pending ? t.pending : mode === "login" ? t.loginSubmit : t.registerSubmit}
      </button>
    </form>
  );
}
