-- Run after every migration that adds tables. Idempotent.
-- The app connects as a server role and bypasses RLS; this closes the
-- Supabase Data API (anon / authenticated keys) for every table.
do $$
declare t record;
begin
  for t in select tablename from pg_tables where schemaname = 'public' loop
    execute format('alter table public.%I enable row level security', t.tablename);
  end loop;
end $$;

revoke all on all tables in schema public from anon, authenticated;
alter default privileges in schema public revoke all on tables from anon, authenticated;
