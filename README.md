# Exam Repository — Phase 1 skeleton

Schema, auth config, locale routing (`/id` default, `/ar` RTL), fonts and
colour tokens. No feature pages yet. **Not yet installed or compiled** — the
files were written without network access, so run the checks at the bottom.

## Setup

```bash
npx create-next-app@latest exam-repository --ts --tailwind --eslint --app --src-dir --import-alias "@/*"
cd exam-repository
```

1. Copy this folder over the new project. Overwrite `src/app/globals.css`, and
   **delete** the generated `src/app/layout.tsx` and `src/app/page.tsx`
   (`src/app/[locale]/` replaces them).
2. Install with exact versions and commit the lockfile:
   ```bash
   npm i --save-exact better-auth drizzle-orm postgres
   npm i -D --save-exact drizzle-kit
   ```
3. `cp .env.example .env.local` and fill it in (also put `DATABASE_URL` in `.env`
   if the Better Auth CLI cannot see `.env.local`).
4. Generate the Better Auth tables (never hand-write them). Create an empty
   `src/db/auth-schema.ts` first if the CLI cannot load `auth.ts` without it:
   ```bash
   npx auth@latest generate --help      # confirm the output flag
   npx auth@latest generate             # output must be src/db/auth-schema.ts
   ```
5. Migrate with version-controlled migrations (not `push`):
   ```bash
   npx drizzle-kit generate
   npx drizzle-kit migrate
   ```
6. Run `sql/enable-rls.sql` in the Supabase SQL editor (re-run after adding
   tables), then check Supabase's security advisor.
7. Register an account, then promote the first admin:
   ```bash
   npx auth@latest create-admin --help
   ```
8. `npm run dev` and open `/` (redirects to `/id`), then `/ar`.

## Decisions baked in

- No email verification and no email provider; any registered user is a user.
- One `exams` table holds the whole lifecycle; only `APPROVED` is public.
- Better Auth ids are `text`; app tables use `uuid`.
- Rate limits live in Postgres (`rateLimit` table). They apply to client
  requests, so sign-in/sign-up must be called from the client.
- Admin: `requireUser()` / `requireAdmin()` in `src/lib/session.ts`; call one at
  the top of every server action and route handler.

## Check after installing

- `npx tsc --noEmit` and `npm run lint` pass.
- `src/db/auth-schema.ts` exports `user` (schema.ts imports it).
- `/ar` shows RTL layout and Noto Naskh Arabic; `/id` shows Inter.
- Dark mode (OS setting) switches the tokens.
- Registering twice quickly past the limit returns HTTP 429.
