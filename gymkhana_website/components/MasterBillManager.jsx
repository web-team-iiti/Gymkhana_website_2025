"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";
import {
  FaTrash, FaEye, FaCloudUploadAlt, FaFilePdf, FaSpinner, FaCalendarAlt, FaBoxOpen,
  FaFilter, FaExclamationTriangle, FaChevronDown,
} from "react-icons/fa";
import SearchInput from "@/components/SearchInput";
import BillsFilter from "@/components/BillsFilter";

// Bill repository, shown as Figma "Data tables" option B: compact rows that
// expand in place to show the bill preview and the row's actions.
// readOnly hides upload and delete (used by the approver roles).

const EASE = [0.22, 1, 0.36, 1];
const fmt = (d) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

function KindIcon({ category }) {
  const event = category === "EVENT";
  return (
    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${event ? "bg-[#6b3fa0]/10 text-[#6b3fa0]" : "bg-brand/10 text-brand"}`}>
      {event ? <FaCalendarAlt size={14} /> : <FaBoxOpen size={14} />}
    </span>
  );
}

function Row({ id, open, onToggle, children, summary }) {
  const reduce = useReducedMotion();
  return (
    <li className={`border-b border-line last:border-b-0 ${open ? "bg-pale/50" : "bg-[#fff]"}`}>
      <button
        type="button"
        onClick={() => onToggle(id)}
        aria-expanded={open}
        className="flex w-full items-center gap-4 px-4 py-3.5 text-left transition-colors hover:bg-pale/60 md:px-5"
      >
        {summary}
        <FaChevronDown size={12} className={`ml-auto shrink-0 text-muted transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-5 pl-[72px] md:px-5 md:pl-[76px]">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function MasterBillManager({ uploadedBills, missingItems, readOnly = false }) {
  const [activeTab, setActiveTab] = useState("missing");
  const [openId, setOpenId] = useState(null);
  const [uploadingId, setUploadingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    function handleClickOutside(event) {
      if (filterRef.current && !filterRef.current.contains(event.target)) setIsFilterOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggle = (id) => setOpenId((cur) => (cur === id ? null : id));

  const handleFileUpload = async (e, item) => {
    if (readOnly) return;
    const file = e.target.files[0];
    if (!file) return;
    setUploadingId(item.id);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("entity_id", item.id);
    formData.append("entity_name", item.name);
    formData.append("category", item.category);
    try {
      const res = await fetch("/api/bills/upload", { method: "POST", body: formData });
      if (!res.ok) throw new Error("Upload failed");
      router.refresh();
    } catch (error) {
      alert(error.message);
    } finally {
      setUploadingId(null);
    }
  };

  const handleDelete = async (id) => {
    if (readOnly) return;
    if (!confirm("Permanently delete this bill and its file?")) return;
    setDeletingId(id);
    try {
      const res = await fetch("/api/bills/delete", { method: "DELETE", body: JSON.stringify({ id }) });
      if (!res.ok) throw new Error("Delete failed");
      router.refresh();
    } catch (e) {
      alert(e.message);
    } finally {
      setDeletingId(null);
    }
  };

  const tabs = [
    { key: "missing", label: "Missing", count: missingItems.length },
    { key: "uploaded", label: "Uploaded", count: uploadedBills.length },
  ];

  return (
    <div className="space-y-5">
      {/* Controls */}
      <div className="flex flex-wrap gap-3 md:flex-nowrap">
        <div className="min-w-[200px] flex-1">
          <SearchInput variant="light" placeholder="Search items, events or bills" />
        </div>
        <div className="relative z-20 shrink-0" ref={filterRef}>
          <button
            type="button"
            onClick={() => setIsFilterOpen((o) => !o)}
            className={`flex h-12 items-center gap-2 rounded-lg border px-4 text-sm font-semibold transition ${isFilterOpen ? "border-brand bg-brand text-[#fff]" : "border-line bg-[#fff] text-ink hover:border-brand"}`}
          >
            <FaFilter size={12} /> Filter
          </button>
          <BillsFilter isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />
        </div>
        <div className="order-last flex h-12 w-full rounded-lg border border-line bg-[#fff] p-1 md:order-none md:w-auto">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => { setActiveTab(t.key); setOpenId(null); }}
              className={`relative flex flex-1 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold md:flex-none ${activeTab === t.key ? "text-[#fff]" : "text-muted hover:text-ink"}`}
            >
              {activeTab === t.key && (
                <motion.span layoutId="bills-tab" className={`absolute inset-0 rounded-md ${t.key === "missing" ? "bg-[#b33a3a]" : "bg-[#1f7a4d]"}`} transition={{ type: "spring", stiffness: 420, damping: 36 }} />
              )}
              <span className="relative">{t.label}</span>
              <span className={`relative rounded px-1.5 text-[11px] ${activeTab === t.key ? "bg-[#fff]/20" : "bg-pale"}`}>{t.count}</span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.22, ease: EASE }}
          className="overflow-hidden rounded-xl border border-line bg-[#fff] shadow-sm"
        >
          <div className="hidden grid-cols-[minmax(0,1fr)_140px_120px_32px] gap-4 border-b border-line bg-pale px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-muted md:grid">
            <span className="pl-14">{activeTab === "missing" ? "Item without a bill" : "Bill"}</span>
            <span>{activeTab === "missing" ? "Council" : "Type"}</span>
            <span>{activeTab === "missing" ? "Added" : "Uploaded"}</span>
            <span />
          </div>

          {activeTab === "missing" ? (
            missingItems.length === 0 ? (
              <p className="py-12 text-center text-sm text-muted">No missing bills.</p>
            ) : (
              <ul>
                {missingItems.map((item) => (
                  <Row
                    key={`${item.category}-${item.id}`}
                    id={`${item.category}-${item.id}`}
                    open={openId === `${item.category}-${item.id}`}
                    onToggle={toggle}
                    summary={
                      <span className="grid min-w-0 flex-1 items-center gap-4 md:grid-cols-[minmax(0,1fr)_140px_120px]">
                        <span className="flex min-w-0 items-center gap-4">
                          <KindIcon category={item.category} />
                          <span className="min-w-0">
                            <span className="block truncate font-semibold text-ink">{item.name}</span>
                            <span className="text-xs text-muted md:hidden">{item.council} · {item.category === "EVENT" ? "Event" : "Asset"}</span>
                          </span>
                        </span>
                        <span className="hidden text-sm text-ink md:block">{item.council}</span>
                        <span className="hidden text-sm text-muted md:block">{item.created_at ? fmt(item.created_at) : "-"}</span>
                      </span>
                    }
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <p className="flex items-center gap-2 text-sm text-[#b33a3a]">
                        <FaExclamationTriangle size={12} /> No bill uploaded for this {item.category === "EVENT" ? "event" : "asset"} yet.
                      </p>
                      {!readOnly && (
                        <label className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-[#fff] shadow-sm transition hover:bg-brand-dark ${uploadingId === item.id ? "pointer-events-none opacity-70" : ""}`}>
                          {uploadingId === item.id ? <FaSpinner className="animate-spin" /> : <FaCloudUploadAlt />}
                          {uploadingId === item.id ? "Uploading..." : "Upload bill"}
                          <input type="file" accept="image/*,.pdf" className="hidden" disabled={uploadingId === item.id} onChange={(e) => handleFileUpload(e, item)} />
                        </label>
                      )}
                    </div>
                  </Row>
                ))}
              </ul>
            )
          ) : uploadedBills.length === 0 ? (
            <p className="py-12 text-center text-sm text-muted">No matching bills found.</p>
          ) : (
            <ul>
              {uploadedBills.map((bill) => {
                const pdf = bill.pdf_url?.includes(".pdf");
                return (
                  <Row
                    key={bill.id}
                    id={`bill-${bill.id}`}
                    open={openId === `bill-${bill.id}`}
                    onToggle={toggle}
                    summary={
                      <span className="grid min-w-0 flex-1 items-center gap-4 md:grid-cols-[minmax(0,1fr)_140px_120px]">
                        <span className="flex min-w-0 items-center gap-4">
                          <KindIcon category={bill.category} />
                          <span className="min-w-0">
                            <span className="block truncate font-semibold text-ink">{bill.entity_name}</span>
                            <span className="text-xs text-muted md:hidden">{bill.category} · {fmt(bill.created_at)}</span>
                          </span>
                        </span>
                        <span className="hidden md:block">
                          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${bill.category === "EVENT" ? "bg-[#6b3fa0]/10 text-[#6b3fa0]" : "bg-brand/10 text-brand"}`}>
                            {bill.category === "EVENT" ? "Event" : "Inventory"}
                          </span>
                        </span>
                        <span className="hidden text-sm text-muted md:block">{fmt(bill.created_at)}</span>
                      </span>
                    }
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <a href={bill.pdf_url} target="_blank" rel="noopener noreferrer" className="grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-lg border border-line bg-[#fff] transition hover:scale-[1.03] hover:shadow-md">
                        {pdf ? (
                          <FaFilePdf className="text-3xl text-[#b33a3a]" />
                        ) : (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={bill.pdf_url} alt={`Bill for ${bill.entity_name}`} className="h-full w-full object-cover" />
                        )}
                      </a>
                      <div className="flex-1 text-sm text-muted">
                        <p><span className="font-semibold text-ink">Council:</span> {bill.derived_council || "-"}</p>
                        <p className="mt-1"><span className="font-semibold text-ink">File:</span> {pdf ? "PDF document" : "Image"}</p>
                      </div>
                      <div className="flex gap-2">
                        <a href={bill.pdf_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-line bg-[#fff] px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand">
                          <FaEye /> View
                        </a>
                        {!readOnly && (
                          <button
                            type="button"
                            onClick={() => handleDelete(bill.id)}
                            disabled={deletingId === bill.id}
                            aria-label={`Delete bill for ${bill.entity_name}`}
                            className="inline-flex items-center gap-2 rounded-lg border border-[#b33a3a]/30 px-4 py-2.5 text-sm font-semibold text-[#b33a3a] transition hover:bg-[#b33a3a] hover:text-[#fff] disabled:opacity-50"
                          >
                            {deletingId === bill.id ? <FaSpinner className="animate-spin" /> : <FaTrash />} Delete
                          </button>
                        )}
                      </div>
                    </div>
                  </Row>
                );
              })}
            </ul>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
