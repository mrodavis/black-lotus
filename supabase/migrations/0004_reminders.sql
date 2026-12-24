-- Session reminders. Nothing sends until a mentor turns their own switch on.

alter table public.sessions add column session_time time; -- New York time; optional
alter table public.mentees add column reminders_on boolean not null default true; -- the mentee's own choice
alter table public.mentors add column reminders_on boolean not null default false; -- the master switch
alter table public.mentors add column email_problem_at timestamptz; -- set when an email fails, cleared when one works

grant update (reminders_on) on public.mentors to authenticated;
create policy "mentor sets own reminders" on public.mentors for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- A mentee may change one thing about their record: whether they get reminders.
create function public.set_my_reminders(p_on boolean) returns boolean
language sql security definer set search_path = '' as $$
  with u as (update public.mentees set reminders_on = p_on where user_id = auth.uid() returning 1)
  select exists (select 1 from u);
$$;
revoke all on function public.set_my_reminders(boolean) from public, anon;
grant execute on function public.set_my_reminders(boolean) to authenticated;

-- One row per email, claimed before it is sent, so a second run can't send it twice.
-- Holds ids and dates only. Closed to everyone but the reminders function.
create table public.email_log (
  key text primary key check (length(key) <= 200),
  sent_at timestamptz not null default now()
);
alter table public.email_log enable row level security;
revoke all on public.email_log from anon, authenticated;

grant select on public.mentees, public.goals, public.sessions, public.scores, public.checkins to service_role;
grant select, update on public.mentors to service_role;
grant select, insert, delete on public.email_log to service_role;
