import React from "react";
import { query } from "@/config/db"; // Import DB connection
import Announcements from "@/components/Announcements";
import Clubs from "@/components/Clubs";
import RadialMenu from "@/components/Councils";
import UpcomingEvents from "@/components/NewsEvents";
import IBCCPodiumHome from "@/components/ibcc/IBCCPodiumHome";
import LatestAchievements from "@/components/LatestAchievements";
import HomeHero from "@/components/HomeHero";
import { getHomeClubs } from "@/config/directory";

export const revalidate = 60; // Revalidate every 60 seconds

// 1. Fetch Events on the Server
async function getHomeEvents() {
  try {
    // Get the next events for the homepage
    const sql = `
      SELECT * FROM events 
      WHERE event_date >= CURRENT_DATE 
      ORDER BY event_date ASC 
      LIMIT 6
    `;
    const res = await query(sql);
    return res.rows;
  } catch (error) {
    console.error("Failed to fetch home events:", error);
    return [];
  }
}

async function getLatestAchievements() {
  try {
    const sql = `
      SELECT a.id, a.council_id, a.title, a.description, a.achievement_date, a.image_url,
             c.name AS council_name, c.color AS council_color
      FROM council_achievements a
      JOIN councils c ON c.id = a.council_id
      ORDER BY a.achievement_date DESC
      LIMIT 3
    `;
    const res = await query(sql);
    return res.rows;
  } catch (error) {
    console.error("Failed to fetch latest achievements:", error);
    return [];
  }
}

async function getCouncils() {
  try {
    const sql = "SELECT id, name FROM councils";
    const res = await query(sql);
    return res.rows;
  } catch (error) {
    return [];
  }
}

// 3. Fetch IBCC Top 3 Leaderboard
async function getIBCCLeaderboard() {
  try {
    const sql = `
      SELECT c.id, c.name, COALESCE(SUM(s.score), 0) as total_score
      FROM ibcc_contingents c
      LEFT JOIN ibcc_scores s ON c.id = s.contingent_id
      GROUP BY c.id, c.name
      ORDER BY total_score DESC
      LIMIT 3
    `;
    const res = await query(sql);
    return res.rows.map((r) => ({
      ...r,
      total_score: parseFloat(r.total_score),
    }));
  } catch (error) {
    return [];
  }
}

// 4. Fetch Live IBCC Event
async function getLiveIBCCEvent() {
  try {
    const sql = `
      SELECT * FROM ibcc_events 
      WHERE start_time <= CURRENT_TIMESTAMP 
      AND end_time >= CURRENT_TIMESTAMP
      LIMIT 1
    `;
    const res = await query(sql);
    let liveEvent = res.rows[0] || null;

    // Serialize dates for Client Component passing
    if (liveEvent) {
      liveEvent.start_time = liveEvent.start_time.toISOString();
      liveEvent.end_time = liveEvent.end_time.toISOString();
    }
    return liveEvent;
  } catch (error) {
    return null;
  }
}

// fetch the announcements
async function getAnnouncements() {
  try {
    const sql = `SELECT * FROM announcements LIMIT 5`;
    const res = await query(sql);

    const announcements = res.rows.map((r) => ({
      title: r.title,
      description: r.description,
      href: r.href,
      category: r.category,
    }));
    return announcements;
  } catch (error) {
    return null;
  }
}

// 2. Async Server Component
const Page = async () => {
  const events = await getHomeEvents();
  const achievements = await getLatestAchievements();
  const dbCouncils = await getCouncils();
  const leaderboard = await getIBCCLeaderboard();
  const liveEvent = await getLiveIBCCEvent();
  const announcements = await getAnnouncements();
  const clubs = await getHomeClubs();

  const stats = [
    { value: dbCouncils.length || 5, label: "Councils" },
    { value: clubs.length, label: "Clubs" },
    { value: "IBCC", label: "Inter-branch championship" },
  ];

  return (
    <div className="bg-white text-ink">
      {/* Full-screen campus reel with the header overlaid */}
      <HomeHero stats={stats} />

      {/* Councils: radial menu (restyled) + list */}
      <RadialMenu dbCouncils={dbCouncils} />

      {/* IBCC Podium Section */}
      {/* <IBCCPodiumHome leaderboard={leaderboard} liveEvent={liveEvent} /> */}

      <Clubs clubs={clubs} />

      <Announcements announcements={announcements} />

      <LatestAchievements achievements={achievements} />

      <UpcomingEvents events={events} />
    </div>
  );
};

export default Page;
