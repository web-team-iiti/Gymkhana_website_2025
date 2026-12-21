-- Optional details on public events: venue, start/end time, registration link
-- and results. Every column is nullable, so existing events keep working and
-- the event page only shows what has been filled in.
-- Run once in the Supabase SQL Editor (paste the whole file and press Run).

ALTER TABLE events
  ADD COLUMN IF NOT EXISTS venue                 TEXT,
  ADD COLUMN IF NOT EXISTS start_time            TIME,
  ADD COLUMN IF NOT EXISTS end_time              TIME,
  ADD COLUMN IF NOT EXISTS registration_url      TEXT,
  ADD COLUMN IF NOT EXISTS registration_deadline DATE,
  ADD COLUMN IF NOT EXISTS results               TEXT; -- one line per result, e.g. "Winner: Team Alpha"
