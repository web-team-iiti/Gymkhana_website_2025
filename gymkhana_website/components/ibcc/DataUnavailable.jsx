import { FaPlug } from "react-icons/fa";

// Shown when the IBCC database doesn't answer, so the page still loads.
export default function DataUnavailable({ what = "data" }) {
  return (
    <div role="status" className="mb-8 flex items-start gap-4 rounded-xl border border-line bg-pale px-5 py-4">
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-brand">
        <FaPlug />
      </span>
      <div>
        <p className="font-semibold text-ink">The live {what} can&rsquo;t be loaded right now</p>
        <p className="mt-1 text-sm text-muted">
          The scores database didn&rsquo;t respond. Please try again in a minute.
        </p>
      </div>
    </div>
  );
}
