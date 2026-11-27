# JobSuit Resume Builder

Write your career history once as a master profile, then generate a resume tailored to each job description, with an AI rewrite for any single bullet.

```mermaid
flowchart LR
    O[3-step onboarding] --> P[(Master profile<br/>experience, skills, education)]
    P --> B[Base resume<br/>3 most recent roles]
    P --> T[Tailor to a job description<br/>Gemini, JSON output]
    T --> E[Editor]
    E --> S[Smart bullet<br/>rewrite with job keywords]
```

## Problem

Tailoring a resume per application is the highest-leverage and most skipped step in a job search: it is slow, and copy-paste edits drift from the truth.

## What it does

- **Master profile:** a 3-step onboarding stores raw experience, skills and education in Supabase.
- **Base resume:** builds a starting resume from the three most recent roles.
- **Tailoring:** sends the profile and a target job description to Gemini, which picks the 3 most relevant roles, rewrites their bullets with the job's keywords, picks the top 8 matching skills and writes a two-line summary, returned as schema-shaped JSON.
- **Smart bullet:** rewrites one bullet at a time with active verbs and target keywords, under 200 characters, with an explicit instruction not to invent facts.

## Tech stack

Next.js (App Router, server actions), React, TypeScript, Tailwind CSS · Zustand · React Hook Form · Supabase (Auth, Postgres) · Google Gemini (`gemini-1.5-flash`)

## Run locally

```bash
npm install
# .env.local
#   NEXT_PUBLIC_SUPABASE_URL=
#   NEXT_PUBLIC_SUPABASE_ANON_KEY=
#   GEMINI_API_KEY=
npm run dev      # http://localhost:3000
```

Create the tables by running `supabase_master_profile.sql` in the Supabase SQL editor.

## Product notes

- Keeping one master profile as the single source of truth means every tailored version is derived from real history, which keeps generated resumes honest.
- Bullet-level rewriting keeps the user in control of each change instead of regenerating the whole document.
- AI calls run in server actions, so the Gemini key never reaches the browser.
