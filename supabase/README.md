# Mentoring database

`migrations/0001_mentoring.sql` creates the tables and access rules for `/mentoring` in the Academy.
`tests/rls.sql` proves the access rules on a scratch Postgres. Never run it on the live project.

The Academy needs two settings in Vercel: `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
Without them, previews show invented people and the public site says mentoring isn't open yet.

This repository is public. Never commit real mentee names, notes, or exports.
