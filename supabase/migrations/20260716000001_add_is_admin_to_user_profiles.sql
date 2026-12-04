-- Add admin flag; all existing users default to non-admin
alter table public.user_profiles
  add column if not exists is_admin boolean not null default false;
