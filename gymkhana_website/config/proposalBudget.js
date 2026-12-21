// Optional proposal budgets, shared by the create and edit API routes.
// The form sends `budget` as "" (no budget) or a JSON list of
// { label, amount } line items. The total is always worked out here, never
// trusted from the browser.
import { query } from "@/config/db";

const MAX_ITEMS = 50;
const MAX_AMOUNT = 1_000_000_000;

export function parseBudget(raw) {
  if (raw == null || raw === "" || raw === "null") return { ok: true, items: null, total: null };
  let list;
  try {
    list = JSON.parse(String(raw));
  } catch {
    return { ok: false, message: "The budget could not be read. Please check the items and try again." };
  }
  if (!Array.isArray(list) || list.length === 0) {
    return { ok: false, message: "Add at least one budget item, or choose 'No budget needed'." };
  }
  if (list.length > MAX_ITEMS) return { ok: false, message: `A budget can have at most ${MAX_ITEMS} items.` };

  const items = [];
  for (const [i, row] of list.entries()) {
    const label = String(row?.label ?? "").trim().slice(0, 120);
    const amount = Math.round(Number(row?.amount) * 100) / 100;
    if (!label) return { ok: false, message: `Budget item ${i + 1} needs a name.` };
    if (!Number.isFinite(amount) || amount <= 0 || amount > MAX_AMOUNT) {
      return { ok: false, message: `Budget item ${i + 1} needs an amount above zero.` };
    }
    items.push({ label, amount });
  }
  const total = Math.round(items.reduce((sum, it) => sum + it.amount, 0) * 100) / 100;
  return { ok: true, items, total };
}

// True once db/migrations/20261220_add_proposal_budget.sql has been run.
export async function budgetColumnsReady() {
  try {
    await query("SELECT budget_items, budget_total FROM proposals LIMIT 0");
    return true;
  } catch (error) {
    if (error?.code === "42703") return false; // undefined_column
    throw error;
  }
}

export const BUDGET_NOT_READY_MESSAGE =
  "Budgets need a one-time database update first. Run db/migrations/20261220_add_proposal_budget.sql, or submit this proposal with 'No budget needed'.";
