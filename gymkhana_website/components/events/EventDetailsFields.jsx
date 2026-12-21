"use client";
import React from "react";
import { FaMapMarkerAlt, FaClock, FaLink, FaTrophy } from "react-icons/fa";

// Optional event fields for the dashboard create/edit forms.
// Everything here may be left empty; the public page hides empty fields.
const label = "block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2";
const input =
  "w-full bg-gray-950 border border-gray-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-yellow-500 transition-colors";

export default function EventDetailsFields({ values, onChange }) {
  const v = (k) => values[k] ?? "";
  return (
    <fieldset className="space-y-6 rounded-2xl border border-gray-800 p-4 md:p-5">
      <legend className="px-2 text-sm font-bold text-white">
        More details <span className="font-normal text-gray-500">(optional, shown only when filled in)</span>
      </legend>

      <div>
        <label className={label} htmlFor="ev-venue">
          <FaMapMarkerAlt className="mr-1 inline" /> Venue
        </label>
        <input id="ev-venue" type="text" name="venue" maxLength={200} value={v("venue")} onChange={onChange}
          placeholder="e.g. Auditorium, Silver Jubilee Building" className={input} />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className={label} htmlFor="ev-start">
            <FaClock className="mr-1 inline" /> Start time
          </label>
          <input id="ev-start" type="time" name="start_time" value={v("start_time")} onChange={onChange} className={input} />
        </div>
        <div>
          <label className={label} htmlFor="ev-end">
            <FaClock className="mr-1 inline" /> End time
          </label>
          <input id="ev-end" type="time" name="end_time" value={v("end_time")} onChange={onChange} className={input} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className={label} htmlFor="ev-reg">
            <FaLink className="mr-1 inline" /> Registration link
          </label>
          <input id="ev-reg" type="url" name="registration_url" value={v("registration_url")} onChange={onChange}
            placeholder="https://forms.gle/..." className={input} />
        </div>
        <div>
          <label className={label} htmlFor="ev-deadline">Registration closes on</label>
          <input id="ev-deadline" type="date" name="registration_deadline" value={v("registration_deadline")} onChange={onChange} className={input} />
        </div>
      </div>

      <div>
        <label className={label} htmlFor="ev-results">
          <FaTrophy className="mr-1 inline" /> Results
        </label>
        <textarea id="ev-results" name="results" rows={4} maxLength={5000} value={v("results")} onChange={onChange}
          placeholder={"One result per line, e.g.\nWinner: Team Alpha\nRunner-up: Team Beta"}
          className={`${input} resize-y`} />
      </div>
    </fieldset>
  );
}
