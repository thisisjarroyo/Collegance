-- Create user_profiles table to store per-user display data
create table if not exists public.user_profiles (
  id uuid references auth.users (id) on delete cascade primary key,
  display_name text,
  created_at timestamptz not null default now()
);

alter table public.user_profiles enable row level security;

-- Users can read only their own profile
create policy "users_select_own_profile"
  on public.user_profiles
  for select
  to authenticated
  using (auth.uid() = id);

-- Users can insert only their own profile
create policy "users_insert_own_profile"
  on public.user_profiles
  for insert
  to authenticated
  with check (auth.uid() = id);

-- Users can update only their own profile
create policy "users_update_own_profile"
  on public.user_profiles
  for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);
