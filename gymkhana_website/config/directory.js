// Server-side reads for the public club directory and office bearers.
// Each reader falls back to data/directoryFallback.js when the tables are
// missing (migration not run yet), empty, or the database can't be reached.
import { query } from "@/config/db";
import { FALLBACK_CLUBS, FALLBACK_CLUB_HEADS, FALLBACK_OFFICE_BEARERS } from "@/data/directoryFallback";

async function rowsOr(sql, params, fallback, label) {
  try {
    const res = await query(sql, params);
    if (res.rows.length > 0) return res.rows;
  } catch (error) {
    // 42P01 = table doesn't exist yet; anything else is worth logging.
    if (error.code !== "42P01") console.error(`Failed to load ${label}:`, error.message);
  }
  return fallback;
}

const toClub = (r) => ({
  name: r.name,
  logo: r.logo_url,
  description: r.description,
  shortDescription: r.short_description || r.description,
  category: r.category,
});

const toHead = (r) => ({
  name: r.name,
  role: r.role,
  club: r.club_name,
  photo: r.photo_url,
  instagram: r.instagram_url,
  linkedin: r.linkedin_url,
});

// { clubs, clubHeads } for one category page ("technical" | "cultural" | "sports").
export async function getCategoryDirectory(category) {
  const [clubs, heads] = await Promise.all([
    rowsOr(
      `SELECT * FROM site_clubs WHERE category = $1 AND is_active ORDER BY sort_order, name`,
      [category],
      FALLBACK_CLUBS.filter((c) => c.category === category),
      "clubs"
    ),
    rowsOr(
      `SELECT * FROM site_club_heads WHERE category = $1 AND is_active ORDER BY sort_order, name`,
      [category],
      FALLBACK_CLUB_HEADS.filter((h) => h.category === category),
      "club heads"
    ),
  ]);
  return { clubs: clubs.map(toClub), clubHeads: heads.map(toHead) };
}

const HOME_TAG = { technical: "TECHNICAL", cultural: "CULTURAL", sports: "SPORTS" };

// Every active club, shaped for the home page Clubs section.
export async function getHomeClubs() {
  const rows = await rowsOr(
    `SELECT * FROM site_clubs WHERE is_active ORDER BY category, sort_order, name`,
    [],
    FALLBACK_CLUBS,
    "clubs"
  );
  return rows.map((r, i) => ({
    id: r.id ?? i + 1,
    name: r.name,
    category: r.category.charAt(0).toUpperCase() + r.category.slice(1),
    tag: HOME_TAG[r.category],
    description: r.short_description || r.description || "",
    imageUrl: r.logo_url,
  }));
}

// { president, secretaries } for the Members page.
export async function getOfficeBearers() {
  const rows = await rowsOr(
    `SELECT * FROM office_bearers WHERE is_active ORDER BY sort_order, name`,
    [],
    FALLBACK_OFFICE_BEARERS,
    "office bearers"
  );
  const toPerson = (r) => ({
    name: r.name,
    role: r.role,
    org: r.portfolio,
    img: r.photo_url,
    email: r.email,
    linkedin: r.linkedin_url,
    quote: r.quote,
    quoteBy: r.quote_by,
    summary: r.summary,
    tone: r.tone || "bg-brand",
  });
  const president = rows.find((r) => r.position === "president");
  return {
    president: president ? toPerson(president) : null,
    secretaries: rows.filter((r) => r.position === "general_secretary").map(toPerson),
  };
}

const WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve",
  "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty"];
// 15 -> "Fifteen", 1 -> "One", 25 -> "25"
export const countWord = (n) => WORDS[n] ?? String(n);
