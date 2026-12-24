-- Run against a scratch Postgres, never the live project:
--   psql -v ON_ERROR_STOP=1 -f supabase/tests/rls.sql
create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
create schema auth; grant usage on schema auth to authenticated, anon;
create table auth.users (id uuid primary key, email text);
create function auth.uid() returns uuid language sql stable as
  $$ select nullif(current_setting('request.uid', true), '')::uuid $$;
alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
\ir ../migrations/0001_mentoring.sql
\ir ../migrations/0002_mentee_portal.sql
\ir ../migrations/0003_course_progress.sql
\ir ../migrations/0004_reminders.sql

insert into auth.users (id) values
 ('00000000-0000-0000-0000-00000000000a'),('00000000-0000-0000-0000-00000000000b'),
 ('00000000-0000-0000-0000-00000000000c'),('00000000-0000-0000-0000-00000000000d');
insert into mentors values ('00000000-0000-0000-0000-00000000000a','Mentor A'),('00000000-0000-0000-0000-00000000000b','Mentor B');
insert into mentees (id,mentor_id,user_id,full_name,start_date) values
 ('10000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-00000000000a','00000000-0000-0000-0000-00000000000c','One','2026-12-01'),
 ('10000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-00000000000b',null,'Two','2026-12-01');
insert into goals (mentee_id,title) select id,'g' from mentees;
insert into sessions (mentee_id,session_date) select id,'2026-12-01' from mentees;
insert into scores select id,'Career','baseline',4 from mentees;
insert into private_notes (mentee_id,body) select id,'n' from mentees;
insert into checkins (mentee_id,went_well) select id,'w' from mentees;
update sessions set action='a';

create function pg_temp.expect(label text, got bigint, want bigint) returns void language plpgsql as $$
begin if got is distinct from want then raise exception 'FAIL %: got %, want %', label, got, want; end if;
raise notice 'ok   %', label; end $$;
create function pg_temp.denied(label text, q text) returns void language plpgsql as $$
begin
  begin execute q; exception when insufficient_privilege or foreign_key_violation then raise notice 'ok   %', label; return; end;
  raise exception 'FAIL %: was allowed', label;
end $$;
grant execute on all functions in schema pg_temp to anon, authenticated, service_role;

set role authenticated;
set request.uid = '00000000-0000-0000-0000-00000000000a';
select pg_temp.expect('mentor A sees only own mentee', (select count(*) from mentees), 1);
select pg_temp.expect('mentor A sees only own notes', (select count(*) from private_notes), 1);
select pg_temp.expect('mentor A sees only own goals', (select count(*) from goals), 1);
with u as (update mentees set focus='x' where full_name='Two' returning 1) select pg_temp.expect('mentor A cannot edit B''s mentee', (select count(*) from u), 0);
with u as (update mentees set focus='x' where full_name='One' returning 1) select pg_temp.expect('mentor A can edit own mentee', (select count(*) from u), 1);
select pg_temp.denied('mentor A cannot add a goal to B''s mentee', $q$insert into goals(mentee_id,title) values ('10000000-0000-0000-0000-000000000002','x')$q$);
select pg_temp.denied('mentor A cannot move own goal to B''s mentee', $q$update goals set mentee_id='10000000-0000-0000-0000-000000000002'$q$);
select pg_temp.denied('mentor A cannot create under mentor B', $q$insert into mentees(mentor_id,full_name,start_date) values ('00000000-0000-0000-0000-00000000000b','x','2026-01-01')$q$);
select pg_temp.denied('mentor cannot link a login', $q$update mentees set user_id='00000000-0000-0000-0000-00000000000d'$q$);

set request.uid = '00000000-0000-0000-0000-00000000000c';
select pg_temp.expect('mentee sees own record', (select count(*) from mentees), 1);
select pg_temp.expect('mentee sees own goals', (select count(*) from goals), 1);
select pg_temp.expect('mentee cannot see private notes', (select count(*) from private_notes), 0);
with u as (update goals set score=2 returning 1) select pg_temp.expect('mentee cannot change scores', (select count(*) from u), 0);
with u as (delete from mentees returning 1) select pg_temp.expect('mentee cannot delete record', (select count(*) from u), 0);

