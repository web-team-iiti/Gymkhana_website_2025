"use client";
import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";
import { FaImage, FaRegFolderOpen } from "react-icons/fa";
import Placeholder from "@/components/ui/Placeholder";

// Status from the event date (same rules as before)
const getEventStatus = (dateString) => {
  const eventDate = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  eventDate.setHours(0, 0, 0, 0);

  if (eventDate.getTime() === today.getTime()) {
    return { label: "Live now", key: "live", tag: "bg-cult text-white border-cult animate-pulse" };
  } else if (eventDate > today) {
    return { label: "Upcoming", key: "upcoming", tag: "" };
  }
  return { label: "Past", key: "past", tag: "" };
};

// Council accent for the card's top border, guessed from the subtitle text.
const accentFor = (text = "") => {
  const t = text.toLowerCase();
  if (t.includes("cult")) return "#b33a3a";
  if (t.includes("sport")) return "#1e6fb8";
  if (t.includes("tech") || t.includes("science")) return "#1f7a4d";
  if (t.includes("acad")) return "#a66a00";
  if (t.includes("alumni") || t.includes("outreach")) return "#6b3fa0";
  return "#164da0";
};

const EventCard = ({ event, index }) => {
  const reduce = useReducedMotion();
  const displayImage = event.image_urls?.[0];
  const formattedDate = new Date(event.event_date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const status = getEventStatus(event.event_date);
  const isPast = status.key === "past";

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: (index % 4) * 0.06 }}
      className="group card flex h-full flex-col overflow-hidden border-t-[3px] transition-shadow hover:shadow-[0_16px_36px_-20px_rgba(7,35,75,0.45)]"
      style={{ borderTopColor: accentFor(event.subtitle) }}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        {displayImage ? (
          <img
            className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${isPast ? "grayscale-[60%] group-hover:grayscale-0" : ""}`}
            src={displayImage}
            alt={event.title}
            loading="lazy"
          />
        ) : (
          <Placeholder label="Event poster" className={`h-full w-full ${isPast ? "opacity-60" : ""}`} />
        )}
        {event.image_urls?.length > 1 && (
          <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded-[3px] bg-navy/80 px-2 py-1 text-xs text-white">
            <FaImage aria-hidden="true" /> {event.image_urls.length}
          </div>
        )}
      </div>

      <div className="flex flex-grow flex-col p-5">
        <div className="flex items-center gap-2.5">
          <span className={`tag ${status.tag}`}>{status.label}</span>
          <span className="text-xs font-semibold text-ink">{formattedDate}</span>
        </div>
        <h3 className={`mt-3 text-xl font-bold leading-tight ${isPast ? "text-muted" : "text-ink"}`}>
          {event.title}
        </h3>
        <p className="eyebrow mt-2 !text-[11px] text-muted">{event.subtitle || "General event"}</p>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{event.description}</p>
        <div className="mt-auto pt-3">
          <Link href={`/events/${event.id}`} className="text-link">
            {isPast ? "View gallery" : "Event details"} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

// Main List Component
const PublicEventsList = ({ events }) => {
  if (!events || events.length === 0) {
    return (
      <div className="card flex flex-col items-center justify-center py-20 text-center text-muted">
        <FaRegFolderOpen size={40} className="mb-4 text-brand" aria-hidden="true" />
        <p className="text-xl font-bold text-ink">No events found.</p>
        <p className="mt-1 text-sm">Try adjusting your search or filter.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {events.map((event, i) => (
        <EventCard key={event.id} event={event} index={i} />
      ))}
    </div>
  );
};

export default PublicEventsList;
