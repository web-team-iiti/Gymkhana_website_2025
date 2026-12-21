// Optional event details (venue, times, registration, results).
// Shared by the create/update APIs so both clean the input the same way.

export const OPTIONAL_EVENT_FIELDS = [
  "venue",
  "start_time",
  "end_time",
  "registration_url",
  "registration_deadline",
  "results",
];

const clean = (v) => {
  if (v === undefined || v === null) return null;
  const s = String(v).trim();
  return s === "" ? null : s;
};

// Returns { values, error }. values has every optional field, null when empty.
export function readOptionalEventFields(get) {
  const values = {};
  for (const key of OPTIONAL_EVENT_FIELDS) values[key] = clean(get(key));

  if (values.venue && values.venue.length > 200) return { error: "Venue is too long (200 characters max)." };

  for (const key of ["start_time", "end_time"]) {
    if (values[key] && !/^\d{2}:\d{2}(:\d{2})?$/.test(values[key])) return { error: "Times must look like 18:30." };
  }

  if (values.registration_deadline && !/^\d{4}-\d{2}-\d{2}$/.test(values.registration_deadline)) {
    return { error: "Registration deadline must be a date." };
  }

  if (values.registration_url) {
    let url = values.registration_url;
    if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") throw new Error();
      values.registration_url = parsed.toString();
    } catch {
      return { error: "Registration link is not a valid web address." };
    }
  }

  if (values.results && values.results.length > 5000) return { error: "Results are too long (5000 characters max)." };

  return { values };
}

// "18:30:00" -> "6:30 pm"
export function formatTime(t) {
  if (!t) return null;
  const [h, m] = String(t).split(":").map(Number);
  const d = new Date(2000, 0, 1, h, m);
  return d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
}