set request.uid = '00000000-0000-0000-0000-00000000000d';
select pg_temp.expect('stranger sees nothing', (select count(*) from mentees)+(select count(*) from goals)+(select count(*) from sessions)+(select count(*) from scores)+(select count(*) from private_notes)+(select count(*) from mentors), 0);
select pg_temp.denied('stranger cannot become a mentor', $q$insert into mentors values ('00000000-0000-0000-0000-00000000000d','x')$q$);
select pg_temp.denied('stranger cannot create a mentee', $q$insert into mentees(mentor_id,full_name,start_date) values ('00000000-0000-0000-0000-00000000000d','x','2026-01-01')$q$);
reset role; set role anon; set request.uid = '';
select pg_temp.denied('signed-out visitor cannot read', 'select * from mentees');

-- Mentee portal
reset role; set role authenticated; set request.uid = '00000000-0000-0000-0000-00000000000c';
insert into checkins (mentee_id,went_well) values ('10000000-0000-0000-0000-000000000001','mine');
select pg_temp.expect('mentee sees only own check-ins', (select count(*) from checkins), 2);
select pg_temp.denied('mentee cannot send a check-in as someone else', $q$insert into checkins(mentee_id,went_well) values ('10000000-0000-0000-0000-000000000002','x')$q$);
select pg_temp.denied('mentee cannot fake a read receipt', $q$insert into checkins(mentee_id,went_well,seen_at) values ('10000000-0000-0000-0000-000000000001','x',now())$q$);
with u as (update checkins set seen_at=now() returning 1) select pg_temp.expect('mentee cannot mark check-ins read', (select count(*) from u), 0);
with u as (update sessions set topic='x' returning 1) select pg_temp.expect('mentee cannot edit sessions directly', (select count(*) from u), 0);
select pg_temp.expect('mentee can tick own action', (select set_action_done(id,true)::int from sessions limit 1)::bigint, 1);
select pg_temp.denied('mentee cannot look up logins', $q$select login_id_for_email('a@b.c')$q$);
select pg_temp.denied('mentee cannot link logins', $q$select link_mentee_login('10000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-00000000000c')$q$);
set request.uid = '00000000-0000-0000-0000-00000000000a';
select pg_temp.expect('mentor sees own mentee check-ins only', (select count(*) from checkins), 2);
with u as (update checkins set seen_at=now() returning 1) select pg_temp.expect('mentor can mark them read', (select count(*) from u), 2);
select pg_temp.denied('mentor cannot rewrite a check-in', $q$update checkins set went_well='x'$q$);
select pg_temp.denied('mentor cannot write a check-in', $q$insert into checkins(mentee_id,went_well) values ('10000000-0000-0000-0000-000000000001','x')$q$);
set request.uid = '00000000-0000-0000-0000-00000000000d';
select pg_temp.expect('stranger sees no check-ins', (select count(*) from checkins), 0);
reset role;
select set_config('test.s', (select id::text from sessions where mentee_id='10000000-0000-0000-0000-000000000002'), false);
set role authenticated; set request.uid = '00000000-0000-0000-0000-00000000000c';
select pg_temp.expect('mentee cannot tick someone else''s action', set_action_done(current_setting('test.s')::uuid, true)::int::bigint, 0);
reset role; set role anon; set request.uid = '';
select pg_temp.denied('signed-out visitor cannot tick actions', $q$select set_action_done(gen_random_uuid(), true)$q$);
reset role; set role service_role;
select pg_temp.expect('a mentor login cannot be linked as a mentee', (link_mentee_login('10000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-00000000000a')='is_mentor')::int::bigint, 1);
select pg_temp.expect('one login cannot open two records', (link_mentee_login('10000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-00000000000c')='taken')::int::bigint, 1);
select pg_temp.expect('a new login links', (link_mentee_login('10000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-00000000000d')='ok')::int::bigint, 1);

-- Course progress
reset role;
delete from mentees where full_name='Two';
insert into mentees (id,mentor_id,user_id,full_name,start_date) values
 ('10000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-00000000000b','00000000-0000-0000-0000-00000000000d','Two','2026-12-01');
