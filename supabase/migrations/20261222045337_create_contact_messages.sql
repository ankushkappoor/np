/*
# Create contact_messages table

1. Purpose
- Stores messages that visitors send through the Contact page form,
  so Ankush can read them later instead of relying only on email links.

2. New Tables
- `contact_messages`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — visitor's name, max 100 characters
  - `email` (text, not null) — visitor's email, max 200 characters
  - `message` (text, not null) — the message body, max 5000 characters
  - `created_at` (timestamp, defaults to now) — when the message was sent
- Check constraints enforce the maximum lengths above at the database level.

3. Security
- RLS is ENABLED on `contact_messages`.
- Visitors (anon) and signed-in users may INSERT messages only.
- There is deliberately NO public SELECT policy: nobody can read other
  visitors' messages through the public API. The owner reads messages
  privately (Supabase dashboard / service role).
- Grants: INSERT restricted to the (name, email, message) columns for
  `anon` + `authenticated`; SELECT/DELETE granted to `service_role` only,
  so server-side code can read messages on the owner's behalf.

4. Notes
- No `user_id` column: the site has no sign-in, messages are public
  submissions, not user-owned rows.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT contact_message_name_length CHECK (char_length(name) <= 100),
  CONSTRAINT contact_message_email_length CHECK (char_length(email) <= 200),
  CONSTRAINT contact_message_message_length CHECK (char_length(message) <= 5000)
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, message) ON contact_messages TO anon, authenticated;
GRANT SELECT, DELETE ON contact_messages TO service_role;

DROP POLICY IF EXISTS "Anyone can send a contact message" ON contact_messages;
CREATE POLICY "Anyone can send a contact message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);
