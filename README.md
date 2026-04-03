# Todo App

A full-stack todo application built with Next.js and Supabase.

## Prerequisites

- Node.js 18+
- A Supabase project with the following setup:

**SQL to run in the Supabase SQL editor:**

```sql
create table todos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  is_complete boolean not null default false,
  created_at timestamptz not null default now()
);

alter table todos enable row level security;

create policy "Users manage own todos" on todos
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
```

Enable **Email/Password** sign-in under Authentication > Providers in the Supabase dashboard.

## Setup

1. Copy your Supabase project URL and anon key into `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

2. Install dependencies:

```bash
npm install
```

## Running

```bash
npm run dev
```

Open http://localhost:3000.

## Testing

```bash
npm test          # unit tests
npm run test:e2e  # end-to-end tests (requires dev server and Supabase credentials)
```
