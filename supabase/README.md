# Mentoring database

`migrations/0001_mentoring.sql` creates the tables and access rules for `/mentoring` in the Academy.
`tests/rls.sql` proves the access rules on a scratch Postgres. Never run it on the live project.

The Academy needs two settings in Vercel: `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
Without them, previews show invented people and the public site says mentoring isn't open yet.

This repository is public. Never commit real mentee names, notes, or exports.

## Mentee portal: release order

1. Apply `migrations/0002_mentee_portal.sql`.
2. Deploy `functions/mentee-access` with JWT checking on. It turns a mentee's sign-in on or off.
3. Merge and wait for the Academy to deploy.
4. Point Supabase email at the foundation's own sending domain, then change the magic link
   template's link to `{{ .RedirectTo }}?token_hash={{ .TokenHash }}` so links open in any browser.
   Do this after step 3: the older site can't read that link.

`npx tsx supabase/tests/access.test.mts` tests the access rules.

## Course progress: release order

1. Apply `migrations/0003_course_progress.sql`. It only adds a table and a view, so the older site keeps working.
2. Merge and wait for the Academy to deploy. The mentoring pages read the new view, so never deploy them first.

## Reminders: release order

1. Apply `migrations/0004_reminders.sql`. Every mentor's switch starts off.
2. Deploy `functions/reminders` with JWT checking off (it checks each caller itself). It shares
   `academy/lib/mentoring/{emails,logic,types}.ts`, so redeploy it when those change.
3. In Supabase, add the secret `GMAIL_APP_PASSWORD` under Edge Functions. Never put it in this repository.
4. Merge and wait for the Academy to deploy. Then use "Send me a sample" on the dashboard.
5. Apply `migrations/0005_reminder_schedule.sql` to start the twice-daily run.
6. The mentor turns reminders on.

`npx tsx supabase/tests/reminders.test.mts` tests who gets what and when.
