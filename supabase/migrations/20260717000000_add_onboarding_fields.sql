-- Add onboarding fields to user_profiles
alter table public.user_profiles
  add column if not exists onboarding_completed boolean not null default false,
  add column if not exists student_type         text,
  add column if not exists college_goal         text,
  add column if not exists gpa                  numeric(3,2),
  add column if not exists sat_score            integer,
  add column if not exists act_score            integer,
  add column if not exists extracurriculars     jsonb not null default '[]'::jsonb;