insert into lesson_progress (mentee_id,course_id,lesson_id) values ('10000000-0000-0000-0000-000000000002','c','l');
set role authenticated; set request.uid = '00000000-0000-0000-0000-00000000000c';
insert into lesson_progress (mentee_id,course_id,lesson_id) values ('10000000-0000-0000-0000-000000000001','c','l1'),('10000000-0000-0000-0000-000000000001','c','l2');
insert into lesson_progress (mentee_id,course_id,lesson_id) values ('10000000-0000-0000-0000-000000000001','c','l1') on conflict do nothing;
select pg_temp.expect('mentee sees only own lessons', (select count(*) from lesson_progress), 2);
select pg_temp.expect('mentee sees only own course totals', (select sum(cardinality(lesson_ids)) from course_progress)::bigint, 2);
select pg_temp.denied('mentee cannot mark a lesson for someone else', $q$insert into lesson_progress(mentee_id,course_id,lesson_id) values ('10000000-0000-0000-0000-000000000002','c','x')$q$);
select pg_temp.denied('mentee cannot backdate a lesson', $q$insert into lesson_progress(mentee_id,course_id,lesson_id,completed_at) values ('10000000-0000-0000-0000-000000000001','c','x','2020-01-01')$q$);
with u as (delete from lesson_progress where lesson_id in ('l','l2') returning 1) select pg_temp.expect('mentee can unmark only own lessons', (select count(*) from u), 1);
set request.uid = '00000000-0000-0000-0000-00000000000a';
select pg_temp.expect('mentor sees own mentee course totals only', (select count(*) from course_progress), 1);
select pg_temp.denied('mentor cannot mark a lesson', $q$insert into lesson_progress(mentee_id,course_id,lesson_id) values ('10000000-0000-0000-0000-000000000001','c','x')$q$);
with u as (delete from lesson_progress returning 1) select pg_temp.expect('mentor cannot unmark a lesson', (select count(*) from u), 0);
reset role; set role authenticated; set request.uid = '00000000-0000-0000-0000-00000000000e';
select pg_temp.expect('stranger sees no lessons', (select count(*) from lesson_progress)+(select count(*) from course_progress), 0);
reset role; set role anon; set request.uid = '';
select pg_temp.denied('signed-out visitor cannot read lessons', 'select * from lesson_progress');
select pg_temp.denied('signed-out visitor cannot read course totals', 'select * from course_progress');
reset role; delete from mentees;
select pg_temp.expect('deleting a mentee deletes their lessons', (select count(*) from lesson_progress), 0);

-- Reminders
insert into mentees (id,mentor_id,user_id,full_name,start_date) values
 ('10000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-00000000000a','00000000-0000-0000-0000-00000000000c','One','2026-12-01'),
 ('10000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-00000000000b','00000000-0000-0000-0000-00000000000d','Two','2026-12-01');
select pg_temp.expect('reminders start off for every mentor', (select count(*) from mentors where reminders_on), 0);
set role authenticated; set request.uid = '00000000-0000-0000-0000-00000000000a';
with u as (update mentors set reminders_on=true returning 1) select pg_temp.expect('mentor turns on only their own switch', (select count(*) from u), 1);
select pg_temp.denied('mentor cannot change anything else on their row', $q$update mentors set full_name='x'$q$);
select pg_temp.denied('mentor cannot override a mentee''s choice', $q$update mentees set reminders_on=true$q$);
select pg_temp.denied('mentor cannot read the email log', 'select * from email_log');
set request.uid = '00000000-0000-0000-0000-00000000000c';
select pg_temp.expect('mentee can turn off their reminders', set_my_reminders(false)::int::bigint, 1);
with u as (update mentors set reminders_on=true returning 1) select pg_temp.expect('mentee cannot flip a mentor''s switch', (select count(*) from u), 0);
set request.uid = '00000000-0000-0000-0000-00000000000e';
select pg_temp.expect('stranger changes nothing', set_my_reminders(false)::int::bigint, 0);
reset role; set role anon; set request.uid = '';
select pg_temp.denied('signed-out visitor cannot change reminders', 'select set_my_reminders(false)');
reset role;
select pg_temp.expect('only that mentee''s choice changed', (select count(*) from mentees where not reminders_on), 1);
select pg_temp.expect('only that mentor''s switch changed', (select count(*) from mentors where reminders_on), 1);
set role service_role;
insert into email_log(key) values ('k');
with u as (update mentors set email_problem_at=now() returning 1) select pg_temp.expect('the function can flag a failed email', (select count(*) from u), 2);
