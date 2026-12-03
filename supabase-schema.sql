-- Run this in Supabase Dashboard > SQL Editor.
create table if not exists public.portfolio_content (
  id integer primary key check (id = 1),
  content jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.portfolio_content enable row level security;

-- Visitors can read the public portfolio content.
drop policy if exists "Public can read portfolio" on public.portfolio_content;
create policy "Public can read portfolio"
on public.portfolio_content for select
using (true);

-- Only the configured administrator email can create or update the content.
drop policy if exists "Admin can insert portfolio" on public.portfolio_content;
create policy "Admin can insert portfolio"
on public.portfolio_content for insert
with check ((auth.jwt() ->> 'email') = 'nourmohammadiamirreza2006@gmail.com');

drop policy if exists "Admin can update portfolio" on public.portfolio_content;
create policy "Admin can update portfolio"
on public.portfolio_content for update
using ((auth.jwt() ->> 'email') = 'nourmohammadiamirreza2006@gmail.com')
with check ((auth.jwt() ->> 'email') = 'nourmohammadiamirreza2006@gmail.com');

-- No public insert/update/delete policies are created.
