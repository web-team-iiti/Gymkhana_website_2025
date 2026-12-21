import React from "react";
import Link from "next/link";
import { query } from "@/config/db";
import { councilMeta } from "@/data/councilMeta";
import AchievementsDeck from "@/components/council/AchievementsDeck";
import { withSampleAchievements } from "@/data/sampleAchievements";

// Friendly links used by the navbar: /councils/technical, /councils/sports, ...
const COUNCIL_SLUGS = {
  technical: "Science and Technology Council",
  snt: "Science and Technology Council",
  sports: "Sports Council",
  cultural: "Cultural Council",
  academic: "Academic Council",
  alumni: "Outreach and Alumni Council",
};

async function getCouncilDetails(id) {
  // Fetch council and its achievements by UUID, or by name for a slug
  const slugName = COUNCIL_SLUGS[String(id).toLowerCase()];
  const sql = `
    SELECT
      c.id as council_id, c.name, c.description, c.color,
      a.id as achievement_id, a.title, a.description as ach_desc, a.achievement_date, a.image_url
    FROM councils c
    LEFT JOIN council_achievements a ON c.id = a.council_id
    WHERE ${slugName ? "c.name = $1" : "c.id::text = $1"}
    ORDER BY a.achievement_date DESC
  `;

  try {
    const res = await query(sql, [slugName || id]);
    if (res.rows.length === 0) return null;

    return {
      name: res.rows[0].name,
      description: res.rows[0].description,
      color: res.rows[0].color,
      achievements: res.rows[0].achievement_id
        ? res.rows.map((row) => ({
            id: row.achievement_id,
            title: row.title,
            description: row.ach_desc,
            date: row.achievement_date ? new Date(row.achievement_date).toISOString() : null,
            image_url: row.image_url,
          }))
        : [],
    };
  } catch (error) {
    console.error("Error fetching council by UUID:", error);
    return null;
  }
}

const monthYear = (d) =>
  d ? new Date(d).toLocaleDateString("en-IN", { month: "short", year: "numeric" }) : "—";

function StatCard({ label, value, href, accent }) {
  const body = (
    <>
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 text-2xl font-bold text-ink" style={href ? { color: accent } : undefined}>
        {value}
      </p>
    </>
  );
  const cls =
    "block rounded-xl border border-line bg-white px-5 py-4 shadow-sm transition-colors";
  return href ? (
    <Link href={href} className={`${cls} hover:border-current`} style={{ color: accent }}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export default async function CouncilPage({ params }) {
  const { id } = await params;
  const council = await getCouncilDetails(id);

  if (!council) {
    return (
      <section className="bg-pale">
        <div className="container-site flex min-h-[60vh] flex-col items-center justify-center gap-4 py-24 text-center">
          <p className="eyebrow">Student council</p>
          <h1 className="text-3xl font-bold text-navy">Council not found</h1>
          <p className="text-muted">The link may be old, or the council may have been renamed.</p>
          <Link href="/#councils" className="btn btn-primary">
            See all councils
          </Link>
        </div>
      </section>
    );
  }

  // Placeholder achievements fill the page until real ones are added (see data/sampleAchievements.js).
  council.achievements = withSampleAchievements(council.name, council.achievements);
  const meta = councilMeta(council.name, council.color);
  const accent = meta.color;
  const latest = council.achievements[0]?.date;

  return (
    <>
      {/* Hero: option A, pale banner + logo + stats */}
      <section className="relative overflow-hidden border-b border-line bg-pale">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-1.5"
          style={{ backgroundColor: accent }}
        />
        <div className="container-site py-10 md:py-16">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
            <Link href="/#councils" className="text-link">
              ← All councils
            </Link>
            <span aria-hidden>/</span>
            <span className="text-ink">{council.name}</span>
          </nav>

          <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-center md:gap-12">
            <div
              className="relative mx-auto h-32 w-32 shrink-0 overflow-hidden rounded-full bg-white md:mx-0 md:h-[150px] md:w-[150px]"
              style={{ boxShadow: `0 0 0 4px #fff, 0 0 0 7px ${accent}` }}
            >
              {meta.logo ? (
                <img src={meta.logo} alt={`${council.name} logo`} className="h-full w-full object-cover" />
              ) : (
                <span
                  className="flex h-full w-full items-center justify-center text-4xl font-bold text-white"
                  style={{ backgroundColor: accent }}
                >
                  {council.name.charAt(0)}
                </span>
              )}
            </div>

            <div className="text-center md:text-left">
              <p className="eyebrow" style={{ color: accent }}>
                Student council
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl md:text-5xl">
                {council.name}
              </h1>
              {council.description && (
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
                  {council.description}
                </p>
              )}
              <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
                {meta.clubsHref && (
                  <Link href={meta.clubsHref} className="btn btn-primary">
                    View clubs →
                  </Link>
                )}
                <Link href="/members" className="btn btn-secondary">
                  Council members
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <StatCard label="Achievements" value={council.achievements.length} />
            <StatCard label="Latest achievement" value={monthYear(latest)} />
            {meta.clubsHref ? (
              <StatCard label="Clubs" value={`${meta.clubsLabel} →`} href={meta.clubsHref} accent={accent} />
            ) : (
              <StatCard label="People" value="Members →" href="/members" accent={accent} />
            )}
          </div>
        </div>
      </section>

      {/* Key achievements: option E, stacked deck that fans out */}
      <AchievementsDeck achievements={council.achievements} accent={accent} />
    </>
  );
}
