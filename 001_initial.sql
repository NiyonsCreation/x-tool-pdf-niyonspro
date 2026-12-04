-- Apply in Supabase SQL Editor. Never expose service_role keys in the browser.
create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text,
 role text not null default 'user' check (role in ('user','admin')),
 created_at timestamptz not null default now()
);
create table if not exists public.usage_events (
 id bigint generated always as identity primary key,
 user_id uuid references auth.users(id) on delete cascade,
 guest_id text,
 tool_id text not null,
 created_at timestamptz not null default now(),
 check ((user_id is not null) or (guest_id is not null))
);
alter table public.profiles enable row level security;
alter table public.usage_events enable row level security;
create policy "Users read own profile" on public.profiles for select using (auth.uid()=id);
-- Profile updates are intentionally disabled in this starter so users cannot self-promote role=admin.
create policy "Users read own usage" on public.usage_events for select using (auth.uid()=user_id);
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$
begin insert into public.profiles(id,display_name) values(new.id,coalesce(new.raw_user_meta_data->>'full_name','')); return new; end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();
-- Admin role must be granted manually by trusted project owner, never from client-side profile updates.
