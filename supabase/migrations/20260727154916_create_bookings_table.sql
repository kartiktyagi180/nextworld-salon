/*
# Create bookings table (single-tenant, no auth)

1. New Tables
- `bookings`
  - `id` (uuid, primary key)
  - `name` (text, not null) — client's full name
  - `phone` (text, not null) — contact number
  - `email` (text, nullable) — optional email
  - `service` (text, not null) — requested service
  - `preferred_date` (date, not null) — requested appointment date
  - `preferred_time` (time, not null) — requested appointment time
  - `message` (text, nullable) — optional notes/requests
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `bookings`.
- Allow anon + authenticated INSERT only (public booking form).
- No public SELECT/UPDATE/DELETE — bookings are private to the salon owner.
*/

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  service text NOT NULL,
  preferred_date date NOT NULL,
  preferred_time time NOT NULL,
  message text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_bookings" ON bookings;
CREATE POLICY "anon_insert_bookings" ON bookings FOR INSERT
TO anon, authenticated WITH CHECK (true);
