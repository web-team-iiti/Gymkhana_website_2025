-- Optional budgets on proposals.
-- A proposal either has no budget (both columns NULL) or a list of line items
-- with their total. Run this once on the database before using budgets:
--   psql "$DATABASE_URL" -f db/migrations/20261220_add_proposal_budget.sql
-- Proposals without a budget keep working before and after this runs.

ALTER TABLE proposals
  ADD COLUMN IF NOT EXISTS budget_items JSONB,          -- [{ "label": "Venue", "amount": 25000 }, ...]
  ADD COLUMN IF NOT EXISTS budget_total NUMERIC(12, 2); -- sum of the item amounts, in rupees
