-- Academy lessons a mentee has finished. The mentee writes these; their mentor can only read them.

create table public.lesson_progress (
  mentee_id uuid not null references public.mentees (id) on delete cascade,
  course_id text not null check (length(course_id) between 1 and 100),
  lesson_id text not null check (length(lesson_id) between 1 and 200),
  completed_at timestamptz not null default now(),
  primary key (mentee_id, course_id, lesson_id)
);

alter table public.lesson_progress enable row level security;
revoke all on public.lesson_progress from anon, authenticated;
grant select, delete on public.lesson_progress to authenticated;
grant insert (mentee_id, course_id, lesson_id) on public.lesson_progress to authenticated;

create policy "mentor reads lesson progress" on public.lesson_progress for select to authenticated
  using (mentee_id in (select id from public.mentees where mentor_id = (select auth.uid())));
create policy "mentee reads own lesson progress" on public.lesson_progress for select to authenticated
  using (mentee_id in (select id from public.mentees where user_id = (select auth.uid())));
create policy "mentee marks own lessons" on public.lesson_progress for insert to authenticated
  with check (mentee_id in (select id from public.mentees where user_id = (select auth.uid())));
create policy "mentee unmarks own lessons" on public.lesson_progress for delete to authenticated
  using (mentee_id in (select id from public.mentees where user_id = (select auth.uid())));

-- One row per person per course, so a busy roster stays under the API's 1,000-row limit.
-- security_invoker keeps the rules above in force for whoever is asking.
create view public.course_progress with (security_invoker = true) as
  select mentee_id, course_id, array_agg(lesson_id order by completed_at) as lesson_ids, max(completed_at) as last_at
  from public.lesson_progress group by mentee_id, course_id;
revoke all on public.course_progress from anon, authenticated;
grant select on public.course_progress to authenticated;
