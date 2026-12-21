import { query } from "@/config/db";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import PageBanner from "@/components/ui/PageBanner";
import ScheduleClient from "./ScheduleClient";
import DataUnavailable from "@/components/ibcc/DataUnavailable";

export const revalidate = 60;

export default async function SchedulePage() {
  // If the database can't be reached, show a notice instead of a 500.
  let events = [];
  let offline = false;
  try {
    const eventsRes = await query("SELECT id, name, start_time, end_time, venue FROM ibcc_events ORDER BY start_time ASC");
    // Convert timestamps to strings for passing to the client component
    events = eventsRes.rows.map((e) => ({
      ...e,
      start_time: new Date(e.start_time).toISOString(),
      end_time: new Date(e.end_time).toISOString(),
    }));
  } catch (error) {
    console.error("IBCC schedule: database unavailable:", error.message);
    offline = true;
  }

  return (
    <main className="flow-root min-h-[60vh] bg-white text-ink">
      <PageBanner
        crumbs={[{ label: "IBCC schedule" }]}
        title="IBCC schedule"
        intro="Every IBCC event by day, with venues and what is live right now."
      >
        <Link href="/ibcc/leaderboard" className="text-link mt-4 inline-flex items-center gap-1.5">See the leaderboard <FaArrowRight size={12} /></Link>
      </PageBanner>
      <div className="container-site pb-20 pt-10 md:pt-14">
        {offline ? <DataUnavailable what="schedule" /> : <ScheduleClient events={events} />}
      </div>
    </main>
  );
}
