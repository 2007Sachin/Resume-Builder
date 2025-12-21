-- Create the resumes table
create table resumes (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  title text default 'Untitled Resume' not null,
  content jsonb default '{}' not null,
  ats_score integer default 0 not null,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Enable Row Level Security
alter table resumes enable row level security;

-- Policy: Users can view their own resumes
create policy "Users can view own resumes"
  on resumes for select
  using (auth.uid() = user_id);

-- Policy: Users can insert their own resumes
create policy "Users can insert own resumes"
  on resumes for insert
  with check (auth.uid() = user_id);

-- Policy: Users can update their own resumes
create policy "Users can update own resumes"
  on resumes for update
  using (auth.uid() = user_id);

-- Policy: Users can delete their own resumes
create policy "Users can delete own resumes"
  on resumes for delete
  using (auth.uid() = user_id);

-- Check for updated_at trigger function functionality
create or replace function handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Trigger to call the function before update
create trigger on_resume_updated
  before update on resumes
  for each row
  execute procedure handle_updated_at();
