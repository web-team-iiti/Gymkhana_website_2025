"use client";
import { useState } from "react";

export default function CopyAddress({ text }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1600);
        } catch {}
      }}
      className={`btn rounded-lg transition-colors ${done ? "bg-snt text-white" : "btn-secondary"}`}
    >
      {done ? "Address copied" : "Copy address"}
    </button>
  );
}
