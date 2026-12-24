-- Run against a scratch Postgres, never the live project:
--   psql -v ON_ERROR_STOP=1 -f supabase/tests/rls.sql
create role anon nologin; create role authenticated nologin;
create schema auth; grant usage on schema auth to authenticated, anon;
create table auth.users (id uuid primary key);
create function auth.uid() returns uuid language sql stable as
  $$ select nullif(current_setting('request.uid', true), '')::uuid $$;
alter default privileges in schema public grant all on tables to anon, authenticated;
\ir ../migrations/0001_mentoring.sql

insert into auth.users values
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

create function pg_temp.expect(label text, got bigint, want bigint) returns void language plpgsql as $$
begin if got is distinct from want then raise exception 'FAIL %: got %, want %', label, got, want; end if;
raise notice 'ok   %', label; end $$;
create function pg_temp.denied(label text, q text) returns void language plpgsql as $$
begin
  begin execute q; exception when insufficient_privilege or foreign_key_violation then raise notice 'ok   %', label; return; end;
  raise exception 'FAIL %: was allowed', label;
end $$;
grant execute on all functions in schema pg_temp to anon, authenticated;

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
