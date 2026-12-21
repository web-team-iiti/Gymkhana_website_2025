"use client";
import { useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";
import { FaPlus, FaTrashAlt } from "react-icons/fa";

// Optional budget for a proposal. The author picks "No budget needed" or
// "Needs a budget"; a budget is a list of line items they can add to and
// remove from, with the total worked out as they type.
// value: null for no budget, or an array of { id, label, amount }.

const EASE = [0.22, 1, 0.36, 1];
export const formatINR = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(Number(n) || 0);

let seq = 0;
const newRow = (label = "", amount = "") => ({ id: `b${Date.now()}-${seq++}`, label, amount });

// Turn stored items ({ label, amount }) into editable rows.
export const rowsFromItems = (items) =>
  Array.isArray(items) && items.length ? items.map((it) => newRow(it.label ?? "", String(it.amount ?? ""))) : null;

// What the form sends: "" for no budget, else JSON of { label, amount }.
export const serializeBudget = (rows) =>
  rows ? JSON.stringify(rows.map((r) => ({ label: r.label.trim(), amount: Number(r.amount) }))) : "";

// Returns an error message, or "" when the budget is fine to send.
export function checkBudget(rows) {
  if (!rows) return "";
  if (rows.length === 0) return "Add at least one budget item, or choose 'No budget needed'.";
  for (const [i, r] of rows.entries()) {
    if (!r.label.trim()) return `Budget item ${i + 1} needs a name.`;
    if (!(Number(r.amount) > 0)) return `Budget item ${i + 1} needs an amount above zero.`;
  }
  return "";
}

export default function ProposalBudget({ value, onChange }) {
  const reduce = useReducedMotion();
  const remembered = useRef(value);
  const needs = value !== null;
  const rows = value || [];
  const total = rows.reduce((sum, r) => sum + (Number(r.amount) > 0 ? Number(r.amount) : 0), 0);

  const choose = (yes) => {
    if (yes === needs) return;
    if (yes) onChange(remembered.current?.length ? remembered.current : [newRow()]);
    else {
      remembered.current = value; // bring the rows back if they switch again
      onChange(null);
    }
  };
  const update = (id, patch) => onChange(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const remove = (id) => onChange(rows.filter((r) => r.id !== id));
  const add = () => onChange([...rows, newRow()]);

  const choice = (on) =>
    `rounded-xl border px-4 py-3 text-sm font-semibold transition ${
      on ? "border-brand bg-pale text-brand" : "border-line bg-[#fff] text-muted hover:border-brand/40 hover:text-ink"
    }`;

  return (
    <fieldset>
      <legend className="mb-2 block text-sm font-medium text-muted">Budget</legend>
      <div className="grid grid-cols-2 gap-2 md:gap-4" role="radiogroup" aria-label="Does this proposal need a budget?">
        <button type="button" role="radio" aria-checked={!needs} onClick={() => choose(false)} className={choice(!needs)}>
          No budget needed
        </button>
        <button type="button" role="radio" aria-checked={needs} onClick={() => choose(true)} className={choice(needs)}>
          Needs a budget
        </button>
      </div>

      <AnimatePresence initial={false}>
        {needs && (
          <motion.div
            key="budget"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="mt-4 rounded-xl border border-line bg-[#fff] p-4">
              <div className="hidden grid-cols-[minmax(0,1fr)_160px_36px] gap-3 px-1 pb-2 text-xs font-semibold uppercase tracking-wide text-muted sm:grid">
                <span>Item</span>
                <span>Amount (₹)</span>
                <span className="sr-only">Remove</span>
              </div>
              <ul className="space-y-2">
                <AnimatePresence initial={false}>
                  {rows.map((r, i) => (
                    <motion.li
                      key={r.id}
                      layout={!reduce}
                      initial={reduce ? false : { opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 16 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="grid grid-cols-[minmax(0,1fr)_110px_36px] gap-2 sm:grid-cols-[minmax(0,1fr)_160px_36px] sm:gap-3"
                    >
                      <input
                        type="text"
                        value={r.label}
                        maxLength={120}
                        onChange={(e) => update(r.id, { label: e.target.value })}
                        placeholder={i === 0 ? "e.g. Venue and stage" : "Item"}
                        aria-label={`Budget item ${i + 1} name`}
                        className="w-full rounded-lg border border-line bg-[#fff] px-3 py-2.5 text-sm text-ink outline-none focus:border-brand"
                      />
                      <input
                        type="number"
                        inputMode="decimal"
                        min="0"
                        step="0.01"
                        value={r.amount}
                        onChange={(e) => update(r.id, { amount: e.target.value })}
                        placeholder="0"
                        aria-label={`Budget item ${i + 1} amount in rupees`}
                        className="w-full rounded-lg border border-line bg-[#fff] px-3 py-2.5 text-right text-sm tabular-nums text-ink outline-none focus:border-brand"
                      />
                      <button
                        type="button"
                        onClick={() => remove(r.id)}
                        disabled={rows.length === 1}
                        aria-label={`Remove budget item ${i + 1}`}
                        className="flex h-full items-center justify-center rounded-lg text-muted transition hover:bg-[#f8eaea] hover:text-cult disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-muted"
                      >
                        <FaTrashAlt size={13} />
                      </button>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
                <button
                  type="button"
                  onClick={add}
                  disabled={rows.length >= 50}
                  className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-semibold text-brand transition hover:bg-pale disabled:opacity-40"
                >
                  <FaPlus size={11} /> Add item
                </button>
                <p className="text-sm text-muted">
                  Total <span className="ml-2 text-lg font-bold tabular-nums text-ink">{formatINR(total)}</span>
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </fieldset>
  );
}
