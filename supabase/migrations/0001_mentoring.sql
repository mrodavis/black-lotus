-- Black Lotus mentoring: mentees, goals, sessions, growth scores, private notes.
-- Every table is closed by default. A mentor reaches only their own mentees;
-- a mentee (once linked to a login) can read only their own record, and never
-- the mentor's private notes.

create table public.mentors (
  user_id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null check (length(full_name) between 1 and 120),
  created_at timestamptz not null default now()
);

create table public.mentees (
  id uuid primary key default gen_random_uuid(),
  mentor_id uuid not null references public.mentors (user_id) on delete restrict,
  user_id uuid unique references auth.users (id) on delete set null,
  full_name text not null check (length(full_name) between 1 and 120),
  email text check (length(email) <= 254),
  focus text not null default '' check (length(focus) <= 200),
  status text not null default 'intake' check (status in ('intake','active','paused','completed')),
  start_date date not null,
  cadence_days int not null default 14 check (cadence_days between 7 and 60),
  agreement_signed_on date,
  final_review_done boolean not null default false,
  next_plan_written boolean not null default false,
  created_at timestamptz not null default now()
);
create index on public.mentees (mentor_id);

create table public.goals (
  id uuid primary key default gen_random_uuid(),
  mentee_id uuid not null references public.mentees (id) on delete cascade,
  title text not null check (length(title) between 1 and 200),
  is_major boolean not null default false,
  deadline date,
  score int check (score between -2 and 2),
  proof text not null default '' check (length(proof) <= 500),
  created_at timestamptz not null default now()
);
create index on public.goals (mentee_id);

create table public.sessions (
  id uuid primary key default gen_random_uuid(),
  mentee_id uuid not null references public.mentees (id) on delete cascade,
  session_date date not null,
  status text not null default 'scheduled' check (status in ('scheduled','attended','missed','rescheduled')),
  topic text not null default '' check (length(topic) <= 200),
  action text not null default '' check (length(action) <= 300),
  action_due date,
  action_done boolean not null default false,
  created_at timestamptz not null default now()
);
create index on public.sessions (mentee_id, session_date);

create table public.scores (
  mentee_id uuid not null references public.mentees (id) on delete cascade,
  area text not null check (area in ('Career','Skills','Money','Confidence','Network')),
  checkpoint text not null check (checkpoint in ('baseline','day90','final')),
  value int not null check (value between 1 and 10),
  primary key (mentee_id, area, checkpoint)
);

create table public.private_notes (
  id uuid primary key default gen_random_uuid(),
  mentee_id uuid not null references public.mentees (id) on delete cascade,
  body text not null check (length(body) between 1 and 4000),
  created_at timestamptz not null default now()
);
create index on public.private_notes (mentee_id);

alter table public.mentors enable row level security;
alter table public.mentees enable row level security;
alter table public.goals enable row level security;
alter table public.sessions enable row level security;
alter table public.scores enable row level security;
alter table public.private_notes enable row level security;

revoke all on public.mentors, public.mentees, public.goals, public.sessions, public.scores, public.private_notes
  from anon, authenticated;

-- Mentors are added by an administrator in SQL, never through the app.
grant select on public.mentors to authenticated;

-- user_id is left out of both write grants, so nobody can link a login to a
-- mentee record through the app.
grant select, delete on public.mentees to authenticated;
grant insert (id, mentor_id, full_name, email, focus, status, start_date, cadence_days,
  agreement_signed_on, final_review_done, next_plan_written) on public.mentees to authenticated;
grant update (full_name, email, focus, status, start_date, cadence_days,
  agreement_signed_on, final_review_done, next_plan_written) on public.mentees to authenticated;
grant select, insert, update, delete on public.goals, public.sessions, public.scores, public.private_notes to authenticated;

create policy "own mentor row" on public.mentors for select to authenticated
  using (user_id = (select auth.uid()));

create policy "mentor manages own mentees" on public.mentees for all to authenticated
  using (mentor_id = (select auth.uid())) with check (mentor_id = (select auth.uid()));
create policy "mentee reads own record" on public.mentees for select to authenticated
  using (user_id = (select auth.uid()));

do $$
declare t text;
begin
  foreach t in array array['goals','sessions','scores','private_notes'] loop
    execute format($p$create policy "mentor manages own mentees" on public.%I for all to authenticated
      using (mentee_id in (select id from public.mentees where mentor_id = (select auth.uid())))
      with check (mentee_id in (select id from public.mentees where mentor_id = (select auth.uid())))$p$, t);
  end loop;
  foreach t in array array['goals','sessions','scores'] loop
    execute format($p$create policy "mentee reads own record" on public.%I for select to authenticated
      using (mentee_id in (select id from public.mentees where user_id = (select auth.uid())))$p$, t);
  end loop;
end $$;
