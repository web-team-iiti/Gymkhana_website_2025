import { query } from "@/config/db";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import PageBanner from "@/components/ui/PageBanner";
import LeaderboardClient from "./LeaderboardClient";
import DataUnavailable from "@/components/ibcc/DataUnavailable";

export const revalidate = 60; // Revalidate every 60 seconds

export default async function LeaderboardPage() {
  // If the database can't be reached, still render the page with a notice
  // instead of failing with a 500. The client keeps polling, so the table
  // fills in by itself once the database answers again.
  let contingents = [];
  let events = [];
  let scores = [];
  let offline = false;
  try {
    const [contingentsRes, eventsRes, scoresRes] = await Promise.all([
      query("SELECT * FROM ibcc_contingents"),
      query("SELECT id, name FROM ibcc_events"),
      query("SELECT event_id, contingent_id, score FROM ibcc_scores"),
    ]);
    contingents = contingentsRes.rows;
    events = eventsRes.rows;
    scores = scoresRes.rows.map((s) => ({ ...s, score: parseFloat(s.score) }));
  } catch (error) {
    console.error("IBCC leaderboard: database unavailable:", error.message);
    offline = true;
  }

  return (
    <main className="flow-root min-h-[60vh] bg-white text-ink">
      <PageBanner
        crumbs={[{ label: "IBCC leaderboard" }]}
        title="IBCC leaderboard"
        intro="Live IBCC standings across every contingent. Filter by event to see who leads where."
      >
        <Link href="/ibcc/schedule" className="text-link mt-4 inline-flex items-center gap-1.5">See the schedule <FaArrowRight size={12} /></Link>
      </PageBanner>
      <div className="container-site pb-20 pt-10 md:pt-14">
        {offline && <DataUnavailable what="standings" />}
        <LeaderboardClient contingents={contingents} events={events} scores={scores} />
      </div>
    </main>
  );
}
