-- Runs the reminders function twice a day. The second run retries anything that failed.
-- 14:00 and 17:00 UTC: 9 AM and noon in New York in winter, 10 AM and 1 PM in summer.
create extension if not exists pg_cron;
create extension if not exists pg_net with schema extensions;

-- A random password shared by the schedule and the function. Made here; nobody handles it.
select vault.create_secret(encode(extensions.gen_random_bytes(32), 'hex'), 'reminders_cron_secret');

create function public.is_reminders_secret(p_secret text) returns boolean
language sql security definer set search_path = '' as $$
  select exists (select 1 from vault.decrypted_secrets where name = 'reminders_cron_secret' and decrypted_secret = p_secret);
$$;
revoke all on function public.is_reminders_secret(text) from public, anon, authenticated;
grant execute on function public.is_reminders_secret(text) to service_role;

select cron.schedule('session-reminders', '0 14,17 * * *', $$
  select net.http_post(
    url := 'https://rzfoyknwhmyexupyjkks.supabase.co/functions/v1/reminders',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-reminders-secret',
      (select decrypted_secret from vault.decrypted_secrets where name = 'reminders_cron_secret')),
    body := '{}'::jsonb,
    timeout_milliseconds := 120000);
$$);
