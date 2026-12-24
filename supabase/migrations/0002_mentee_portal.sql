-- Mentee portal: check-ins, ticking off agreed actions, and linking a login.

create table public.checkins (
  id uuid primary key default gen_random_uuid(),
  mentee_id uuid not null references public.mentees (id) on delete cascade,
  went_well text not null default '' check (length(went_well) <= 1000),
  stuck_on text not null default '' check (length(stuck_on) <= 1000),
  created_at timestamptz not null default now(),
  seen_at timestamptz,
  check (length(btrim(went_well)) + length(btrim(stuck_on)) > 0)
);
create index on public.checkins (mentee_id, created_at);

alter table public.checkins enable row level security;
revoke all on public.checkins from anon, authenticated;
grant select on public.checkins to authenticated;
grant insert (id, mentee_id, went_well, stuck_on) on public.checkins to authenticated;
grant update (seen_at) on public.checkins to authenticated;

create policy "mentor reads check-ins" on public.checkins for select to authenticated
  using (mentee_id in (select id from public.mentees where mentor_id = (select auth.uid())));
create policy "mentor marks check-ins read" on public.checkins for update to authenticated
  using (mentee_id in (select id from public.mentees where mentor_id = (select auth.uid())))
  with check (mentee_id in (select id from public.mentees where mentor_id = (select auth.uid())));
create policy "mentee reads own check-ins" on public.checkins for select to authenticated
  using (mentee_id in (select id from public.mentees where user_id = (select auth.uid())));
create policy "mentee sends own check-ins" on public.checkins for insert to authenticated
  with check (mentee_id in (select id from public.mentees where user_id = (select auth.uid())));

-- A mentee may change one thing about a session: whether their action is done.
create function public.set_action_done(p_session uuid, p_done boolean) returns boolean
language sql security definer set search_path = '' as $$
  with u as (
    update public.sessions s set action_done = p_done
    from public.mentees m
    where s.id = p_session and s.action <> '' and m.id = s.mentee_id and m.user_id = auth.uid()
    returning 1
  ) select exists (select 1 from u);
$$;
revoke all on function public.set_action_done(uuid, boolean) from public, anon;
grant execute on function public.set_action_done(uuid, boolean) to authenticated;

-- Used only by the mentee-access function, never by a signed-in person.
create function public.login_id_for_email(p_email text) returns uuid
language sql security definer set search_path = '' as $$
  select id from auth.users where lower(email) = lower(p_email) limit 1;
$$;
create function public.link_mentee_login(p_mentee uuid, p_user uuid) returns text
language plpgsql security definer set search_path = '' as $$
begin
  if exists (select 1 from public.mentors where user_id = p_user) then return 'is_mentor'; end if;
  if exists (select 1 from public.mentees where user_id = p_user and id <> p_mentee) then return 'taken'; end if;
  update public.mentees set user_id = p_user where id = p_mentee and (user_id is null or user_id = p_user);
  return case when found then 'ok' else 'missing' end;
end $$;
revoke all on function public.login_id_for_email(text), public.link_mentee_login(uuid, uuid) from public, anon, authenticated;
grant execute on function public.login_id_for_email(text), public.link_mentee_login(uuid, uuid) to service_role;
