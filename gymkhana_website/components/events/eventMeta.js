// Shared helpers for the public events page (banner stats, search, timeline).

// Council accent, guessed from the event subtitle (same rules as the old cards).
export const councilFor = (text = "") => {
  const t = text.toLowerCase();
  if (t.includes("cult")) return { key: "cult", color: "#b33a3a" };
  if (t.includes("sport")) return { key: "sports", color: "#1e6fb8" };
  if (t.includes("tech") || t.includes("science")) return { key: "snt", color: "#1f7a4d" };
  if (t.includes("acad")) return { key: "acad", color: "#a66a00" };
  if (t.includes("alumni") || t.includes("outreach")) return { key: "alumni", color: "#6b3fa0" };
  return { key: "general", color: "#164da0" };
};

const startOfDay = (d) => {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
};

// "live" (today), "upcoming" or "past", using the visitor's local date.
export const statusFor = (dateString) => {
  const day = startOfDay(dateString).getTime();
  const today = startOfDay(new Date()).getTime();
  if (day === today) return "live";
  return day > today ? "upcoming" : "past";
};

export const formatDate = (dateString, opts = { day: "numeric", month: "short", year: "numeric" }) =>
  new Date(dateString).toLocaleDateString("en-GB", opts);
