import { NextResponse } from "next/server";

// Contact form backend. Sends the message with Resend (https://resend.com)
// using plain fetch, so no extra package is needed.
//
// .env:
//   RESEND_API_KEY=re_...                      required; without it the form falls back to mailto
//   CONTACT_TO_EMAIL=studentgym@iiti.ac.in     optional, where messages go
//   CONTACT_FROM_EMAIL="Gymkhana Website <noreply@your-verified-domain>"
//                                              optional; defaults to Resend's test sender, which
//                                              can only deliver to the Resend account's own email
//
// Responses: 200 { ok: true } | 400 { message } | 429 { message }
//            503 { fallback: true } when email isn't configured (the form then opens the mail app)
//            502 { fallback: true, message } when Resend refuses the message

export const runtime = "nodejs";

const TOPICS = ["General", "Clubs", "Events", "Portal help"];
const LIMITS = { name: 100, email: 200, message: 5000 };

// Light per-IP rate limit (per server instance): 5 messages per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = globalThis.__contactHits || (globalThis.__contactHits = new Map());

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const oneLine = (s) => String(s).replace(/[\r\n]+/g, " ").trim();

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill the hidden "website" field.
  if (body.website) return NextResponse.json({ ok: true });

  const name = oneLine(body.name || "");
  const email = oneLine(body.email || "");
  const message = String(body.message || "").trim();
  const topic = TOPICS.includes(body.topic) ? body.topic : "General";

  if (!name || !email || !message) {
    return NextResponse.json({ message: "Please fill in your name, email and message." }, { status: 400 });
  }
  if (name.length > LIMITS.name || email.length > LIMITS.email || message.length > LIMITS.message) {
    return NextResponse.json({ message: "That message is too long." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ fallback: true, message: "Email sending is not set up." }, { status: 503 });
  }

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ message: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }

  const to = process.env.CONTACT_TO_EMAIL || "studentgym@iiti.ac.in";
  const from = process.env.CONTACT_FROM_EMAIL || "Gymkhana Website <onboarding@resend.dev>";
  const subject = `[${topic}] Message from ${name}`.slice(0, 200);
  const text = `${message}\n\n---\nFrom: ${name} <${email}>\nTopic: ${topic}\nSent from the Gymkhana website contact form.`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#112e56">
<p style="white-space:pre-wrap">${escapeHtml(message)}</p>
<hr style="border:none;border-top:1px solid #d4e3f4">
<p style="color:#476381;font-size:13px">From: ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;<br>Topic: ${escapeHtml(topic)}<br>Sent from the Gymkhana website contact form.</p>
</div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject, text, html }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("Contact email failed:", res.status, detail);
      return NextResponse.json({ fallback: true, message: "We couldn't send your message." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact email error:", error);
    return NextResponse.json({ fallback: true, message: "We couldn't send your message." }, { status: 502 });
  }
}
