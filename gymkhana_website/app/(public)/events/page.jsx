import React from "react";
import { query } from "@/config/db";
import EventFilter from "@/components/EventFilter";
import EventsHero from "@/components/events/EventsHero";
import EventCommandSearch from "@/components/events/EventCommandSearch";
import EventsTimeline from "@/components/events/EventsTimeline";
import { councilFor } from "@/components/events/eventMeta";
import { councilMeta } from "@/data/councilMeta";


async function getPublicEvents(queryText, filter) {
  let sql = `SELECT * FROM events WHERE 1=1`;
  const params = [];
  let paramIndex = 1;

  // 1. Search Logic
  if (queryText) {
    sql += ` AND (title ILIKE $${paramIndex} OR subtitle ILIKE $${paramIndex} OR description ILIKE $${paramIndex})`;
    params.push(`%${queryText}%`);
    paramIndex++;
  }

  // 2. Filter Logic
  if (filter === 'upcoming') {
    sql += ` AND event_date > CURRENT_DATE`;
  } else if (filter === 'completed') {
    sql += ` AND event_date < CURRENT_DATE`;
  } else if (filter === 'live') {
    sql += ` AND event_date::date = CURRENT_DATE`;
  }

  // 3. SMART SORTING LOGIC
  if (filter === 'completed') {
    sql += ` ORDER BY event_date DESC`;
  } else if (filter === 'upcoming' || filter === 'live') {
    sql += ` ORDER BY event_date ASC`;
  } else {
    // "ALL EVENTS" View (Split Sort)
    sql += ` 
      ORDER BY 
      CASE WHEN event_date >= CURRENT_DATE THEN 0 ELSE 1 END ASC,
      CASE WHEN event_date >= CURRENT_DATE THEN event_date END ASC,
      CASE WHEN event_date < CURRENT_DATE THEN event_date END DESC
    `;
  }

  const res = await query(sql, params);
  return res.rows;
}

// Banner stats and the search suggestions use the whole events table,
// not the filtered list.
async function getAllEventsLite() {
  try {
    const res = await query(`SELECT id, title, subtitle, event_date FROM events ORDER BY event_date DESC LIMIT 300`);
    return res.rows;
  } catch (error) {
    console.error("Error fetching events for search:", error);
    return [];
  }
}

async function getCouncils() {
  try {
    const res = await query(`SELECT id, name, color FROM councils ORDER BY name`);
    return res.rows.map((c) => {
      const meta = councilMeta(c.name, c.color);
      return { id: c.id, name: c.name, color: meta.color, logo: meta.logo };
    });
  } catch (error) {
    console.error("Error fetching councils:", error);
    return [];
  }
}

function bannerStats(all) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const weekEnd = new Date(today);
  weekEnd.setDate(weekEnd.getDate() + 7);
  const upcoming = all.filter((e) => new Date(e.event_date) >= today);
  return {
    upcoming: upcoming.length,
    week: upcoming.filter((e) => new Date(e.event_date) < weekEnd).length,
    councils: new Set(upcoming.map((e) => councilFor(e.subtitle).key).filter((k) => k !== "general")).size,
  };
}

export default async function EventsPage({ searchParams }) {
  // Await params (Next.js 15 requirement)
  const { query: queryText, filter } = await searchParams;

  const [events, allEvents, councils] = await Promise.all([
    getPublicEvents(queryText, filter),
    getAllEventsLite(),
    getCouncils(),
  ]);

  return (
    <div className="min-h-screen bg-white text-ink">
      <EventsHero stats={bannerStats(allEvents)} />

      <div className="container-site py-10 md:py-12">
        {/* Search (Ctrl K / "/") + status filter */}
        <div className="mb-10 flex flex-col items-center gap-4">
          <EventCommandSearch events={allEvents} councils={councils} />
          <EventFilter variant="light" />
        </div>

        <EventsTimeline events={events} />
      </div>
    </div>
  );
}
