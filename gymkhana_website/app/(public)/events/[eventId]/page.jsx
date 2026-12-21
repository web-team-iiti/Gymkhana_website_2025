import React from "react";
import { query } from "@/config/db";
import PublicEventDetails from "@/components/PublicEventDetails";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";
 
async function getEvent(id) {
  try { 
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(id)) return null;

    const sql = `SELECT * FROM events WHERE id = $1`;
    const res = await query(sql, [id]);
    return res.rows[0];
  } catch (error) {
    console.error("Error fetching event:", error);
    return null;
  }
}

export default async function EventPage({ params }) {
  const { eventId } = await params;
  const event = await getEvent(eventId);

  if (!event) {
    return (
      <section className="bg-pale">
        <div className="container-site flex min-h-[60vh] flex-col items-center justify-center gap-4 py-24 text-center">
          <p className="eyebrow text-brand">Events</p>
          <h1 className="text-3xl font-bold text-navy">Event not found</h1>
          <p className="text-muted">The event you are looking for does not exist or has been removed.</p>
          <Link href="/events" className="btn btn-primary">
            <FaArrowLeft /> Back to events
          </Link>
        </div>
      </section>
    );
  }

  return <PublicEventDetails event={event} />;
}