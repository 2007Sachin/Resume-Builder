-- Drop existing tables if they exist to start fresh with the new architecture
drop table if exists resumes;
drop table if exists profiles;

-- 1. Create the Master Profile table
create table profiles (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null unique,
  personal_info jsonb default '{}'::jsonb,
  raw_experience jsonb default '[]'::jsonb,
  raw_education jsonb default '[]'::jsonb,
  raw_skills jsonb default '{}'::jsonb,
  is_onboarded boolean default false,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- 2. Create the Resumes (Snapshots) table
create table resumes (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  profile_id uuid references profiles(id) on delete set null,
  target_job_title text,
  target_company text,
  job_description_text text,
  tailored_content jsonb default '{}'::jsonb not null,
  ats_score integer default 0,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- 3. Enable Row Level Security (RLS)
alter table profiles enable row level security;
alter table resumes enable row level security;

-- 4. RLS Policies for Profiles
create policy "Users can view own profile"
  on profiles for select
  using (auth.uid() = user_id);

create policy "Users can insert own profile"
  on profiles for insert
  with check (auth.uid() = user_id);

create policy "Users can update own profile"
  on profiles for update
  using (auth.uid() = user_id);

create policy "Users can delete own profile"
  on profiles for delete
  using (auth.uid() = user_id);

-- 5. RLS Policies for Resumes
create policy "Users can view own resumes"
  on resumes for select
  using (auth.uid() = user_id);

create policy "Users can insert own resumes"
  on resumes for insert
  with check (auth.uid() = user_id);

create policy "Users can update own resumes"
  on resumes for update
  using (auth.uid() = user_id);

create policy "Users can delete own resumes"
  on resumes for delete
  using (auth.uid() = user_id);

-- 6. Trigger to auto-update updated_at for Profiles
create trigger on_profile_updated
  before update on profiles
  for each row
  execute procedure handle_updated_at();

-- 7. Trigger to auto-update updated_at for Resumes
create trigger on_resume_snapshot_updated
  before update on resumes
  for each row
  execute procedure handle_updated_at();
